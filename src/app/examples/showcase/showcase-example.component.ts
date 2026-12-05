import { Component, ChangeDetectionStrategy, signal, computed, OnDestroy, ViewChildren, QueryList } from '@angular/core';

import { BlockExampleComponent } from '../../components/blocks/block-example/block-example.component';
import { MotionOneDirective, MotionIfDirective } from 'ngx-motion';
import { KeyedDirective } from './keyed.directive';

type TopicId = 'spring' | 'stagger' | 'gesture' | 'presence';

interface Topic {
  id: TopicId;
  index: string;
  title: string;
  blurb: string;
  api: string;
  detail: string;
  code: string;
}

@Component({
  selector: 'app-showcase-example',
  imports: [BlockExampleComponent, MotionOneDirective, MotionIfDirective, KeyedDirective],
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './showcase-example.component.html'
})
export class ShowcaseExampleComponent implements OnDestroy {
  prevExample = { path: '/examples/routing-page', title: 'Route Transitions: Page' };
  nextExample = { path: '/examples/basic', title: 'Basic Animation' };

  readonly Infinity = Infinity;
  readonly headline = 'Motion for Angular'.split('');

  readonly topics: Topic[] = [
    {
      id: 'spring', index: '01', title: 'Springs', api: 'type: spring',
      blurb: 'Physical motion that settles naturally.',
      detail: 'Stiffness sets how hard the spring pulls, damping how quickly it settles. Same distance, three different personalities. Hover the stage to replay.',
      code: `[transition]="{ type: 'spring', stiffness: 30, damping: 3.5 }"`,
    },
    {
      id: 'stagger', index: '02', title: 'Stagger', api: 'staggerChildren',
      blurb: 'Parents orchestrate their children.',
      detail: 'A parent plays its direct motionone children in sequence. Nested parents orchestrate their own children in turn.',
      code: `<div motionone [transition]="{ staggerChildren: 0.02 }">`,
    },
    {
      id: 'gesture', index: '03', title: 'Gestures', api: 'whileHover · whileTap',
      blurb: 'Hover, press and focus states.',
      detail: 'Gesture states animate in while active and spring back when released. Try the controls on the right.',
      code: `[whileHover]="{ y: -4 }"\n[whileTap]="{ scale: 0.96 }"`,
    },
    {
      id: 'presence', index: '04', title: 'Presence', api: '*motionIf · exit',
      blurb: 'Exit animations before removal.',
      detail: 'The element stays in the DOM until its exit animation finishes. Toggle again mid-exit and it animates back in.',
      code: `<div *motionIf="open()">\n  <div motionone [exit]="{ opacity: 0, y: 8 }">`,
    },
  ];

  readonly springs = [
    { label: 'stiffness 18 · damping 5', stiffness: 18, damping: 5 },
    { label: 'stiffness 30 · damping 3.5', stiffness: 30, damping: 3.5 },
    { label: 'stiffness 60 · damping 14', stiffness: 60, damping: 14 },
  ];
  readonly grid = Array.from({ length: 36 }, (_, i) => i);

  readonly show = signal(true);
  readonly selectedId = signal<TopicId>('spring');
  /** Bumped on every card click so re-selecting a topic replays its stage. */
  readonly run = signal(0);
  readonly selected = computed(() => this.topics.find(t => t.id === this.selectedId())!);
  readonly stageKey = computed(() => `${this.selectedId()}-${this.run()}`);
  readonly toastOpen = signal(true);
  /** The three spring dots, replayed in place on hover/focus. */
  @ViewChildren('springDot') private springDots?: QueryList<MotionOneDirective>;

  private replayTimer?: ReturnType<typeof setTimeout>;

  select(id: TopicId) {
    this.selectedId.set(id);
    this.run.update(n => n + 1);
  }

  /** Reset the dots to their start and play the springs again. */
  replaySprings() {
    this.springDots?.forEach(dot => dot.restartAnimation());
  }

  replay() {
    if (!this.show()) return;
    this.show.set(false);
    clearTimeout(this.replayTimer);
    this.replayTimer = setTimeout(() => this.show.set(true), 650);
  }

  ngOnDestroy() {
    clearTimeout(this.replayTimer);
  }

  codeExample = `<!-- The scene orchestrates its direct children; nested parents do the same -->
<div *motionIf="show()">
  <div motionone
    [transition]="{ staggerChildren: 0.2 }"
    [exit]="{ opacity: 0, scale: 0.98, transition: { duration: 0.4 } }">

    <!-- Headline: one motionone per letter -->
    <h2 motionone [transition]="{ staggerChildren: 0.025 }">
      @for (ch of headline; track $index) {
        <span motionone
          [initial]="{ opacity: 0, y: 24 }"
          [animate]="{ opacity: 1, y: 0 }"
          [transition]="{ type: 'spring', stiffness: 220, damping: 22 }">{{ ch }}</span>
      }
    </h2>

    <!-- Topic cards: staggered entrance, spring gestures, selection state -->
    <div motionone [transition]="{ staggerChildren: 0.06 }">
      @for (t of topics; track t.id) {
        <button motionone (click)="select(t.id)"
          [initial]="{ opacity: 0, y: 16 }"
          [animate]="{ opacity: t.id === selectedId() ? 1 : 0.55, y: 0 }"
          [whileHover]="{ opacity: 1, y: -2 }"
          [whileTap]="{ scale: 0.98 }"
          [transition]="{ type: 'spring', stiffness: 400, damping: 32 }">
          <!-- each card loops a tiny demo of its own topic -->
        </button>
      }
    </div>

    <!-- Stage: re-created on every selection, so its enter animations replay -->
    <ng-container *keyed="stageKey()">
      <!-- Springs: play on load, replay in place on hover -->
      <div (mouseenter)="replaySprings()">
      @for (s of springs; track s.label) {
        <span motionone #springDot="motionone"
          [initial]="{ x: 0 }"
          [animate]="{ x: 288 }"
          [transition]="{ type: 'spring', stiffness: s.stiffness, damping: s.damping }"></span>
      }
      </div>
    </ng-container>
  </div>
</div>`;
}
