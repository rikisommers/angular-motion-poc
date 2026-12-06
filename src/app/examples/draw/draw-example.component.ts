import { Component, ChangeDetectionStrategy, signal, viewChildren } from '@angular/core';
import { MotionOneDirective, MotionScrollDirective, MotionStyleDirective, VariantWithTransition, mapSignal, springSignal } from 'ngx-motion';
import { BlockExampleComponent } from '../../components/blocks/block-example/block-example.component';

/** A three-quarter arc, open at the bottom (centre 50,55, radius 40). */
const ARC = 'M21.7 83.3 A40 40 0 1 1 78.3 83.3';

@Component({
  selector: 'app-draw-example',
  imports: [BlockExampleComponent, MotionOneDirective, MotionScrollDirective, MotionStyleDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="p-8 h-screen">
      <block-example
        title="Line Drawing"
        description="Draw SVG lines with pathLength (how much is drawn, 0 to 1), pathOffset (where it starts) and pathSpacing, on any SVG shape: when scrolled into view with a stagger, driven by a value on a spring, as you scroll, on enter, and on hover with springs and loops that settle smoothly when the pointer leaves."
        language="typescript"
        [showBreadcrumbs]="true"
        [exampleTitle]="'Line Drawing'"
        [codeString]="codeExample"
      >
        <div content class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-[16px] w-full max-w-[1120px] max-h-full overflow-y-auto px-[8px] pt-[120px] pb-[72px] md:pt-[72px]">

          <section class="flex flex-col gap-[10px] p-[16px] rounded-2xl bg-[#222] border border-white/[0.06]">
            <div class="flex items-center justify-between">
              <h3 class="text-sm font-semibold text-gray-200">Draw in view, staggered</h3>
              <span class="text-xs text-gray-500">scroll the box ↓</span>
            </div>
            <div class="inview relative h-[150px] overflow-y-auto rounded-xl bg-[#1a1a1a]">
              <div class="h-[170px] flex items-center justify-center text-xs text-gray-500">Keep scrolling…</div>
              <div class="flex flex-col items-center gap-[12px] pb-[16px]">
                <svg class="chart" viewBox="0 0 260 120" width="220" height="102" fill="none" stroke-linecap="round" stroke-linejoin="round"
                  motionone runInView="always" [staggerChildren]="0.12" [initial]="{}" [animate]="{}">
                  @for (y of [20, 60, 100]; track y) {
                    <line x1="10" [attr.y1]="y" x2="250" [attr.y2]="y" stroke="#333" stroke-width="1.5"
                      motionone [initial]="{ pathLength: 0 }" [animate]="{ pathLength: 1 }" [transition]="{ duration: 0.5, ease: 'easeOut' }" />
                  }
                  <path class="line" d="M10 95 L60 70 L110 80 L160 40 L210 52 L250 18" stroke="#86efac" stroke-width="4"
                    motionone [initial]="{ pathLength: 0, opacity: 0 }" [animate]="{ pathLength: 1, opacity: 1 }" [transition]="{ duration: 1, ease: 'easeInOut' }" />
                  @for (p of points; track p[0]) {
                    <circle [attr.cx]="p[0]" [attr.cy]="p[1]" r="5" fill="#1a1a1a" stroke="#86efac" stroke-width="3"
                      motionone [initial]="{ pathLength: 0, opacity: 0 }" [animate]="{ pathLength: 1, opacity: 1 }" [transition]="{ duration: 0.3 }" />
                  }
                </svg>
                <div class="flex gap-[18px]" motionone runInView="always" [staggerChildren]="0.15" [initial]="{}" [animate]="{}">
                  @for (s of icons; track s.label) {
                    <svg viewBox="0 0 100 100" width="40" height="40" fill="none" stroke-linecap="round" stroke-linejoin="round">
                      <path class="icon" [attr.d]="s.d" [attr.stroke]="s.colour" stroke-width="7"
                        motionone [initial]="{ pathLength: 0, opacity: 0 }" [animate]="{ pathLength: 1, opacity: 1 }" [transition]="{ duration: 0.7, ease: 'easeInOut' }" />
                    </svg>
                  }
                </div>
              </div>
            </div>
            <p class="text-xs text-gray-400">runInView plays it each time it scrolls in; staggerChildren draws the parts in turn.</p>
          </section>

          <section class="flex flex-col gap-[10px] p-[16px] rounded-2xl bg-[#222] border border-white/[0.06]">
            <h3 class="text-sm font-semibold text-gray-200">Driven by a value</h3>
            <div class="flex items-center justify-center h-[130px]">
              <div class="relative w-[140px] h-[140px]">
                <svg viewBox="0 0 100 100" width="140" height="140" fill="none" stroke-linecap="round">
                  <path [attr.d]="arc" stroke="#333" stroke-width="9" />
                  <path class="gauge" [attr.d]="arc" stroke-width="9" [motionStyle]="{ pathLength: gaugeLength, stroke: gaugeColour }" />
                </svg>
                <div class="absolute inset-0 flex flex-col items-center justify-center pt-[10px]">
                  <span class="reading text-[30px] font-bold text-gray-100 tabular-nums leading-none">{{ gaugeLabel() }}</span>
                  <span class="text-[11px] text-gray-500 mt-[4px]">% used</span>
                </div>
              </div>
            </div>
            <div class="flex items-center gap-[10px]">
              <input class="slider flex-1 accent-yellow-300" type="range" min="0" max="100" [value]="target()" (input)="setTarget($event)" aria-label="Value" />
              <button type="button" class="random h-[28px] px-[10px] rounded-lg bg-[#2c2c2c] border border-gray-700 text-xs text-gray-100 cursor-pointer" (click)="randomise()">Random</button>
            </div>
            <p class="text-xs text-gray-400">A springSignal follows the value, mapped to pathLength and colour. Click Random quickly: the spring keeps its speed.</p>
          </section>

          <section class="flex flex-col gap-[10px] p-[16px] rounded-2xl bg-[#222] border border-white/[0.06]">
            <h3 class="text-sm font-semibold text-gray-200">Draw as you scroll</h3>
            <div class="scroller relative h-[130px] overflow-y-auto rounded-xl bg-[#1a1a1a]">
              <div class="relative h-[640px]">
                <svg class="sticky top-0 block" viewBox="0 0 300 180" width="100%" height="130" fill="none" stroke-linecap="round">
                  <path d="M10 150 C 60 150, 60 40, 110 40 S 160 140, 200 120 S 250 30, 290 30" stroke="#333" stroke-width="5" />
                  <path class="wave" d="M10 150 C 60 150, 60 40, 110 40 S 160 140, 200 120 S 250 30, 290 30" stroke="#93c5fd" stroke-width="5"
                    [motionScroll]="{ pathLength: [0, 1], opacity: [0, 1, 1] }" scrollTarget="container" />
                </svg>
              </div>
            </div>
            <p class="text-xs text-gray-400">motionScroll maps the box's scroll progress to pathLength.</p>
          </section>

          <section class="flex flex-col gap-[10px] p-[16px] rounded-2xl bg-[#222] border border-white/[0.06]">
            <div class="flex items-center justify-between">
              <h3 class="text-sm font-semibold text-gray-200">Draw on enter, in sequence</h3>
              <button type="button" class="replay h-[28px] px-[10px] rounded-lg bg-[#2c2c2c] border border-gray-700 text-xs text-gray-100 cursor-pointer" (click)="replay()">Replay</button>
            </div>
            <div class="flex items-center justify-center gap-[28px] h-[130px]">
              <svg class="tick" viewBox="0 0 100 100" width="96" height="96" fill="none" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="50" cy="50" r="42" stroke="#86efac" stroke-width="6" transform="rotate(-90 50 50)"
                  #enter="motionone" motionone [initial]="{ pathLength: 0 }" [animate]="{ pathLength: 1 }" [transition]="{ duration: 0.8, ease: 'easeInOut' }" />
                <path d="M30 52 L45 66 L72 36" stroke="#86efac" stroke-width="7"
                  #enter="motionone" motionone [initial]="{ pathLength: 0, opacity: 0 }" [animate]="{ pathLength: 1, opacity: 1 }" [transition]="{ duration: 0.45, delay: 0.7, ease: 'easeOut' }" />
              </svg>
              <svg viewBox="0 0 100 100" width="96" height="96" fill="none" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="50" cy="50" r="42" stroke="#f87171" stroke-width="6" transform="rotate(-90 50 50)"
                  #enter="motionone" motionone [initial]="{ pathLength: 0 }" [animate]="{ pathLength: 1 }" [transition]="{ duration: 0.8, ease: 'easeInOut' }" />
                <path d="M34 34 L66 66" stroke="#f87171" stroke-width="7"
                  #enter="motionone" motionone [initial]="{ pathLength: 0, opacity: 0 }" [animate]="{ pathLength: 1, opacity: 1 }" [transition]="{ duration: 0.3, delay: 0.7 }" />
                <path d="M66 34 L34 66" stroke="#f87171" stroke-width="7"
                  #enter="motionone" motionone [initial]="{ pathLength: 0, opacity: 0 }" [animate]="{ pathLength: 1, opacity: 1 }" [transition]="{ duration: 0.3, delay: 0.9 }" />
              </svg>
            </div>
            <p class="text-xs text-gray-400">initial pathLength 0, animate to 1, with delays. Round line caps show a dot at 0, so lines that start hidden fade in too.</p>
          </section>

          <section class="md:col-span-2 xl:col-span-2 flex flex-col gap-[10px] p-[16px] rounded-2xl bg-[#222] border border-white/[0.06]">
            <h3 class="text-sm font-semibold text-gray-200">On hover</h3>
            <div class="flex items-center justify-center gap-[48px] h-[150px]">
              @for (h of hovers; track h.label) {
                <div class="flex flex-col items-center gap-[10px]">
                  <!-- The icon only reacts through its line: hovering the line hovers both -->
                  <svg viewBox="0 0 100 100" width="84" height="84" fill="none" stroke-linecap="round" stroke-linejoin="round" style="pointer-events: none; overflow: visible"
                    motionone [initial]="{ scale: 1, rotate: 0 }" [whileHover]="h.icon" [transition]="{ type: 'spring', stiffness: 300, damping: 20 }">
                    <path [attr.d]="h.d" stroke="#333" stroke-width="6" />
                    <path [class]="'hover-' + h.key + ' cursor-pointer'" [attr.d]="h.d" [attr.stroke]="h.colour" stroke-width="6" pointer-events="all"
                      motionone [initial]="h.rest" [whileHover]="h.hover" [transition]="{ duration: 0.5, ease: 'easeOut' }" />
                  </svg>
                  <span class="text-[11px] text-gray-500">{{ h.label }}</span>
                </div>
              }
            </div>
          </section>
        </div>
      </block-example>
    </div>
  `,
})
export class DrawExampleComponent {
  readonly arc = ARC;
  readonly points = [[10, 95], [60, 70], [110, 80], [160, 40], [210, 52], [250, 18]];
  readonly icons = [
    { label: 'heart', colour: '#f87171', d: 'M50 82 C 20 62, 10 44, 18 30 C 26 16, 44 18, 50 32 C 56 18, 74 16, 82 30 C 90 44, 80 62, 50 82 Z' },
    { label: 'star', colour: '#fde047', d: 'M50 12 L61 38 L89 40 L67 58 L74 86 L50 71 L26 86 L33 58 L11 40 L39 38 Z' },
    { label: 'bolt', colour: '#93c5fd', d: 'M56 10 L22 56 L48 56 L42 90 L78 42 L52 42 Z' },
    { label: 'check', colour: '#86efac', d: 'M20 52 L40 72 L80 30' },
  ];

  // Hover: springs and loops
  readonly hovers: { key: string; label: string; colour: string; d: string; rest: VariantWithTransition; hover: VariantWithTransition; icon: VariantWithTransition }[] = [
    {
      // The line draws smoothly; the icon pops and tilts on a bouncy spring
      key: 'spring', label: 'Spring', colour: '#fde047', d: this.icons[1].d,
      rest: { pathLength: 0, opacity: 0 },
      hover: { pathLength: 1, opacity: 1, transition: { duration: 0.45, ease: 'easeOut' } },
      icon: { scale: 1.18, rotate: -12, transition: { type: 'spring', stiffness: 420, damping: 9 } },
    },
    {
      // Draws in and runs off the end, round and round; on leave it finishes forward
      key: 'loop', label: 'Loop forward', colour: '#f87171', d: this.icons[0].d,
      rest: { pathLength: 0, pathOffset: 1, opacity: 0 },
      hover: { pathLength: [0, 1, 0], pathOffset: [0, 0, 1], opacity: [1, 1, 1], transition: { duration: 1.6, ease: 'easeInOut', repeat: Infinity } },
      icon: {},
    },
    {
      // Draws back and forth; on leave it eases back from where it is
      key: 'mirror', label: 'Mirror', colour: '#93c5fd', d: this.icons[2].d,
      rest: { pathLength: 0, opacity: 0 },
      hover: { pathLength: [0.05, 1], opacity: 1, transition: { duration: 0.9, ease: 'easeInOut', repeat: Infinity, repeatType: 'mirror' } },
      icon: {},
    },
  ];

  // Driven by a value
  readonly target = signal(64);
  private readonly gauge = springSignal(this.target, { stiffness: 120, damping: 18 });
  readonly gaugeLength = mapSignal(this.gauge, [0, 100], [0, 1]);
  readonly gaugeColour = mapSignal(this.gauge, [0, 60, 100], ['#86efac', '#fde047', '#f87171']);
  readonly gaugeLabel = mapSignal(this.gauge, v => Math.round(v));

  setTarget(e: Event) {
    this.target.set(+(e.target as HTMLInputElement).value);
  }

  randomise() {
    this.target.set(Math.round(Math.random() * 100));
  }

  // Draw on enter
  private readonly enter = viewChildren<MotionOneDirective>('enter');

  replay() {
    this.enter().forEach(d => d.restartAnimation());
  }

  codeExample = `<!-- Draw in view, one part after another -->
<svg motionone runInView="always" [staggerChildren]="0.12" [initial]="{}" [animate]="{}">
  <path d="…" motionone [initial]="{ pathLength: 0 }" [animate]="{ pathLength: 1 }" />
  <path d="…" motionone [initial]="{ pathLength: 0 }" [animate]="{ pathLength: 1 }" />
</svg>

<!-- Driven by a value, on a spring -->
readonly value = signal(64);
readonly smooth = springSignal(this.value, { stiffness: 120, damping: 18 });
readonly length = mapSignal(this.smooth, [0, 100], [0, 1]);

<path d="…" [motionStyle]="{ pathLength: length }" />

<!-- Draw as the page (or a container) scrolls -->
<path d="…" [motionScroll]="{ pathLength: [0, 1] }" />

<!-- Hover: a loop that finishes forward when the pointer leaves -->
<path d="…" motionone
  [initial]="{ pathLength: 0, pathOffset: 1 }"
  [whileHover]="{ pathLength: [0, 1, 0], pathOffset: [0, 0, 1],
                  transition: { duration: 1.6, repeat: Infinity } }" />

<!-- Draw on enter -->
<path d="…" motionone [initial]="{ pathLength: 0 }" [animate]="{ pathLength: 1 }"
  [transition]="{ duration: 0.5 }" />`;
}
