import { ChangeDetectionStrategy, Component } from '@angular/core';
import { KitBrandComponent } from '../../ui';

/** The workspace sidebar: brand, views and projects. */
@Component({
  selector: 'board-sidebar',
  imports: [KitBrandComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { role: 'navigation', 'aria-label': 'Workspace' },
  styleUrl: './board-sidebar.component.scss',
  templateUrl: './board-sidebar.component.html',
})
export class BoardSidebarComponent {
  readonly projects = [
    { name: 'Product', color: '#60a5fa', on: true },
    { name: 'Brand refresh', color: '#c084fc', on: false },
    { name: 'Operations', color: '#34d399', on: false },
    { name: 'Research', color: '#fbbf24', on: false },
  ];
}
