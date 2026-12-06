import { ChangeDetectionStrategy, Component } from '@angular/core';

type Support = 'yes' | 'partial' | 'no';
interface Row { feature: string; support: Support; css: string; adds: string; }

/** "CSS or ngx-motion?": what plain CSS covers today and what the library adds on top. */
@Component({
  selector: 'docs-css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'contents' },
  template: `
    <article class="flex flex-col gap-16" id="css">
      <h2 class="text-2xl font-bold text-gray-100">CSS or ngx-motion?</h2>
      <p class="text-sm text-gray-400">
        A lot of animation is plain CSS now, and where CSS is enough it is the better choice: no JavaScript, and it runs off the main thread.
        ngx-motion is for what CSS can't do: physics, the pointer's position and speed, smooth interruption, removing elements after they
        animate out, and layout animations on a page that stays interactive. Browser support is as of mid-2026.
      </p>
      <div class="overflow-x-auto rounded-xl border border-gray-800">
        <table class="w-full text-sm text-left border-collapse min-w-[720px]">
          <thead class="text-xs text-gray-400 uppercase bg-[#141414]">
            <tr><th class="px-16 py-12 font-medium">Feature</th><th class="px-16 py-12 font-medium">Plain CSS</th><th class="px-16 py-12 font-medium">What ngx-motion adds</th></tr>
          </thead>
          <tbody>
            @for (r of rows; track r.feature) {
              <tr class="border-t border-gray-800 align-top">
                <th scope="row" class="px-16 py-12 font-medium text-gray-100 whitespace-nowrap">{{ r.feature }}</th>
                <td class="px-16 py-12 text-gray-400">
                  <span class="inline-block mr-8 px-8 rounded-full text-xs font-medium" [class]="badge[r.support]">{{ label[r.support] }}</span>{{ r.css }}
                </td>
                <td class="px-16 py-12 text-gray-300">{{ r.adds }}</td>
              </tr>
            }
          </tbody>
        </table>
      </div>
      <p class="text-sm text-gray-400">
        <strong class="text-gray-200">Use CSS for</strong> hover and focus styling, simple enter animations, looping decorations and fixed-length transitions.
        <strong class="text-gray-200">Use ngx-motion for</strong> gestures and pointer effects, interruptible springs, exits from &#64;if and &#64;for,
        scroll triggers, and layout animations inside a page. For full-page route changes, View Transitions are often the better tool
        (the Route Transitions examples use them).
      </p>
    </article>
  `,
})
export class DocsCssComponent {
  readonly label: Record<Support, string> = { yes: 'Yes', partial: 'Partly', no: 'No' };
  readonly badge: Record<Support, string> = {
    yes: 'bg-green-500/15 text-green-300', partial: 'bg-yellow-500/15 text-yellow-200', no: 'bg-red-500/15 text-red-300',
  };
  readonly rows: Row[] = [
    { feature: 'Transitions and keyframes', support: 'yes', css: 'transition, @keyframes, separate translate / scale / rotate.', adds: 'Plain objects in the template, values that can change at runtime (signals).' },
    { feature: 'Easing and springs', support: 'partial', css: 'linear() can draw a spring-shaped curve, but it has a fixed duration and no physics.', adds: 'Real springs: an interrupted spring carries its speed into the next one.' },
    { feature: 'Interrupting', support: 'partial', css: 'Transitions re-aim from the current value but lose their speed; keyframes restart.', adds: 'Continues from where the element is and how fast it\'s moving.' },
    { feature: 'Hover, tap, focus', support: 'yes', css: ':hover, :active, :focus-visible.', adds: 'Physics spring-back, whileTap on touch screens, whileDrag, composes with drag and pointer effects.' },
    { feature: 'Enter animations', support: 'yes', css: '@starting-style; Angular\'s animate.enter.', adds: 'Declarative initial → animate states.' },
    { feature: 'Exit animations', support: 'partial', css: 'Only for elements that stay in the DOM (allow-discrete, popovers, dialogs); Angular\'s animate.leave waits for a CSS animation.', adds: '*motionIf / *motionPresence with exit states; shown again mid-exit, it animates back in.' },
    { feature: 'Swapping content', support: 'partial', css: 'View Transitions cross-fade snapshots of the page, one at a time, restarting if interrupted.', adds: '*motionKey with wait, sync or popLayout: the real elements, your own exit states, interruptible.' },
    { feature: 'Stagger', support: 'partial', css: 'A delay per item via custom properties; sibling-index() only in Chrome.', adds: 'staggerChildren, delayChildren, direction, nested parents.' },
    { feature: 'Sequences', support: 'partial', css: 'Percentages in one @keyframes; several elements need hand-tuned delays.', adds: 'Timelines, repeat with mirror / reverse, per-property transitions.' },
    { feature: 'Play when scrolled into view', support: 'no', css: 'No trigger yet (animation-trigger is experimental); needs IntersectionObserver.', adds: 'runInView, whileInView.' },
    { feature: 'Scroll-linked values', support: 'partial', css: 'animation-timeline: scroll() / view() in Chrome and Safari 26, not in Firefox by default.', adds: 'Same API everywhere (native timeline where available), plus progress() and velocity() signals.' },
    { feature: 'SVG line drawing', support: 'partial', css: 'pathLength="1" plus a stroke-dashoffset transition or @keyframes covers simple hover, enter and looping spinners. No springs, a loop snaps back when hover ends, no in-view trigger; scroll-linked only where scroll timelines are supported.', adds: 'Hover that springs or loops and settles smoothly on leave; draw when scrolled into view, staggered; scroll-linked in every browser; undraw on exit; follow a value on a spring.' },
    { feature: 'Magnetic, tilt, follow-pointer', support: 'no', css: 'CSS can\'t read the pointer position.', adds: 'motionMagnetic, motionTilt (sets --motion-pointer-x/y for CSS), motionFollowPointer.' },
    { feature: 'Drag', support: 'no', css: 'Nothing built in.', adds: 'Constraints, elastic edges, momentum, snap points.' },
    { feature: 'Pan and swipe', support: 'no', css: 'Only touch-action and scroll snap.', adds: 'Offset, delta, velocity and swipe direction.' },
    { feature: 'Drag to reorder', support: 'no', css: 'Nothing built in.', adds: 'Two-way bound order, keyboard moves, neighbours glide aside.' },
    { feature: 'Layout changes', support: 'partial', css: 'View Transitions snapshot the whole page as an image, run one at a time and restart if interrupted; interpolate-size (height: auto) is Chrome only.', adds: 'motionLayout: the real elements animate and stay clickable, several at once, interruptible, on springs; text keeps its size, corners stay round.' },
    { feature: 'Shared elements', support: 'partial', css: 'view-transition-name covers a thumbnail growing into a detail view.', adds: 'motionLayoutId: across scroll containers, while the page stays interactive, no startViewTransition call.' },
    { feature: 'Reduced motion', support: 'yes', css: '@media (prefers-reduced-motion).', adds: 'Movement jumps to its end and fades still play, in every directive and injectAnimate; provideMotionConfig changes it.' },
    { feature: 'Change detection, SSR', support: 'yes', css: 'No JavaScript at all.', adds: 'Runs outside change detection; does nothing on the server.' },
  ];
}
