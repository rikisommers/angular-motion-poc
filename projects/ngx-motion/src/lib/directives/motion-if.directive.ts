import { Directive, Input, TemplateRef, ViewContainerRef, OnDestroy, EmbeddedViewRef, ChangeDetectorRef } from '@angular/core';
import { MotionOneDirective } from './motion-one.directive';

/**
 * Structural directive for animated presence with proper enter/exit lifecycle.
 * Works with the existing motionone directive's animate and exit properties.
 * 
 * Usage:
 * ```html
 * <div *motionIf="isVisible">
 *   <div motionone 
 *        [initial]="{ opacity: 0, scale: 0.8 }" 
 *        [animate]="{ opacity: 1, scale: 1 }"
 *        [exit]="{ opacity: 0, scale: 0.8 }">
 *     Content that animates in and out
 *   </div>
 * </div>
 * ```
 */
@Directive({
  selector: '[motionIf]',
  standalone: true
})
export class MotionIfDirective implements OnDestroy {
  private hasView = false;
  private currentView: EmbeddedViewRef<any> | null = null;
  private motionDirectives: MotionOneDirective[] = [];
  private exitTimeout: any;

  constructor(
    private templateRef: TemplateRef<any>,
    private viewContainer: ViewContainerRef,
    private cdr: ChangeDetectorRef
  ) {}

  /** True while exit animations run and the view is waiting to be removed. */
  private exiting = false;

  @Input() set motionIf(condition: boolean) {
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
  }

  /**
   * Shown again while the exit animation was still running: keep the existing
   * view (previously the pending timeout removed it anyway, so the content
   * vanished while the condition was true) and animate back in.
   */
  private cancelExit() {
    if (this.exitTimeout) {
      clearTimeout(this.exitTimeout);
      this.exitTimeout = null;
    }
    this.exiting = false;
    // Only the elements that ran an exit animation need to come back
    this.motionDirectives
      .filter(directive => directive.exit && Object.keys(directive.exit).length > 0)
      .forEach(directive => directive.runInitAnimation());
  }

  private exit() {
    if (!this.hasView || !this.currentView) return;

    // Look the directives up now: exit can happen before enter's lookup ran
    this.motionDirectives = this.findMotionDirectives(this.currentView);
    const directivesWithExit = this.motionDirectives.filter(
      directive => directive.exit && Object.keys(directive.exit).length > 0
    );

    if (directivesWithExit.length > 0) {
      this.exiting = true;
      directivesWithExit.forEach(directive => directive.runExitAnimation());

      // Remove the view after the longest exit animation
      const maxDuration = Math.max(
        ...directivesWithExit.map(d => d.getDuration()),
        300
      );

      if (this.exitTimeout) {
        clearTimeout(this.exitTimeout);
      }
      this.exitTimeout = setTimeout(() => {
        this.exitTimeout = null;
        this.clearView();
      }, maxDuration);
    } else {
      // No exit animation, remove immediately
      this.clearView();
    }
  }

  private clearView() {
    if (this.hasView) {
      this.viewContainer.clear();
      this.hasView = false;
      this.exiting = false;
      this.currentView = null;
      this.motionDirectives = [];
    }
  }

  private findMotionDirectives(view: EmbeddedViewRef<any> | null): MotionOneDirective[] {
    if (!view) return [];
    
    const directives: MotionOneDirective[] = [];
    
    view.rootNodes.forEach((node: any) => {
      // Check if root node has motion directive
      if (node?._motionDirective) {
        directives.push(node._motionDirective);
      }
      
      // Search children recursively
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

  ngOnDestroy() {
    if (this.exitTimeout) {
      clearTimeout(this.exitTimeout);
    }
    this.clearView();
  }
} 