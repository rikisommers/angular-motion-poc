/**
 * Examples in the order of the grid on /examples. The example frame uses this
 * for prev/next navigation, so keep it in the same order as the grid.
 */
export const EXAMPLES: ReadonlyArray<{ path: string; title: string }> = [
  { path: '/examples/showcase', title: 'Showcase' },
  { path: '/examples/routing', title: 'Route Transitions: Elements' },
  { path: '/examples/routing-page', title: 'Route Transitions: Page' },
  { path: '/examples/scroll', title: 'Scroll-Linked' },
  { path: '/examples/pointer', title: 'Pointer' },
  { path: '/examples/drag', title: 'Drag' },
  { path: '/examples/gestures', title: 'Pan & Swipe' },
  { path: '/examples/reorder', title: 'Reorder' },
  { path: '/examples/layout', title: 'Layout' },
  { path: '/examples/values', title: 'Motion Values' },
  { path: '/examples/draw', title: 'Line Drawing' },
  { path: '/examples/animate-code', title: 'Animate from Code' },
  { path: '/examples/basic', title: 'Basic Animation' },
  { path: '/examples/hover', title: 'Hover Effects' },
  { path: '/examples/text-animation', title: 'Text Animation' },
  { path: '/examples/variants', title: 'Variants' },
  { path: '/examples/easings', title: 'Easings' },
  { path: '/examples/timeline', title: 'Timeline' },
  { path: '/examples/whileinview', title: 'WhileInView' },
  { path: '/examples/stagger', title: 'Stagger Children' },
  { path: '/examples/repeat', title: 'Repeat' },
  { path: '/examples/focus-tap', title: 'Focus & Tap' },
  { path: '/examples/delay', title: 'Delay' },
  { path: '/examples/spring', title: 'Springs' },
  { path: '/examples/presence', title: 'Exit Animations' },
  { path: '/examples/presence-modes', title: 'Presence Modes' },
  { path: '/examples/dynamic-list', title: 'Dynamic List' },
  { path: '/examples/in-view', title: 'Run In View' },
];

/** Previous and next example around the one at `url` (wrapping at both ends). */
export function neighbours(url: string) {
  const path = url.split(/[?#]/)[0];
  const i = EXAMPLES.findIndex(e => path === e.path || path.startsWith(e.path + '/'));
  if (i === -1) return { prev: undefined, next: undefined };
  const n = EXAMPLES.length;
  return { prev: EXAMPLES[(i - 1 + n) % n], next: EXAMPLES[(i + 1) % n] };
}
