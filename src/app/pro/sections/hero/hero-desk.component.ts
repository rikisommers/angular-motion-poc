import { ChangeDetectionStrategy, Component, computed, input, signal, viewChildren } from '@angular/core';
import { MotionDragDirective, MotionFollowPointerDirective, MotionMagneticDirective } from 'ngx-motion';
import { ProSplitTextComponent } from '../../components/split-text.component';
import { EASE_OUT } from '../../shared/motion-presets';
import { ProButtonComponent, ProRevealDirective } from '../../ui';

export type DeskItemKind = 'photo' | 'note' | 'card' | 'sticker' | 'ticket' | 'mug' | 'pencil';
export interface DeskItem {
  kind: DeskItemKind;
  /** Resting position, in % of the free space: 0 is flush left / top, 100 flush right / bottom. */
  x: number; y: number;
  /** Resting tilt, in degrees. */
  r: number;
  title?: string; text?: string;
  /** Background for photos, notes and stickers. */
  tone?: string;
  /** Hide on narrow screens, where the desk is smaller. */
  wide?: boolean;
}

/**
 * Portfolio hero laid out as a desk: polaroids, sticky notes, a business card
 * and odds and ends you can pick up and throw around (they stay on the desk).
 * Whatever you pick up comes to the top. A small label follows the pointer over
 * things you can move, and "Tidy up" springs everything back.
 */
@Component({
  selector: 'pro-hero-desk',
  imports: [MotionDragDirective, MotionFollowPointerDirective, MotionMagneticDirective, ProSplitTextComponent, ProButtonComponent, ProRevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    :host { display: block; }
    .desk { position: relative; min-height: max(640px, calc(100vh - 65px)); overflow: hidden; display: grid; place-items: center;
      background: radial-gradient(circle at 1px 1px, color-mix(in srgb, var(--pro-fg) 14%, transparent) 1px, transparent 0) 0 0 / 22px 22px; }
    .intro { position: relative; z-index: 1; max-width: 640px; padding: 96px 24px; text-align: center; display: grid; justify-items: center; pointer-events: none; }
    .intro a, .intro button { pointer-events: auto; }
    .hi { font-family: var(--pro-font-mono); font-size: 13px; color: var(--pro-accent-ink); }
    h1 { margin-top: 16px; font-size: clamp(40px, 6vw, 76px); line-height: .98; letter-spacing: -0.045em; font-weight: 650; }
    .sub { margin-top: 20px; max-width: 480px; font-size: 18px; line-height: 1.55; color: var(--pro-muted); }
    .ctas { margin-top: 30px; display: flex; gap: 12px; flex-wrap: wrap; justify-content: center; }

    /* Things on the desk. The outer box moves; the inner one carries the tilt and the lift. */
    .item { position: absolute; z-index: 2; cursor: grab; user-select: none; -webkit-user-select: none; touch-action: none; }
    .item.motion-dragging { cursor: grabbing; }
    .thing { rotate: var(--r); transition: scale .25s cubic-bezier(.22, 1, .36, 1), box-shadow .25s, rotate .4s cubic-bezier(.22, 1, .36, 1);
      box-shadow: 0 10px 24px -12px rgba(40, 30, 20, .35); }
    .item.motion-dragging .thing { scale: 1.06; rotate: calc(var(--r) * .4); box-shadow: 0 30px 50px -18px rgba(40, 30, 20, .45); }
    .photo { width: 168px; padding: 10px 10px 14px; background: #fffdf8; border-radius: 4px; color: #222; }
    .photo .img { aspect-ratio: 1; border-radius: 2px; background: var(--tone); }
    .photo span { display: block; margin-top: 10px; font-size: 13px; font-family: var(--pro-font-mono); }
    .note { width: 158px; min-height: 140px; padding: 16px; box-sizing: border-box; background: var(--tone); color: #2a2418; font-size: 15px; line-height: 1.35;
      border-radius: 2px; font-weight: 500; white-space: pre-line; }
    .note b { display: block; font-size: 11px; letter-spacing: .08em; text-transform: uppercase; margin-bottom: 8px; opacity: .6; font-weight: 600; }
    .card { width: 228px; padding: 18px 20px; box-sizing: border-box; border-radius: 8px; background: #17171a; color: #f5f5f4; }
    .card strong { display: block; font-size: 17px; letter-spacing: -0.01em; }
    .card span { display: block; margin-top: 2px; font-size: 12px; color: #a8a29e; }
    .card em { display: block; margin-top: 22px; font-style: normal; font-family: var(--pro-font-mono); font-size: 12px; color: var(--pro-accent); }
    .sticker { width: 108px; height: 108px; border-radius: 50%; display: grid; place-items: center; text-align: center; background: var(--tone); color: #1c1917;
      font-weight: 700; font-size: 13px; line-height: 1.15; text-transform: uppercase; letter-spacing: .04em; border: 4px solid #fff; box-sizing: border-box; }
    .ticket { width: 200px; display: flex; background: #f6e7c8; color: #3b2f1e; border-radius: 6px; font-family: var(--pro-font-mono); font-size: 11px; }
    .ticket div { padding: 14px; flex: 1; } .ticket div + div { flex: 0 0 52px; border-left: 2px dashed rgba(59, 47, 30, .3); display: grid; place-items: center;
      writing-mode: vertical-rl; }
    .ticket b { display: block; font-size: 15px; margin: 4px 0; font-family: inherit; }
    .mug { width: 108px; height: 108px; border-radius: 50%; background: radial-gradient(circle at 50% 50%, #3a2416 0 52%, #f5f2ec 53% 66%, #e7e1d6 67%); position: relative; }
    .mug::after { content: ''; position: absolute; right: -24px; top: 38px; width: 30px; height: 30px; border-radius: 0 50% 50% 0; border: 8px solid #e7e1d6;
      border-left: none; box-sizing: border-box; }
    .pencil { width: 220px; height: 16px; border-radius: 2px 8px 8px 2px; background: linear-gradient(90deg, #f0abfc 0 10%, #d4d4d8 10% 16%, #fbbf24 16% 86%, #f5d0a9 86% 96%, #3f3f46 96%);
      clip-path: polygon(0 0, 86% 0, 100% 50%, 86% 100%, 0 100%); }

    .tidy { position: absolute; z-index: 3; right: 20px; bottom: 20px; height: 36px; padding: 0 14px; border-radius: 999px; border: 1px solid var(--pro-border-strong);
      background: var(--pro-surface); color: var(--pro-fg); font-size: 13px; cursor: pointer; transition: opacity .3s; }
    .tidy:disabled { opacity: 0; pointer-events: none; }
    .label { position: absolute; z-index: 4; left: 0; top: 0; pointer-events: none; }
    .label span { display: block; translate: 26px 22px; padding: 5px 10px; border-radius: 999px; background: var(--pro-fg); color: var(--pro-bg); font-size: 12px;
      font-weight: 600; white-space: nowrap; transition: opacity .2s, scale .2s; }
    .label span.off { opacity: 0; scale: .6; }
    @media (max-width: 760px) {
      .item.wide { display: none; }
      .photo { width: 104px; padding: 7px 7px 10px; } .photo span { font-size: 11px; margin-top: 6px; } .note { width: 120px; min-height: 100px; padding: 12px; font-size: 13px; }
      .card { width: 184px; } .sticker { width: 92px; height: 92px; font-size: 11px; }
      .intro { padding: 200px 20px 240px; }
    }
  `],
  template: `
    <div class="desk" #desk>
      <div class="intro">
        <span class="hi" proReveal>{{ hello() }}</span>
        <h1><pro-split-text [text]="headline()" by="words" [stagger]="0.05" [delay]="0.1" /></h1>
        <p class="sub" proReveal [transition]="{ duration: 0.8, ease: ease, delay: 0.4 }">{{ sub() }}</p>
        <div class="ctas" proReveal [transition]="{ duration: 0.8, ease: ease, delay: 0.5 }">
          <a proButton="primary" size="lg" href="#work" motionMagnetic>{{ primaryCta() }}</a>
          <a proButton="secondary" size="lg" href="#contact" [motionMagnetic]="0.2">{{ secondaryCta() }}</a>
        </div>
      </div>

      @for (it of items(); track $index; let i = $index) {
        <div class="item" [class.wide]="it.wide" [style.left.%]="it.x" [style.top.%]="it.y" [style.translate]="'-' + it.x + '% -' + it.y + '%'" [style.zIndex]="z()[i]" [style.--r]="it.r + 'deg'"
          motionDrag dragConstraints="parent" [dragElastic]="0.2" [attr.aria-label]="it.title || it.kind" role="img"
          (pointerenter)="over.set(true)" (pointerleave)="over.set(false)" (dragStart)="lift(i)" (dragEnd)="moved.set(true)">
          <div class="thing" [class]="it.kind" [style.--tone]="it.tone">
            @switch (it.kind) {
              @case ('photo') { <div class="img"></div><span>{{ it.title }}</span> }
              @case ('note') { <b>{{ it.title }}</b>{{ it.text }} }
              @case ('card') { <strong>{{ it.title }}</strong><span>{{ it.text }}</span><em>{{ email() }}</em> }
              @case ('sticker') { {{ it.title }} }
              @case ('ticket') { <div>ADMIT ONE<b>{{ it.title }}</b>{{ it.text }}</div><div>№ 0412</div> }
            }
          </div>
        </div>
      }

      <span class="label" aria-hidden="true" [motionFollowPointer]="desk" [followHide]="false"
        [followTransition]="{ type: 'spring', stiffness: 600, damping: 40 }"><span [class.off]="!over()">{{ dragging() ? 'wheee' : 'drag me' }}</span></span>
      <button type="button" class="tidy" (click)="tidy()" [disabled]="!moved()">Tidy up</button>
    </div>
  `,
})
export class ProHeroDeskComponent {
  readonly hello = input('Hi, I’m Juno');
  readonly headline = input('I design playful software that still gets out of your way.');
  readonly sub = input('Product designer and illustrator. Ten years of apps, tools and the odd museum installation. Have a look around the desk.');
  readonly primaryCta = input('See the work');
  readonly secondaryCta = input('Say hello');
  readonly email = input('juno@example.com');
  readonly items = input<DeskItem[]>([
    { kind: 'photo', x: 4, y: 8, r: -8, title: 'Wayfinding, 2026', tone: 'linear-gradient(150deg, #ff7a45, #ffd166 60%, #06d6a0)' },
    { kind: 'note', x: 94, y: 6, r: 6, title: 'Currently', text: 'Designing calm tools at Fieldwork.', tone: '#ffe873' },
    { kind: 'card', x: 90, y: 90, r: -4, title: 'Juno Park', text: 'Product designer · Illustrator' },
    { kind: 'sticker', x: 8, y: 88, r: 12, title: 'Open for work ✶', tone: '#a7f3d0' },
    { kind: 'photo', x: 98, y: 48, r: 9, title: 'Tiny planets', tone: 'radial-gradient(circle at 40% 40%, #c4b5fd, #312e81 70%)', wide: true },
    { kind: 'note', x: 2, y: 50, r: -3, title: 'To do', text: '☑ portfolio\n☐ reply to everyone\n☐ water plants', tone: '#fbcfe8', wide: true },
    { kind: 'ticket', x: 32, y: 98, r: -6, title: 'Design Week', text: 'Row F · Seat 12', wide: true },
    { kind: 'mug', x: 72, y: 4, r: 0, wide: true },
    { kind: 'pencil', x: 60, y: 97, r: 14, wide: true },
  ]);

  readonly ease = EASE_OUT;
  readonly over = signal(false);
  readonly moved = signal(false);
  private readonly drags = viewChildren(MotionDragDirective);
  readonly dragging = computed(() => this.drags().some(d => d.dragging()));

  /** Stacking order: whatever was picked up last is on top. */
  private readonly order = signal<number[]>([]);
  readonly z = computed(() => {
    const order = this.order();
    return this.items().map((_, i) => 2 + Math.max(0, order.indexOf(i) + 1));
  });

  lift(i: number) {
    this.order.update(o => [...o.filter(k => k !== i), i]);
  }

  /** Everything back where it started. */
  tidy() {
    this.drags().forEach(d => d.moveTo(0, 0));
    this.moved.set(false);
  }
}
