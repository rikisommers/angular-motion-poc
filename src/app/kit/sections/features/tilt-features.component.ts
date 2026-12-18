import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { MotionTiltDirective } from '@hilux/ngx-motion';
import { KitCardComponent, KitRevealDirective, KitRevealGroupDirective, KitSectionComponent, KitSectionHeaderComponent } from '../../ui';

export interface TiltFeature { glyph: string; title: string; body: string; tag?: string; }

/**
 * Feature cards that tilt toward the pointer with a moving glare. Each has a
 * glyph, title, body and an optional tag.
 */
@Component({
  selector: 'kit-tilt-features',
  imports: [MotionTiltDirective, KitCardComponent, KitRevealDirective, KitRevealGroupDirective, KitSectionComponent, KitSectionHeaderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './tilt-features.component.scss',
  templateUrl: './tilt-features.component.html',
})
export class KitTiltFeaturesComponent {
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
