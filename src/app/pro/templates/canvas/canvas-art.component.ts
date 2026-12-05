import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Work, rng } from './canvas-data';

interface Shape { tag: 'rect' | 'circle' | 'path'; attrs: Record<string, string | number> }

/**
 * A generated artwork: a few shapes from the work's palette, laid out by its
 * seed. Fills its box (4:5). Swap this for <img> when you have real images.
 */
@Component({
  selector: 'canvas-art',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[style.background]': 'work().palette[0]' },
  styles: [`:host { display: block; width: 100%; height: 100%; } svg { display: block; width: 100%; height: 100%; }`],
  template: `
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      @for (s of shapes(); track $index) {
        @switch (s.tag) {
          @case ('rect') { <rect [attr.x]="s.attrs['x']" [attr.y]="s.attrs['y']" [attr.width]="s.attrs['w']" [attr.height]="s.attrs['h']"
            [attr.fill]="s.attrs['fill']" [attr.opacity]="s.attrs['o'] ?? 1" [attr.rx]="s.attrs['rx'] ?? 0" /> }
          @case ('circle') { <circle [attr.cx]="s.attrs['cx']" [attr.cy]="s.attrs['cy']" [attr.r]="s.attrs['r']" [attr.fill]="s.attrs['fill'] ?? 'none'"
            [attr.stroke]="s.attrs['stroke'] ?? null" [attr.stroke-width]="s.attrs['sw'] ?? null" [attr.opacity]="s.attrs['o'] ?? 1" /> }
          @case ('path') { <path [attr.d]="s.attrs['d']" [attr.fill]="s.attrs['fill'] ?? 'none'" [attr.stroke]="s.attrs['stroke'] ?? null"
            [attr.stroke-width]="s.attrs['sw'] ?? null" [attr.opacity]="s.attrs['o'] ?? 1" stroke-linecap="round" /> }
        }
      }
    </svg>
  `,
})
export class CanvasArtComponent {
  readonly work = input.required<Work>();

  readonly shapes = computed<Shape[]>(() => {
    const { kind, palette: [, fg, accent], seed } = this.work();
    const r = rng(seed);
    const rect = (x: number, y: number, w: number, h: number, fill: string, o = 1, rx = 0): Shape => ({ tag: 'rect', attrs: { x, y, w, h, fill, o, rx } });
    const circle = (cx: number, cy: number, rad: number, a: Partial<Record<string, string | number>>): Shape =>
      ({ tag: 'circle', attrs: { cx, cy, r: rad, ...a } as Record<string, string | number> });
    const path = (d: string, a: Partial<Record<string, string | number>>): Shape => ({ tag: 'path', attrs: { d, ...a } as Record<string, string | number> });
    const out: Shape[] = [];

    switch (kind) {
      case 'horizon': {
        const h = 260 + r() * 120;
        out.push(circle(120 + r() * 160, h - 40 - r() * 80, 50 + r() * 50, { fill: accent }));
        out.push(rect(0, h, 400, 500 - h, fg));
        for (let i = 0; i < 6; i++) out.push(rect(0, h + 18 + i * 22, 400, 2, accent, 0.25 + i * 0.1));
        break;
      }
      case 'rings': {
        const cx = 120 + r() * 160, cy = 160 + r() * 180;
        for (let i = 7; i > 0; i--) out.push(circle(cx, cy, i * 26, { stroke: i % 3 === 0 ? accent : fg, sw: 3, o: 0.35 + i * 0.08 }));
        out.push(circle(cx, cy, 14, { fill: accent }));
        break;
      }
      case 'stripes': {
        const n = 6 + Math.floor(r() * 6);
        for (let i = 0; i < n; i++) out.push(rect(0, (i * 500) / n, 400, 500 / n / 2, i % 4 === 1 ? accent : fg, 0.85));
        out.push(circle(200 + (r() - 0.5) * 120, 250, 90, { fill: accent }));
        break;
      }
      case 'dots': {
        for (let x = 0; x < 8; x++) for (let y = 0; y < 10; y++) {
          const big = r() > 0.86;
          out.push(circle(25 + x * 50, 25 + y * 50, big ? 16 : 4 + r() * 5, { fill: big ? accent : fg, o: big ? 1 : 0.7 }));
        }
        break;
      }
      case 'arcs': {
        for (let i = 0; i < 4; i++) {
          const x = 30 + i * 90 + r() * 10, w = 70, top = 140 + r() * 160;
          out.push(path(`M${x} 500 V${top + w / 2} A${w / 2} ${w / 2} 0 0 1 ${x + w} ${top + w / 2} V500 Z`, { fill: i % 2 ? fg : accent, o: 0.9 }));
        }
        out.push(circle(80 + r() * 240, 70 + r() * 40, 22, { fill: fg }));
        break;
      }
      case 'blocks': {
        let y = 0;
        while (y < 500) {
          const h = 60 + r() * 140; let x = 0;
          while (x < 400) {
            const w = 70 + r() * 180, pick = r();
            // Leftover slivers at the row end just extend the last block's gutter
            if (400 - x < 40) break;
            out.push(rect(x + 6, y + 6, Math.min(w, 400 - x) - 12, h - 12, pick > 0.75 ? accent : fg, pick > 0.75 ? 1 : 0.15 + pick * 0.6, 4));
            x += w;
          }
          y += h;
        }
        break;
      }
      case 'waves': {
        for (let i = 0; i < 9; i++) {
          const y = 70 + i * 48, a = 14 + r() * 22, ph = r() * 200;
          out.push(path(`M-20 ${y} C ${80 + ph / 4} ${y - a}, ${160 - ph / 5} ${y + a}, 220 ${y} S 360 ${y - a}, 420 ${y}`,
            { stroke: i === 4 ? accent : fg, sw: i === 4 ? 10 : 4, o: i === 4 ? 1 : 0.6 }));
        }
        break;
      }
      case 'orbit': {
        const cx = 200, cy = 250;
        out.push(circle(cx, cy, 150, { stroke: fg, sw: 2, o: 0.4 }));
        out.push(circle(cx, cy, 95, { stroke: fg, sw: 2, o: 0.6 }));
        out.push(circle(cx, cy, 46, { fill: fg }));
        const a = r() * Math.PI * 2, b = r() * Math.PI * 2;
        out.push(circle(cx + Math.cos(a) * 150, cy + Math.sin(a) * 150, 16, { fill: accent }));
        out.push(circle(cx + Math.cos(b) * 95, cy + Math.sin(b) * 95, 9, { fill: accent }));
        break;
      }
    }
    return out;
  });
}
