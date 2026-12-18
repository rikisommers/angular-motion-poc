import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { MotionOneDirective } from '@hilux/ngx-motion';
import { KitRotatingWordsComponent } from '../../components/rotating-words.component';
import { KitNumberTickerComponent } from '../../components/number-ticker.component';
import { EASE_OUT } from '../../shared/motion-presets';
import {
  KitBadgeComponent, KitCardComponent, KitEmailCaptureComponent, KitEyebrowComponent, KitRevealDirective, KitRevealGroupDirective,
} from '../../ui';

export interface IncidentUpdate { state: string; when: string; msg: string }

/**
 * Split hero: copy and an email capture on the left, a live incident timeline
 * on the right whose updates post one by one. The headline's last word rotates.
 */
@Component({
  selector: 'kit-hero-rotating',
  imports: [
    MotionOneDirective, KitRotatingWordsComponent, KitNumberTickerComponent, KitBadgeComponent, KitCardComponent,
    KitEmailCaptureComponent, KitEyebrowComponent, KitRevealDirective, KitRevealGroupDirective,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './hero-rotating.component.scss',
  templateUrl: './hero-rotating.component.html',
})
export class KitHeroRotatingComponent {
  readonly eyebrow = input('Incident communication');
  readonly headline = input('Status pages for');
  readonly audiences = input(['fast teams', 'API platforms', 'on-call heroes', 'agencies']);
  readonly sub = input('Post an update once. Beacon sends it to your status page, email subscribers, Slack and RSS in the same second.');
  readonly incident = input('Elevated API latency');
  readonly updates = input<IncidentUpdate[]>([
    { state: 'Investigating', when: '14:02', msg: 'Some API requests are slower than usual. We are looking into it.' },
    { state: 'Identified', when: '14:09', msg: 'A database failover left one replica cold. Warming it now.' },
    { state: 'Monitoring', when: '14:21', msg: 'Latency is back to normal. Watching it for the next hour.' },
    { state: 'Resolved', when: '15:20', msg: 'All good. Full write-up to follow.' },
  ]);
  readonly ease = EASE_OUT;
}
