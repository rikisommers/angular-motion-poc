import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ProBrandComponent } from '../../ui';

/** The workspace sidebar: brand, views and projects. */
@Component({
  selector: 'board-sidebar',
  imports: [ProBrandComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { role: 'navigation', 'aria-label': 'Workspace' },
  styles: [`
    :host { display: flex; flex-direction: column; gap: 4px; padding: 20px 14px; border-right: 1px solid var(--pro-border); overflow-y: auto; }
    pro-brand { margin: 0 8px 20px; }
    a { display: flex; align-items: center; gap: 10px; padding: 8px 10px; border-radius: 8px; font-size: 14px; color: var(--pro-muted); transition: background .2s, color .2s; }
    a:hover, a.on { background: var(--pro-surface); color: var(--pro-fg); }
    a.on { font-weight: 500; }
    b { margin-left: auto; font-size: 11px; font-weight: 600; padding: 1px 7px; border-radius: 999px; background: var(--pro-accent); color: var(--pro-accent-fg); }
    h6 { margin: 20px 10px 6px; font-size: 11px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; color: var(--pro-subtle); }
    i { width: 10px; height: 10px; border-radius: 3px; flex-shrink: 0; }
  `],
  template: `
    <pro-brand name="Lanes" />
    <a href="#">⌂ Home</a>
    <a href="#">◎ My tasks</a>
    <a href="#">✉ Inbox <b>3</b></a>
    <h6>Projects</h6>
    @for (p of projects; track p.name) {
      <a href="#" [class.on]="p.on" [attr.aria-current]="p.on ? 'page' : null"><i [style.background]="p.color"></i>{{ p.name }}</a>
    }
  `,
})
export class BoardSidebarComponent {
  readonly projects = [
    { name: 'Product', color: '#60a5fa', on: true },
    { name: 'Brand refresh', color: '#c084fc', on: false },
    { name: 'Operations', color: '#34d399', on: false },
    { name: 'Research', color: '#fbbf24', on: false },
  ];
}
