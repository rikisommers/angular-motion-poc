import { Component, ChangeDetectionStrategy } from '@angular/core';
import { MotionDragDirective, MotionDragHandleDirective, MotionOneDirective } from 'ngx-motion';
import { BlockExampleComponent } from '../../components/blocks/block-example/block-example.component';

@Component({
  selector: 'app-drag-example',
  imports: [BlockExampleComponent, MotionDragDirective, MotionDragHandleDirective, MotionOneDirective],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <div class="p-8 h-screen">
      <block-example
        title="Drag"
        description="motionDrag: drag inside a box with elastic edges and momentum, and a track that snaps to its cards. Buttons call moveTo(). whileDrag lifts the square and, as a variant name, shrinks every card on the track while you drag it. The window drags only by its title bar (motionDragHandle), so its text can still be selected."
        language="html"
        [showBreadcrumbs]="true"
        [exampleTitle]="'Drag'"
        [codeString]="codeExample"
      >
        <div content class="flex flex-wrap justify-center items-center gap-[40px] w-full max-h-full overflow-y-auto px-[8px] pt-[96px] pb-[72px]">
        <div class="flex flex-col gap-[40px] items-center">
          <div class="box relative w-[360px] max-w-full h-[160px] rounded-2xl border border-dashed border-gray-600 flex items-center justify-center">
            <div motionDrag dragConstraints="parent" #free="motionDrag"
              motionone [initial]="{ scale: 1, rotate: 0, boxShadow: '0 0px 0px rgba(0,0,0,0)' }"
              [whileDrag]="{ scale: 1.15, rotate: -6, boxShadow: '0 18px 36px rgba(0,0,0,0.55)' }"
              [transition]="{ type: 'spring', stiffness: 420, damping: 26 }"
              class="free w-[64px] h-[64px] rounded-xl bg-yellow-300 cursor-grab active:cursor-grabbing"></div>
            <span class="absolute bottom-[8px] right-[12px] text-xs text-gray-400 font-mono">x {{ round(free.x()) }} · y {{ round(free.y()) }}</span>
          </div>
          <div class="w-[360px] max-w-full overflow-hidden rounded-2xl">
            <div motionDrag="x" dragConstraints="parent" [dragSnap]="{ x: snaps }" #track="motionDrag"
              motionone whileDrag="grab" [variants]="{ grab: { transition: { staggerChildren: 0.03 } } }"
              class="track flex gap-[16px] w-max cursor-grab active:cursor-grabbing select-none">
              @for (c of cards; track c) {
                <div motionone [initial]="{ scale: 1 }" [variants]="{ grab: { scale: 0.92 } }"
                  [transition]="{ type: 'spring', stiffness: 400, damping: 28 }"
                  class="w-[160px] h-[120px] shrink-0 rounded-xl flex items-end p-[16px] text-black font-semibold" [style.background]="c">Card</div>
              }
            </div>
          </div>
          <div class="flex gap-[12px]">
            <button class="prev px-[16px] py-[8px] rounded-full border border-gray-600 text-sm" (click)="track.moveTo(prevSnap(track.x()))">← Prev</button>
            <button class="next px-[16px] py-[8px] rounded-full border border-gray-600 text-sm" (click)="track.moveTo(nextSnap(track.x()))">Next →</button>
          </div>
        </div>
        <div class="desk relative w-[360px] max-w-full h-[320px] rounded-2xl border border-dashed border-gray-600 p-[16px]">
          <div class="window w-[240px] rounded-xl bg-[#262626] border border-white/[0.08] shadow-[0_12px_32px_rgba(0,0,0,0.45)] overflow-hidden"
            motionDrag dragConstraints="parent" [dragElastic]="0.15" #win="motionDrag"
            motionone [initial]="{ scale: 1 }" [whileDrag]="{ scale: 1.03 }" [transition]="{ type: 'spring', stiffness: 500, damping: 32 }">
            <div class="titlebar flex items-center gap-[6px] h-[34px] px-[12px] bg-[#303030] cursor-grab active:cursor-grabbing select-none"
              [motionDragHandle]="win">
              <span class="w-[10px] h-[10px] rounded-full bg-[#f87171]"></span>
              <span class="w-[10px] h-[10px] rounded-full bg-[#fbbf24]"></span>
              <span class="w-[10px] h-[10px] rounded-full bg-[#4ade80]"></span>
              <span class="ml-[8px] text-xs text-gray-400">notes.txt</span>
            </div>
            <p class="window-body m-0 p-[14px] text-sm text-gray-300 leading-relaxed select-text">
              Drag me by the title bar. Down here, pressing selects text instead of moving the window.
            </p>
          </div>
        </div>
        </div>
      </block-example>
    </div>
  `,
})
export class DragExampleComponent {
  readonly cards = ['#fde047', '#f9a8d4', '#93c5fd', '#86efac', '#fdba74', '#c4b5fd'];
  /** One stop per card (160 + 16 gap), until the end of the track meets the window (6 × 176 − 16 − 360). */
  readonly snaps = [0, -176, -352, -528, -680];

  round(n: number) { return Math.round(n); }
  nextSnap(x: number) { return this.snaps.find(s => s < x - 1) ?? this.snaps[this.snaps.length - 1]; }
  prevSnap(x: number) { return [...this.snaps].reverse().find(s => s > x + 1) ?? 0; }

  codeExample = `<!-- Free drag inside its parent, with elastic edges and momentum -->
<div class="box">
  <div motionDrag dragConstraints="parent" #free="motionDrag"
    motionone [whileDrag]="{ scale: 1.15, rotate: -6 }"></div>
</div>
{{ free.x() }}, {{ free.y() }}

<!-- A track that snaps to cards; buttons move it -->
<div class="window" style="overflow: hidden">
  <div class="track" motionDrag="x" dragConstraints="parent"
    [dragSnap]="{ x: [0, -176, -352, -528, -680] }" #track="motionDrag"
    motionone whileDrag="grab">
    <!-- whileDrag="grab" passes down: each card shrinks while the track is dragged -->
    <div class="card" motionone [variants]="{ grab: { scale: 0.92 } }">…</div>
  </div>
</div>
<button (click)="track.moveTo(-176)">Next</button>

<!-- Drag by a handle: the window moves only by its title bar -->
<div class="desk">
  <div class="window" motionDrag dragConstraints="parent" #win="motionDrag">
    <div class="titlebar" [motionDragHandle]="win">notes.txt</div>
    <p>Text here can be selected.</p>
  </div>
</div>`;
}
