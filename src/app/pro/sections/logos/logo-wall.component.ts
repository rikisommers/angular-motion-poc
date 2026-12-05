import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { MotionOneDirective } from 'ngx-motion';
import { NONE } from '../../shared/motion-presets';

export interface WallLogo { name: string; shape: 'circle' | 'square' | 'tri' | 'ring' | 'bars' | 'diamond'; style?: 'serif' | 'mono' | 'wide' | 'bold' }

/**
 * A wall of customer wordmarks that fades up, one tile after another, the first
 * time it scrolls into view. The logos here are invented placeholders.
 */
@Component({
  selector: 'pro-logo-wall',
  imports: [MotionOneDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    :host { display: block; }
    .inner { max-width: 1120px; margin: 0 auto; padding: 64px 24px; }
    .label { text-align: center; font-size: 14px; color: var(--pro-subtle); }
    .grid { margin-top: 32px; display: grid; grid-template-columns: repeat(4, 1fr); border-top: 1px solid var(--pro-border); border-left: 1px solid var(--pro-border); }
    .tile { display: flex; align-items: center; justify-content: center; gap: 10px; height: 104px; border-right: 1px solid var(--pro-border); border-bottom: 1px solid var(--pro-border);
      color: var(--pro-muted); font-size: 19px; transition: color .25s, background .25s; }
    .tile:hover { color: var(--pro-fg); background: var(--pro-surface); }
    .serif { font-family: Georgia, 'Times New Roman', serif; font-style: italic; }
    .mono { font-family: var(--pro-font-mono); font-size: 16px; letter-spacing: -0.02em; }
    .wide { text-transform: uppercase; letter-spacing: .22em; font-size: 14px; font-weight: 600; }
    .bold { font-weight: 700; letter-spacing: -0.04em; }
    svg { width: 22px; height: 22px; flex-shrink: 0; }
    @media (max-width: 700px) { .grid { grid-template-columns: repeat(2, 1fr); } .tile { height: 84px; font-size: 16px; } }
  `],
  template: `
    <div class="inner">
      <p class="label">{{ label() }}</p>
      <div class="grid" motionone runInView="once" [initial]="none" [animate]="none" [transition]="{ staggerChildren: 0.06 }">
        @for (l of logos(); track l.name) {
          <div class="tile" [class]="l.style" motionone [initial]="{ opacity: 0, y: 10 }" [animate]="{ opacity: 1, y: 0 }" [transition]="{ duration: 0.6, ease: 'easeOut' }">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              @switch (l.shape) {
                @case ('circle') { <circle cx="12" cy="12" r="9" /> }
                @case ('square') { <rect x="4" y="4" width="16" height="16" rx="4" /> }
                @case ('tri') { <path d="M12 3l9 17H3z" /> }
                @case ('ring') { <path fill-rule="evenodd" d="M12 3a9 9 0 110 18 9 9 0 010-18zm0 5a4 4 0 100 8 4 4 0 000-8z" /> }
                @case ('bars') { <path d="M4 5h4v14H4zM10 9h4v10h-4zM16 3h4v16h-4z" /> }
                @case ('diamond') { <path d="M12 2l10 10-10 10L2 12z" /> }
              }
            </svg>
            <span>{{ l.name }}</span>
          </div>
        }
      </div>
    </div>
  `,
})
export class ProLogoWallComponent {
  readonly label = input('Keeping customers in the loop at 2,000+ teams');
  readonly logos = input<WallLogo[]>([
    { name: 'Quarry', shape: 'square', style: 'bold' },
    { name: 'Vesper', shape: 'circle', style: 'serif' },
    { name: 'oxbow.io', shape: 'ring', style: 'mono' },
    { name: 'Fernway', shape: 'tri', style: 'wide' },
    { name: 'Lodestar', shape: 'diamond' },
    { name: 'Mirabel', shape: 'bars', style: 'serif' },
    { name: 'kiln', shape: 'circle', style: 'bold' },
    { name: 'Northcap', shape: 'square', style: 'wide' },
  ]);
  readonly none = NONE;
}
