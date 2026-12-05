import {
  Directive,
  Input,
  TemplateRef,
  ViewContainerRef,
  EmbeddedViewRef,
  ElementRef,
  effect,
  signal,
  DestroyRef,
  inject,
  ChangeDetectorRef,
  Renderer2
} from '@angular/core';
import { MotionOneDirective } from './motion-one.directive';

/**
 * Enhanced structural directive for animated presence with proper lifecycle management.
 * Automatically handles enter and exit animations for elements added/removed from DOM.
 * 
 * Supports multiple integration patterns:
 * 
 * Pattern 1 - Direct with motionone directive:
 * ```html
 * <div *motionPresence="show">
 *   <div motionone 
 *        [initial]="{ opacity: 0 }" 
 *        [animate]="{ opacity: 1 }"
 *        [exit]="{ opacity: 0 }">
 *     Content
 *   </div>
 * </div>
 * ```
 * 
 * Pattern 2 - With animation callbacks:
 * ```html
 * <div *motionPresence="show; onEnter: handleEnter; onExit: handleExit">
 *   Content
 * </div>
 * ```
 */
@Directive({
  selector: '[motionPresence]',
  standalone: true
})
export class MotionPresenceDirective {
  private hasView = false;
  private currentView: EmbeddedViewRef<any> | null = null;
  private exitTimeout: any;
  private destroyRef = inject(DestroyRef);

  @Input() motionPresenceOnEnter?: () => void;
  @Input() motionPresenceOnExit?: () => Promise<void>;

  constructor(
    private templateRef: TemplateRef<any>,
    private viewContainer: ViewContainerRef,
    private cdr: ChangeDetectorRef
  ) {
    this.destroyRef.onDestroy(() => {
      if (this.exitTimeout) {
        clearTimeout(this.exitTimeout);
      }
    });
  }

  /** True while exit animations run. Bumped exitId cancels an exit in progress. */
  private exiting = false;
  private exitId = 0;

  @Input() set motionPresence(condition: boolean) {
    if (condition) {
      if (this.exiting) {
        this.cancelExit();
      } else if (!this.hasView) {
        this.enter();
      }
    } else if (this.hasView && !this.exiting) {
      this.exit();
    }
  }

  private enter() {
    // Each motionone in the new view starts its own enter animation, and parents
    // orchestrate their children (stagger). Previously this also replayed every
    // descendant at once on the next tick, which flattened any stagger.
    this.currentView = this.viewContainer.createEmbeddedView(this.templateRef);
    this.hasView = true;
    this.cdr.detectChanges();

    if (this.motionPresenceOnEnter) {
      const view = this.currentView;
      this.exitTimeout = setTimeout(() => {
        this.exitTimeout = null;
        if (this.currentView === view && !this.exiting) this.motionPresenceOnEnter?.();
      }, 0);
    }
  }

  /**
   * Shown again during the exit animation: keep the view and animate back in.
   * Previously the in-flight exit still cleared the view afterwards, so the
   * content disappeared while the condition was true.
   */
  private cancelExit() {
    this.exitId++;
    this.exiting = false;
    this.motionPresenceOnEnter?.();
    // Only the elements that ran an exit animation need to come back
    this.findMotionDirectives(this.currentView)
      .filter(directive => directive.exit && Object.keys(directive.exit).length > 0)
      .forEach(directive => directive.runInitAnimation());
  }

  private async exit() {
    if (!this.hasView || !this.currentView) return;

    const exitId = ++this.exitId;
    this.exiting = true;

    const exitPromises = this.findMotionDirectives(this.currentView)
      .filter(directive => directive.exit && Object.keys(directive.exit).length > 0)
      .map(directive => directive.runExitAnimation());

    if (exitPromises.length > 0) {
      await Promise.all(exitPromises);
    }

    if (this.motionPresenceOnExit && exitId === this.exitId) {
      await this.motionPresenceOnExit();
    }

    // Shown again (or exit restarted) while we were waiting
    if (exitId !== this.exitId || !this.exiting) return;

    this.viewContainer.clear();
    this.hasView = false;
    this.exiting = false;
    this.currentView = null;
  }

  private findMotionDirectives(view: EmbeddedViewRef<any> | null): MotionOneDirective[] {
    if (!view) return [];
    
    const directives: MotionOneDirective[] = [];
    
    view.rootNodes.forEach((node: any) => {
      if (node?._motionDirective) {
        directives.push(node._motionDirective);
      }
      
      // Search children
      if (node?.querySelectorAll) {
        const elements = node.querySelectorAll('[motionone]');
        elements.forEach((el: any) => {
          if (el._motionDirective) {
            directives.push(el._motionDirective);
          }
        });
      }
    });
    
    return directives;
  }
}
