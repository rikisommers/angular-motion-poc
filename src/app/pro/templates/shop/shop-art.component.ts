import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Shape } from './shop-data';

let uid = 0;

/** Body outline for each shape (viewBox 400 × 500, standing on y = 410). */
const BODY: Record<Shape, string> = {
  vase: 'M170 110h60c0 30-8 40-8 60 40 40 58 90 50 150-6 50-30 80-42 90h-50c-12-10-36-40-42-90-8-60 10-110 50-150 0-20-8-30-8-60z',
  bottle: 'M188 230h24v40c40 20 52 60 46 100-4 26-16 36-24 40h-68c-8-4-20-14-24-40-6-40 6-80 46-100z',
  jar: 'M130 220c0-20 30-30 70-30s70 10 70 30c20 40 20 140-10 190H140c-30-50-30-150-10-190z',
  mug: 'M130 250h140v130c0 18-12 30-30 30h-80c-18 0-30-12-30-30z',
  cup: 'M135 290h130c0 70-10 120-40 120h-50c-30 0-40-50-40-120z',
  bowl: 'M90 300h220c0 60-40 110-90 110h-40c-50 0-90-50-90-110z',
  plate: 'M50 352a150 46 0 1 0 300 0a150 46 0 1 0-300 0z',
  pitcher: 'M146 200h108c-4 20-4 30 0 40 26 30 36 70 30 110-4 30-20 60-40 60h-88c-20 0-36-30-40-60-6-40 4-80 30-110 4-10 4-20 0-40z',
};

/** Openings (darker ellipses) and extras drawn over the body. */
const RIM: Partial<Record<Shape, { cx: number; cy: number; rx: number; ry: number }>> = {
  vase: { cx: 200, cy: 110, rx: 30, ry: 6 },
  bottle: { cx: 200, cy: 230, rx: 12, ry: 3 },
  mug: { cx: 200, cy: 250, rx: 70, ry: 12 },
  cup: { cx: 200, cy: 290, rx: 65, ry: 11 },
  bowl: { cx: 200, cy: 300, rx: 110, ry: 16 },
  plate: { cx: 200, cy: 346, rx: 104, ry: 28 },
  pitcher: { cx: 200, cy: 200, rx: 54, ry: 8 },
};

/**
 * A ceramic piece drawn in SVG: a shape in a glaze. Generated, so the template
 * ships without image assets; swap it for <img> in a real shop.
 */
@Component({
  selector: 'shop-art',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[style.--glaze]': 'color()', role: 'img', '[attr.aria-label]': 'label()' },
  styles: [`
    :host { display: block; width: 100%; height: 100%; background: color-mix(in srgb, var(--glaze) 16%, var(--pro-surface)); transition: background-color .4s; }
    svg { display: block; width: 100%; height: 100%; }
    path, ellipse { transition: fill .4s, stroke .4s; }
    stop { transition: stop-color .4s; }
  `],
  template: `
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient [attr.id]="id + 'g'" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" [style.stop-color]="'color-mix(in srgb, ' + color() + ', #fff 28%)'" />
          <stop offset=".45" [style.stop-color]="color()" />
          <stop offset="1" [style.stop-color]="'color-mix(in srgb, ' + color() + ', #000 34%)'" />
        </linearGradient>
      </defs>
      <ellipse cx="200" [attr.cy]="shape() === 'plate' ? 392 : 412" [attr.rx]="shape() === 'plate' ? 140 : 100" ry="12" fill="#000" opacity=".12" />
      @if (shape() === 'mug') {
        <path d="M268 285c52 0 52 90 0 90" fill="none" [style.stroke]="color()" stroke-width="18" stroke-linecap="round" />
      }
      @if (shape() === 'pitcher') {
        <path d="M254 245c52 0 52 100 6 110" fill="none" [style.stroke]="color()" stroke-width="16" stroke-linecap="round" />
        <path d="M146 200l-24-14 16 30z" [style.fill]="'url(#' + id + 'g)'" />
      }
      <path [attr.d]="body()" [style.fill]="'url(#' + id + 'g)'" />
      @if (shape() === 'jar') {
        <path d="M148 192c0-26 104-26 104 0z" [style.fill]="'url(#' + id + 'g)'" />
        <ellipse cx="200" cy="166" rx="12" ry="9" [style.fill]="color()" />
      }
      @if (rim(); as r) {
        <ellipse [attr.cx]="r.cx" [attr.cy]="r.cy" [attr.rx]="r.rx" [attr.ry]="r.ry"
          [style.fill]="'color-mix(in srgb, ' + color() + ', #000 ' + (shape() === 'plate' ? 8 : 45) + '%)'" />
      }
    </svg>
  `,
})
export class ShopArtComponent {
  readonly shape = input.required<Shape>();
  readonly color = input.required<string>();
  readonly label = input('');
  readonly id = `shop-art-${uid++}-`;
  readonly body = computed(() => BODY[this.shape()]);
  readonly rim = computed(() => RIM[this.shape()] ?? null);
}
