import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** List of features with check marks. */
@Component({
  selector: 'pro-check-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ul>
      @for (item of items(); track item) {
        <li><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 8.5l3 3 7-7" /></svg>{{ item }}</li>
      }
    </ul>
  `,
  styles: [`
    ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 12px; font-size: 14px; color: var(--pro-muted); }
    li { display: flex; gap: 10px; align-items: flex-start; }
    svg { flex-shrink: 0; width: 16px; height: 16px; margin-top: 2px; color: var(--pro-fg); }
  `],
})
export class ProCheckListComponent {
  readonly items = input.required<string[]>();
}
