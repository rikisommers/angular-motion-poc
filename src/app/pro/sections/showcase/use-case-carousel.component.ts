import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { MotionTiltDirective } from 'ngx-motion';
import { ProDragCarouselComponent } from '../../components/drag-carousel.component';
import { ProRevealDirective, ProSectionComponent, ProSectionHeaderComponent } from '../../ui';

export interface UseCase { team: string; title: string; body: string; stat: string; statLabel: string; }

/** Use cases in a draggable, snapping carousel of cards. */
@Component({
  selector: 'pro-use-case-carousel',
  imports: [MotionTiltDirective, ProDragCarouselComponent, ProRevealDirective, ProSectionComponent, ProSectionHeaderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    :host { display: block; }
    pro-drag-carousel { margin-top: 48px; }
    .card { height: 360px; box-sizing: border-box; display: flex; flex-direction: column; gap: 12px; padding: 28px; border-radius: 20px;
      border: 1px solid var(--pro-border); background: var(--pro-surface); }
    .team { font-family: var(--pro-font-mono); font-size: 12px; letter-spacing: .08em; text-transform: uppercase; color: var(--pro-accent-ink); }
    .card h3 { font-size: 24px; line-height: 1.15; letter-spacing: -0.02em; font-weight: 600; }
    .card p { font-size: 15px; line-height: 1.55; color: var(--pro-muted); }
    .stat { margin-top: auto; padding-top: 16px; border-top: 1px solid var(--pro-border); display: flex; align-items: baseline; gap: 10px; }
    .stat b { font-size: 32px; letter-spacing: -0.04em; font-weight: 600; }
    .stat span { font-size: 13px; color: var(--pro-subtle); }
  `],
  template: `
    <section proSection [id]="anchor()">
      <pro-section-header [eyebrow]="eyebrow()" [title]="title()" [subtitle]="subtitle()" />
      <pro-drag-carousel proReveal [items]="items()" [label]="title()" [itemWidth]="340">
        <ng-template let-u>
          <article class="card pro-glare" [motionTilt]="5" [tiltScale]="1">
            <span class="team">{{ u.team }}</span>
            <h3>{{ u.title }}</h3>
            <p>{{ u.body }}</p>
            <div class="stat"><b>{{ u.stat }}</b><span>{{ u.statLabel }}</span></div>
          </article>
        </ng-template>
      </pro-drag-carousel>
    </section>
  `,
})
export class ProUseCaseCarouselComponent {
  readonly anchor = input('use-cases');
  readonly eyebrow = input('Use cases');
  readonly title = input('One agent, every team');
  readonly subtitle = input('Drag through what teams hand to Relay first.');
  readonly items = input<UseCase[]>([
    { team: 'Support', title: 'Triage the queue before you log in', body: 'Tags, routes and drafts replies for every new ticket, with links to the logs that explain it.', stat: '62%', statLabel: 'of tickets drafted' },
    { team: 'Engineering', title: 'Answer "what changed?" in seconds', body: 'Connects a spike in errors to the deploy, the diff and the person who can fix it.', stat: '4 min', statLabel: 'median time to cause' },
    { team: 'Growth', title: 'Explain every dip in the funnel', body: 'Watches sign-ups and activation, and tells you why a number moved, not just that it did.', stat: '−38%', statLabel: 'caught within the hour' },
    { team: 'Sales', title: 'Prep every call', body: 'Pulls the account\'s tickets, usage and contract into a one-page brief, ten minutes before the meeting.', stat: '3 h', statLabel: 'saved per rep each week' },
    { team: 'Finance', title: 'Close the books faster', body: 'Matches invoices to payments, flags the odd ones and drafts the follow-up emails.', stat: '2 days', statLabel: 'off month-end close' },
    { team: 'Ops', title: 'Run the runbook for you', body: 'Follows your incident playbook step by step and posts updates where people are already looking.', stat: '24/7', statLabel: 'on call, no pager' },
  ]);
}
