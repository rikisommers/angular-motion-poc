import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Photo, SKIES, rng } from './album-data';

/**
 * A generated landscape "photo" (4:3): sky, sun or moon, land shaped by the
 * place and lit by the time of day. Swap it for <img> when you have photos.
 */
@Component({
  selector: 'album-photo',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`:host { display: block; width: 100%; height: 100%; } svg { display: block; width: 100%; height: 100%; }`],
  template: `
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient [attr.id]="'sky-' + photo().id" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" [attr.stop-color]="sky()[0]" /><stop offset="1" [attr.stop-color]="sky()[1]" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" [attr.fill]="'url(#sky-' + photo().id + ')'" />
      @for (s of stars(); track $index) { <circle [attr.cx]="s[0]" [attr.cy]="s[1]" [attr.r]="s[2]" fill="#fff" opacity=".8" /> }
      <circle [attr.cx]="sun()[0]" [attr.cy]="sun()[1]" [attr.r]="sun()[2]" [attr.fill]="sky()[4]" [attr.opacity]="photo().light === 'day' ? .9 : 1" />
      @for (p of paths(); track $index) { <path [attr.d]="p.d" [attr.fill]="p.fill" [attr.opacity]="p.o" /> }
    </svg>
  `,
})
export class AlbumPhotoComponent {
  readonly photo = input.required<Photo>();

  protected readonly sky = computed(() => SKIES[this.photo().light]);

  protected readonly sun = computed(() => {
    const r = rng(this.photo().seed + 1);
    return [60 + r() * 280, 50 + r() * 70, 14 + r() * 16];
  });

  protected readonly stars = computed(() => {
    if (this.photo().light !== 'night') return [];
    const r = rng(this.photo().seed + 2);
    return Array.from({ length: 40 }, () => [r() * 400, r() * 160, 0.4 + r() * 1.1]);
  });

  protected readonly paths = computed(() => {
    const { place, seed } = this.photo();
    const [, , far, near, , water] = this.sky();
    const r = rng(seed);
    const out: { d: string; fill: string; o: number }[] = [];
    /** A ridge line across the frame, filled down to the bottom. */
    const ridge = (base: number, amp: number, steps: number, sharp: boolean) => {
      let d = `M0 300 L0 ${base}`;
      for (let i = 1; i <= steps; i++) {
        const x = (i / steps) * 400, y = base - r() * amp;
        d += sharp ? ` L${x - 200 / steps} ${y} L${x} ${base - r() * amp * 0.4}` : ` Q${x - 200 / steps} ${y} ${x} ${base - r() * amp * 0.3}`;
      }
      return d + ' L400 300 Z';
    };
    switch (place) {
      case 'Mountains':
        out.push({ d: ridge(190, 120, 4, true), fill: far, o: 0.75 });
        out.push({ d: ridge(240, 70, 6, true), fill: near, o: 1 });
        break;
      case 'Coast':
        out.push({ d: 'M0 300 L0 200 L400 200 L400 300 Z', fill: water, o: 1 });
        for (let i = 0; i < 5; i++) out.push({ d: `M${r() * 300} ${210 + i * 16} h${40 + r() * 80} v2 h-${40 + r() * 80} Z`, fill: '#fff', o: 0.35 });
        out.push({ d: `M${180 + r() * 60} 300 Q${260 + r() * 40} ${190 + r() * 20} 400 ${170 + r() * 30} L400 300 Z`, fill: near, o: 1 });
        break;
      case 'City': {
        out.push({ d: ridge(230, 40, 3, false), fill: far, o: 0.6 });
        let x = 0;
        while (x < 400) {
          const w = 22 + r() * 40, h = 40 + r() * 120;
          out.push({ d: `M${x} 300 V${300 - h} H${x + w} V300 Z`, fill: near, o: 1 });
          for (let wy = 300 - h + 10; wy < 290; wy += 14) {
            if (r() > 0.55) out.push({ d: `M${x + 6} ${wy} h6 v6 h-6 Z`, fill: '#ffd98a', o: this.photo().light === 'day' ? 0.25 : 0.9 });
          }
          x += w + 2;
        }
        break;
      }
      case 'Forest':
        out.push({ d: ridge(200, 40, 4, false), fill: far, o: 0.7 });
        for (let i = 0; i < 16; i++) {
          const x = (i / 15) * 420 - 10 + r() * 10, h = 90 + r() * 110, w = 24 + r() * 18;
          out.push({ d: `M${x} ${300 - h} L${x + w / 2} 300 L${x - w / 2} 300 Z`, fill: near, o: 0.85 + r() * 0.15 });
        }
        break;
    }
    return out;
  });
}
