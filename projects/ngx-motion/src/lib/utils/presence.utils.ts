import { EmbeddedViewRef } from '@angular/core';
import type { MotionOneDirective } from '../directives/motion-one.directive';

/**
 * How *motionKey, *motionIf and *motionPresence handle an element that is leaving.
 *
 * - `sync` (default): the old content exits while the new content enters.
 * - `wait`: the new content enters only once the old content has finished
 *   exiting (*motionKey only; with a boolean there is nothing to wait for).
 * - `popLayout`: the leaving element is taken out of the layout (absolutely
 *   positioned where it was), so the content after it moves up straight away;
 *   give those elements `motionLayout` and they glide. Its parent needs
 *   `position: relative` (or any position other than static).
 */
export type PresenceMode = 'sync' | 'wait' | 'popLayout';

/** The motionone directives in a view (root elements and their descendants). */
export function motionDirectivesIn(view: EmbeddedViewRef<unknown> | null): MotionOneDirective[] {
  if (!view) return [];
  const found: MotionOneDirective[] = [];
  for (const node of view.rootNodes as any[]) {
    if (node?._motionDirective) found.push(node._motionDirective);
    node?.querySelectorAll?.('[motionone]').forEach((el: any) => {
      if (el._motionDirective) found.push(el._motionDirective);
    });
  }
  return found;
}

const hasExit = (d: MotionOneDirective) =>
  typeof d.exit === 'string' ? d.exit.length > 0 : !!d.exit && Object.keys(d.exit).length > 0;

/** The motionone directives in a view that have an exit state. */
export function exitingDirectivesIn(view: EmbeddedViewRef<unknown> | null): MotionOneDirective[] {
  return motionDirectivesIn(view).filter(hasExit);
}

/** Run every exit animation in the view; resolves when all have finished. */
export function playExit(view: EmbeddedViewRef<unknown> | null): Promise<void> {
  return Promise.all(exitingDirectivesIn(view).map(d => d.runExitAnimation())).then(() => undefined);
}

/** Shown again mid-exit: animate the elements that were exiting back in. */
export function replayEnter(view: EmbeddedViewRef<unknown> | null) {
  exitingDirectivesIn(view).forEach(d => d.runInitAnimation());
}

const POPPED = '_motionPopped';
const POP_KEYS = ['position', 'top', 'left', 'width', 'height', 'margin', 'boxSizing', 'pointerEvents'] as const;

/**
 * Take the view's elements out of the layout where they are (popLayout): the
 * content after them reflows at once while they animate out on top. They stop
 * taking clicks while they leave.
 */
export function popOut(view: EmbeddedViewRef<unknown> | null) {
  if (!view) return;
  const elements = (view.rootNodes as Node[]).filter((n): n is HTMLElement => n instanceof HTMLElement && !(n as any)[POPPED]);
  // Measure them all before moving any, so one doesn't shift the next
  const boxes = elements.map(el => ({ top: el.offsetTop, left: el.offsetLeft, width: el.offsetWidth, height: el.offsetHeight }));
  elements.forEach((el, i) => {
    const style = el.style as unknown as Record<string, string>;
    (el as any)[POPPED] = Object.fromEntries(POP_KEYS.map(k => [k, style[k]]));
    const b = boxes[i];
    Object.assign(el.style, {
      position: 'absolute', top: `${b.top}px`, left: `${b.left}px`, width: `${b.width}px`, height: `${b.height}px`,
      margin: '0', boxSizing: 'border-box', pointerEvents: 'none',
    });
  });
}

/** Put popped elements back into the layout (shown again mid-exit). */
export function unpop(view: EmbeddedViewRef<unknown> | null) {
  if (!view) return;
  for (const node of view.rootNodes as any[]) {
    const saved = node?.[POPPED];
    if (!saved) continue;
    Object.assign(node.style, saved);
    delete node[POPPED];
  }
}
