import {
  ChangeDetectorRef, Directive, EmbeddedViewRef, Input, OnChanges, OnDestroy, TemplateRef, ViewContainerRef, inject,
} from '@angular/core';
import { PresenceMode, playExit, popOut, replayEnter, unpop } from '../utils/presence.utils';

export interface MotionKeyContext<T> {
  $implicit: T;
  motionKey: T;
}

interface Leaving<T> { key: T; view: EmbeddedViewRef<MotionKeyContext<T>>; }

/**
 * Swap content with an exit and an enter animation whenever a key changes,
 * like a `key` inside Framer Motion's AnimatePresence. The old content plays
 * its `exit` states and is removed; new content plays its enter animation.
 *
 *   <div *motionKey="step(); mode: 'wait'; let s">
 *     <h2 motionone [initial]="{ opacity: 0, x: 40 }" [animate]="{ opacity: 1, x: 0 }"
 *         [exit]="{ opacity: 0, x: -40 }">Step {{ s }}</h2>
 *   </div>
 *
 * Modes (see PresenceMode): `sync` (default) runs the exit and the enter
 * together, so overlap them in CSS (e.g. both in one grid cell); `wait` enters
 * once the exit has finished; `popLayout` takes the old content out of the
 * layout so the new content takes its place at once.
 *
 * Change the key back while the old content is still leaving (and nothing new
 * has been shown yet, as in `wait`) and it animates back in.
 */
@Directive({ selector: '[motionKey]' })
export class MotionKeyDirective<T = unknown> implements OnChanges, OnDestroy {
  @Input({ required: true }) motionKey!: T;
  @Input() motionKeyMode: PresenceMode = 'sync';

  private readonly template = inject<TemplateRef<MotionKeyContext<T>>>(TemplateRef);
  private readonly container = inject(ViewContainerRef);
  private readonly cdr = inject(ChangeDetectorRef);

  private current: { key: T; view: EmbeddedViewRef<MotionKeyContext<T>> } | null = null;
  private readonly leaving: Leaving<T>[] = [];
  /** `wait`: the key to show once the leaving content is gone. */
  private queued: { key: T } | null = null;
  private destroyed = false;

  static ngTemplateContextGuard<T>(_dir: MotionKeyDirective<T>, ctx: unknown): ctx is MotionKeyContext<T> {
    return true;
  }

  ngOnChanges() {
    const key = this.motionKey;
    if (this.current && Object.is(this.current.key, key)) {
      this.queued = null;
      return;
    }

    // Back to what is still leaving, before anything replaced it: bring it back
    const last = this.leaving.at(-1);
    if (!this.current && last && Object.is(last.key, key)) {
      this.leaving.pop();
      this.queued = null;
      unpop(last.view);
      replayEnter(last.view);
      // A fresh entry: the earlier exit's promise must not remove it later
      this.current = { key: last.key, view: last.view };
      return;
    }

    if (this.current) this.leave(this.current);
    this.current = null;

    if (this.motionKeyMode === 'wait' && this.leaving.length) {
      this.queued = { key };
      return;
    }
    this.show(key);
  }

  private show(key: T) {
    const view = this.container.createEmbeddedView(this.template, { $implicit: key, motionKey: key });
    this.current = { key, view };
    view.detectChanges();
    this.cdr.markForCheck();
  }

  private leave(entry: Leaving<T>) {
    this.leaving.push(entry);
    // Bring its bindings up to date first, so an exit that depends on the new
    // state (e.g. the direction of travel) uses it
    entry.view.detectChanges();
    if (this.motionKeyMode === 'popLayout') popOut(entry.view);
    playExit(entry.view).then(() => {
      const i = this.leaving.indexOf(entry);
      // Brought back meanwhile, or already gone
      if (i < 0 || this.destroyed) return;
      this.leaving.splice(i, 1);
      entry.view.destroy();
      if (this.queued && !this.leaving.length) {
        const { key } = this.queued;
        this.queued = null;
        this.show(key);
      }
    });
  }

  ngOnDestroy() {
    this.destroyed = true;
  }
}
