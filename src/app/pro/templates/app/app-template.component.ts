import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MotionOneDirective, MotionScrollDirective, MotionTiltDirective, SCROLL_THROUGH } from 'ngx-motion';
import { ProPageDirective } from '../../shared/pro-page';
import { NavLink, ProNavLaunchComponent } from '../../sections/navbar/nav-launch.component';
import { ProHeroPhoneComponent } from '../../sections/hero/hero-phone.component';
import { ProScrollStoryComponent, StoryStep } from '../../sections/scroll/scroll-story.component';
import { ProVelocityMarqueeComponent } from '../../sections/scroll/velocity-marquee.component';
import { ProTiltFeaturesComponent, TiltFeature } from '../../sections/features/tilt-features.component';
import { PricingTier, ProPricingTiersComponent } from '../../sections/pricing/pricing-tiers.component';
import { FaqItem, ProFaqComponent } from '../../sections/faq/faq.component';
import { ProCtaPanelComponent } from '../../sections/cta/cta-panel.component';
import { ProFooterMinimalComponent } from '../../sections/footer/footer-minimal.component';
import { ProPhoneComponent } from '../../components/phone-frame.component';
import { ProDragCarouselComponent } from '../../components/drag-carousel.component';
import { ProSectionComponent, ProSectionHeaderComponent, ProRevealDirective } from '../../ui';

interface Screen { name: string; caption: string; bg: string; kind: 'home' | 'cards' | 'listen' | 'streak' | 'chat' | 'words'; }

/**
 * "App": launch page for Pip, a fictional language-learning app. A hero phone
 * you can swipe, a pinned scroll story whose phone turns and changes screen as
 * you scroll, a velocity marquee of greetings, tilt feature cards and a
 * draggable carousel of every screen.
 */
@Component({
  selector: 'pro-app-template',
  imports: [
    MotionOneDirective, MotionScrollDirective, MotionTiltDirective, ProPageDirective, ProNavLaunchComponent, ProHeroPhoneComponent,
    ProScrollStoryComponent, ProVelocityMarqueeComponent, ProTiltFeaturesComponent, ProPricingTiersComponent, ProFaqComponent, ProCtaPanelComponent,
    ProFooterMinimalComponent, ProPhoneComponent, ProDragCarouselComponent, ProSectionComponent, ProSectionHeaderComponent, ProRevealDirective,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    :host { display: block; }
    .page { height: 100vh; overflow-y: auto; overflow-x: hidden; scroll-padding-top: 72px; position: relative; }
    /* Pip's coral accent */
    .page[data-pro-theme='light'] { --pro-accent: #ff6a3d; --pro-accent-fg: #ffffff; --pro-accent-ink: #d9431f; --pro-bg: #fffaf5; --pro-surface-2: #fbf0e6; }
    .page[data-pro-theme='dark'] { --pro-accent: #ff8a65; --pro-accent-fg: #1a0b05; --pro-accent-ink: #ffab91; --pro-bg: #0f0c0b; --pro-surface: #181412; --pro-surface-2: #221c19; }

    /* Story phone: turns with the story; its screen follows the step */
    .turn { display: grid; place-items: center; }
    .screen { flex: 1; display: flex; flex-direction: column; padding: 14px 18px 20px; gap: 12px; }
    .screen h4 { font-size: 22px; font-weight: 650; letter-spacing: -0.02em; }
    .muted { font-size: 13px; color: var(--pro-muted); }
    .ring { width: 150px; margin: 12px auto 4px; rotate: -90deg; }
    .ring circle { fill: none; stroke-width: 12; stroke: var(--pro-surface-2); }
    .ring .fill { stroke: var(--pro-accent); stroke-linecap: round; stroke-dasharray: 1; }
    .row { display: flex; align-items: center; gap: 12px; padding: 12px; border-radius: 14px; background: var(--pro-surface); border: 1px solid var(--pro-border);
      font-size: 14px; }
    .row b { margin-left: auto; font-size: 12px; color: var(--pro-subtle); font-weight: 500; }
    .dot { width: 28px; height: 28px; border-radius: 9px; display: grid; place-items: center; background: var(--pro-surface-2); font-size: 14px; }
    .mini { position: relative; height: 230px; margin-top: 8px; }
    .mini div { position: absolute; inset: 0; border-radius: 18px; background: var(--pro-surface); border: 1px solid var(--pro-border); padding: 18px;
      display: flex; flex-direction: column; justify-content: flex-end; font-size: 24px; font-weight: 650; }
    .mini div:nth-child(1) { rotate: -7deg; translate: -14px 6px; opacity: .5; }
    .mini div:nth-child(2) { rotate: 5deg; translate: 10px 2px; opacity: .75; }
    .mini small { font-size: 13px; font-weight: 400; color: var(--pro-subtle); }
    .hint { display: flex; justify-content: space-between; font-size: 12px; font-weight: 600; }
    .hint span:first-child { color: var(--pro-danger); } .hint span:last-child { color: var(--pro-success); }
    .wave { height: 120px; display: flex; align-items: center; justify-content: center; gap: 5px; margin: 16px 0; }
    .wave i { width: 6px; border-radius: 6px; background: var(--pro-accent); animation: pip-wave 1.1s ease-in-out infinite; }
    @keyframes pip-wave { 0%, 100% { scale: 1 .35; } 50% { scale: 1 1; } }
    .mic { width: 72px; height: 72px; margin: 0 auto; border-radius: 50%; display: grid; place-items: center; background: var(--pro-accent); color: var(--pro-accent-fg);
      font-size: 28px; box-shadow: 0 0 0 10px color-mix(in srgb, var(--pro-accent) 18%, transparent); }
    .week { display: grid; grid-template-columns: repeat(7, 1fr); gap: 6px; text-align: center; font-size: 11px; color: var(--pro-subtle); margin-top: 8px; }
    .week span { display: grid; gap: 6px; }
    .week i { height: 34px; border-radius: 10px; background: var(--pro-surface-2); display: grid; place-items: center; font-style: normal; font-size: 16px; }
    .week i.on { background: color-mix(in srgb, var(--pro-accent) 22%, var(--pro-surface)); }
    .big { font-size: 64px; font-weight: 700; letter-spacing: -0.05em; text-align: center; margin-top: 18px; line-height: 1; }
    @media (prefers-reduced-motion: reduce) { .wave i { animation: none; } }

    /* Screens carousel */
    pro-drag-carousel { margin-top: 48px; }
    .shot { display: grid; justify-items: center; gap: 16px; padding: 8px 0; }
    .shot h3 { font-size: 16px; font-weight: 600; }
    .shot p { font-size: 13px; color: var(--pro-muted); text-align: center; max-width: 220px; margin-top: -10px; }
    .tile { flex: 1; display: flex; flex-direction: column; gap: 8px; padding: 12px 14px; }
    .tile .blk { border-radius: 10px; background: color-mix(in srgb, var(--pro-fg) 7%, transparent); }
    .tile .hero { height: 38%; border-radius: 16px; background: var(--tone); }
    .stackd { position: relative; flex: 1; margin: 8px 6px; }
    .stackd i { position: absolute; inset: 0; border-radius: 16px; background: var(--tone); }
    .stackd i:nth-child(1) { rotate: -8deg; opacity: .35; } .stackd i:nth-child(2) { rotate: 5deg; opacity: .6; }
    .orb { width: 96px; height: 96px; margin: 28px auto 12px; border-radius: 50%; background: var(--tone); }
    .bars { display: flex; align-items: center; justify-content: center; gap: 4px; height: 70px; }
    .bars i { width: 5px; border-radius: 4px; background: var(--tone); }
    .cal { display: grid; grid-template-columns: repeat(7, 1fr); gap: 5px; margin-top: 6px; }
    .cal i { aspect-ratio: 1; border-radius: 5px; background: color-mix(in srgb, var(--pro-fg) 7%, transparent); }
    .cal i.on { background: var(--tone); }
    .tile .chat { align-self: flex-end; width: 70%; height: 32px; border-radius: 14px 14px 4px 14px; background: var(--tone); }
    .tile .chat.them { align-self: flex-start; border-radius: 14px 14px 14px 4px; background: color-mix(in srgb, var(--pro-fg) 8%, transparent); }
  `],
  template: `
    <div class="page" proPage="light" id="top">
      <pro-nav-launch brand="Pip" [links]="links" cta="Get the app" [progress]="true" />
      <main>
        <pro-hero-phone />

        <div id="how" #storyWrap>
          <pro-scroll-story #story="proScrollStory" eyebrow="How it works" [steps]="steps">
            <div class="turn" [motionScroll]="{ rotate: [-7, 7], y: [24, -24] }" [scrollTarget]="storyWrap" [scrollOffset]="through">
              <pro-phone [width]="270">
                @switch (story.active()) {
                  @case (0) {
                    <div class="screen" motionone [initial]="enter" [animate]="shown" [transition]="t">
                      <h4>Today</h4><p class="muted">Your goal: 5 minutes</p>
                      <svg class="ring" viewBox="0 0 120 120" aria-hidden="true">
                        <circle cx="60" cy="60" r="50" /><circle class="fill" cx="60" cy="60" r="50" pathLength="1" style="stroke-dashoffset: .3" />
                      </svg>
                      <div class="row"><span class="dot">🍳</span>Breakfast words<b>2 min</b></div>
                      <div class="row"><span class="dot">🚉</span>At the station<b>3 min</b></div>
                    </div>
                  }
                  @case (1) {
                    <div class="screen" motionone [initial]="enter" [animate]="shown" [transition]="t">
                      <h4>Review</h4><p class="muted">8 cards due</p>
                      <div class="mini"><div></div><div></div><div>el puente<small>the bridge</small></div></div>
                      <div class="hint"><span>← Again</span><span>Got it →</span></div>
                    </div>
                  }
                  @case (2) {
                    <div class="screen" motionone [initial]="enter" [animate]="shown" [transition]="t">
                      <h4>Say it</h4><p class="muted">“¿Dónde está la estación?”</p>
                      <div class="wave" aria-hidden="true">
                        @for (h of wave; track $index) { <i [style.height.px]="h" [style.animationDelay]="($index * 0.08) + 's'"></i> }
                      </div>
                      <span class="mic" aria-hidden="true">🎙</span>
                      <p class="muted" style="text-align: center">Nice accent. 92% match.</p>
                    </div>
                  }
                  @default {
                    <div class="screen" motionone [initial]="enter" [animate]="shown" [transition]="t">
                      <h4>Streak</h4>
                      <p class="big">🔥 12</p><p class="muted" style="text-align: center">days in a row</p>
                      <div class="week">
                        @for (d of week; track $index) { <span>{{ d }}<i [class.on]="$index < 6">{{ $index < 6 ? '✓' : '' }}</i></span> }
                      </div>
                    </div>
                  }
                }
              </pro-phone>
            </div>
          </pro-scroll-story>
        </div>

        <pro-velocity-marquee [words]="greetings" />

        <pro-tilt-features eyebrow="Why it sticks" title="Built around how memory works" [items]="features"
          subtitle="Short sessions, spaced at the right moments, with a voice that sounds like a person." />

        <section proSection id="screens">
          <pro-section-header eyebrow="Tour" title="Every screen, one swipe apart" subtitle="Drag through the app. Or use the arrows." />
          <pro-drag-carousel proReveal [items]="screens" label="App screens" [itemWidth]="236" [gap]="28">
            <ng-template let-s>
              <div class="shot">
                <pro-phone [width]="200" [motionTilt]="7" [tiltScale]="1.03">
                  <div class="tile" [style.--tone]="s.bg">
                    @switch (s.kind) {
                      @case ('chat') {
                        <span class="chat them"></span><span class="chat"></span><span class="chat them"></span><span class="chat"></span>
                      }
                      @case ('cards') {
                        <div class="stackd"><i></i><i></i><i></i></div><div class="blk" style="height: 34px; border-radius: 999px"></div>
                      }
                      @case ('listen') {
                        <div class="orb"></div>
                        <div class="bars">@for (h of wave; track $index) { <i [style.height.px]="h * 0.5"></i> }</div>
                      }
                      @case ('streak') {
                        <div class="blk" style="height: 14px; width: 50%"></div>
                        <div class="cal">@for (d of month; track $index) { <i [class.on]="d"></i> }</div>
                      }
                      @default {
                        <div class="hero"></div><div class="blk" style="height: 14px; width: 60%"></div><div class="blk" style="height: 44px"></div>
                        <div class="blk" style="height: 44px"></div><div class="blk" style="height: 44px"></div>
                      }
                    }
                  </div>
                </pro-phone>
                <h3>{{ s.name }}</h3>
                <p>{{ s.caption }}</p>
              </div>
            </ng-template>
          </pro-drag-carousel>
        </section>

        <pro-pricing-tiers heading="Free to learn. Plus to go faster." subtitle="Every course is free. Plus removes limits and adds speaking practice." [tiers]="tiers" />
        <pro-faq [items]="faq" />
        <pro-cta-panel heading="Your first five minutes start now" sub="No account needed for the first lesson. Pick a language and swipe."
          primaryCta="Get Pip, free" secondaryCta="Gift Plus" />
      </main>
      <pro-footer-minimal brand="Pip" [links]="footer" note="" />
    </div>
  `,
})
export class AppTemplateComponent {
  readonly through = SCROLL_THROUGH;
  readonly enter = { opacity: 0, y: 16 };
  readonly shown = { opacity: 1, y: 0 };
  readonly t = { duration: 0.45, ease: [0.22, 1, 0.36, 1] };
  readonly wave = [40, 70, 100, 60, 90, 50, 80, 110, 64, 36, 72, 48];
  readonly week = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  readonly month = Array.from({ length: 35 }, (_, i) => i < 30 && i % 9 !== 4);

  readonly links: NavLink[] = [
    { label: 'How it works', href: '#how' },
    { label: 'Why it sticks', href: '#features' },
    { label: 'Tour', href: '#screens' },
    { label: 'Pricing', href: '#pricing' },
  ];
  readonly steps: StoryStep[] = [
    { meta: '01 · Plan', title: 'Five minutes, every day', text: 'Pick a goal and Pip builds a daily set around it: new words, plus the ones you are about to forget.' },
    { meta: '02 · Swipe', title: 'Swipe what you know', text: 'Right if you knew it, left if you did not. Every swipe tunes when you will see that card again.' },
    { meta: '03 · Speak', title: 'Hear it, then say it', text: 'Native recordings for every word and phrase, and instant feedback on your pronunciation.' },
    { meta: '04 · Keep going', title: 'A streak worth keeping', text: 'Gentle reminders at the time you usually practise. Miss a day and a streak freeze has your back.' },
  ];
  readonly greetings = ['Hola', 'Bonjour', 'Ciao', 'Hallo', 'Olá', 'Hej', 'Merhaba', 'こんにちは'];
  readonly features: TiltFeature[] = [
    { glyph: '◷', title: 'Spaced repetition', body: 'Cards come back just before you would forget them, so five minutes goes a long way.', tag: 'adaptive' },
    { glyph: '♪', title: 'Real voices', body: 'Every word recorded by native speakers, at normal speed and slowed down.', tag: '24 languages' },
    { glyph: '✎', title: 'Your own decks', body: 'Add words from a menu, a book or a conversation; Pip adds the audio and example sentences.', tag: 'import CSV' },
    { glyph: '☾', title: 'Works offline', body: 'Download a week of lessons for the flight. Progress syncs when you land.', tag: 'no signal needed' },
  ];
  readonly screens: Screen[] = [
    { name: 'Today', caption: 'Your daily set, ready when you are.', bg: 'linear-gradient(135deg, #ff8a65, #ffcf70)', kind: 'home' },
    { name: 'Review', caption: 'Swipe through what is due.', bg: 'linear-gradient(135deg, #7dd3fc, #a78bfa)', kind: 'cards' },
    { name: 'Speak', caption: 'Say it back, get a score.', bg: 'linear-gradient(135deg, #86efac, #22d3ee)', kind: 'listen' },
    { name: 'Chat', caption: 'Practise a real conversation.', bg: 'linear-gradient(135deg, #ff6a3d, #ff3d77)', kind: 'chat' },
    { name: 'Words', caption: 'Everything you have learned, searchable.', bg: 'linear-gradient(135deg, #fde68a, #fb923c)', kind: 'words' },
    { name: 'Streak', caption: 'A calendar of good days.', bg: 'linear-gradient(135deg, #c4b5fd, #f472b6)', kind: 'streak' },
  ];
  readonly tiers: PricingTier[] = [
    { name: 'Free', blurb: 'Every course, at your pace.', monthly: 0, yearly: 0, cta: 'Get Pip',
      features: ['All 24 languages', '20 new cards a day', 'Native audio', 'Streaks and reminders'] },
    { name: 'Plus', blurb: 'For learning faster.', monthly: 8, yearly: 6, cta: 'Try Plus free', featured: true,
      features: ['Unlimited cards', 'Speaking practice', 'Offline lessons', 'Your own decks', 'No ads'] },
    { name: 'Family', blurb: 'Plus for up to six people.', monthly: 14, yearly: 11, cta: 'Start Family',
      features: ['Everything in Plus', 'Six accounts', 'Shared decks', 'Kids mode'] },
  ];
  readonly faq: FaqItem[] = [
    { q: 'How long until I can hold a conversation?', a: 'Most people manage simple everyday exchanges after about three months of daily five-minute sessions. Speaking practice in Plus speeds that up.' },
    { q: 'Which languages are there?', a: 'Twenty-four today, including Spanish, French, Italian, German, Portuguese, Japanese, Korean and Mandarin. Each has native-speaker audio throughout.' },
    { q: 'Does it work without a connection?', a: 'Yes, with Plus you can download lessons ahead of time. Progress syncs the next time you are online.' },
    { q: 'Can I cancel Plus any time?', a: 'Yes. You keep Plus until the end of the period you paid for, then drop back to Free with your progress intact.' },
  ];
  readonly footer = ['Languages', 'For schools', 'Help', 'Privacy', 'Terms'];
}
