import { DestroyRef, ElementRef, Injector, NgZone, PLATFORM_ID, assertInInjectionContext, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { createScopedAnimate } from 'motion';
import { MotionAnimationService } from '../services/motion-animation.service';
import { withSvgPathContext } from '../utils/svg-path.utils';
import { withoutMovement } from '../config/motion-config';
import { MotionSignal, isMotionSignal } from '../values/motion-signals';

/** What injectAnimate resolves selectors in: an element, an ElementRef, or a function returning one (a viewChild). */
export type AnimateScope = Element | ElementRef<Element> | (() => Element | ElementRef<Element> | null | undefined);

/** The running animation: await it (or `.finished`), or stop, pause, play, complete it. */
export interface AnimationControls extends PromiseLike<void> {
  readonly finished: Promise<unknown>;
  stop(): void;
  cancel(): void;
  complete(): void;
  play(): void;
  pause(): void;
  time: number;
  speed: number;
  readonly duration: number;
}

type Target = string | Element | Element[] | NodeListOf<Element> | ElementRef<Element>;
type Keyframes = Record<string, unknown>;
type Options = Record<string, unknown>;
/** A step of a sequence: [target, keyframes, options?], [signal, to, options?] or a label. */
export type SequenceStep = [Target | MotionSignal<number>, unknown, Options?] | string;

/** A number signal it can animate: a motionSignal or springSignal (springs are moved frame by frame). */
type NumberSignal = MotionSignal<number> & ({ set(v: number): void } | { jump(v: number): void });

export interface ScopedAnimate {
  /** Animate elements (or a CSS selector, looked up inside the scope). */
  (target: Target, keyframes: Keyframes, options?: Options): AnimationControls;
  /** Animate a number signal to a value (or through keyframes). */
  (signal: NumberSignal, to: number | number[], options?: Options): AnimationControls;
  /** Play a sequence: steps run one after another; `at` places a step on the timeline. */
  (sequence: SequenceStep[], options?: Options): AnimationControls;
  /** Stop everything started with this function. */
  stop(): void;
}

export interface InjectAnimateOptions {
  /** Where selectors are looked up. Defaults to the host element of the component or directive. */
  scope?: AnimateScope;
  injector?: Injector;
}

/**
 * Animate from code (Framer Motion's `useAnimate`), for animations a template
 * state doesn't express: after a request, in a sequence, from a service.
 *
 *   private readonly animate = injectAnimate();
 *
 *   async save() {
 *     await this.animate('.card', { scale: 0.95 }, { duration: 0.1 });
 *     await this.animate([
 *       ['.card', { scale: 1 }, { type: 'spring', stiffness: 400 }],
 *       ['.tick', { pathLength: [0, 1], opacity: 1 }, { at: '-0.1' }],
 *       ['li', { opacity: [0, 1], y: [8, 0] }, { delay: stagger(0.05) }],
 *     ]);
 *   }
 *
 * - Selectors are looked up inside the host element (or `scope`), so they
 *   never match another component's elements.
 * - Every animation it started is stopped when the component is destroyed.
 * - Runs outside Angular's change detection; does nothing on the server.
 * - With reduced motion, movement jumps to its end (see provideMotionConfig).
 * - Also animates number signals: `animate(this.count, 100)`.
 *
 * Call it in an injection context (a field or the constructor), or pass `injector`.
 */
export function injectAnimate(options: InjectAnimateOptions = {}): ScopedAnimate {
  if (!options.injector) assertInInjectionContext(injectAnimate);
  const injector = options.injector ?? inject(Injector);
  const motion = injector.get(MotionAnimationService);
  const zone = injector.get(NgZone);
  const browser = isPlatformBrowser(injector.get(PLATFORM_ID));
  const host = injector.get(ElementRef, null);

  const resolve = (s: AnimateScope | undefined): Element | undefined => {
    const v = typeof s === 'function' ? s() : s;
    return v instanceof ElementRef ? v.nativeElement : v ?? undefined;
  };
  // Motion reads scope.current when it looks up selectors
  const scope = {
    get current() { return resolve(options.scope) ?? (host?.nativeElement as Element | undefined); },
    animations: [] as { stop(): void }[],
    // Motion 12.30+ takes createScopedAnimate({ scope }), earlier versions createScopedAnimate(scope).
    // Pointing scope at itself makes one object work as both, so selectors stay inside the host either way.
    get scope() { return scope; },
  };
  const scoped = createScopedAnimate(scope as never) as unknown as (...args: unknown[]) => AnimationControls;
  const running = new Set<AnimationControls>();

  const element = (t: unknown) => (t instanceof ElementRef ? t.nativeElement : t);

  /** One target: elements get SVG path handling and reduced motion; signals get frames. */
  const prepare = (target: unknown, keyframes: unknown, opts: Options | undefined): [unknown, unknown, Options | undefined] => {
    if (isMotionSignal<number>(target)) {
      const sig = target as NumberSignal;
      const write = writer(sig);
      const to = Array.isArray(keyframes) ? keyframes : [sig.get(), keyframes];
      return [to, { ...opts, onUpdate: (v: number) => { write(v); (opts?.['onUpdate'] as ((v: number) => void) | undefined)?.(v); } }, undefined];
    }
    const el = element(target);
    let o = opts;
    if (motion.reducedMotion()) o = withoutMovement(keyframes, o);
    return [el, el instanceof Element ? withSvgPathContext(el, keyframes as Keyframes) : keyframes, o];
  };

  const animate = ((first: unknown, second?: unknown, third?: Options) => {
    if (!browser) return done();
    let controls: AnimationControls;
    if (Array.isArray(first) && first.some(Array.isArray)) {
      // A sequence: prepare each step
      const steps = (first as SequenceStep[]).map(step => {
        if (!Array.isArray(step)) return step;
        const [target, keyframes, opts] = step;
        if (isMotionSignal<number>(target)) {
          // In a sequence a signal is animated as an object whose value writes to it
          const write = writer(target as NumberSignal);
          const proxy = { get v() { return (target as NumberSignal).get(); }, set v(x: number) { write(x); } };
          const to = Array.isArray(keyframes) ? keyframes : [proxy.v, keyframes];
          return opts ? [proxy, { v: to }, opts] : [proxy, { v: to }];
        }
        const [t, k, o] = prepare(target, keyframes, opts);
        return o === undefined ? [t, k] : [t, k, o];
      });
      controls = zone.runOutsideAngular(() => scoped(steps, second));
    } else if (isMotionSignal(first)) {
      const [values, opts] = prepare(first, second, third);
      // Motion's single-value form: animate(from, keyframes, options)
      controls = zone.runOutsideAngular(() => scoped((values as number[])[0], values, opts));
    } else {
      const [t, k, o] = prepare(first, second, third);
      controls = zone.runOutsideAngular(() => scoped(t, k, o));
    }
    running.add(controls);
    controls.finished.then(() => running.delete(controls), () => running.delete(controls));
    return controls;
  }) as ScopedAnimate;

  animate.stop = () => {
    for (const c of running) c.stop();
    running.clear();
  };
  injector.get(DestroyRef).onDestroy(animate.stop);
  return animate;
}

/** Springs are moved frame by frame with jump(), so they don't spring on top. */
function writer(sig: NumberSignal): (v: number) => void {
  return 'jump' in sig ? v => sig.jump(v) : v => (sig as { set(v: number): void }).set(v);
}

/** Finished controls, for the server. */
function done(): AnimationControls {
  const finished = Promise.resolve();
  return {
    finished, time: 0, speed: 1, duration: 0,
    stop() {}, cancel() {}, complete() {}, play() {}, pause() {},
    then: (onFulfilled, onRejected) => finished.then(onFulfilled, onRejected),
  };
}

export { stagger } from 'motion';
