import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { MotionOneDirective, MotionTiltDirective } from '@hilux/ngx-motion';
import { KitNumberTickerComponent } from '../../components/number-ticker.component';
import { KitScrambleTextComponent } from '../../components/scramble-text.component';
import { KitMarqueeComponent } from '../../components/marquee.component';
import { EASE_OUT } from '../../shared/motion-presets';
import {
  KitAvatarComponent, KitCardComponent, KitRevealDirective, KitRevealGroupDirective, KitSectionComponent, KitSectionHeaderComponent,
  KitStatusDotComponent,
} from '../../ui';

/**
 * Six-cell feature bento. Cells rise in as the grid scrolls into view, each
 * with a small live illustration: response bars, a ticking number, stacking
 * avatars, a domain that decodes, an event log, a marquee of integrations.
 */
@Component({
  selector: 'kit-bento',
  imports: [
    MotionOneDirective, MotionTiltDirective, KitNumberTickerComponent, KitScrambleTextComponent, KitMarqueeComponent, KitAvatarComponent, KitCardComponent,
    KitRevealDirective, KitRevealGroupDirective, KitSectionComponent, KitSectionHeaderComponent, KitStatusDotComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './bento.component.scss',
  templateUrl: './bento.component.html',
})
export class KitBentoComponent {
  readonly eyebrow = input('Product');
  readonly title = input("Everything an incident needs, nothing it doesn't.");
  readonly ease = EASE_OUT;
  readonly cellFrom = { opacity: 0, y: 24 };

  /** Response-time history, 0..1. Fixed so the server and browser match. */
  readonly history = [0.42, 0.38, 0.45, 0.4, 0.36, 0.5, 0.44, 0.39, 0.41, 0.9, 0.62, 0.43, 0.37, 0.4, 0.35, 0.38, 0.42, 0.36, 0.39, 0.34, 0.37, 0.4, 0.33, 0.55];
  readonly faces = [
    { name: 'Ana Kim', color: '#fff312' }, { name: 'Mo Jones', color: '#e4e4e7' }, { name: 'Rui Silva', color: '#a1a1aa' },
    { name: 'Tia Ngata', color: '#fde047' }, { name: '+8', color: '#d4d4d8' },
  ];
  readonly events: { t: string; when: string; tone: 'danger' | 'accent' | 'success' }[] = [
    { t: 'Checkout API timing out', when: '02:14', tone: 'danger' },
    { t: 'Incident opened', when: '02:14', tone: 'accent' },
    { t: 'Check passing again', when: '02:31', tone: 'success' },
  ];
  readonly integrations = ['Slack', 'PagerDuty', 'Datadog', 'GitHub', 'Opsgenie', 'Teams', 'Grafana', 'Webhooks', 'Linear', 'Sentry'];
}
