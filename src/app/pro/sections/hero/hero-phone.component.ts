import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';
import { MotionMagneticDirective, MotionScrollDirective, ScrollOffset } from 'ngx-motion';
import { ProSplitTextComponent } from '../../components/split-text.component';
import { ProPhoneComponent } from '../../components/phone-frame.component';
import { ProSwipeStackComponent, SwipeEvent } from '../../components/swipe-stack.component';
import { ProCursorGlowComponent } from '../../components/cursor-glow.component';
import { EASE_OUT } from '../../shared/motion-presets';
import { ProButtonComponent, ProRevealDirective } from '../../ui';

export interface Flashcard { word: string; say: string; means: string; lang: string; }

/** From the top of the section until it has scrolled out. */
const OUT: ScrollOffset = ['start start', 'end start'];

/**
 * Mobile app hero: headline and magnetic calls to action beside a phone you
 * can actually use. Swipe its flashcards right ("Got it") or left ("Again");
 * the progress bar fills as you learn. As the page scrolls, the phone sinks
 * and turns while the floating badges drift at their own speeds.
 */
@Component({
  selector: 'pro-hero-phone',
  imports: [
    MotionMagneticDirective, MotionScrollDirective, ProSplitTextComponent, ProPhoneComponent, ProSwipeStackComponent, ProCursorGlowComponent,
    ProButtonComponent, ProRevealDirective,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    :host { display: block; position: relative; overflow: hidden; }
    .inner { position: relative; z-index: 1; max-width: 1180px; margin: 0 auto; padding: 72px 24px 88px; display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 460px); gap: 48px; align-items: center; }
    .copy { display: flex; flex-direction: column; align-items: flex-start; }
    .kicker { font-family: var(--pro-font-mono); font-size: 13px; color: var(--pro-accent-ink); }
    h1 { margin-top: 18px; font-size: clamp(44px, 6.6vw, 84px); line-height: .96; letter-spacing: -0.045em; font-weight: 650; }
    .sub { margin-top: 22px; max-width: 460px; font-size: 18px; line-height: 1.55; color: var(--pro-muted); }
    .ctas { margin-top: 32px; display: flex; gap: 12px; flex-wrap: wrap; }
    .rating { margin-top: 24px; display: flex; align-items: center; gap: 10px; font-size: 14px; color: var(--pro-subtle); }
    .rating b { color: var(--pro-fg); letter-spacing: .1em; }
    .stage { position: relative; display: grid; place-items: center; min-height: 640px; }
    .chip { position: absolute; z-index: 2; display: inline-flex; align-items: center; gap: 8px; padding: 10px 14px; border-radius: 14px;
      background: var(--pro-surface); border: 1px solid var(--pro-border); box-shadow: var(--pro-shadow); font-size: 14px; font-weight: 600; white-space: nowrap; }
    .chip small { font-weight: 400; color: var(--pro-subtle); }
    .c1 { top: 13%; left: -4%; } .c2 { top: 46%; right: -6%; } .c3 { bottom: 12%; left: 2%; }
    /* Inside the phone */
    .app { flex: 1; display: flex; flex-direction: column; padding: 8px 16px 16px; gap: 14px; }
    .top { display: flex; align-items: center; gap: 10px; font-size: 13px; font-weight: 600; }
    .bar { flex: 1; height: 8px; border-radius: 8px; background: var(--pro-surface-2); overflow: hidden; }
    .bar span { display: block; height: 100%; background: var(--pro-accent); border-radius: 8px; transition: width .5s cubic-bezier(.22, 1, .36, 1); }
    pro-swipe-stack { flex: 1; align-content: start; gap: 14px; }
    pro-swipe-stack ::ng-deep .btns button { height: 38px; padding: 0 16px; font-size: 13px; }
    .card { position: relative; height: 100%; box-sizing: border-box; border-radius: 22px; padding: 20px; display: flex; flex-direction: column;
      background: var(--pro-surface); border: 1px solid var(--pro-border); box-shadow: 0 12px 30px -16px rgba(0, 0, 0, .35); }
    .lang { font-family: var(--pro-font-mono); font-size: 11px; letter-spacing: .08em; text-transform: uppercase; color: var(--pro-subtle); }
    .word { margin-top: auto; font-size: 30px; line-height: 1.05; font-weight: 650; letter-spacing: -0.03em; }
    .say { margin-top: 6px; font-size: 13px; color: var(--pro-subtle); }
    .means { margin-top: auto; padding-top: 14px; border-top: 1px dashed var(--pro-border-strong); font-size: 15px; color: var(--pro-muted); }
    .stamp { position: absolute; top: 18px; padding: 4px 10px; border: 2px solid; border-radius: 8px; font-weight: 700; font-size: 13px; letter-spacing: .06em;
      opacity: 0; }
    .stamp.ok { right: 16px; color: var(--pro-success); rotate: 10deg; }
    .stamp.no { left: 16px; color: var(--pro-danger); rotate: -10deg; }
    .done { text-align: center; font-size: 14px; color: var(--pro-muted); }
    @media (max-width: 920px) {
      .inner { grid-template-columns: 1fr; padding-top: 56px; }
      .stage { min-height: 600px; }
      .c1 { left: 0; } .c2 { right: 0; }
    }
  `],
  template: `
    <pro-cursor-glow [size]="640" />
    <div class="inner" #hero>
      <div class="copy">
        <span class="kicker" proReveal>{{ kicker() }}</span>
        <h1><pro-split-text [text]="headline()" by="words" [stagger]="0.06" [delay]="0.1" /></h1>
        <p class="sub" proReveal [transition]="{ duration: 0.8, ease: ease, delay: 0.45 }">{{ sub() }}</p>
        <div class="ctas" proReveal [transition]="{ duration: 0.8, ease: ease, delay: 0.55 }">
          <a proButton="accent" size="lg" href="#" motionMagnetic>{{ primaryCta() }}</a>
          <a proButton="secondary" size="lg" href="#how" [motionMagnetic]="0.2">{{ secondaryCta() }}</a>
        </div>
        <p class="rating" proReveal [transition]="{ duration: 0.8, ease: ease, delay: 0.65 }"><b aria-hidden="true">★★★★★</b>{{ rating() }}</p>
      </div>

      <div class="stage">
        <div [motionScroll]="{ y: [0, 140], rotate: [0, -8] }" [scrollTarget]="hero" [scrollOffset]="out">
          <pro-phone [width]="300" proReveal [initial]="{ opacity: 0, y: 60 }" [transition]="{ duration: 1, ease: ease, delay: 0.25 }">
            <div class="app">
              <div class="top">
                <span aria-hidden="true">✕</span>
                <div class="bar" role="progressbar" aria-label="Cards learned" [attr.aria-valuenow]="learned()" [attr.aria-valuemax]="goal()">
                  <span [style.width.%]="learned() / goal() * 100"></span>
                </div>
                <span>{{ learned() }}/{{ goal() }}</span>
              </div>
              <pro-swipe-stack [items]="cards()" leftLabel="Again" rightLabel="Got it" [width]="268" [height]="340" (swiped)="onSwipe($event)">
                <ng-template let-c>
                  <div class="card">
                    <span class="lang">{{ c.lang }}</span>
                    <span class="stamp ok" data-swipe="right">GOT IT</span>
                    <span class="stamp no" data-swipe="left">AGAIN</span>
                    <span class="word">{{ c.word }}</span>
                    <span class="say">{{ c.say }}</span>
                    <span class="means">{{ c.means }}</span>
                  </div>
                </ng-template>
              </pro-swipe-stack>
            </div>
          </pro-phone>
        </div>
        <span class="chip c1" aria-hidden="true" [motionScroll]="{ y: [0, -140] }" [scrollTarget]="hero" [scrollOffset]="out">🔥 12 <small>day streak</small></span>
        <span class="chip c2" aria-hidden="true" [motionScroll]="{ y: [0, -60] }" [scrollTarget]="hero" [scrollOffset]="out">+20 XP <small>today</small></span>
        <span class="chip c3" aria-hidden="true" [motionScroll]="{ y: [0, -220] }" [scrollTarget]="hero" [scrollOffset]="out">🎧 <small>Listening unlocked</small></span>
      </div>
    </div>
  `,
})
export class ProHeroPhoneComponent {
  readonly kicker = input('New: speaking practice');
  readonly headline = input('Five minutes a day. A new language by spring.');
  readonly sub = input('Pip turns words into a quick daily swipe. Keep what you know, see the rest again tomorrow, at exactly the right moment.');
  readonly primaryCta = input('Get Pip, free');
  readonly secondaryCta = input('How it works');
  readonly rating = input('4.9 from 38,000 learners');
  readonly goal = input(10);
  readonly cards = input<Flashcard[]>([
    { lang: 'Spanish', word: 'la mariposa', say: 'mah-ree-POH-sah', means: 'the butterfly' },
    { lang: 'French', word: 'le parapluie', say: 'luh pah-rah-PLWEE', means: 'the umbrella' },
    { lang: 'Italian', word: 'la colazione', say: 'koh-lah-TSYOH-neh', means: 'breakfast' },
    { lang: 'German', word: 'die Brücke', say: 'dee BRÜK-uh', means: 'the bridge' },
    { lang: 'Portuguese', word: 'a saudade', say: 'sow-DAH-jee', means: 'a longing for something gone' },
    { lang: 'Japanese', word: 'ありがとう', say: 'a-ri-ga-tō', means: 'thank you' },
  ]);

  readonly learned = signal(3);
  readonly out = OUT;
  readonly ease = EASE_OUT;

  onSwipe(e: SwipeEvent<Flashcard>) {
    if (e.direction === 'right') this.learned.update(n => (n >= this.goal() ? 1 : n + 1));
  }
}
