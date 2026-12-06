import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { MotionPanDirective, PanInfo, SwipeInfo } from 'ngx-motion';
import { BlockExampleComponent } from '../../components/blocks/block-example/block-example.component';

const ARROWS = { left: '←', right: '→', up: '↑', down: '↓' } as const;

@Component({
  selector: 'app-gestures-example',
  imports: [BlockExampleComponent, MotionPanDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="p-8 h-screen">
      <block-example
        title="Pan & Swipe"
        description="motionPan reports pointer movement (offset, delta, velocity) without moving the element, applies whilePan styles while panning, and fires swipe with a direction when a pan goes far or fast enough."
        language="html"
        [showBreadcrumbs]="true"
        [exampleTitle]="'Pan & Swipe'"
        [codeString]="codeExample"
      >
        <div content class="flex flex-wrap gap-[24px] justify-center items-start w-full">
          <div class="pad relative w-[300px] h-[220px] rounded-2xl bg-[#242424] border border-gray-700 overflow-hidden cursor-grab select-none"
            motionPan [whilePan]="{ scale: 0.97 }" (pan)="onPan($event)" (panEnd)="onPanEnd()">
            <span class="absolute left-1/2 top-1/2 w-[20px] h-[20px] -ml-[10px] -mt-[10px] rounded-full bg-yellow-300 pointer-events-none"
              [style.transform]="'translate(' + offset().x + 'px, ' + offset().y + 'px)'"
              [style.transition]="panning() ? 'none' : 'transform .4s cubic-bezier(.22, 1, .36, 1)'"></span>
            <span class="absolute left-[12px] top-[10px] text-xs text-gray-400">Pan anywhere</span>
            <span class="readout absolute left-[12px] bottom-[10px] text-xs text-gray-400 font-mono">
              offset {{ offset().x }}, {{ offset().y }} · speed {{ speed() }} px/s
            </span>
          </div>

          <div class="swipe w-[300px] h-[220px] rounded-2xl bg-[#242424] border border-gray-700 flex flex-col items-center justify-center gap-[8px] cursor-grab select-none"
            motionPan [whilePan]="{ scale: 0.97 }" (swipe)="onSwipe($event)">
            @if (last(); as l) {
              <span class="arrow text-[64px] leading-none text-yellow-300">{{ arrows[l] }}</span>
              <span class="text-sm text-gray-300">Swiped {{ l }} · {{ count() }} so far</span>
            } @else {
              <span class="text-[48px] leading-none text-gray-600">✋</span>
              <span class="text-sm text-gray-400">Swipe in any direction</span>
            }
          </div>
        </div>
      </block-example>
    </div>
  `,
})
export class GesturesExampleComponent {
  readonly arrows = ARROWS;
  readonly offset = signal({ x: 0, y: 0 });
  readonly speed = signal(0);
  readonly panning = signal(false);
  readonly last = signal<keyof typeof ARROWS | null>(null);
  readonly count = signal(0);

  onPan(e: PanInfo) {
    this.panning.set(true);
    // Rubber-band: the dot follows at half the distance
    this.offset.set({ x: Math.round(e.offset.x / 2), y: Math.round(e.offset.y / 2) });
    this.speed.set(Math.round(Math.hypot(e.velocity.x, e.velocity.y)));
  }
  onPanEnd() {
    this.panning.set(false);
    this.offset.set({ x: 0, y: 0 });
    this.speed.set(0);
  }
  onSwipe(e: SwipeInfo) {
    this.last.set(e.direction);
    this.count.update(n => n + 1);
  }

  codeExample = `<!-- Pan: events only, the element stays put -->
<div motionPan [whilePan]="{ scale: 0.97 }"
  (pan)="offset.set($event.offset)" (panEnd)="offset.set({ x: 0, y: 0 })">
  <span class="dot" [style.transform]="'translate(' + offset().x / 2 + 'px, ' + offset().y / 2 + 'px)'"></span>
</div>

<!-- Swipe: fires on release with left / right / up / down -->
<div motionPan (swipe)="onSwipe($event.direction)">Swipe me</div>

<!-- One axis: the other keeps scrolling on touch screens -->
<div motionPan="x" (swipe)="next($event.direction)"
  [swipeDistance]="60" [swipeVelocity]="500">…</div>`;
}
