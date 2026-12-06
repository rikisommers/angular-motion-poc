import { Component, ChangeDetectionStrategy, ElementRef, viewChild } from '@angular/core';
import { MotionPanDirective, MotionStyleDirective, PanInfo, mapSignal, motionSignal, scrollSignal, springSignal, velocitySignal } from 'ngx-motion';
import { BlockExampleComponent } from '../../components/blocks/block-example/block-example.component';

const LIMIT = 140;

@Component({
  selector: 'app-values-example',
  imports: [BlockExampleComponent, MotionPanDirective, MotionStyleDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="p-8 h-screen">
      <block-example
        title="Motion Values"
        description="Values that change every frame, as Angular signals: derive styles from them (mapSignal), smooth them with springs (springSignal), measure their speed (velocitySignal) or the scroll (scrollSignal). [motionStyle] writes them straight to the element, so nothing re-renders while they move."
        language="typescript"
        [showBreadcrumbs]="true"
        [exampleTitle]="'Motion Values'"
        [codeString]="codeExample"
      >
        <div content class="grid grid-cols-1 md:grid-cols-2 gap-[24px] w-full max-w-[880px] p-[8px]">

          <section class="flex flex-col gap-[12px] p-[20px] rounded-2xl bg-[#222] border border-white/[0.06]">
            <h3 class="text-sm font-semibold text-gray-200">One value, many styles</h3>
            <div class="row relative h-[64px] rounded-xl overflow-hidden" [motionStyle]="{ backgroundColor: rowColour }">
              <span class="absolute inset-y-0 left-[20px] flex items-center text-black font-semibold" [motionStyle]="{ opacity: archiveIn }">Archive</span>
              <span class="absolute inset-y-0 right-[20px] flex items-center text-black font-semibold" [motionStyle]="{ opacity: deleteIn }">Delete</span>
              <div class="handle absolute inset-0 flex items-center gap-[12px] px-[20px] bg-[#2c2c2c] rounded-xl cursor-grab select-none text-gray-100"
                motionPan="x" (pan)="onPan($event)" (panEnd)="drag.set(0)" [motionStyle]="{ x: x }">
                <span class="text-xl" [motionStyle]="{ rotate: iconTurn, scale: iconScale }">✉</span>
                <span class="text-sm">Drag me sideways</span>
              </div>
            </div>
            <p class="text-xs text-gray-400">x = <span class="readout font-mono text-gray-200">{{ xLabel() }}</span> · background, labels and icon are all mapped from it.</p>
          </section>

          <section class="flex flex-col gap-[12px] p-[20px] rounded-2xl bg-[#222] border border-white/[0.06]">
            <h3 class="text-sm font-semibold text-gray-200">A number on a spring</h3>
            <div class="num text-[48px] leading-none font-bold text-yellow-300 tabular-nums">{{ countLabel() }}</div>
            <div class="h-[8px] rounded-full bg-[#333] overflow-hidden"><div class="h-full bg-yellow-300 rounded-full" [motionStyle]="{ width: countWidth }"></div></div>
            <div class="flex gap-[8px]">
              <button type="button" class="add h-[32px] px-[12px] rounded-lg bg-[#2c2c2c] border border-gray-700 text-sm text-gray-100 cursor-pointer" (click)="count.set(count.get() + 250)">+ 250</button>
              <button type="button" class="h-[32px] px-[12px] rounded-lg bg-[#2c2c2c] border border-gray-700 text-sm text-gray-100 cursor-pointer" (click)="count.set(1000)">1000</button>
              <button type="button" class="h-[32px] px-[12px] rounded-lg bg-[#2c2c2c] border border-gray-700 text-sm text-gray-100 cursor-pointer" (click)="count.set(0)">Reset</button>
            </div>
            <p class="text-xs text-gray-400">Click quickly: it keeps its speed when the target changes.</p>
          </section>

          <section class="flex flex-col gap-[12px] p-[20px] rounded-2xl bg-[#222] border border-white/[0.06]">
            <h3 class="text-sm font-semibold text-gray-200">Scroll and its speed</h3>
            <div class="h-[4px] rounded-full bg-[#333] overflow-hidden"><div class="h-full bg-sky-300 origin-left" [motionStyle]="{ scaleX: scroll.progress }"></div></div>
            <div #box class="scroller relative h-[180px] overflow-y-auto rounded-xl bg-[#1a1a1a] p-[12px] flex flex-col gap-[8px]">
              @for (i of cards; track i) {
                <div class="h-[56px] shrink-0 rounded-lg bg-[#2c2c2c] border border-gray-700 flex items-center px-[14px] text-sm text-gray-300"
                  [motionStyle]="{ skewY: skew }">Card {{ i }}</div>
              }
            </div>
            <p class="text-xs text-gray-400">Scroll fast: the cards lean with the speed. <span class="font-mono text-gray-200">{{ percent() }}</span></p>
          </section>

          <section class="flex flex-col gap-[12px] p-[20px] rounded-2xl bg-[#222] border border-white/[0.06]">
            <h3 class="text-sm font-semibold text-gray-200">Springs following the pointer</h3>
            <div class="pad relative h-[200px] rounded-xl bg-[#1a1a1a] overflow-hidden cursor-crosshair" (pointermove)="onMove($event)">
              @for (d of trail; track $index) {
                <div class="absolute left-0 top-0 rounded-full -ml-[10px] -mt-[10px] w-[20px] h-[20px]"
                  [style.background]="d.colour" [motionStyle]="{ x: d.x, y: d.y }"></div>
              }
            </div>
            <p class="text-xs text-gray-400">Three springSignals with different stiffness follow one pair of motion signals.</p>
          </section>
        </div>
      </block-example>
    </div>
  `,
})
export class ValuesExampleComponent {
  // One value, many styles
  readonly drag = motionSignal(0);
  readonly x = springSignal(this.drag, { stiffness: 500, damping: 40 });
  readonly rowColour = mapSignal(this.x, [-LIMIT, 0, LIMIT], ['#f87171', '#3a3a3a', '#86efac']);
  readonly archiveIn = mapSignal(this.x, [20, LIMIT], [0, 1]);
  readonly deleteIn = mapSignal(this.x, [-20, -LIMIT], [0, 1]);
  readonly iconTurn = mapSignal(this.x, [-LIMIT, LIMIT], [-30, 30]);
  readonly iconScale = mapSignal(this.x, v => 1 + Math.min(Math.abs(v), LIMIT) / LIMIT * 0.3);
  readonly xLabel = mapSignal(this.x, v => `${Math.round(v)}px`);

  // A number on a spring
  readonly count = springSignal(0, { stiffness: 90, damping: 20 });
  readonly countLabel = mapSignal(this.count, v => Math.round(v).toLocaleString());
  readonly countWidth = mapSignal(this.count, [0, 1000], ['0%', '100%']);

  // Scroll and its speed
  readonly cards = Array.from({ length: 14 }, (_, i) => i + 1);
  private readonly box = viewChild.required<ElementRef<HTMLElement>>('box');
  readonly scroll = scrollSignal({ container: () => this.box() });
  readonly skew = mapSignal(springSignal(velocitySignal(this.scroll.offset), { stiffness: 400, damping: 50 }), [-3000, 3000], [-10, 10]);
  readonly percent = mapSignal(this.scroll.progress, v => `${Math.round(v * 100)}%`);

  // Springs following the pointer
  readonly px = motionSignal(100);
  readonly py = motionSignal(100);
  readonly trail = [
    { colour: '#fde047', x: springSignal(this.px, { stiffness: 600, damping: 35 }), y: springSignal(this.py, { stiffness: 600, damping: 35 }) },
    { colour: '#f9a8d4', x: springSignal(this.px, { stiffness: 200, damping: 25 }), y: springSignal(this.py, { stiffness: 200, damping: 25 }) },
    { colour: '#93c5fd', x: springSignal(this.px, { stiffness: 80, damping: 18 }), y: springSignal(this.py, { stiffness: 80, damping: 18 }) },
  ];

  onPan(e: PanInfo) {
    // Resists past the edges
    const o = e.offset.x, max = LIMIT + 40;
    this.drag.set(Math.abs(o) < max ? o : Math.sign(o) * (max + (Math.abs(o) - max) * 0.2));
  }

  onMove(e: PointerEvent) {
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    this.px.set(e.clientX - r.left);
    this.py.set(e.clientY - r.top);
  }

  codeExample = `import { MotionStyleDirective, mapSignal, motionSignal, scrollSignal, springSignal, velocitySignal } from '@hilux/ngx-motion';

// A value that changes every frame (useMotionValue)
readonly drag = motionSignal(0);
// …smoothed by a spring (useSpring)
readonly x = springSignal(this.drag, { stiffness: 500, damping: 40 });
// …mapped to other values (useTransform): numbers, colours, units
readonly colour = mapSignal(this.x, [-140, 0, 140], ['#f87171', '#3a3a3a', '#86efac']);
readonly label = mapSignal(this.x, v => \`\${Math.round(v)}px\`);

// A number that springs to its target
readonly count = springSignal(0, { stiffness: 90, damping: 20 });
// count.set(1000)

// Scroll (useScroll) and its speed (useVelocity)
readonly scroll = scrollSignal({ container: () => this.box() });
readonly skew = mapSignal(velocitySignal(this.scroll.offset), [-3000, 3000], [-10, 10]);

<!-- Written straight to the element: no change detection while it moves -->
<div [motionStyle]="{ x: x, backgroundColor: colour, skewY: skew }"></div>

<!-- Or read like any signal (this view updates as it changes) -->
{{ label() }}`;
}
