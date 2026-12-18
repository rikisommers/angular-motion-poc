import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

/** Initials avatar. Project an <img> to use a photo instead. */
@Component({
  selector: 'kit-avatar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[style.--size.px]': 'size()', '[style.background]': 'color() || null', '[attr.aria-label]': 'name()', role: 'img' },
  templateUrl: './avatar.component.html',
  styleUrl: './avatar.component.scss',
})
export class KitAvatarComponent {
  readonly name = input.required<string>();
  readonly size = input(36);
  /** Background colour; defaults to a neutral token. */
  readonly color = input<string | null>(null);
  readonly initials = computed(() => {
    const n = this.name().trim();
    return n.startsWith('+') ? n : n.split(/\s+/).map(p => p[0]).join('').slice(0, 2).toUpperCase();
  });
}
