import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

/** Initials avatar. Project an <img> to use a photo instead. */
@Component({
  selector: 'pro-avatar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[style.--size.px]': 'size()', '[style.background]': 'color() || null', '[attr.aria-label]': 'name()', role: 'img' },
  template: `<ng-content>{{ initials() }}</ng-content>`,
  styles: [`
    :host { width: var(--size); height: var(--size); border-radius: 50%; display: inline-grid; place-items: center; flex-shrink: 0; overflow: hidden;
      background: var(--pro-border-strong); color: var(--pro-fg); font-weight: 600; font-size: calc(var(--size) * 0.34); }
    :host ::ng-deep img { width: 100%; height: 100%; object-fit: cover; }
  `],
})
export class ProAvatarComponent {
  readonly name = input.required<string>();
  readonly size = input(36);
  /** Background colour; defaults to a neutral token. */
  readonly color = input<string | null>(null);
  readonly initials = computed(() => {
    const n = this.name().trim();
    return n.startsWith('+') ? n : n.split(/\s+/).map(p => p[0]).join('').slice(0, 2).toUpperCase();
  });
}
