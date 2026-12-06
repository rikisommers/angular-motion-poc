import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { MotionMagneticDirective } from 'ngx-motion';
import { ProSplitTextComponent } from '../../components/split-text.component';
import { ProChatDemoComponent, ChatStep } from '../../components/chat-demo.component';
import { ProCursorGlowComponent } from '../../components/cursor-glow.component';
import { EASE_OUT } from '../../shared/motion-presets';
import { ProBadgeComponent, ProButtonComponent, ProRevealDirective } from '../../ui';

export const AGENT_SCRIPT: ChatStep[] = [
  { role: 'user', text: 'Why did sign-ups drop yesterday?' },
  {
    role: 'agent',
    tools: [
      { name: 'analytics.query', detail: 'sign-ups by hour, last 3 days', result: 'Tue 14:00–23:00: −38% vs. the 7-day average. Other days normal.' },
      { name: 'deploys.list', detail: 'production, last 48h', result: 'Tue 14:05 web@4.12.0, "Stricter email validation" (#479)' },
      { name: 'logs.search', detail: 'POST /signup status:422', result: '1,204 rejections since 14:05; 97% of addresses contain "+"' },
    ],
    text: 'Sign-ups fell 38% right after Tuesday\'s 14:05 deploy. The new email check rejects addresses with a "+" in them, which is 97% of the failures. I\'ve written a fix with a test and opened it for review.',
    card: { title: 'PR #482 · Allow plus addressing in sign-up emails', meta: '2 files · tests passing · ready for review', actions: ['Review', 'Merge when green'] },
  },
];

/**
 * Agent product hero: a light that follows the pointer over a faint grid,
 * headline, magnetic calls to action, and a live chat demo of the agent at
 * work.
 */
@Component({
  selector: 'pro-hero-agent',
  imports: [MotionMagneticDirective, ProSplitTextComponent, ProChatDemoComponent, ProCursorGlowComponent, ProBadgeComponent, ProButtonComponent, ProRevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    :host { display: block; position: relative; overflow: hidden; }
    .grid-bg { position: absolute; inset: 0; pointer-events: none;
      background-image: linear-gradient(var(--pro-border) 1px, transparent 1px), linear-gradient(90deg, var(--pro-border) 1px, transparent 1px);
      background-size: 56px 56px; mask-image: radial-gradient(ellipse 70% 60% at 50% 30%, #000 30%, transparent 80%); opacity: .55; }
    .inner { position: relative; z-index: 1; max-width: 1180px; margin: 0 auto; padding: 88px 24px 96px; display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 520px);
      gap: 56px; align-items: center; }
    .copy { display: flex; flex-direction: column; align-items: flex-start; }
    .pill { display: inline-flex; align-items: center; gap: 10px; padding: 4px 12px 4px 4px; border-radius: 999px; border: 1px solid var(--pro-border);
      background: var(--pro-surface); font-size: 13px; color: var(--pro-muted); }
    h1 { margin-top: 24px; font-size: clamp(44px, 6.4vw, 80px); line-height: .98; letter-spacing: -0.045em; font-weight: 600; }
    .sub { margin-top: 22px; max-width: 480px; font-size: 18px; line-height: 1.55; color: var(--pro-muted); }
    .ctas { margin-top: 34px; display: flex; gap: 12px; flex-wrap: wrap; }
    .note { margin-top: 18px; font-size: 13px; color: var(--pro-subtle); }
    @media (max-width: 960px) {
      .inner { grid-template-columns: 1fr; padding-top: 64px; }
      pro-chat-demo { height: 480px; }
    }
  `],
  template: `
    <div class="grid-bg" aria-hidden="true"></div>
    <pro-cursor-glow />
    <div class="inner">
      <div class="copy">
        <a class="pill" href="#" proReveal><pro-badge>New</pro-badge> {{ announcement() }} <span aria-hidden="true">→</span></a>
        <h1><pro-split-text [text]="headline()" by="words" [stagger]="0.06" [delay]="0.1" /></h1>
        <p class="sub" proReveal [transition]="{ duration: 0.8, ease: ease, delay: 0.45 }">{{ sub() }}</p>
        <div class="ctas" proReveal [transition]="{ duration: 0.8, ease: ease, delay: 0.55 }">
          <a proButton="accent" size="lg" href="#" motionMagnetic>{{ primaryCta() }}</a>
          <a proButton="secondary" size="lg" href="#" [motionMagnetic]="0.2">{{ secondaryCta() }}</a>
        </div>
        @if (note()) { <p class="note" proReveal [transition]="{ duration: 0.8, ease: ease, delay: 0.65 }">{{ note() }}</p> }
      </div>
      <pro-chat-demo proReveal [initial]="{ opacity: 0, y: 32 }" [transition]="{ duration: 1, ease: ease, delay: 0.3 }"
        [title]="agent()" [script]="script()" />
    </div>
  `,
})
export class ProHeroAgentComponent {
  readonly announcement = input('Background agents are here');
  readonly headline = input('The teammate that does the busywork');
  readonly sub = input('Relay reads your tools, works out what happened and drafts the fix. You review and approve; it never ships on its own.');
  readonly primaryCta = input('Start free');
  readonly secondaryCta = input('Watch the demo');
  readonly note = input('Free for 100 tasks a month. No card needed.');
  readonly agent = input('Relay');
  readonly script = input<ChatStep[]>(AGENT_SCRIPT);
  readonly ease = EASE_OUT;
}
