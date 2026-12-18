import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { MotionMagneticDirective } from '@hilux/ngx-motion';
import { KitSplitTextComponent } from '../../components/split-text.component';
import { KitChatDemoComponent, ChatStep } from '../../components/chat-demo.component';
import { KitCursorGlowComponent } from '../../components/cursor-glow.component';
import { EASE_OUT } from '../../shared/motion-presets';
import { KitBadgeComponent, KitButtonComponent, KitRevealDirective } from '../../ui';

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
  selector: 'kit-hero-agent',
  imports: [MotionMagneticDirective, KitSplitTextComponent, KitChatDemoComponent, KitCursorGlowComponent, KitBadgeComponent, KitButtonComponent, KitRevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './hero-agent.component.scss',
  templateUrl: './hero-agent.component.html',
})
export class KitHeroAgentComponent {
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
