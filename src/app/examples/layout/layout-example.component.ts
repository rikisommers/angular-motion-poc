import { Component, ChangeDetectionStrategy, computed, signal } from '@angular/core';
import { MotionLayoutDirective } from 'ngx-motion';
import { BlockExampleComponent } from '../../components/blocks/block-example/block-example.component';

const COLORS = ['#fde047', '#f9a8d4', '#93c5fd', '#86efac', '#fdba74', '#c4b5fd', '#67e8f9', '#fca5a5', '#bef264'];

@Component({
  selector: 'app-layout-example',
  imports: [BlockExampleComponent, MotionLayoutDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="p-8 h-screen">
      <block-example
        title="Layout"
        description="Layout animations: change the layout however you like (reorder, filter, flex, grid, classes) and motionLayout glides each element from where it was to where it is now. motionLayoutId hands one element's position to the next one with the same id, for tabs, highlights and shared elements."
        language="html"
        [showBreadcrumbs]="true"
        [exampleTitle]="'Layout'"
        [codeString]="codeExample"
      >
        <div content class="flex flex-wrap gap-[48px] justify-center items-start w-full">
          <div class="flex flex-col gap-[28px] items-start w-[300px] max-w-full">
            <div class="tabs flex p-[4px] rounded-full bg-[#262626] border border-gray-700" role="tablist" aria-label="View">
              @for (t of tabs; track t) {
                <button type="button" role="tab" [attr.aria-selected]="tab() === t" (click)="tab.set(t)"
                  class="relative h-[36px] px-[16px] rounded-full text-sm cursor-pointer transition-colors"
                  [class.text-black]="tab() === t" [class.text-gray-300]="tab() !== t">
                  @if (tab() === t) {
                    <span class="pill absolute inset-0 rounded-full bg-yellow-300" motionLayoutId="tab-pill" aria-hidden="true"></span>
                  }
                  <span class="relative">{{ t }}</span>
                </button>
              }
            </div>

            <button type="button" role="switch" [attr.aria-checked]="on()" (click)="on.set(!on())" aria-label="Switch"
              class="switch flex items-center w-[64px] h-[36px] p-[4px] rounded-full cursor-pointer transition-colors duration-300"
              [class.justify-end]="on()" [class.bg-yellow-300]="on()" [class.bg-gray-700]="!on()">
              <span class="knob block w-[28px] h-[28px] rounded-full bg-white shadow" motionLayout
                [layoutTransition]="{ type: 'spring', stiffness: 700, damping: 30 }"></span>
            </button>

            <p class="text-xs text-gray-400 leading-relaxed">The pill is a new element in each tab; <code>motionLayoutId</code> starts it where the last one was. The knob is moved by <code>justify-content</code> alone.</p>
          </div>

          <!-- Fixed height: the page around the other demos stays put when the list grows -->
          <div class="flex flex-col gap-[16px] w-[340px] max-w-full h-[472px]">
            <div class="flex flex-wrap gap-[8px]">
              <button type="button" class="shuffle h-[32px] px-[12px] rounded-lg bg-[#262626] border border-gray-700 text-sm text-gray-100 cursor-pointer" (click)="shuffle()">Shuffle</button>
              <button type="button" class="filter h-[32px] px-[12px] rounded-lg bg-[#262626] border border-gray-700 text-sm text-gray-100 cursor-pointer"
                [attr.aria-pressed]="odd()" (click)="odd.set(!odd())">{{ odd() ? 'Show all' : 'Odd only' }}</button>
              <button type="button" class="view h-[32px] px-[12px] rounded-lg bg-[#262626] border border-gray-700 text-sm text-gray-100 cursor-pointer"
                (click)="list.set(!list())">{{ list() ? 'Grid' : 'List' }}</button>
            </div>
            <ul class="tiles m-0 p-0 list-none gap-[8px]" [class.grid]="!list()" [class.grid-cols-3]="!list()" [class.flex]="list()" [class.flex-col]="list()">
              @for (n of shown(); track n) {
                <li motionLayout class="tile flex items-center gap-[12px] rounded-xl font-semibold text-black"
                  [class.h-[88px]]="!list()" [class.justify-center]="!list()" [class.h-[40px]]="list()" [class.px-[14px]]="list()"
                  [style.background]="colors[n % colors.length]">
                  <span motionLayoutCorrect>{{ n }}</span>
                  @if (list()) { <span class="text-sm font-normal" motionLayoutCorrect>Item {{ n }}</span> }
                </li>
              }
            </ul>
          </div>
        </div>
      </block-example>
    </div>
  `,
})
export class LayoutExampleComponent {
  readonly colors = COLORS;
  readonly tabs = ['Overview', 'Activity', 'Settings'];
  readonly tab = signal('Overview');
  readonly on = signal(false);

  readonly order = signal([1, 2, 3, 4, 5, 6, 7, 8, 9]);
  readonly odd = signal(false);
  readonly list = signal(false);
  readonly shown = computed(() => this.order().filter(n => !this.odd() || n % 2));

  shuffle() {
    const a = [...this.order()];
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    this.order.set(a);
  }

  codeExample = `<!-- Glides to its new place and size whenever the layout changes;
     motionLayoutCorrect keeps the text from stretching -->
<ul [class.grid]="!list()">
  @for (n of items(); track n) {
    <li motionLayout><span motionLayoutCorrect>{{ n }}</span></li>
  }
</ul>

<!-- Moved by justify-content alone -->
<button [class.justify-end]="on()" (click)="on.set(!on())">
  <span motionLayout></span>
</button>

<!-- Shared element: each tab renders its own pill -->
@for (t of tabs; track t) {
  <button (click)="tab.set(t)">
    @if (tab() === t) { <span class="pill" motionLayoutId="tab-pill"></span> }
    {{ t }}
  </button>
}

<!-- motionLayout       position and size (scales)
     motionLayout="position"   moves only
     motionLayoutCorrect       on content inside: counter-scaled, keeps its size
     [layoutTransition]="{ type: 'spring', stiffness: 700, damping: 30 }" -->`;
}
