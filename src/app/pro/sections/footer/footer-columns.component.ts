import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { MotionOneDirective } from 'ngx-motion';
import { NONE } from '../../shared/motion-presets';

export interface FooterColumn { title: string; links: string[] }

/**
 * Link columns over an oversized wordmark that rises letter by letter from the
 * bottom edge when the footer scrolls into view.
 */
@Component({
  selector: 'pro-footer-columns',
  imports: [MotionOneDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    :host { display: block; border-top: 1px solid var(--pro-border); overflow: hidden; }
    .inner { max-width: 1120px; margin: 0 auto; padding: 64px 24px 0; }
    .top { display: grid; grid-template-columns: 1.4fr repeat(4, 1fr); gap: 32px; }
    .brand { display: flex; align-items: center; gap: 10px; font-weight: 600; }
    .mark { width: 22px; height: 22px; border-radius: 7px; background: var(--pro-accent); display: grid; place-items: center; }
    .mark i { width: 8px; height: 8px; border-radius: 50%; background: var(--pro-accent-fg); }
    .tag { margin-top: 12px; font-size: 14px; color: var(--pro-subtle); max-width: 240px; line-height: 1.5; }
    h4 { font-size: 13px; font-weight: 500; color: var(--pro-fg); }
    ul { list-style: none; margin: 14px 0 0; padding: 0; display: grid; gap: 10px; }
    a { font-size: 14px; color: var(--pro-subtle); transition: color .2s; }
    a:hover { color: var(--pro-fg); }
    .bottom { margin-top: 56px; display: flex; justify-content: space-between; gap: 16px; flex-wrap: wrap; font-size: 13px; color: var(--pro-subtle); }
    .ok { display: inline-flex; align-items: center; gap: 8px; }
    .ok i { width: 8px; height: 8px; border-radius: 50%; background: #3ddc84; }
    .word { margin-top: 32px; display: flex; justify-content: center; font-weight: 700; letter-spacing: -0.06em; line-height: 0.78;
      font-size: clamp(96px, 24vw, 300px); color: var(--pro-surface-2); user-select: none; overflow: hidden; }
    .word span { display: inline-block; }
    @media (max-width: 860px) { .top { grid-template-columns: 1fr 1fr; } .top > :first-child { grid-column: 1 / -1; } }
  `],
  template: `
    <footer class="inner">
      <div class="top">
        <div>
          <span class="brand"><span class="mark" aria-hidden="true"><i></i></span>{{ brand() }}</span>
          <p class="tag">Status pages and incident updates for teams that ship every day.</p>
        </div>
        @for (c of columns(); track c.title) {
          <nav [attr.aria-label]="c.title">
            <h4>{{ c.title }}</h4>
            <ul>@for (l of c.links; track l) { <li><a href="#">{{ l }}</a></li> }</ul>
          </nav>
        }
      </div>
      <div class="bottom">
        <span>© {{ year }} {{ brand() }} Labs. A fictional company.</span>
        <span class="ok"><i aria-hidden="true"></i>All systems operational</span>
      </div>
      <div class="word" aria-hidden="true" motionone runInView="once" [initial]="none" [animate]="none" [transition]="{ staggerChildren: 0.05 }">
        @for (ch of letters(); track $index) {
          <span motionone [initial]="{ y: '100%' }" [animate]="{ y: '0%' }" [transition]="{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }">{{ ch }}</span>
        }
      </div>
    </footer>
  `,
})
export class ProFooterColumnsComponent {
  readonly brand = input('Beacon');
  readonly columns = input<FooterColumn[]>([
    { title: 'Product', links: ['Status pages', 'Monitoring', 'Subscribers', 'Integrations'] },
    { title: 'Resources', links: ['Docs', 'API', 'Changelog', 'Guides'] },
    { title: 'Company', links: ['About', 'Customers', 'Careers', 'Contact'] },
    { title: 'Legal', links: ['Privacy', 'Terms', 'Security', 'DPA'] },
  ]);
  readonly letters = computed(() => this.brand().toLowerCase().split(''));
  readonly year = 2026;
  readonly none = NONE;
}
