import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { MotionTiltDirective } from 'ngx-motion';
import { ProCardComponent, ProRevealDirective, ProRevealGroupDirective, ProSectionComponent, ProSectionHeaderComponent } from '../../ui';

export interface TiltFeature { glyph: string; title: string; body: string; tag?: string; }

/**
 * Feature cards that tilt toward the pointer with a moving glare. Each has a
 * glyph, title, body and an optional tag.
 */
@Component({
  selector: 'pro-tilt-features',
  imports: [MotionTiltDirective, ProCardComponent, ProRevealDirective, ProRevealGroupDirective, ProSectionComponent, ProSectionHeaderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    :host { display: block; }
    .grid { margin-top: 48px; display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 16px; }
    .cell { display: flex; flex-direction: column; gap: 12px; min-height: 260px; }
    .glyph { width: 48px; height: 48px; border-radius: 14px; display: grid; place-items: center; font-size: 22px;
      background: color-mix(in srgb, var(--pro-accent) 16%, var(--pro-surface-2)); color: var(--pro-accent-ink); margin-bottom: auto; }
    h3 { font-size: 18px; font-weight: 600; letter-spacing: -0.01em; }
    p { font-size: 14px; line-height: 1.55; color: var(--pro-muted); }
    .tag { align-self: flex-start; font-family: var(--pro-font-mono); font-size: 11px; color: var(--pro-subtle); padding: 3px 8px; border-radius: 6px; border: 1px solid var(--pro-border); }
    @media (max-width: 560px) { .cell { min-height: 0; } .glyph { margin-bottom: 8px; } }
  `],
  template: `
    <section proSection [id]="anchor()">
      <pro-section-header [eyebrow]="eyebrow()" [title]="title()" [subtitle]="subtitle()" />
      <div class="grid" proRevealGroup>
        @for (f of items(); track f.title) {
          <div proReveal>
            <article class="cell pro-glare" proCard [motionTilt]="8">
              <span class="glyph" aria-hidden="true">{{ f.glyph }}</span>
              <h3>{{ f.title }}</h3>
              <p>{{ f.body }}</p>
              @if (f.tag) { <span class="tag">{{ f.tag }}</span> }
            </article>
          </div>
        }
      </div>
    </section>
  `,
})
export class ProTiltFeaturesComponent {
  readonly anchor = input('features');
  readonly eyebrow = input('What it does');
  readonly title = input('An agent with its hands on your tools');
  readonly subtitle = input('Connect the systems you already use. Relay reads, reasons and drafts; nothing changes until someone says yes.');
  readonly items = input<TiltFeature[]>([
    { glyph: '◎', title: 'Reads everything', body: 'Analytics, logs, tickets, docs and code: it looks where you would look, only faster.', tag: '40+ connectors' },
    { glyph: '⌘', title: 'Acts with tools', body: 'Runs queries, opens pull requests, files tickets and replies to customers, in your name, with your permissions.', tag: 'scoped access' },
    { glyph: '✓', title: 'Asks before it ships', body: 'Every change waits for a person. Approve in Slack, the web app, or with a swipe on your phone.', tag: 'human in the loop' },
    { glyph: '↻', title: 'Learns your playbooks', body: 'Point it at a runbook once. Next time, it follows the same steps and tells you where it diverged.', tag: 'memory' },
  ]);
}
