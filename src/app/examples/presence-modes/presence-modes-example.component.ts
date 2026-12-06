import { Component, ChangeDetectionStrategy, computed, signal } from '@angular/core';
import { MotionIfDirective, MotionKeyDirective, MotionLayoutDirective, MotionOneDirective, PresenceMode } from 'ngx-motion';
import { BlockExampleComponent } from '../../components/blocks/block-example/block-example.component';

interface Note { id: number; title: string; body: string; colour: string; }

const NOTES: Note[] = [
  { id: 1, title: 'Build passed', body: 'main · 2m 14s', colour: '#86efac' },
  { id: 2, title: 'New comment', body: '“Ship it” on #26', colour: '#93c5fd' },
  { id: 3, title: 'Deploy queued', body: 'Pages · production', colour: '#fde047' },
  { id: 4, title: 'Review requested', body: 'feat/presence-modes', colour: '#f9a8d4' },
];

const STEPS = [
  { title: 'Account', text: 'Pick a name and an email address.', colour: '#fde047' },
  { title: 'Workspace', text: 'Invite your team, or skip for now.', colour: '#93c5fd' },
  { title: 'Done', text: 'You are ready to go.', colour: '#86efac' },
];

/** Presence modes: *motionKey swaps with sync / wait / popLayout, and popLayout lists. */
@Component({
  selector: 'app-presence-modes-example',
  imports: [BlockExampleComponent, MotionOneDirective, MotionKeyDirective, MotionIfDirective, MotionLayoutDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="p-8 h-screen">
      <block-example
        title="Presence Modes"
        description="*motionKey swaps content when a key changes, with an exit and an enter animation. mode: 'wait' plays them one after the other; 'sync' (default) together; 'popLayout' takes the leaving element out of the layout, so what follows moves up straight away and glides with motionLayout. *motionIf and *motionPresence take popLayout too."
        language="html"
        [showBreadcrumbs]="true"
        [exampleTitle]="'Presence Modes'"
        [codeString]="codeExample"
      >
        <div content class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-[16px] w-full max-w-[1120px] max-h-full overflow-y-auto px-[8px] pt-[120px] pb-[72px] md:pt-[72px]">

          <section class="flex flex-col gap-[12px] p-[16px] rounded-2xl bg-[#222] border border-white/[0.06]">
            <div class="flex items-center justify-between gap-[8px]">
              <h3 class="text-sm font-semibold text-gray-200">Swap: wait or sync</h3>
              <div class="modes flex p-[3px] rounded-lg bg-[#1a1a1a]" role="radiogroup" aria-label="Mode">
                @for (m of stepModes; track m) {
                  <button type="button" role="radio" [attr.aria-checked]="stepMode() === m" (click)="stepMode.set(m)"
                    class="px-[10px] h-[26px] rounded-md text-xs cursor-pointer"
                    [class]="stepMode() === m ? 'bg-[#333] text-gray-100' : 'text-gray-400'">{{ m }}</button>
                }
              </div>
            </div>
            <div class="stage grid h-[150px] rounded-xl bg-[#1a1a1a] overflow-hidden">
              <div *motionKey="step(); mode: stepMode(); let i"
                class="slide [grid-area:1/1] flex flex-col justify-center gap-[6px] px-[20px]"
                motionone [initial]="{ opacity: 0, x: 48 * dir() }" [animate]="{ opacity: 1, x: 0 }"
                [exit]="{ opacity: 0, x: -48 * dir(), transition: { duration: 0.25, ease: 'easeIn' } }"
                [transition]="{ type: 'spring', stiffness: 320, damping: 30 }">
                <span class="text-xs font-mono" [style.color]="steps[i].colour">Step {{ i + 1 }} of {{ steps.length }}</span>
                <span class="text-xl font-bold text-gray-100">{{ steps[i].title }}</span>
                <span class="text-sm text-gray-400">{{ steps[i].text }}</span>
              </div>
            </div>
            <div class="flex justify-between">
              <button type="button" class="back h-[30px] px-[12px] rounded-lg border border-gray-700 text-xs text-gray-100 cursor-pointer disabled:opacity-40"
                [disabled]="step() === 0" (click)="go(-1)">← Back</button>
              <button type="button" class="forward h-[30px] px-[12px] rounded-lg bg-yellow-300 text-xs font-semibold text-black cursor-pointer disabled:opacity-40"
                [disabled]="step() === steps.length - 1" (click)="go(1)">Next →</button>
            </div>
            <p class="text-xs text-gray-400">wait: the next step comes in once the last has gone. sync: both at once, stacked in one grid cell. Click quickly in wait mode: it goes straight to the latest step.</p>
          </section>

          <section class="flex flex-col gap-[12px] p-[16px] rounded-2xl bg-[#222] border border-white/[0.06]">
            <div class="flex items-center justify-between gap-[8px]">
              <h3 class="text-sm font-semibold text-gray-200">Dismiss: popLayout</h3>
              <div class="modes flex p-[3px] rounded-lg bg-[#1a1a1a]" role="radiogroup" aria-label="Mode">
                @for (m of listModes; track m) {
                  <button type="button" role="radio" [attr.aria-checked]="listMode() === m" (click)="listMode.set(m)"
                    class="px-[10px] h-[26px] rounded-md text-xs cursor-pointer"
                    [class]="listMode() === m ? 'bg-[#333] text-gray-100' : 'text-gray-400'">{{ m }}</button>
                }
              </div>
            </div>
            <div class="notes relative flex flex-col gap-[8px] h-[232px]">
              @for (n of notes; track n.id) {
                <div *motionIf="!gone().has(n.id); mode: listMode()" motionLayout class="note">
                  <div motionone [initial]="{ opacity: 0, scale: 0.9 }" [animate]="{ opacity: 1, scale: 1 }"
                    [exit]="{ opacity: 0, x: 80, transition: { duration: 0.3, ease: 'easeIn' } }" [transition]="{ duration: 0.25 }"
                    class="flex items-center gap-[10px] h-[52px] px-[12px] rounded-xl bg-[#1a1a1a] border border-white/[0.06]">
                    <span class="w-[8px] h-[8px] rounded-full shrink-0" [style.background]="n.colour"></span>
                    <div class="flex flex-col min-w-0 flex-1">
                      <span class="text-sm text-gray-100 truncate">{{ n.title }}</span>
                      <span class="text-xs text-gray-500 truncate">{{ n.body }}</span>
                    </div>
                    <button type="button" class="dismiss w-[26px] h-[26px] rounded-md text-gray-400 hover:text-gray-100 hover:bg-[#2c2c2c] cursor-pointer"
                      [attr.aria-label]="'Dismiss ' + n.title" (click)="dismiss(n.id)">✕</button>
                  </div>
                </div>
              }
              @if (gone().size === notes.length) {
                <span class="m-auto text-xs text-gray-500">All caught up</span>
              }
            </div>
            <button type="button" class="restore self-start h-[30px] px-[12px] rounded-lg border border-gray-700 text-xs text-gray-100 cursor-pointer disabled:opacity-40"
              [disabled]="!gone().size" (click)="gone.set(empty)">Restore</button>
            <p class="text-xs text-gray-400">popLayout: the rest move up as soon as one starts leaving. sync: they wait for the exit to finish.</p>
          </section>

          <section class="flex flex-col gap-[12px] p-[16px] rounded-2xl bg-[#222] border border-white/[0.06]">
            <h3 class="text-sm font-semibold text-gray-200">Counter: popLayout</h3>
            <div class="flex items-center justify-center h-[150px] rounded-xl bg-[#1a1a1a]">
              <div class="ticker relative flex text-[56px] font-bold text-gray-100 tabular-nums leading-none overflow-hidden h-[64px] items-center">
                <span class="text-gray-500 mr-[6px]">$</span>
                <span *motionKey="price(); mode: 'popLayout'; let p" class="price inline-block"
                  motionone [initial]="{ opacity: 0, y: 40 * trend() }" [animate]="{ opacity: 1, y: 0 }"
                  [exit]="{ opacity: 0, y: -40 * trend(), transition: { duration: 0.2 } }"
                  [transition]="{ type: 'spring', stiffness: 400, damping: 30 }">{{ p }}</span>
              </div>
            </div>
            <div class="flex gap-[8px]">
              <button type="button" class="down h-[30px] px-[12px] rounded-lg border border-gray-700 text-xs text-gray-100 cursor-pointer" (click)="bump(-1)">− 1</button>
              <button type="button" class="up h-[30px] px-[12px] rounded-lg border border-gray-700 text-xs text-gray-100 cursor-pointer" (click)="bump(1)">+ 1</button>
              <button type="button" class="jump h-[30px] px-[12px] rounded-lg bg-yellow-300 text-xs font-semibold text-black cursor-pointer" (click)="bump(111)">+ 111</button>
            </div>
            <p class="text-xs text-gray-400">The old number is lifted out of the line, so the new one takes its place at once and the width changes without a jump. No grid stacking needed.</p>
          </section>
        </div>
      </block-example>
    </div>
  `,
})
export class PresenceModesExampleComponent {
  readonly steps = STEPS;
  readonly stepModes: PresenceMode[] = ['wait', 'sync'];
  readonly listModes: PresenceMode[] = ['popLayout', 'sync'];
  readonly notes = NOTES;
  readonly empty = new Set<number>();

  readonly step = signal(0);
  readonly dir = signal(1);
  readonly stepMode = signal<PresenceMode>('wait');

  readonly listMode = signal<PresenceMode>('popLayout');
  readonly gone = signal(new Set<number>());

  readonly price = signal(42);
  readonly trend = signal(1);

  go(by: number) {
    this.dir.set(by);
    this.step.update(s => Math.min(this.steps.length - 1, Math.max(0, s + by)));
  }

  dismiss(id: number) {
    this.gone.update(g => new Set(g).add(id));
  }

  bump(by: number) {
    this.trend.set(Math.sign(by));
    this.price.update(p => Math.max(0, p + by));
  }

  codeExample = `<!-- Swap on a key: the old step exits, then the new one enters -->
<div class="stage" style="display: grid">
  <div *motionKey="step(); mode: 'wait'; let i"
    style="grid-area: 1 / 1"
    motionone [initial]="{ opacity: 0, x: 48 }" [animate]="{ opacity: 1, x: 0 }"
    [exit]="{ opacity: 0, x: -48 }">
    {{ steps[i].title }}
  </div>
</div>

<!-- popLayout: the rest glide up while one leaves (parent is position: relative) -->
<div class="list" style="position: relative">
  @for (n of notes; track n.id) {
    <div *motionIf="!gone().has(n.id); mode: 'popLayout'" motionLayout>
      <div motionone [exit]="{ opacity: 0, x: 80 }">{{ n.title }}</div>
    </div>
  }
</div>

<!-- A counter: the old number is lifted out of the line -->
<span *motionKey="price(); mode: 'popLayout'; let p"
  motionone [initial]="{ opacity: 0, y: 40 }" [animate]="{ opacity: 1, y: 0 }"
  [exit]="{ opacity: 0, y: -40 }">{{ p }}</span>`;
}
