import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { MotionReorderGroupDirective, MotionReorderItemDirective } from 'ngx-motion';
import { BlockExampleComponent } from '../../components/blocks/block-example/block-example.component';

@Component({
  selector: 'app-reorder-example',
  imports: [BlockExampleComponent, MotionReorderGroupDirective, MotionReorderItemDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="p-8 h-screen">
      <block-example
        title="Reorder"
        description="Drag-to-reorder lists: drag an item past the middle of its neighbour and the array reorders (two-way bound) while the others glide into place. Items can differ in size. Keyboard: focus an item and press Alt + arrow keys."
        language="html"
        [showBreadcrumbs]="true"
        [exampleTitle]="'Reorder'"
        [codeString]="codeExample"
      >
        <div content class="flex flex-wrap gap-[40px] justify-center items-start w-full">
          <div class="flex flex-col gap-[12px] w-[320px] max-w-full">
            <ul class="list flex flex-col gap-[8px] m-0 p-0 list-none" [(motionReorderGroup)]="tasks" (reorderEnd)="moves.set(moves() + 1)">
              @for (t of tasks(); track t) {
                <li [motionReorderItem]="t" tabindex="0" [attr.aria-label]="t + ', press Alt and arrow keys to move'"
                  class="flex items-center gap-[12px] px-[16px] rounded-xl bg-[#262626] border border-gray-700 text-gray-100 cursor-grab select-none
                    focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-300 [&.motion-dragging]:cursor-grabbing [&.motion-dragging]:shadow-2xl"
                  [style.height.px]="t === long ? 88 : 52">
                  <span class="text-gray-500" aria-hidden="true">⠿</span>{{ t }}
                </li>
              }
            </ul>
            <p class="order text-xs text-gray-400 font-mono">{{ tasks().join(' → ') }}</p>
          </div>

          <div class="flex flex-col gap-[12px] items-start">
            <div class="row flex gap-[8px]" [(motionReorderGroup)]="colors" reorderAxis="x">
              @for (c of colors(); track c) {
                <div [motionReorderItem]="c" tabindex="0" [attr.aria-label]="'Colour ' + c"
                  class="w-[56px] h-[56px] rounded-xl cursor-grab select-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
                  [style.background]="c"></div>
              }
            </div>
            <p class="text-xs text-gray-400">Horizontal: <code>reorderAxis="x"</code> · {{ moves() }} reorders so far</p>
          </div>
        </div>
      </block-example>
    </div>
  `,
})
export class ReorderExampleComponent {
  readonly long = 'Write the release notes (this one is taller)';
  readonly tasks = signal(['Plan the sprint', 'Fix the login bug', this.long, 'Review pull requests', 'Ship 2.2.0']);
  readonly colors = signal(['#fde047', '#f9a8d4', '#93c5fd', '#86efac', '#fdba74']);
  readonly moves = signal(0);

  codeExample = `<ul [(motionReorderGroup)]="tasks" (reorderEnd)="save($event)">
  @for (t of tasks(); track t) {
    <li [motionReorderItem]="t" tabindex="0">{{ t }}</li>
  }
</ul>

<!-- Horizontal -->
<div [(motionReorderGroup)]="colors" reorderAxis="x">
  @for (c of colors(); track c) {
    <div [motionReorderItem]="c" [style.background]="c"></div>
  }
</div>

// tasks = signal(['Plan the sprint', 'Fix the login bug', …]);
// Track by the item itself (not $index) so elements move with their values.`;
}
