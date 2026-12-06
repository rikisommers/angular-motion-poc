import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';
import { ProSwipeStackComponent, SwipeEvent } from '../../components/swipe-stack.component';
import { ProNumberTickerComponent } from '../../components/number-ticker.component';
import { ProRevealDirective, ProSectionComponent, ProSectionHeaderComponent } from '../../ui';

export interface ReviewItem { tool: string; title: string; detail: string; diff?: string; }

/**
 * "Review its work": a stack of proposed actions to approve (swipe right) or
 * reject (swipe left), with running totals. A hands-on demo of human-in-the-
 * loop review.
 */
@Component({
  selector: 'pro-swipe-review',
  imports: [ProSwipeStackComponent, ProNumberTickerComponent, ProRevealDirective, ProSectionComponent, ProSectionHeaderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    :host { display: block; }
    .wrap { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 440px); gap: 64px; align-items: center; }
    .tally { margin-top: 36px; display: flex; gap: 40px; }
    .tally div { display: grid; gap: 4px; }
    .tally b { font-size: 44px; font-weight: 600; letter-spacing: -0.04em; }
    .tally span { font-size: 13px; color: var(--pro-subtle); }
    .tally .yes b { color: var(--pro-success); }
    .hint { margin-top: 20px; font-size: 13px; color: var(--pro-subtle); }
    .card { height: 100%; box-sizing: border-box; display: flex; flex-direction: column; gap: 12px; padding: 24px; border-radius: 20px; position: relative;
      background: var(--pro-surface); border: 1px solid var(--pro-border-strong); box-shadow: var(--pro-shadow); overflow: hidden; }
    .tool { font-family: var(--pro-font-mono); font-size: 12px; color: var(--pro-subtle); }
    .card h3 { font-size: 22px; line-height: 1.2; letter-spacing: -0.02em; font-weight: 600; }
    .card p { font-size: 14px; line-height: 1.55; color: var(--pro-muted); }
    .diff { margin-top: auto; padding: 12px; border-radius: 12px; background: var(--pro-bg); font-family: var(--pro-font-mono); font-size: 12px; line-height: 1.6;
      white-space: pre; overflow: hidden; color: var(--pro-muted); }
    .stamp { opacity: 0; position: absolute; top: 22px; padding: 4px 10px; border-radius: 8px; border: 2px solid; font-weight: 800; font-size: 14px; letter-spacing: .08em; }
    .stamp.ok { right: 20px; color: var(--pro-success); transform: rotate(8deg); }
    .stamp.no { right: 20px; color: var(--pro-danger); transform: rotate(-8deg); }
    .done { text-align: center; color: var(--pro-muted); font-size: 15px; }
    @media (max-width: 900px) { .wrap { grid-template-columns: 1fr; gap: 40px; } }
  `],
  template: `
    <section proSection [id]="anchor()">
      <div class="wrap">
        <div>
          <pro-section-header [eyebrow]="eyebrow()" [title]="title()" [subtitle]="subtitle()" />
          <div class="tally" proReveal>
            <div class="yes"><b><pro-number-ticker [value]="approved()" /></b><span>approved</span></div>
            <div><b><pro-number-ticker [value]="rejected()" /></b><span>sent back</span></div>
          </div>
          <p class="hint" proReveal>Drag a card right to approve, left to send it back, or use the buttons and arrow keys.</p>
        </div>
        <div proReveal [initial]="{ opacity: 0, y: 40 }">
          <pro-swipe-stack [items]="items()" leftLabel="Send back" rightLabel="Approve" [width]="420" [height]="400" (swiped)="count($event)">
            <ng-template let-item>
              <article class="card">
                <span class="stamp ok" data-swipe="right">APPROVE</span>
                <span class="stamp no" data-swipe="left">SEND BACK</span>
                <span class="tool">{{ item.tool }}</span>
                <h3>{{ item.title }}</h3>
                <p>{{ item.detail }}</p>
                @if (item.diff) { <div class="diff">{{ item.diff }}</div> }
              </article>
            </ng-template>
          </pro-swipe-stack>
        </div>
      </div>
    </section>
  `,
})
export class ProSwipeReviewComponent {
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
