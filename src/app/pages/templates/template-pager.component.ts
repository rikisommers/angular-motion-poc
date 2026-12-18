import { ChangeDetectionStrategy, Component, PLATFORM_ID, computed, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter, map } from 'rxjs';
import { ButtonComponent } from '../../components/base/button/button.component';
import { TEMPLATES } from '../../kit/templates.list';

/**
 * Overlay pager for full-page templates, matching the examples pager:
 * previous / next template and back to the grid (also Esc). Hidden when the
 * template renders as a gallery thumbnail.
 */
@Component({
  selector: 'app-template-pager',
  imports: [RouterLink, ButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(document:keydown.escape)': 'onEscape($event)' },
  styleUrl: './template-pager.component.scss',
  template: `
    @if (!inFrame && current() !== -1) {
      <nav aria-label="Templates">
        <a class="hint" routerLink="/templates"><kbd>Esc</kbd> all templates</a>
        @if (prev(); as p) {
          <a [routerLink]="p.route" [attr.aria-label]="'Previous template: ' + p.title">
            <app-button [label]="p.title" type="secondaryText" size="sm"><span icon-left class="material-icons">chevron_left</span></app-button>
          </a>
        }
        @if (next(); as n) {
          <a [routerLink]="n.route" [attr.aria-label]="'Next template: ' + n.title">
            <app-button [label]="n.title" type="secondaryText" size="sm"><span icon-right class="material-icons">chevron_right</span></app-button>
          </a>
        }
        <a [routerLink]="['/templates/code', templates[current()].id]" [attr.aria-label]="'Source code for ' + templates[current()].title" title="Get the code">
          <app-button label="Code" type="secondaryText" size="sm"><span icon-left class="material-icons">code</span></app-button>
        </a>
        <a routerLink="/templates" aria-label="All templates (Esc)" title="All templates (Esc)">
          <app-button type="secondaryText" size="sm"><span icon-right class="material-icons">grid_view</span></app-button>
        </a>
      </nav>
    }
  `,
})
export class TemplatePagerComponent {
  private readonly router = inject(Router);
  readonly templates = TEMPLATES;
  readonly inFrame = isPlatformBrowser(inject(PLATFORM_ID)) && window.self !== window.top;

  private readonly url = toSignal(
    this.router.events.pipe(filter(e => e instanceof NavigationEnd), map(() => this.router.url)),
    { initialValue: this.router.url },
  );

  /** Index of the template the URL is in (any of its pages), or -1. */
  readonly current = computed(() => {
    const path = this.url().split(/[?#]/)[0];
    return TEMPLATES.findIndex(t => path === t.route || path.startsWith(t.route + '/'));
  });
  readonly prev = computed(() => this.neighbour(-1));
  readonly next = computed(() => this.neighbour(1));

  private neighbour(step: number) {
    const i = this.current(), n = TEMPLATES.length;
    if (i === -1 || n < 2) return undefined;
    return TEMPLATES[(i + step + n) % n];
  }

  /** Esc goes back to the grid, unless something else handled it or focus is in a field. */
  onEscape(event: Event) {
    if (this.inFrame || this.current() === -1 || event.defaultPrevented) return;
    const target = event.target as HTMLElement | null;
    if (target?.closest('input, textarea, select, [contenteditable="true"]')) return;
    event.preventDefault();
    this.router.navigateByUrl('/templates');
  }
}
