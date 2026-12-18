import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { MotionTiltDirective } from '@hilux/ngx-motion';
import { KitDragCarouselComponent } from '../../components/drag-carousel.component';
import { KitRevealDirective, KitSectionComponent, KitSectionHeaderComponent } from '../../ui';

export interface UseCase { team: string; title: string; body: string; stat: string; statLabel: string; }

/** Use cases in a draggable, snapping carousel of cards. */
@Component({
  selector: 'kit-use-case-carousel',
  imports: [MotionTiltDirective, KitDragCarouselComponent, KitRevealDirective, KitSectionComponent, KitSectionHeaderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './use-case-carousel.component.scss',
  templateUrl: './use-case-carousel.component.html',
})
export class KitUseCaseCarouselComponent {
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
