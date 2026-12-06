import { Component, ChangeDetectionStrategy, ElementRef, afterNextRender, signal, viewChild } from '@angular/core';
import { AnimationControls, injectAnimate, mapSignal, motionSignal, stagger, MotionStyleDirective } from 'ngx-motion';
import { BlockExampleComponent } from '../../components/blocks/block-example/block-example.component';

const sleep = (ms: number) => new Promise(r => setTimeout(r, ms));

@Component({
  selector: 'app-animate-code-example',
  imports: [BlockExampleComponent, MotionStyleDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="p-8 h-screen">
      <block-example
        title="Animate from Code"
        description="injectAnimate() animates from TypeScript: in a click handler, after a request, in a sequence. Selectors are looked up inside the component only, everything stops when the component is destroyed, and it returns controls you can await, pause or speed up."
        language="typescript"
        [showBreadcrumbs]="true"
        [exampleTitle]="'Animate from Code'"
        [codeString]="codeExample"
      >
        <div content class="grid grid-cols-1 md:grid-cols-2 gap-[16px] w-full max-w-[880px] max-h-full overflow-y-auto px-[8px] pt-[120px] pb-[72px] md:pt-[72px]">

          <section class="flex flex-col gap-[10px] p-[16px] rounded-2xl bg-[#222] border border-white/[0.06]">
            <div class="flex items-center justify-between">
              <h3 class="text-sm font-semibold text-gray-200">A sequence</h3>
              <button type="button" class="reset-send h-[28px] px-[10px] rounded-lg bg-[#2c2c2c] border border-gray-700 text-xs text-gray-100 cursor-pointer" (click)="resetSend()">Reset</button>
            </div>
            <div class="relative flex items-center justify-center h-[150px] overflow-hidden rounded-xl bg-[#1a1a1a]">
              <button type="button" class="send relative flex items-center gap-[10px] h-[48px] px-[20px] rounded-full bg-sky-300 text-black font-semibold cursor-pointer" (click)="send()" [disabled]="sending()">
                <svg class="plane" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M22 2 11 13" /><path d="M22 2 15 22 11 13 2 9 22 2z" />
                </svg>
                <span class="label">Send</span>
              </button>
              <svg class="tick absolute" viewBox="0 0 52 52" width="56" height="56" fill="none" stroke="#86efac" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" style="opacity: 0; pointer-events: none">
                <circle cx="26" cy="26" r="23" /><path d="M15 27 L23 35 L38 18" />
              </svg>
            </div>
            <p class="text-xs text-gray-400">Squeeze, fly off, shrink away, then draw a tick: one awaited sequence.</p>
          </section>

          <section class="flex flex-col gap-[10px] p-[16px] rounded-2xl bg-[#222] border border-white/[0.06]">
            <div class="flex items-center justify-between gap-[8px]">
              <h3 class="text-sm font-semibold text-gray-200">Stagger from code</h3>
              <div class="flex gap-[6px]">
                @for (f of froms; track f) {
                  <button type="button" [class]="'from-' + f + ' h-[28px] px-[10px] rounded-lg bg-[#2c2c2c] border border-gray-700 text-xs text-gray-100 cursor-pointer'" (click)="staggerIn(f)">{{ f }}</button>
                }
              </div>
            </div>
            <ul class="grid grid-cols-4 gap-[8px] h-[150px] p-[10px] m-0 list-none rounded-xl bg-[#1a1a1a]">
              @for (i of tiles; track i) {
                <li class="tile rounded-lg bg-[#2c2c2c] border border-gray-700 flex items-center justify-center text-xs text-gray-400">{{ i }}</li>
              }
            </ul>
            <p class="text-xs text-gray-400">stagger(0.04, &#123; from &#125;) gives each tile its own delay.</p>
          </section>

          <section class="flex flex-col gap-[10px] p-[16px] rounded-2xl bg-[#222] border border-white/[0.06]">
            <div class="flex items-center justify-between">
              <h3 class="text-sm font-semibold text-gray-200">After a request</h3>
              <button type="button" class="load h-[28px] px-[10px] rounded-lg bg-[#2c2c2c] border border-gray-700 text-xs text-gray-100 cursor-pointer" (click)="load()" [disabled]="loading()">{{ loading() ? 'Loading…' : 'Fetch stats' }}</button>
            </div>
            <div class="flex flex-col justify-center gap-[12px] h-[150px] px-[16px] rounded-xl bg-[#1a1a1a]">
              <div class="flex items-baseline gap-[8px]">
                <span class="visits text-[40px] font-bold text-gray-100 tabular-nums leading-none">{{ visitsLabel() }}</span>
                <span class="text-xs text-gray-500">visits</span>
              </div>
              <div class="h-[8px] rounded-full bg-[#333] overflow-hidden"><div class="h-full rounded-full bg-emerald-300" [motionStyle]="{ width: barWidth }"></div></div>
              <div class="dots flex gap-[6px] h-[8px]">
                @for (d of [0, 1, 2]; track d) { <span class="dot w-[8px] h-[8px] rounded-full bg-gray-500" style="opacity: 0.2"></span> }
              </div>
            </div>
            <p class="text-xs text-gray-400">Dots pulse while it loads; then animate(this.visits, total) counts up to the answer.</p>
          </section>

          <section class="flex flex-col gap-[10px] p-[16px] rounded-2xl bg-[#222] border border-white/[0.06]">
            <h3 class="text-sm font-semibold text-gray-200">Controls</h3>
            <div #track class="track relative flex items-center h-[150px] px-[16px] rounded-xl bg-[#1a1a1a]">
              <div class="absolute left-[16px] right-[16px] h-[2px] bg-[#333]"></div>
              <div class="ball relative w-[36px] h-[36px] rounded-full bg-pink-300"></div>
            </div>
            <div class="flex flex-wrap items-center gap-[6px]">
              <button type="button" class="pause h-[28px] px-[10px] rounded-lg bg-[#2c2c2c] border border-gray-700 text-xs text-gray-100 cursor-pointer" (click)="togglePause()">{{ paused() ? 'Play' : 'Pause' }}</button>
              <button type="button" class="reverse h-[28px] px-[10px] rounded-lg bg-[#2c2c2c] border border-gray-700 text-xs text-gray-100 cursor-pointer" (click)="reverse()">Reverse</button>
              <label class="flex items-center gap-[6px] text-xs text-gray-400 ml-auto">speed
                <input class="speed w-[90px] accent-pink-300" type="range" min="0.25" max="3" step="0.25" [value]="speed()" (input)="setSpeed($event)" />
                <span class="font-mono text-gray-200 w-[34px]">{{ speed() }}×</span>
              </label>
            </div>
            <p class="text-xs text-gray-400">The returned controls: pause(), play(), speed, time.</p>
          </section>
        </div>
      </block-example>
    </div>
  `,
})
export class AnimateCodeExampleComponent {
  private readonly animate = injectAnimate();

  // A sequence
  readonly sending = signal(false);
  private sendRun?: AnimationControls;

  async send() {
    this.sending.set(true);
    this.sendRun = this.animate([
      ['.send', { scale: 0.92 }, { duration: 0.12 }],
      ['.send', { scale: 1 }, { duration: 0.3, ease: 'backOut' }],
      ['.plane', { x: 140, y: -90, rotate: 20, opacity: 0 }, { duration: 0.45, ease: 'easeIn', at: '-0.2' }],
      ['.label', { opacity: 0 }, { duration: 0.15, at: '<' }],
      ['.send', { scale: 0, opacity: 0 }, { duration: 0.25, ease: 'backIn' }],
      ['.tick', { opacity: 1, scale: [0.6, 1] }, { duration: 0.35, ease: 'backOut' }],
      ['.tick circle', { pathLength: [0, 1] }, { duration: 0.4, at: '<' }],
      ['.tick path', { pathLength: [0, 1] }, { duration: 0.3, ease: 'easeOut' }],
    ]);
    await this.sendRun;
  }

  async resetSend() {
    // Stop the send sequence only (animate.stop() would stop everything, the ball too)
    this.sendRun?.stop();
    await this.animate([
      ['.tick', { opacity: 0, scale: 0.6 }, { duration: 0.15 }],
      ['.plane', { x: 0, y: 0, rotate: 0, opacity: 1 }, { duration: 0 }],
      ['.send', { scale: [0.8, 1], opacity: 1 }, { duration: 0.3, ease: 'backOut' }],
      ['.label', { opacity: 1 }, { duration: 0.2, at: '<' }],
    ]);
    this.sending.set(false);
  }

  // Stagger from code
  readonly froms = ['first', 'center', 'last'] as const;
  readonly tiles = Array.from({ length: 12 }, (_, i) => i + 1);

  staggerIn(from: 'first' | 'center' | 'last') {
    this.animate('.tile', { opacity: [0, 1], scale: [0.6, 1], y: [10, 0] }, { delay: stagger(0.04, { from }), type: 'spring', stiffness: 400, damping: 22 });
  }

  // After a request
  readonly loading = signal(false);
  readonly visits = motionSignal(0);
  readonly visitsLabel = mapSignal(this.visits, v => Math.round(v).toLocaleString());
  readonly barWidth = mapSignal(this.visits, [0, 50000], ['0%', '100%']);

  async load() {
    this.loading.set(true);
    const pulse = this.animate('.dot', { opacity: [0.2, 1, 0.2] }, { duration: 0.8, repeat: Infinity, delay: stagger(0.15) });
    const total = await this.fetchStats();
    pulse.stop();
    this.animate('.dot', { opacity: 0.2 }, { duration: 0.2 });
    await this.animate(this.visits, total, { duration: 1.2, ease: 'easeOut' });
    this.loading.set(false);
  }

  /** Stands in for an HTTP call. */
  private async fetchStats() {
    await sleep(900);
    return 8000 + Math.round(Math.random() * 40000);
  }

  // Controls
  readonly paused = signal(false);
  readonly speed = signal(1);
  private ball?: AnimationControls;
  private readonly track = viewChild.required<ElementRef<HTMLElement>>('track');

  constructor() {
    // Browser only: afterNextRender doesn't run on the server
    afterNextRender(() => this.startBall());
  }

  private startBall() {
    const distance = this.track().nativeElement.clientWidth - 32 - 36;
    this.ball = this.animate('.ball', { x: [0, distance] }, { duration: 2, ease: 'easeInOut', repeat: Infinity, repeatType: 'reverse' });
  }

  togglePause() {
    if (!this.ball) return;
    if (this.paused()) this.ball.play(); else this.ball.pause();
    this.paused.update(p => !p);
  }

  reverse() {
    if (!this.ball) return;
    this.ball.speed = -this.ball.speed;
  }

  setSpeed(e: Event) {
    const v = +(e.target as HTMLInputElement).value;
    this.speed.set(v);
    if (this.ball) this.ball.speed = Math.sign(this.ball.speed || 1) * v;
  }

  codeExample = `import { injectAnimate, stagger, motionSignal } from '@hilux/ngx-motion';

private readonly animate = injectAnimate();

// A sequence: each step starts when the last ends; \`at\` overlaps them
async send() {
  await this.animate([
    ['.send', { scale: 0.92 }, { duration: 0.12 }],
    ['.send', { scale: 1 }, { duration: 0.3, ease: 'backOut' }],
    ['.plane', { x: 140, y: -90, opacity: 0 }, { duration: 0.45, at: '-0.2' }],
    ['.tick path', { pathLength: [0, 1] }, { duration: 0.3 }],
  ]);
}

// Stagger
this.animate('.tile', { opacity: [0, 1], y: [10, 0] }, { delay: stagger(0.04, { from: 'center' }) });

// After a request: animate a number signal
readonly visits = motionSignal(0);
const total = await firstValueFrom(this.http.get<number>('/api/visits'));
await this.animate(this.visits, total, { duration: 1.2 });

// Controls
const ball = this.animate('.ball', { x: [0, 260] }, { duration: 2, repeat: Infinity, repeatType: 'reverse' });
ball.pause(); ball.play(); ball.speed = 2;`;
}
