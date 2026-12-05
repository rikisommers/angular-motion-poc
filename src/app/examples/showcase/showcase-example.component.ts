import { Component, ChangeDetectionStrategy, signal, computed, OnDestroy } from '@angular/core';

import { BlockExampleComponent } from '../../components/blocks/block-example/block-example.component';
import { MotionOneDirective, MotionIfDirective } from 'ngx-motion';

interface Feature {
  id: string;
  icon: string;
  title: string;
  blurb: string;
  accent: string;
  bars: number[];
}

@Component({
  selector: 'app-showcase-example',
  imports: [BlockExampleComponent, MotionOneDirective, MotionIfDirective],
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './showcase-example.component.html'
})
export class ShowcaseExampleComponent implements OnDestroy {
  prevExample = { path: '/examples/in-view', title: 'Run In View' };
  nextExample = { path: '/examples/basic', title: 'Basic Animation' };

  readonly Infinity = Infinity;
  readonly headline = 'Motion for Angular'.split('');

  readonly features: Feature[] = [
    { id: 'spring', icon: 'bolt', title: 'Springs', blurb: 'Physics-based easing with stiffness and damping.', accent: '#a78bfa', bars: [30, 65, 90, 70, 45, 80, 100] },
    { id: 'stagger', icon: 'view_week', title: 'Stagger', blurb: 'Nested parents orchestrate their children in sequence.', accent: '#38bdf8', bars: [20, 35, 50, 65, 80, 90, 100] },
    { id: 'gesture', icon: 'touch_app', title: 'Gestures', blurb: 'Hover, tap and focus states that spring back.', accent: '#f472b6', bars: [80, 40, 90, 30, 70, 50, 95] },
    { id: 'presence', icon: 'auto_awesome', title: 'Presence', blurb: 'Exit animations that finish before removal.', accent: '#34d399', bars: [100, 85, 70, 55, 40, 60, 75] },
  ];

  readonly show = signal(true);
  readonly selectedId = signal('spring');
  readonly selected = computed(() => this.features.find(f => f.id === this.selectedId())!);

  private replayTimer?: ReturnType<typeof setTimeout>;

  select(id: string) {
    this.selectedId.set(id);
  }

  replay() {
    if (!this.show()) return;
    this.show.set(false);
    clearTimeout(this.replayTimer);
    this.replayTimer = setTimeout(() => this.show.set(true), 700);
  }

  ngOnDestroy() {
    clearTimeout(this.replayTimer);
  }

  codeExample = `<!-- The scene orchestrates its direct children: header, cards, detail -->
<div *motionIf="show()">
  <div motionone
    [transition]="{ staggerChildren: 0.25 }"
    [exit]="{ opacity: 0, scale: 0.94, filter: 'blur(12px)', transition: { duration: 0.5 } }">

    <!-- Headline: one motionone per letter, staggered by its parent -->
    <h2 motionone [transition]="{ staggerChildren: 0.035 }">
      @for (ch of headline; track $index) {
        <span motionone
          [initial]="{ opacity: 0, y: 48, rotate: 12, scale: 0.6 }"
          [animate]="{ opacity: 1, y: 0, rotate: 0, scale: 1 }"
          [transition]="{ type: 'spring', stiffness: 260, damping: 18 }">{{ ch }}</span>
      }
    </h2>

    <!-- Cards: staggered entrance + spring gestures + selection state -->
    <div motionone [transition]="{ staggerChildren: 0.08 }">
      @for (f of features; track f.id) {
        <button motionone (click)="select(f.id)"
          [initial]="{ opacity: 0, y: 60, scale: 0.9 }"
          [animate]="f.id === selectedId()
            ? { opacity: 1, y: -6, scale: 1.04 }
            : { opacity: 0.75, y: 0, scale: 1 }"
          [whileHover]="{ y: -10, scale: 1.06 }"
          [whileTap]="{ scale: 0.95 }"
          [transition]="{ type: 'spring', stiffness: 320, damping: 22 }">
          {{ f.title }}
        </button>
      }
    </div>

    <!-- Detail: re-created on selection, bars grow in sequence -->
    @for (f of [selected()]; track f.id) {
      <div motionone [transition]="{ staggerChildren: 0.05 }">
        @for (h of f.bars; track $index) {
          <div motionone
            [initial]="{ scaleY: 0, opacity: 0 }"
            [animate]="{ scaleY: 1, opacity: 1 }"
            [transition]="{ type: 'spring', stiffness: 400, damping: 20 }"
            [style.height.%]="h"></div>
        }
      </div>
    }
  </div>
</div>

<!-- Ambient background: infinite, mirrored loops -->
<div motionone
  [initial]="{ x: 0, y: 0, scale: 1 }"
  [animate]="{ x: 120, y: 60, scale: 1.3 }"
  [transition]="{ duration: 9, ease: 'easeInOut', repeat: Infinity, repeatType: 'reverse' }"></div>`;
}
