import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';
import { KitSwipeStackComponent, SwipeEvent } from '../../components/swipe-stack.component';
import { KitNumberTickerComponent } from '../../components/number-ticker.component';
import { KitRevealDirective, KitSectionComponent, KitSectionHeaderComponent } from '../../ui';

export interface ReviewItem { tool: string; title: string; detail: string; diff?: string; }

/**
 * "Review its work": a stack of proposed actions to approve (swipe right) or
 * reject (swipe left), with running totals. A hands-on demo of human-in-the-
 * loop review.
 */
@Component({
  selector: 'kit-swipe-review',
  imports: [KitSwipeStackComponent, KitNumberTickerComponent, KitRevealDirective, KitSectionComponent, KitSectionHeaderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './swipe-review.component.scss',
  templateUrl: './swipe-review.component.html',
})
export class KitSwipeReviewComponent {
  readonly anchor = input('review');
  readonly eyebrow = input('Human in the loop');
  readonly title = input('Review its work in one swipe');
  readonly subtitle = input('Relay proposes; you decide. Each change arrives as a card with the evidence attached.');
  readonly items = input<ReviewItem[]>([
    { tool: 'github.pull_request', title: 'Allow plus addressing in sign-up emails', detail: 'Fixes the validator from #479. Adds a test for "name+tag@domain".',
      diff: '- /^[^+\\s]+@[^\\s]+$/\n+ /^[^\\s]+@[^\\s]+\\.[^\\s]+$/' },
    { tool: 'zendesk.reply', title: 'Reply to 14 customers who couldn\'t sign up', detail: 'Apologises, confirms the fix is live, and links straight back to sign-up.' },
    { tool: 'linear.issue', title: 'Add a sign-up drop alert', detail: 'Alert when hourly sign-ups fall 25% below the 7-day average for two hours.' },
    { tool: 'statuspage.update', title: 'Post a resolved notice', detail: '"Some sign-ups failed between 14:05 and 23:10 on Tuesday. Fixed; no data lost."' },
    { tool: 'docs.edit', title: 'Update the release checklist', detail: 'Adds "test sign-up with a plus address" to the web release checklist.' },
  ]);

  readonly approved = signal(0);
  readonly rejected = signal(0);

  count(e: SwipeEvent<ReviewItem>) {
    (e.direction === 'right' ? this.approved : this.rejected).update(n => n + 1);
  }
}
