import {
  Directive,
  Input,
  ElementRef,
  OnDestroy,
  Output,
  EventEmitter,
  OnChanges,
  SimpleChanges,
  HostListener,
  OnInit,
  PLATFORM_ID,
  Inject,
  AfterContentInit,
  NgZone,
  inject,
  effect,
  untracked
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { MotionOneService } from '../services/motion-one.service';
import { MotionAnimationService } from '../services/motion-animation.service';
import { MotionAnimationOptionsService } from '../services/motion-animation-options.service';
import { MotionStaggerService } from '../services/motion-stagger.service';
import { MotionInViewService } from '../services/motion-inview.service';
import { MotionTimelineService } from '../services/motion-timeline.service';
import { MotionGestureService } from '../services/motion-gesture.service';
import type { AnimationOptions, Target } from 'motion';
import { VariantWithTransition, TransitionOptions, TimelineStep } from '../types/motion-animation.types';
import { MOTION_DEFAULTS } from '../constants/motion-defaults.constants';
import { extractStyleProperties, applyInlineStyles } from '../utils/style-extraction.utils';
import { resolveVariant } from '../utils/variant.utils';
import { MotionDragDirective } from './motion-drag.directive';

let uniqueIdCounter = 0;

/** Element → its motionone directive, to find the nearest one in the DOM. */
const directiveByElement = new WeakMap<Element, MotionOneDirective>();

/** Nearest motionone on an ancestor of `el`, searching no higher than `stop` (exclusive). */
function nearestMotionAncestor(el: Element, stop: Element): MotionOneDirective | undefined {
  for (let node = el.parentElement; node && node !== stop; node = node.parentElement) {
    const found = directiveByElement.get(node);
    if (found) return found;
  }
  return undefined;
}

type Gesture = 'hover' | 'tap' | 'focus' | 'drag';

/** Where transforms rest when nothing else says. */
const NEUTRAL_TRANSFORMS: Record<string, number> = {
  x: 0, y: 0, z: 0, scale: 1, scaleX: 1, scaleY: 1, rotate: 0, rotateX: 0, rotateY: 0, rotateZ: 0, skew: 0, skewX: 0, skewY: 0,
};

@Directive({
  selector: '[motionone]',
  standalone: true,
  exportAs: 'motionone'
})
export class MotionOneDirective implements OnInit, OnDestroy, OnChanges, AfterContentInit {
  @Input() initial: VariantWithTransition | string = {};
  @Input() animate: VariantWithTransition | string = {};
  @Input() exit: VariantWithTransition | string = {};
  @Input() inView: VariantWithTransition = {};
  @Input() duration: number = MOTION_DEFAULTS.DURATION;
  @Input() delay: number = MOTION_DEFAULTS.DELAY;
  @Input() delayChildren: number = MOTION_DEFAULTS.DELAY_CHILDREN;
  @Input() repeat: boolean = MOTION_DEFAULTS.REPEAT;
  @Input() exitDelay: number = MOTION_DEFAULTS.EXIT_DELAY;
  @Input() easing: string | number[] | { type: 'spring'; stiffness?: number; damping?: number } = MOTION_DEFAULTS.EASING;
  @Input() offset: string = MOTION_DEFAULTS.OFFSET;
  /** A style object, or a variant name: children with that variant animate too. */
  @Input() whileHover: VariantWithTransition | string = {};
  @Input() staggerChildren: number = MOTION_DEFAULTS.STAGGER_CHILDREN;
  @Input() staggerDirection: number = MOTION_DEFAULTS.STAGGER_DIRECTION;
  @Input() whileTap: VariantWithTransition | string = {};
  @Input() whileFocus: VariantWithTransition | string = {};
  /**
   * State (or variant name) while the element is dragged by motionDrag on the
   * same element. Drag moves it with x/y, so those keys are left out here.
   */
  @Input() whileDrag: VariantWithTransition | string = {};
  @Input() whileInView: VariantWithTransition = {};
  @Input() runInView?: 'never' | 'once' | 'always';
  @Input() variants: { [key: string]: VariantWithTransition } = {};
  @Input() transition: TransitionOptions | Record<string, TransitionOptions> = {};
  @Input() timeline: TimelineStep[] | undefined;
  @Output() animationComplete = new EventEmitter<void>();

  // Public method to restart animations
  public restartAnimation() {
    this.cancelForReset();

    const initialVariant = this.getVariant(this.initial);
    const initialStyles = extractStyleProperties(initialVariant);

    const element = this.el.nativeElement;
    element.style.transition = 'none';
    this.setInlineStyles(initialStyles);
    element.offsetHeight;

    // Only the latest restart plays: rapid calls used to queue overlapping plays
    this.cancelScheduled(this.restartTimer);
    this.restartTimer = this.schedule(() => {
      this.restartTimer = undefined;
      element.style.transition = '';
      if (!this.isRunInViewEnabled) {
        // runInView elements are started by their in-view observer instead
        this.playAnimation(this.initial, this.animate);
      }
    }, MOTION_DEFAULTS.RESET_TIMEOUT);
  }

  private restartTimer: any;

  /**
   * Nearest ancestor motionone directive (through component boundaries).
   * Children register with it so a parent only orchestrates its *direct*
   * motion children; grandchildren are orchestrated by their own parent.
   */
  private parentMotion = inject(MotionOneDirective, { optional: true, skipSelf: true });
  /** motionDrag on the same element: it owns x/y, and its drags drive whileDrag. */
  private readonly dragHost = inject(MotionDragDirective, { optional: true, self: true });
  private readonly motionChildren: MotionOneDirective[] = [];
  /** Set once this directive has wired up its children (see initChildren). */
  private childrenInitialized = false;
  /**
   * Values the element was last reset to via inline styles. Motion caches each
   * element's last animated values, so after a reset it would otherwise animate
   * from the stale cached value (i.e. not move at all). The next animation uses
   * these as explicit `[from, to]` keyframes.
   */
  private pendingFrom: Record<string, any> | null = null;

  /** Direct motionone children, in registration (DOM) order. */
  get childMotionDirectives(): MotionOneDirective[] {
    return this.motionChildren;
  }

  private controls: any = null;
  private childrenControls: any[] = [];
  public elementId: string;
  private hoverTimeout: any;
  private observer?: IntersectionObserver | null;
  /** Stop function returned by Motion's inView() */
  private inViewStop: (() => void) | null = null;
  private readonly ngZone = inject(NgZone);
  /** Removes gesture listeners attached in syncGestureListeners() */
  private gestureCleanups: (() => void)[] = [];
  private attachedGestures = new Set<'hover' | 'tap' | 'focus'>();
  /** Removes a pending window mouseup/touchend listener from an in-progress press */
  private pressEndCleanup: (() => void) | null = null;
  private isChild = false;
  private parentDirective: MotionOneDirective | null = null;
  private initialAnimationPlayed = false;
  private _skipStartStylesApplication = false;
  private staggerDelay: number | undefined = undefined;
  private childrenCount = 0;
  private childIndex = 0;
  private isStaggeredChild = false;
  // Track all setTimeout calls for proper cleanup on destroy
  private activeTimeouts: Set<any> = new Set();

  get scrollProgress() {
    return this.motionService.scrollYProgress();
  }

  private get isRunInViewEnabled(): boolean {
    return this.runInView === 'once' || this.runInView === 'always';
  }

  private get runInViewRepeat(): 'once' | 'always' {
    return this.runInView === 'always' ? 'always' : 'once';
  }

  constructor(
    public el: ElementRef,
    private motionService: MotionOneService,
    private motionAnimation: MotionAnimationService,
    private animationOptions: MotionAnimationOptionsService,
    private staggerService: MotionStaggerService,
    private inViewService: MotionInViewService,
    private timelineService: MotionTimelineService,
    private gestureService: MotionGestureService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.elementId = `motion-${uniqueIdCounter++}`;

    this.parentMotion?.motionChildren.push(this);
    directiveByElement.set(this.el.nativeElement, this);

    if (isPlatformBrowser(this.platformId)) {
      // Only give the element an id if it doesn't already have one
      if (!this.el.nativeElement.id) {
        this.el.nativeElement.setAttribute('id', this.elementId);
      }
      (this.el.nativeElement as any)._motionDirective = this;
      this.motionService.registerMotionElement(this);

      const drag = this.dragHost;
      if (drag) {
        let dragging = false;
        effect(() => {
          const now = drag.dragging();
          if (now === dragging) return;
          dragging = now;
          untracked(() => (now ? this.beginGesture('drag', this.dragState()) : this.endGesture('drag', this.dragState())));
        });
      }
    }
  }

  /** whileDrag without x/y (the drag moves those); a variant name stays a name so it propagates. */
  private dragState(): VariantWithTransition | string {
    if (!this.dragHost || !this.hasKeys(this.whileDrag)) return {};
    const { x, y, ...rest } = resolveVariant(this.whileDrag, this.variants) as Record<string, unknown>;
    if (typeof this.whileDrag === 'string' && x === undefined && y === undefined) return this.whileDrag;
    return rest as VariantWithTransition;
  }

  /** Write styles synchronously and remember them as the next animation's start values. */
  private setInlineStyles(styles: Record<string, any>) {
    if (!styles || Object.keys(styles).length === 0) return;
    applyInlineStyles(this.el.nativeElement, styles);
    this.pendingFrom = { ...(this.pendingFrom || {}), ...styles };
  }

  /** Animate this element, starting from any values it was just reset to. */
  private animateSelf(targetStyles: Record<string, any>, options: any): any {
    let keyframes = targetStyles;
    if (this.pendingFrom) {
      // Starting from a reset: the element was moved back without animating, so
      // the velocity of whatever was interrupted no longer applies. Inheriting it
      // made rapid restarts of a spring compound until it flew off-screen.
      options = { ...options, velocity: 0 };
      keyframes = { ...targetStyles };
      for (const key of Object.keys(targetStyles)) {
        if (key in this.pendingFrom && !Array.isArray(targetStyles[key])) {
          const from = this.pendingFrom[key];
          keyframes[key] = [Array.isArray(from) ? from[0] : from, targetStyles[key]];
        }
      }
      this.pendingFrom = null;
    }
    this.controls = this.motionAnimation.animate(this.el.nativeElement as Target, keyframes, options);
    return this.controls;
  }

  /**
   * setTimeout outside the Angular zone (so it doesn't trigger change detection),
   * tracked so it is cleared on destroy.
   */
  private schedule(fn: () => void, ms: number): any {
    const timeoutId = this.ngZone.runOutsideAngular(() =>
      setTimeout(() => {
        this.activeTimeouts.delete(timeoutId);
        fn();
      }, ms)
    );
    this.activeTimeouts.add(timeoutId);
    return timeoutId;
  }

  private cancelScheduled(timeoutId: any) {
    if (timeoutId === undefined || timeoutId === null) return;
    clearTimeout(timeoutId);
    this.activeTimeouts.delete(timeoutId);
  }

  /** Emit animationComplete back inside the zone, and only if someone is listening. */
  private emitComplete(): void {
    if (this.animationComplete.observed) {
      this.ngZone.run(() => this.animationComplete.emit());
    }
  }

  ngOnInit() {
    // A child is driven by its parent only if the parent hasn't wired up its
    // children yet; children added later (e.g. new @for items) animate themselves.
    this.isChild = !!this.parentMotion && !this.parentMotion.childrenInitialized;

    this.applyInitialStyles();

    if (isPlatformBrowser(this.platformId)) {
      this.syncGestureListeners();

      // runInView is set up in initChildren(), once children are known
      if (!this.isChild && !this.isRunInViewEnabled) {
        this.playAnimation(this.initial, this.animate);
      }

      // Setup inView/whileInView animations
      if (!this.isStaggeredChild &&
          ((this.inView && Object.keys(this.inView).length > 0) ||
           (this.whileInView && Object.keys(this.whileInView).length > 0))) {
        this.setupInViewAnimation();
      }
    }
  }

  ngAfterContentInit() {
    if (!isPlatformBrowser(this.platformId)) return;
    // Wait a tick so children inside nested components / control flow have registered
    this.schedule(() => this.initChildren(), 0);
  }

  /** Wire up direct children and start whatever this directive orchestrates. Idempotent. */
  private initChildren() {
    if (this.childrenInitialized) return;
    this.childrenInitialized = true;
    this.rehomeProjectedChildren();

    const children = this.motionChildren;
    this.childrenCount = children.length;
    children.forEach((child, index) => child.setParent(this, index, children.length));

    if (this.isRunInViewEnabled && !this.isChild) {
      // This element's in-view observer drives its children
      children.forEach(child => (child.isStaggeredChild = true));
      if (this.runInView === 'always' && children.length > 0) {
        this.setupRunInViewObserver();
      } else {
        this.setupMotionOneInView();
      }
      return;
    }

    if (children.length === 0) return;

    if (this.getStaggerValue() === 0) {
      // No stagger: in-view children watch their own visibility
      children.forEach(child => {
        if (child.isRunInViewEnabled) child.setupInViewAnimation();
      });
    } else {
      children.forEach(child => {
        if (child.isRunInViewEnabled) child.isStaggeredChild = true;
      });
    }

    // A nested parent waits for its own parent to play it (see playAsChild)
    if (!this.isChild && !this.isRunInViewEnabled) {
      this.applyStaggerToChildren();
    }
  }

  /**
   * DI registers content projected into a component (`<ng-content>`) with the
   * motionone around the component, not with the motionone the content is
   * rendered inside. Framer Motion uses the rendered tree, so hand each such
   * child to its nearest motionone ancestor in the DOM. Only ancestors inside
   * this element count (content moved elsewhere, e.g. an overlay, stays put).
   */
  private rehomeProjectedChildren() {
    const host = this.el.nativeElement as HTMLElement;
    for (const child of [...this.motionChildren]) {
      const owner = nearestMotionAncestor(child.el.nativeElement, host);
      if (!owner || owner === this) continue;
      this.motionChildren.splice(this.motionChildren.indexOf(child), 1);
      child.parentMotion = owner;
      owner.adoptChild(child);
    }
  }

  /** Take over a child rehomed from an outer motionone (see rehomeProjectedChildren). */
  private adoptChild(child: MotionOneDirective) {
    const list = this.motionChildren;
    // Keep DOM order, which is the stagger order
    const at = list.findIndex(c =>
      !!(child.el.nativeElement.compareDocumentPosition(c.el.nativeElement) & Node.DOCUMENT_POSITION_FOLLOWING));
    list.splice(at === -1 ? list.length : at, 0, child);
    if (this.childrenInitialized) {
      // Too late to be orchestrated: play like any child added after init
      child.isChild = false;
      if (child.isRunInViewEnabled) child.setupInViewAnimation();
      else child.playAnimation(child.initial, child.animate);
    }
  }

  /** Children this directive plays itself (in-view children play themselves when there's no stagger). */
  private childrenToPlay(): MotionOneDirective[] {
    // An in-view child watches its own visibility unless this parent drives it
    // (isStaggeredChild), in which case it's played here like any other child
    return this.getStaggerValue() === 0
      ? this.motionChildren.filter(child => !child.isRunInViewEnabled || child.isStaggeredChild)
      : this.motionChildren;
  }

  /** Called by the parent when it's this child's turn in the stagger. */
  private playAsChild() {
    // The parent's timer already applied the stagger slot; the child's own
    // transition.delay (if any) is added on top of it rather than discarded
    this.staggerDelay = undefined;
    try {
      if (this.motionChildren.length > 0) {
        this.initChildren();
        this.applyStaggerToChildren();
      } else {
        this.playAnimation(this.initial, this.animate);
      }
    } finally {
      this.staggerDelay = undefined;
    }
  }

  setParent(parent: MotionOneDirective, index: number, totalChildren: number) {
    this.parentDirective = parent;
    this.isChild = true;
    this.childIndex = index;
    this.childrenCount = totalChildren;
  }

  public completeResetToInitial() {
    this.forceResetToInitial();
    this.motionChildren.forEach(child => child.completeResetToInitial());
  }

  public forceResetToInitial() {
    this.cancelForReset();

    const initialVariant = this.getVariant(this.initial);
    const initialStyles = extractStyleProperties(initialVariant);

    this.el.nativeElement.style.transition = 'none';
    this.el.nativeElement.style.opacity = '';
    this.el.nativeElement.style.transform = '';
    this.setInlineStyles(initialStyles);
    this.el.nativeElement.offsetHeight;
    this.el.nativeElement.style.transition = '';

    this.initialAnimationPlayed = false;
  }

  public resetToInitialIfParentHasRunInView() {
    this.forceResetToInitial();
  }

  public parentExitViewportReset() {
    this.completeResetToInitial();
  }

  private setupRunInViewObserver() {
    if (!isPlatformBrowser(this.platformId)) return;

    const observer = this.ngZone.runOutsideAngular(() =>
      this.inViewService.createRunInViewObserver(
        this.el.nativeElement,
        () => this.handleViewportEntry(),
        () => this.handleViewportExit()
      )
    );

    if (observer) {
      this.observer = observer;
      this.observer.observe(this.el.nativeElement);
    }
  }

  private handleViewportEntry() {
    if (this.motionChildren.length > 0) {
      this.applyStaggerToChildren();
    } else {
      this.playAnimation(this.initial, this.animate);
    }
  }

  private handleViewportExit() {
    if (this.runInView === 'always') {
      if (this.motionChildren.length > 0) {
        this.motionChildren.forEach((child) => {
          if (child.controls) {
            child.controls.stop();
            child.controls = null;
          }
          child.playAnimation(child.animate, child.initial);
          child.initialAnimationPlayed = false;
        });
      }
    }
  }

  applyStaggerToChildren() {
    const staggerValue = this.getStaggerValue();
    const staggerDirection = this.getStaggerDirection();
    const delayChildren = this.animationOptions.getDelayChildren(
      this.getVariant(this.animate),
      this.transition,
      this.delayChildren
    );
    const parentDelay = (((this.transition as TransitionOptions)?.delay) ?? 0) as number;

    const childDirectives = this.childrenToPlay();
    const childCount = childDirectives.length;
    const when = this.getWhen();

    if (when !== 'afterChildren') {
      this.runSelfAnimation();
    }

    childDirectives.forEach((childDirective, index) => {
      const totalDelay = this.staggerService.calculateChildDelay(index, {
        childCount,
        staggerValue,
        staggerDirection,
        delayChildren,
        parentDelay
      });

      // The timer alone applies the stagger delay. (Previously the same delay was
      // also passed as the animation's own delay, doubling it, and the child's
      // transition input was mutated to clear its delay.)
      this.schedule(() => childDirective.playAsChild(), totalDelay * 1000);
    });

    if (when === 'afterChildren') {
      const totalChildrenDuration = this.staggerService.calculateTotalDuration({
        childCount,
        staggerValue,
        staggerDirection,
        delayChildren,
        parentDelay
      });
      const previous = this.staggerDelay;
      this.staggerDelay = totalChildrenDuration;
      this.runSelfAnimation();
      this.staggerDelay = previous;
    }
  }

  overrideDelay(delay: number) {
    this.staggerDelay = delay;
  }

  runSelfAnimation() {
    const options = this.getAnimationOptions();
    const targetStyles = extractStyleProperties(this.getVariant(this.animate));
    const startStyles = extractStyleProperties(this.getVariant(this.initial));

    if (!this.isStaggeredChild) {
      this.setInlineStyles(startStyles);
    }

    this.animateSelf(targetStyles, options);

    this.initialAnimationPlayed = true;
  }

  ngOnDestroy() {
    // Clear all pending setTimeout calls to prevent navigation blocking
    this.activeTimeouts.forEach(timeoutId => {
      clearTimeout(timeoutId);
    });
    this.activeTimeouts.clear();

    // Clear hover timeout
    if (this.hoverTimeout) {
      clearTimeout(this.hoverTimeout);
      this.hoverTimeout = null;
    }

    // Remove gesture listeners and any pending press-end listener
    this.gestureCleanups.forEach(cleanup => cleanup());
    this.gestureCleanups = [];
    this.attachedGestures.clear();
    this.pressEndCleanup?.();
    this.pressEndCleanup = null;

    // Clean up gesture state
    this.gestureService.clearElement(this.elementId);

    // Disconnect Motion's inView observer
    this.stopInView();

    // Disconnect intersection observer
    this.inViewService.disconnect(this.observer);
    this.observer = undefined;

    // Stop all animation controls
    if (this.controls) {
      try {
        this.controls.stop();
      } catch (e) {
        // Ignore errors if already stopped
      }
      this.controls = null;
    }

    // Stop all children animation controls
    this.childrenControls.forEach(control => {
      if (control) {
        try {
          control.stop();
        } catch (e) {
          // Ignore errors if already stopped
        }
      }
    });
    this.childrenControls = [];

    directiveByElement.delete(this.el.nativeElement);

    // Detach from parent; children clean up in their own ngOnDestroy
    if (this.parentMotion) {
      const i = this.parentMotion.motionChildren.indexOf(this);
      if (i !== -1) this.parentMotion.motionChildren.splice(i, 1);
    }

    // Unregister from motion service
    this.motionService.unregisterMotionElement(this);

    // Skip exit animation on destroy to prevent blocking
    // Exit animations should be handled by Angular's built-in animation system
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['animate'] && changes['animate'].previousValue !== undefined) {
      const oldState = changes['animate'].previousValue;
      let newState = changes['animate'].currentValue;

      if (typeof newState === 'object') {
        this.playAnimation(oldState, newState);
      } else if (typeof newState === 'string' && this.variants?.[newState]) {
        newState = this.variants[newState];
        this.playAnimation(oldState, newState);
      }
    }

    if (changes['transition'] && !changes['transition'].firstChange) {
      this.playAnimation(this.initial, this.animate);
    }

    if ((changes['whileHover'] || changes['whileTap'] || changes['whileFocus']) &&
        isPlatformBrowser(this.platformId) && this.gestureListenersReady) {
      this.syncGestureListeners();
    }
  }

  private gestureListenersReady = false;

  /**
   * Attach only the gesture listeners this element actually uses, outside the
   * Angular zone. Previously every directive bound six host listeners, each of
   * which triggered app-wide change detection, and touchstart was non-passive.
   */
  private syncGestureListeners() {
    this.gestureListenersReady = true;
    const el: HTMLElement = this.el.nativeElement;
    const listen = (type: string, handler: (e: any) => void, options?: AddEventListenerOptions) => {
      this.ngZone.runOutsideAngular(() => el.addEventListener(type, handler, options));
      this.gestureCleanups.push(() => el.removeEventListener(type, handler, options));
    };

    if (!this.attachedGestures.has('hover') && this.hasKeys(this.whileHover)) {
      this.attachedGestures.add('hover');
      listen('mouseenter', () => this.onMouseEnter());
      listen('mouseleave', () => this.onMouseLeave());
    }
    if (!this.attachedGestures.has('tap') && this.hasKeys(this.whileTap)) {
      this.attachedGestures.add('tap');
      listen('mousedown', (e: Event) => this.onPress(e));
      listen('touchstart', (e: Event) => this.onPress(e), { passive: true });
    }
    if (!this.attachedGestures.has('focus') && this.hasKeys(this.whileFocus)) {
      this.attachedGestures.add('focus');
      listen('focus', () => this.onFocus());
      listen('blur', () => this.onBlur());
    }
  }

  private hasKeys(value: unknown): boolean {
    if (typeof value === 'string') return value.length > 0;
    return !!value && typeof value === 'object' && Object.keys(value).length > 0;
  }

  /** Where this element rests when a gesture ends: its animate state, else its initial one. */
  private restingState(): VariantWithTransition | string {
    return this.hasKeys(this.animate) ? this.animate : this.initial;
  }

  /** Values from before any gesture changed them, for keys the resting state doesn't set. */
  private gestureBase: Record<string, unknown> = {};

  /** Remember what a gesture is about to change, if nothing else says where it rests. */
  private captureGestureBase(gesture: VariantWithTransition | string) {
    if (!isPlatformBrowser(this.platformId)) return;
    const rest = resolveVariant(this.restingState(), this.variants);
    const style = getComputedStyle(this.el.nativeElement);
    for (const key of Object.keys(extractStyleProperties(resolveVariant(gesture, this.variants)))) {
      if (key in rest || key in this.gestureBase || key in NEUTRAL_TRANSFORMS) continue;
      this.gestureBase[key] = style.getPropertyValue(key.replace(/[A-Z]/g, c => '-' + c.toLowerCase())) || (style as unknown as Record<string, string>)[key];
    }
  }

  /**
   * Where to go when a gesture ends: the resting state, plus (as in Framer
   * Motion) neutral transforms and the earlier values of any other style the
   * gesture changed. Without this, an element with only whileHover stayed in
   * its hover state.
   */
  private restTarget(gesture: VariantWithTransition | string): VariantWithTransition | string {
    const target = this.restTargetAll(gesture);
    if (!this.dragHost) return target;
    // motionDrag owns x/y: returning them to rest would pull the element back from where it was dropped
    const { x, y, ...rest } = resolveVariant(target, this.variants) as Record<string, unknown>;
    return rest as VariantWithTransition;
  }

  private restTargetAll(gesture: VariantWithTransition | string): VariantWithTransition | string {
    const rest = this.restingState();
    const resolved = resolveVariant(rest, this.variants);
    const missing = Object.keys(extractStyleProperties(resolveVariant(gesture, this.variants))).filter(k => !(k in resolved));
    if (!missing.length) return rest;
    const out: VariantWithTransition = { ...resolved };
    for (const key of missing) {
      const value = key in NEUTRAL_TRANSFORMS ? NEUTRAL_TRANSFORMS[key] : this.gestureBase[key];
      if (value !== undefined && value !== '') (out as Record<string, unknown>)[key] = value;
    }
    return out;
  }

  /** Gestures in progress on this element. */
  private readonly activeGestures = new Set<Gesture>();

  /** The gesture that shows: drag over tap over focus over hover, as in Framer Motion. */
  private topGesture(): { type: Gesture; value: VariantWithTransition | string } | undefined {
    const order: [Gesture, VariantWithTransition | string][] = [
      ['drag', this.dragState()], ['tap', this.whileTap], ['focus', this.whileFocus], ['hover', this.whileHover],
    ];
    const top = order.find(([type, value]) => this.activeGestures.has(type) && this.hasKeys(value));
    return top && { type: top[0], value: top[1] };
  }

  private asVariant(v: VariantWithTransition | string): VariantWithTransition {
    return resolveVariant(v, this.variants);
  }

  /** Start a gesture; it only shows if no stronger gesture is on. */
  private beginGesture(type: Gesture, value: VariantWithTransition | string) {
    this.activeGestures.add(type);
    if (this.topGesture()?.type !== type) return;
    this.captureGestureBase(value);
    this.playAnimationToTarget(value, type);
    this.propagateGesture(value, true);
  }

  /** End a gesture: fall back to one still on (hover under a released tap), else to rest. */
  private endGesture(type: Gesture, value: VariantWithTransition | string) {
    const wasTop = this.topGesture()?.type === type;
    this.activeGestures.delete(type);
    if (!wasTop) return;
    const next = this.topGesture();
    if (!next) {
      this.playAnimationToTarget(this.restTarget(value));
      this.propagateGesture(value, false);
      return;
    }
    this.playAnimationToTarget({ ...this.asVariant(this.restTarget(value)), ...this.asVariant(next.value) }, next.type);
    if (typeof next.value === 'string') this.propagateGesture(next.value, true, value);
    else this.propagateGesture(value, false);
  }

  /** A pending staggered start from a parent's gesture, cancelled if the gesture ends first. */
  private gestureTimer: any;

  /**
   * Pass a gesture's variant name down the tree (Framer Motion's variant
   * propagation): while the parent is hovered, tapped or focused, every
   * descendant with a variant of that name animates to it, then returns to
   * where it rests. The parent's variant transition can stagger them
   * (staggerChildren, delayChildren, staggerDirection).
   */
  private propagateGesture(label: VariantWithTransition | string, active: boolean, ended?: VariantWithTransition | string) {
    if (typeof label !== 'string' || !label) return;
    const transition = (resolveVariant(label, this.variants)?.transition ?? {}) as Record<string, number>;
    // Stagger only on the way in, not when falling back from another gesture
    const each = active && !ended ? transition['staggerChildren'] ?? 0 : 0;
    const first = active && !ended ? transition['delayChildren'] ?? 0 : 0;
    const children = this.motionChildren;
    const reversed = (transition['staggerDirection'] ?? 1) < 0;
    children.forEach((child, i) => {
      const slot = reversed ? children.length - 1 - i : i;
      const run = () => {
        child.gestureTimer = undefined;
        const endedHere = typeof ended === 'string' && !!child.variants?.[ended];
        if (child.variants?.[label]) {
          if (active) child.captureGestureBase(label);
          if (!active) child.playAnimationToTarget(child.restTarget(label));
          // Falling back to this gesture from another: undo what that one changed too
          else if (endedHere) child.playAnimationToTarget({ ...child.asVariant(child.restTarget(ended!)), ...child.getVariant(label) });
          else child.playAnimationToTarget(label);
        } else if (active && endedHere) {
          child.playAnimationToTarget(child.restTarget(ended!));
        }
        child.propagateGesture(label, active, ended);
      };
      child.cancelScheduled(child.gestureTimer);
      child.gestureTimer = undefined;
      const delay = first + slot * each;
      if (delay > 0) child.gestureTimer = child.schedule(run, delay * 1000);
      else run();
    });
  }

  /**
   * Cancel running animations before writing reset styles. Motion's stop()
   * commits the current value on the next frame, which overwrote the reset
   * (an element leaving the view mid-animation froze half-way); cancel() doesn't.
   */
  private cancelForReset() {
    const cancel = (c: any) => {
      if (!c) return;
      try {
        typeof c.cancel === 'function' ? c.cancel() : c.stop();
      } catch {
        // already finished
      }
    };
    cancel(this.controls);
    this.controls = null;
    this.childrenControls.forEach(cancel);
    this.childrenControls = [];
  }

  private stopInView() {
    if (this.inViewStop) {
      this.inViewStop();
      this.inViewStop = null;
    }
  }

  /** Reset elements to their initial styles with a single forced reflow for the whole batch. */
  private resetToInitialStylesBatch(directives: MotionOneDirective[]) {
    const elements: HTMLElement[] = [];
    directives.forEach(directive => {
      directive.cancelForReset();
      const styles = extractStyleProperties(directive.getVariant(directive.initial));
      if (Object.keys(styles).length === 0) return;
      const el: HTMLElement = directive.el.nativeElement;
      el.style.transition = 'none';
      directive.setInlineStyles(styles);
      elements.push(el);
    });
    if (elements.length === 0) return;
    void elements[0].offsetHeight; // one reflow for all writes above
    elements.forEach(el => (el.style.transition = ''));
  }

  onMouseEnter() {
    if (this.hasKeys(this.whileHover)) {
      clearTimeout(this.hoverTimeout);

      // Check if we should allow this gesture (prevents aggressive rapid triggers)
      if (!this.gestureService.shouldAllowGesture(this.elementId, 'hover')) {
        return;
      }

      // Cancel any ongoing gesture animation state tracking
      this.gestureService.cancelGesture(this.elementId);

      // Don't stop the animation - Motion One will automatically interrupt it
      // and animate from the current position when we start a new animation
      // This creates smooth transitions even during rapid hovers

      // Animate to whileHover from current position
      // Motion One will automatically use current animated values as start
      this.beginGesture('hover', this.whileHover);
    }
  }

  onMouseLeave() {
    if (this.hasKeys(this.whileHover)) {
      clearTimeout(this.hoverTimeout);

      // Cancel the hover gesture state tracking
      this.gestureService.cancelGesture(this.elementId);

      // Animate back to initial/animate state from current position
      // Note: hoverTimeout is tracked separately and cleared in ngOnDestroy
      this.hoverTimeout = this.ngZone.runOutsideAngular(() => setTimeout(() => {
        this.endGesture('hover', this.whileHover);
      }, 100));
    }
  }

  onPress(event: Event) {
    if (this.hasKeys(this.whileTap)) {
      // Check if we should allow this gesture (prevents aggressive rapid triggers)
      if (!this.gestureService.shouldAllowGesture(this.elementId, 'tap')) {
        return;
      }

      // Cancel gesture state tracking
      this.gestureService.cancelGesture(this.elementId);

      // Animate to whileTap from current position
      this.beginGesture('tap', this.whileTap);

      if (isPlatformBrowser(this.platformId)) {
        const endEvent = event.type === 'mousedown' ? 'mouseup' : 'touchend';
        this.pressEndCleanup?.();
        const endListener = () => {
          this.pressEndCleanup = null;
          // Cancel the tap gesture state
          this.gestureService.cancelGesture(this.elementId);

          // Animate back from current position
          this.endGesture('tap', this.whileTap);
          window.removeEventListener(endEvent, endListener);
        };
        this.ngZone.runOutsideAngular(() => window.addEventListener(endEvent, endListener));
        this.pressEndCleanup = () => window.removeEventListener(endEvent, endListener);
      }
    }
  }

  onFocus() {
    if (this.hasKeys(this.whileFocus)) {
      // Check if we should allow this gesture (prevents aggressive rapid triggers)
      if (!this.gestureService.shouldAllowGesture(this.elementId, 'focus')) {
        return;
      }

      // Cancel gesture state tracking
      this.gestureService.cancelGesture(this.elementId);

      // Animate to whileFocus from current position
      this.beginGesture('focus', this.whileFocus);
    }
  }

  onBlur() {
    if (this.hasKeys(this.whileFocus)) {
      // Cancel the focus gesture state
      this.gestureService.cancelGesture(this.elementId);

      // Animate back from current position
      this.endGesture('focus', this.whileFocus);
    }
  }

  applyInitialValues() {
    this.setInlineStyles(extractStyleProperties(this.getVariant(this.initial)));
  }

  private applyInitialStyles() {
    const styles = extractStyleProperties(this.getVariant(this.initial));

    if (styles && Object.keys(styles).length > 0) {
      if (this.isRunInViewEnabled && isPlatformBrowser(this.platformId)) {
        this.el.nativeElement.style.transition = 'none';
        this.setInlineStyles(styles);
        this.el.nativeElement.offsetHeight;
        this.el.nativeElement.style.transition = '';
      } else {
        this.setInlineStyles(styles);
      }
    }
  }

  private applyAnimateStyles() {
    this.setInlineStyles(extractStyleProperties(this.getVariant(this.animate)));
  }

  public extractStyleProperties(variant: VariantWithTransition): Record<string, any> {
    return extractStyleProperties(variant);
  }

  private getAnimationOptions(targetState?: VariantWithTransition): AnimationOptions {
    return this.animationOptions.getAnimationOptions({
      targetState,
      animateState: this.getVariant(this.animate),
      staggerDelay: this.staggerDelay,
      transition: this.transition,
      delay: this.delay,
      easing: this.easing,
      duration: this.duration,
      repeat: this.repeat,
      onComplete: () => this.emitComplete()
    });
  }

  private getStaggerValue(): number {
    return this.animationOptions.getStaggerValue(
      this.getVariant(this.animate),
      this.transition,
      this.staggerChildren
    );
  }

  private getStaggerDirection(): number {
    return this.animationOptions.getStaggerDirection(
      this.getVariant(this.animate),
      this.transition,
      this.staggerDirection
    );
  }

  private getWhen(): 'beforeChildren' | 'afterChildren' | 'together' {
    return this.animationOptions.getWhen(
      this.getVariant(this.animate),
      this.transition
    );
  }

  /**
   * Play animation TO a target state from current position
   * Motion One will automatically use current animated values as the start
   */
  private playAnimationToTarget(
    targetState: VariantWithTransition | string,
    gestureType?: Gesture
  ) {
    if (!targetState || !isPlatformBrowser(this.platformId)) return;

    const resolvedTargetState = resolveVariant(targetState, this.variants);

    if (resolvedTargetState.at !== undefined) {
      this.schedule(() => {
        this.animateToTarget(resolvedTargetState, gestureType);
      }, resolvedTargetState.at * 1000);
      return;
    }

    this.animateToTarget(resolvedTargetState, gestureType);
  }

  /**
   * Original playAnimation method - still used for initial animations and explicit start→end
   */
  private playAnimation(
    startState: VariantWithTransition | string,
    targetState: VariantWithTransition | string,
    gestureType?: Gesture
  ) {
    if (!targetState || !isPlatformBrowser(this.platformId)) return;

    const resolvedStartState = resolveVariant(startState || this.initial, this.variants);
    const resolvedTargetState = resolveVariant(targetState || this.animate, this.variants);

    if (resolvedTargetState.at !== undefined) {
      this.schedule(() => {
        this.continueAnimation(resolvedTargetState, false, gestureType);
      }, resolvedTargetState.at * 1000);
      return;
    }

    this.continueAnimation(resolvedTargetState, false, gestureType);
  }

  /**
   * Animate to target from current position without explicit start state
   * Motion One automatically interrupts any conflicting animations and preserves velocity
   */
  private animateToTarget(
    resolvedTargetState: VariantWithTransition,
    gestureType?: Gesture
  ) {
    // Timeline takes precedence
    if (this.timeline && this.timeline.length > 0) {
      this.runTimeline(resolvedTargetState);
      return;
    }

    // Per-property transition map
    const t: any = resolvedTargetState.transition;
    if (this.timelineService.isPerPropertyTransition(t)) {
      this.runPerPropertyAnimations(resolvedTargetState);
      return;
    }

    // Get animation options
    const options = this.getAnimationOptions(resolvedTargetState);
    const targetStyles = extractStyleProperties(resolvedTargetState);

    // Motion One automatically interrupts conflicting animations
    // By passing individual transform properties (rotate, scale, x, y),
    // Motion One can smoothly interpolate and preserve spring velocity
    this.animateSelf(targetStyles, options);

    // Register gesture animation if this is a gesture
    if (gestureType) {
      this.gestureService.startGesture(
        this.elementId,
        gestureType,
        typeof resolvedTargetState === 'string' ? resolvedTargetState : 'custom',
        this.controls
      );
    }
  }

  private continueAnimation(
    resolvedTargetState: VariantWithTransition,
    isInitialAnimation: boolean,
    gestureType?: Gesture
  ) {
    // Timeline takes precedence
    if (this.timeline && this.timeline.length > 0) {
      this.runTimeline(resolvedTargetState);
      return;
    }

    // Per-property transition map
    const t: any = resolvedTargetState.transition;
    if (this.timelineService.isPerPropertyTransition(t)) {
      this.runPerPropertyAnimations(resolvedTargetState);
      return;
    }

    // Check for stagger on initial animation
    if (isInitialAnimation && !this.initialAnimationPlayed) {
      const staggerValue = this.getStaggerValue();
      if (staggerValue > 0 && this.motionChildren.length > 0) {
        const when = this.getWhen();
        if (when !== 'afterChildren') {
          this.runSelfAnimation();
        }
        return;
      }
    }

    // Normal animation
    const options = this.getAnimationOptions(resolvedTargetState);
    const targetStyles = extractStyleProperties(resolvedTargetState);

    this.animateSelf(targetStyles, options);

    // Register gesture animation if this is a gesture
    if (gestureType) {
      this.gestureService.startGesture(
        this.elementId,
        gestureType,
        typeof resolvedTargetState === 'string' ? resolvedTargetState : 'custom',
        this.controls
      );
    }

    if (isInitialAnimation) {
      this.initialAnimationPlayed = true;
    }

    // Note: plain (non-motionone) DOM children are not animated. They used to be
    // animated to the parent's target styles too, which compounded transforms
    // (a parent moving to x: 100 moved its children 200px).
  }

  private runPerPropertyAnimations(resolvedTargetState: VariantWithTransition) {
    const baseDelay = this.staggerDelay !== undefined && this.staggerDelay >= 0
      ? this.staggerDelay
      : (((resolvedTargetState.transition as TransitionOptions)?.delay) ?? this.delay);

    const result = this.timelineService.runPerPropertyAnimations(
      this.el.nativeElement,
      resolvedTargetState,
      baseDelay,
      this.duration,
      this.easing,
      this.repeat,
      () => this.emitComplete()
    );

    this.childrenControls = result.controls;
  }

  private runTimeline(resolvedTargetState: VariantWithTransition) {
    const baseDelay = this.staggerDelay !== undefined && this.staggerDelay >= 0
      ? this.staggerDelay
      : (((resolvedTargetState.transition as TransitionOptions)?.delay) ?? this.delay);

    const result = this.timelineService.runTimeline(
      this.el.nativeElement,
      this.timeline!,
      resolvedTargetState,
      baseDelay,
      this.duration,
      this.easing,
      this.repeat,
      () => this.emitComplete()
    );

    this.childrenControls = result.controls;
  }

  private setupInViewAnimation() {
    if (!isPlatformBrowser(this.platformId)) return;

    try {
      if (this.isRunInViewEnabled) {
        this.setupMotionOneInView();
      } else {
        const hasWhileInView = this.whileInView && Object.keys(this.whileInView).length > 0;
        const hasInView = this.inView && Object.keys(this.inView).length > 0;

        if (hasWhileInView) {
          this.setupWhileInViewAnimation();
        } else if (hasInView) {
          this.stopInView();
          this.inViewStop = this.motionAnimation.inView(
            this.el.nativeElement,
            () => this.runInViewAnimation(),
            { margin: this.offset, amount: 'some' }
          );
        }
      }
    } catch (error) {
      console.error('[ngx-motion] Error setting up inView observer:', error);
    }
  }

  runInViewAnimation() {
    if (this.inView && Object.keys(this.inView).length > 0) {
      this.playAnimation(this.initial, this.inView);
    } else if (this.whileInView && Object.keys(this.whileInView).length > 0) {
      this.playAnimation(this.initial, this.whileInView);
    }
  }

  private setupWhileInViewAnimation() {
    this.stopInView();
    this.inViewStop = this.motionAnimation.inView(
      this.el.nativeElement,
      () => this.playAnimation(this.initial, this.whileInView),
      { margin: this.offset, amount: 'some' }
    );
  }

  private setupMotionOneInView() {
    const margin = this.offset || MOTION_DEFAULTS.INVIEW_MARGIN;
    // A root in-view element drives its children. So does a nested one that its
    // parent left to watch its own visibility (not a staggered child): without
    // this its children (e.g. split-text letters) never played.
    if (this.motionChildren.length > 0 && (!this.isChild || !this.isStaggeredChild)) {
      if (this.isChild) {
        this.initChildren();
        this.motionChildren.forEach(child => (child.isStaggeredChild = true));
      }
      this.setupStaggerParentInView(margin);
    } else if (!this.isStaggeredChild) {
      this.setupIndividualElementInView(margin);
    }
  }

  /**
   * Motion's inView() calls onStart on enter; returning a function makes it keep
   * observing and call that function on leave. Returning nothing stops observing
   * after the first entry, which is what runInView="once" wants.
   */
  private setupStaggerParentInView(margin: string) {
    this.stopInView();
    this.inViewStop = this.motionAnimation.inView(
      this.el.nativeElement,
      () => {
        const childDirectives = this.motionChildren;
        this.resetToInitialStylesBatch([this, ...childDirectives]);

        let pending: any = null;
        if (childDirectives.length > 0) {
          // Same orchestration as an on-load parent: stagger slots, delayChildren,
          // each child's own delay, and nested children played by their parent.
          // (Previously each child was animated flat, so grandchildren never
          // played and the children's own delays were dropped.)
          pending = this.schedule(() => this.applyStaggerToChildren(), MOTION_DEFAULTS.STAGGER_TIMEOUT);
        }

        if (this.runInViewRepeat === 'always') {
          // Left before the queued play ran: cancel it so it can't play off-screen
          return () => {
            this.cancelScheduled(pending);
            this.resetToInitialStylesBatch([this, ...childDirectives]);
          };
        }
        return undefined;
      },
      { margin, amount: 0.1 }
    );
  }

  private setupIndividualElementInView(margin: string) {
    this.stopInView();
    this.inViewStop = this.motionAnimation.inView(
      this.el.nativeElement,
      () => {
        this.resetToInitialStylesBatch([this]);
        const pending = this.schedule(() => {
          this.playAnimation(this.initial, this.animate);
        }, MOTION_DEFAULTS.STAGGER_TIMEOUT);

        if (this.runInViewRepeat === 'always') {
          // Left before the queued play ran: cancel it so it can't play off-screen
          return () => {
            this.cancelScheduled(pending);
            this.resetToInitialStylesBatch([this]);
          };
        }
        return undefined;
      },
      { margin, amount: 0.1 }
    );
  }

  runInitAnimation() {
    if (!isPlatformBrowser(this.platformId) || !this.initial || !this.animate) return;

    if (this.isChild && this.staggerDelay !== undefined && this.staggerDelay >= 0) {
      if (!this._skipStartStylesApplication) {
        const startStyles = extractStyleProperties(this.getVariant(this.initial));
        const element = this.el.nativeElement;
        element.style.transition = 'none';
        this.setInlineStyles(startStyles);
      } else {
        this._skipStartStylesApplication = false;
      }
      this.el.nativeElement.offsetHeight;

      this.schedule(() => {
        this.el.nativeElement.style.transition = '';
        this.playAnimation(this.initial, this.animate);
      }, 5);

      this.initialAnimationPlayed = true;
    } else {
      this.playAnimation(this.initial, this.animate);
    }
  }

  runExitAnimation(): Promise<void> {
    if (!isPlatformBrowser(this.platformId)) {
      return Promise.resolve();
    }

    if (!this.exit || Object.keys(this.exit).length === 0) {
      return Promise.resolve();
    }

    const exitTransition = (this.getVariant(this.exit).transition as TransitionOptions) ||
                          (this.transition as TransitionOptions) ||
                          {} as TransitionOptions;

    return new Promise<void>((resolve) => {
      const exitOptions: any = {
        duration: (exitTransition.duration ?? this.duration) as number,
        delay: (exitTransition.delay ?? this.exitDelay) as number,
        onComplete: () => {
          this.emitComplete();
          resolve();
        }
      };

      const options: any = this.animationOptions.getAnimationOptions({
        targetState: this.getVariant(this.exit),
        transition: this.transition,
        delay: this.delay,
        easing: this.easing,
        duration: this.duration,
        repeat: this.repeat
      });

      exitOptions.easing = options.easing || options.ease;
      exitOptions.ease = options.ease || options.easing;

      if (this.controls) {
        this.controls.stop();
      }

      this.childrenControls.forEach(control => {
        if (control) control.stop();
      });

      const exitStyles = extractStyleProperties(this.getVariant(this.exit));

      this.animateSelf(exitStyles, exitOptions);

      if (!exitOptions.duration) {
        resolve();
      }
    });
  }

  cancel() {
    if (this.controls) {
      this.controls.stop();
    }

    this.childrenControls.forEach(control => {
      if (control) control.stop();
    });

    this.applyAnimateStyles();
  }

  getDuration(): number {
    if (!isPlatformBrowser(this.platformId)) return 0;

    try {
      const animateTransition = (this.getVariant(this.exit)?.transition as TransitionOptions) ||
                               (this.transition as TransitionOptions) ||
                               {} as TransitionOptions;
      const duration = (animateTransition.duration ?? this.duration) as number;
      const delay = (animateTransition.delay ?? this.delay) as number;
      return (Number(duration) + Number(delay)) * 1000;
    } catch (error) {
      console.error('Error calculating duration:', error);
      return 0;
    }
  }

  getKeyByValue(object: any, key: any) {
    return Object.keys(object).find((k) => object[k] === key);
  }

  public triggerExitAnimation(): Promise<void> {
    return this.runExitAnimation();
  }

  @HostListener('motionExit')
  onMotionExit() {
    this.runExitAnimation();
  }

  public getVariant(variant: VariantWithTransition | string): VariantWithTransition {
    return resolveVariant(variant, this.variants);
  }
}
