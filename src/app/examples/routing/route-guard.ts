import { Injectable, signal } from '@angular/core';
import { CanDeactivateFn } from '@angular/router';

// Kept free of ngx-motion imports: app.routes.ts imports this eagerly, and
// pulling the library in here would put Motion in the first-load bundle.

/** Tab order used to pick the slide direction. */
export const ROUTING_TABS = ['overview', 'activity', 'settings'] as const;

/**
 * 'elements': the page stays put; its elements stagger out, the next page's stagger in.
 * 'page': the page container tilts back under a wipe panel, then the next page is revealed.
 */
export type RouteTransitionMode = 'elements' | 'page';

/** A panel that covers the outgoing page and reveals the incoming one. */
export interface WipePanel {
  cover(): Promise<void>;
  reveal(): void;
}

/** Shared between the guard (which knows where we're going), the example shell and the pages. */
@Injectable({ providedIn: 'root' })
export class RouteTransitionState {
  /** 1 = moving forward through the tabs, -1 = back, 0 = elsewhere. */
  readonly direction = signal(0);
  readonly mode = signal<RouteTransitionMode>('elements');
  /** Registered by the 'page' example shell. */
  wipe: WipePanel | null = null;
}

export interface LeavingPage {
  leave(direction: number): Promise<boolean>;
}

function tabIndex(url: string): number {
  const segment = url.split(/[?#]/)[0].split('/').pop() ?? '';
  return ROUTING_TABS.indexOf(segment as (typeof ROUTING_TABS)[number]);
}

/** Runs the current page's exit animation before navigating away. */
export const animateLeave: CanDeactivateFn<LeavingPage> = (page, _route, current, next) => {
  const from = tabIndex(current.url);
  const to = tabIndex(next.url);
  const direction = from === -1 || to === -1 || from === to ? 0 : Math.sign(to - from);
  return page.leave(direction);
};
