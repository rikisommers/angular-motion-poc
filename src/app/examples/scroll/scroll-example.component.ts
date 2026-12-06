import { Component, ChangeDetectionStrategy } from '@angular/core';
import { MotionScrollDirective, SCROLL_THROUGH } from 'ngx-motion';
import { BlockExampleComponent } from '../../components/blocks/block-example/block-example.component';

@Component({
  selector: 'app-scroll-example',
  imports: [BlockExampleComponent, MotionScrollDirective],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <div class="p-8 h-screen">
      <block-example
        title="Scroll-Linked"
        description="motionScroll ties styles to scroll position: a progress bar for the whole box, cards that drift and fade as they cross it, and a pinned stage driven by progress(). Scroll inside the box."
        language="html"
        [showBreadcrumbs]="true"
        [exampleTitle]="'Scroll-Linked'"
        [codeString]="codeExample"
      >
        <div content class="scroll-box relative w-full h-full overflow-y-auto [container-type:size]">
          <div class="sticky top-0 z-10 h-[4px] bg-gray-800">
            <div class="bar h-full bg-yellow-300 origin-left" [motionScroll]="{ scaleX: [0, 1] }" scrollTarget="container"></div>
          </div>
          <p class="pt-[120px] pb-[96px] text-center text-sm text-gray-400">Scroll down ↓</p>
          @for (c of colors; track c) {
            <div class="mx-auto my-[64px] w-[220px] h-[140px] rounded-2xl" [style.background]="c"
              [motionScroll]="{ x: [-120, 0, 120], rotate: [-8, 0, 8], opacity: [0.2, 1, 0.2] }"></div>
          }
          <section class="story relative h-[250cqh]" motionScroll #story="motionScroll" [scrollOffset]="through">
            <div class="sticky top-0 h-[100cqh] flex flex-col gap-[64px] items-center justify-center">
              <div class="w-[112px] h-[112px] rounded-full bg-sky-300" [style.transform]="'scale(' + (0.4 + story.progress() * 1.2) + ')'"></div>
              <span class="font-mono text-sm text-gray-300">progress {{ story.progress().toFixed(2) }}</span>
            </div>
          </section>
          <div class="h-[200px]"></div>
        </div>
      </block-example>
    </div>
  `,
})
export class ScrollExampleComponent {
  readonly colors = ['#fde047', '#f9a8d4', '#93c5fd'];
  readonly through = SCROLL_THROUGH;

  codeExample = `<!-- The scrolling box must be positioned -->
<div class="box" style="position: relative; overflow-y: auto">

  <!-- Progress through the whole box -->
  <div class="bar" [motionScroll]="{ scaleX: [0, 1] }" scrollTarget="container"></div>

  <!-- Drifts and fades while it crosses the box -->
  <div [motionScroll]="{ x: [-120, 0, 120], rotate: [-8, 0, 8], opacity: [0.2, 1, 0.2] }"></div>

  <!-- Pinned stage: read progress() from a tall wrapper -->
  <section motionScroll #story="motionScroll" [scrollOffset]="through" style="height: 1000px">
    <div style="position: sticky; top: 0">{{ story.progress() }}</div>
  </section>
</div>`;
}
