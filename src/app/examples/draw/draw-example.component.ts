import { Component, ChangeDetectionStrategy, viewChildren } from '@angular/core';
import { MotionOneDirective, MotionScrollDirective } from 'ngx-motion';
import { BlockExampleComponent } from '../../components/blocks/block-example/block-example.component';

@Component({
  selector: 'app-draw-example',
  imports: [BlockExampleComponent, MotionOneDirective, MotionScrollDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="p-8 h-screen">
      <block-example
        title="Line Drawing"
        description="Draw SVG lines with pathLength (how much is drawn, 0 to 1), pathOffset (where it starts) and pathSpacing. They work on any SVG shape (path, circle, rect, line, polyline) and with every trigger: animate, whileInView, whileHover, motionScroll and [motionStyle]."
        language="typescript"
        [showBreadcrumbs]="true"
        [exampleTitle]="'Line Drawing'"
        [codeString]="codeExample"
      >
        <div content class="grid grid-cols-1 md:grid-cols-2 gap-[24px] w-full max-w-[880px] p-[8px]">

          <section class="flex flex-col gap-[12px] p-[20px] rounded-2xl bg-[#222] border border-white/[0.06]">
            <div class="flex items-center justify-between">
              <h3 class="text-sm font-semibold text-gray-200">Draw on enter</h3>
              <button type="button" class="replay h-[28px] px-[10px] rounded-lg bg-[#2c2c2c] border border-gray-700 text-xs text-gray-100 cursor-pointer" (click)="replay()">Replay</button>
            </div>
            <div class="flex items-center justify-center gap-[28px] h-[160px]">
                <svg class="tick" viewBox="0 0 100 100" width="110" height="110" fill="none" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="50" cy="50" r="42" stroke="#86efac" stroke-width="6" transform="rotate(-90 50 50)"
                    #enter="motionone" motionone [initial]="{ pathLength: 0 }" [animate]="{ pathLength: 1 }" [transition]="{ duration: 0.8, ease: 'easeInOut' }" />
                  <path d="M30 52 L45 66 L72 36" stroke="#86efac" stroke-width="7"
                    #enter="motionone" motionone [initial]="{ pathLength: 0, opacity: 0 }" [animate]="{ pathLength: 1, opacity: 1 }" [transition]="{ duration: 0.45, delay: 0.7, ease: 'easeOut' }" />
                </svg>
                <svg viewBox="0 0 100 100" width="110" height="110" fill="none" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="50" cy="50" r="42" stroke="#f87171" stroke-width="6" transform="rotate(-90 50 50)"
                    #enter="motionone" motionone [initial]="{ pathLength: 0 }" [animate]="{ pathLength: 1 }" [transition]="{ duration: 0.8, ease: 'easeInOut' }" />
                  <path d="M34 34 L66 66" stroke="#f87171" stroke-width="7"
                    #enter="motionone" motionone [initial]="{ pathLength: 0, opacity: 0 }" [animate]="{ pathLength: 1, opacity: 1 }" [transition]="{ duration: 0.3, delay: 0.7 }" />
                  <path d="M66 34 L34 66" stroke="#f87171" stroke-width="7"
                    #enter="motionone" motionone [initial]="{ pathLength: 0, opacity: 0 }" [animate]="{ pathLength: 1, opacity: 1 }" [transition]="{ duration: 0.3, delay: 0.9 }" />
                </svg>
            </div>
            <p class="text-xs text-gray-400">initial pathLength 0, animate to 1. Delays draw the parts in turn. Round line caps show a dot at 0, so lines that start hidden fade in too.</p>
          </section>

          <section class="flex flex-col gap-[12px] p-[20px] rounded-2xl bg-[#222] border border-white/[0.06]">
            <h3 class="text-sm font-semibold text-gray-200">Draw as you scroll</h3>
            <div class="scroller relative h-[180px] overflow-y-auto rounded-xl bg-[#1a1a1a]">
              <div class="relative h-[640px]">
                <svg class="sticky top-0 block" viewBox="0 0 300 180" width="100%" height="180" fill="none" stroke-linecap="round">
                  <path d="M10 150 C 60 150, 60 40, 110 40 S 160 140, 200 120 S 250 30, 290 30" stroke="#333" stroke-width="5" />
                  <path class="wave" d="M10 150 C 60 150, 60 40, 110 40 S 160 140, 200 120 S 250 30, 290 30" stroke="#93c5fd" stroke-width="5"
                    [motionScroll]="{ pathLength: [0, 1], opacity: [0, 1, 1] }" scrollTarget="container" />
                </svg>
              </div>
            </div>
            <p class="text-xs text-gray-400">motionScroll maps the box's scroll progress to pathLength.</p>
          </section>

          <section class="flex flex-col gap-[12px] p-[20px] rounded-2xl bg-[#222] border border-white/[0.06]">
            <h3 class="text-sm font-semibold text-gray-200">A moving dash</h3>
            <div class="flex items-center justify-center gap-[36px] h-[160px]">
              <svg viewBox="0 0 100 100" width="90" height="90" fill="none" stroke-linecap="round">
                <circle cx="50" cy="50" r="40" stroke="#333" stroke-width="8" />
                <circle class="spinner" cx="50" cy="50" r="40" stroke="#fde047" stroke-width="8"
                  motionone [initial]="{ pathLength: 0.25, pathSpacing: 0.75, pathOffset: 0 }" [animate]="{ pathOffset: 1 }" [transition]="{ duration: 1.2, ease: 'linear', repeat: Infinity }" />
              </svg>
              <svg viewBox="0 0 160 60" width="160" height="60" fill="none" stroke-linecap="round">
                <path d="M5 30 Q 25 5, 45 30 T 85 30 T 125 30 T 155 30" stroke="#f9a8d4" stroke-width="5"
                  motionone [initial]="{ pathLength: 0.1, pathSpacing: 0.15, pathOffset: 0 }" [animate]="{ pathOffset: [0, -0.25] }" [transition]="{ duration: 0.8, ease: 'linear', repeat: Infinity }" />
              </svg>
            </div>
            <p class="text-xs text-gray-400">pathLength sets the dash, pathSpacing the gap after it, pathOffset moves it. Dash + gap = 1 (or a fraction of 1) loops seamlessly.</p>
          </section>

          <section class="flex flex-col gap-[12px] p-[20px] rounded-2xl bg-[#222] border border-white/[0.06]">
            <h3 class="text-sm font-semibold text-gray-200">Draw on hover</h3>
            <div class="flex items-center justify-center gap-[20px] h-[160px]">
              @for (s of shapes; track s.label) {
                <svg class="shape" viewBox="0 0 100 100" width="84" height="84" fill="none" stroke-linecap="round" stroke-linejoin="round">
                  <path [attr.d]="s.d" stroke="#3a3a3a" stroke-width="6" />
                  <path class="cursor-pointer" [attr.d]="s.d" [attr.stroke]="s.colour" stroke-width="6" pointer-events="all"
                    motionone [initial]="{ pathLength: 0, opacity: 0 }" [whileHover]="{ pathLength: 1, opacity: 1 }" [transition]="{ duration: 0.6, ease: 'easeInOut' }" />
                </svg>
              }
            </div>
            <p class="text-xs text-gray-400">Hover a shape: whileHover draws it, leaving undraws it.</p>
          </section>
        </div>
      </block-example>
    </div>
  `,
})
export class DrawExampleComponent {
  readonly Infinity = Infinity;
  private readonly enter = viewChildren<MotionOneDirective>('enter');

  replay() {
    this.enter().forEach(d => d.restartAnimation());
  }
  readonly shapes = [
    { label: 'heart', colour: '#f87171', d: 'M50 82 C 20 62, 10 44, 18 30 C 26 16, 44 18, 50 32 C 56 18, 74 16, 82 30 C 90 44, 80 62, 50 82 Z' },
    { label: 'star', colour: '#fde047', d: 'M50 12 L61 38 L89 40 L67 58 L74 86 L50 71 L26 86 L33 58 L11 40 L39 38 Z' },
    { label: 'bolt', colour: '#93c5fd', d: 'M56 10 L22 56 L48 56 L42 90 L78 42 L52 42 Z' },
  ];

  codeExample = `<!-- Draw on enter: works on path, circle, rect, line, polyline… -->
<path d="M30 52 L45 66 L72 36" stroke="currentColor" fill="none"
  motionone [initial]="{ pathLength: 0 }" [animate]="{ pathLength: 1 }"
  [transition]="{ duration: 0.5 }" />

<!-- Draw as the page (or a container) scrolls -->
<path d="…" [motionScroll]="{ pathLength: [0, 1] }" />

<!-- A dash that runs round a circle -->
<circle r="40" cx="50" cy="50"
  motionone [initial]="{ pathLength: 0.25, pathSpacing: 0.75, pathOffset: 0 }" [animate]="{ pathOffset: 1 }"
  [transition]="{ duration: 1.2, ease: 'linear', repeat: Infinity }" />

<!-- Or drive it from a motion signal -->
<path d="…" [motionStyle]="{ pathLength: scroll.progress }" />`;
}
