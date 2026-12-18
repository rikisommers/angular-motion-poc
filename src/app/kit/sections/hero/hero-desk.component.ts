import { ChangeDetectionStrategy, Component, computed, input, signal, viewChildren } from '@angular/core';
import { MotionDragDirective, MotionFollowPointerDirective, MotionMagneticDirective } from '@hilux/ngx-motion';
import { KitSplitTextComponent } from '../../components/split-text.component';
import { EASE_OUT } from '../../shared/motion-presets';
import { KitButtonComponent, KitRevealDirective } from '../../ui';

export type DeskItemKind = 'photo' | 'note' | 'card' | 'sticker' | 'ticket' | 'mug' | 'pencil';
export interface DeskItem {
  kind: DeskItemKind;
  /** Resting position, in % of the free space: 0 is flush left / top, 100 flush right / bottom. */
  x: number; y: number;
  /** Resting tilt, in degrees. */
  r: number;
  title?: string; text?: string;
  /** Background for photos, notes and stickers. */
  tone?: string;
  /** Hide on narrow screens, where the desk is smaller. */
  wide?: boolean;
}

/**
 * Portfolio hero laid out as a desk: polaroids, sticky notes, a business card
 * and odds and ends you can pick up and throw around (they stay on the desk).
 * Whatever you pick up comes to the top. A small label follows the pointer over
 * things you can move, and "Tidy up" springs everything back.
 */
@Component({
  selector: 'kit-hero-desk',
  imports: [MotionDragDirective, MotionFollowPointerDirective, MotionMagneticDirective, KitSplitTextComponent, KitButtonComponent, KitRevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './hero-desk.component.scss',
  templateUrl: './hero-desk.component.html',
})
export class KitHeroDeskComponent {
  readonly hello = input('Hi, I’m Juno');
  readonly headline = input('I design playful software that still gets out of your way.');
  readonly sub = input('Product designer and illustrator. Ten years of apps, tools and the odd museum installation. Have a look around the desk.');
  readonly primaryCta = input('See the work');
  readonly secondaryCta = input('Say hello');
  readonly email = input('juno@example.com');
  readonly items = input<DeskItem[]>([
    { kind: 'photo', x: 4, y: 8, r: -8, title: 'Wayfinding, 2026', tone: 'linear-gradient(150deg, #ff7a45, #ffd166 60%, #06d6a0)' },
    { kind: 'note', x: 94, y: 6, r: 6, title: 'Currently', text: 'Designing calm tools at Fieldwork.', tone: '#ffe873' },
    { kind: 'card', x: 90, y: 90, r: -4, title: 'Juno Park', text: 'Product designer · Illustrator' },
    { kind: 'sticker', x: 8, y: 88, r: 12, title: 'Open for work ✶', tone: '#a7f3d0' },
    { kind: 'photo', x: 98, y: 48, r: 9, title: 'Tiny planets', tone: 'radial-gradient(circle at 40% 40%, #c4b5fd, #312e81 70%)', wide: true },
    { kind: 'note', x: 2, y: 50, r: -3, title: 'To do', text: '☑ portfolio\n☐ reply to everyone\n☐ water plants', tone: '#fbcfe8', wide: true },
    { kind: 'ticket', x: 32, y: 98, r: -6, title: 'Design Week', text: 'Row F · Seat 12', wide: true },
    { kind: 'mug', x: 72, y: 4, r: 0, wide: true },
    { kind: 'pencil', x: 60, y: 97, r: 14, wide: true },
  ]);

  readonly ease = EASE_OUT;
  readonly over = signal(false);
  readonly moved = signal(false);
  private readonly drags = viewChildren(MotionDragDirective);
  readonly dragging = computed(() => this.drags().some(d => d.dragging()));

  /** Stacking order: whatever was picked up last is on top. */
  private readonly order = signal<number[]>([]);
  readonly z = computed(() => {
    const order = this.order();
    return this.items().map((_, i) => 2 + Math.max(0, order.indexOf(i) + 1));
  });

  lift(i: number) {
    this.order.update(o => [...o.filter(k => k !== i), i]);
  }

  /** Everything back where it started. */
  tidy() {
    this.drags().forEach(d => d.moveTo(0, 0));
    this.moved.set(false);
  }
}
