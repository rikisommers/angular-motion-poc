import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MotionDragDirective, MotionIfDirective, MotionLayoutDirective, MotionOneDirective } from '@hilux/ngx-motion';

/**
 * Four things ngx-motion does, one per card. Change the numbers and see what
 * happens. Docs: https://rikisommers.github.io/angular-motion-poc/docs
 */
@Component({
  selector: 'app-root',
  imports: [MotionOneDirective, MotionIfDirective, MotionDragDirective, MotionLayoutDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <main>
      <h1 motionone [initial]="{ opacity: 0, y: 12 }" [animate]="{ opacity: 1, y: 0 }">ngx-motion</h1>

      <div class="grid" motionone [initial]="{}" [animate]="{}" [staggerChildren]="0.08">

        <!-- 1. Enter, hover and tap, on a spring -->
        <section motionone [initial]="{ opacity: 0, y: 20 }" [animate]="{ opacity: 1, y: 0 }">
          <h2>Hover & tap</h2>
          <button class="pill"
            motionone
            [whileHover]="{ scale: 1.08, rotate: -2 }"
            [whileTap]="{ scale: 0.92 }"
            [transition]="{ type: 'spring', stiffness: 400, damping: 15 }">
            Press me
          </button>
        </section>

        <!-- 2. Exit animations: *motionIf waits for the exit before removing it -->
        <section motionone [initial]="{ opacity: 0, y: 20 }" [animate]="{ opacity: 1, y: 0 }">
          <h2>Exit</h2>
          <button class="ghost" (click)="open.set(!open())">{{ open() ? 'Hide' : 'Show' }}</button>
          <div class="slot">
            <div *motionIf="open()">
              <div class="card"
                motionone
                [initial]="{ opacity: 0, scale: 0.6 }"
                [animate]="{ opacity: 1, scale: 1 }"
                [exit]="{ opacity: 0, scale: 0.6, rotate: 20 }"
                [transition]="{ type: 'spring', stiffness: 300, damping: 20 }"></div>
            </div>
          </div>
        </section>

        <!-- 3. Drag inside the box; whileDrag while it's held -->
        <section motionone [initial]="{ opacity: 0, y: 20 }" [animate]="{ opacity: 1, y: 0 }">
          <h2>Drag</h2>
          <div class="box">
            <div class="handle"
              motionDrag dragConstraints="parent"
              motionone [whileDrag]="{ scale: 1.2, rotate: 10 }"></div>
          </div>
        </section>

        <!-- 4. Layout: shuffle the order and every item glides to its new place -->
        <section motionone [initial]="{ opacity: 0, y: 20 }" [animate]="{ opacity: 1, y: 0 }">
          <h2>Layout</h2>
          <button class="ghost" (click)="shuffle()">Shuffle</button>
          <div class="tiles">
            @for (c of colours(); track c) {
              <div class="tile" motionLayout [style.background]="c"></div>
            }
          </div>
        </section>
      </div>
    </main>
  `,
  styles: `
    main { max-width: 760px; margin: 0 auto; padding: 48px 20px; }
    h1 { margin: 0 0 24px; font-size: 32px; }
    h2 { margin: 0; font-size: 14px; font-weight: 600; color: #a3a3a3; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 16px; }
    section { display: flex; flex-direction: column; align-items: flex-start; gap: 16px; min-height: 220px; padding: 20px; border-radius: 16px; background: #1f1f1f; }
    .pill { margin: auto; padding: 14px 28px; border: 0; border-radius: 999px; background: #fde047; color: #111; font-weight: 600; }
    .ghost { padding: 6px 14px; border: 1px solid #404040; border-radius: 8px; background: none; color: inherit; }
    .slot { display: grid; place-items: center; width: 100%; height: 110px; }
    .card { width: 90px; height: 90px; border-radius: 16px; background: #86efac; }
    .box { position: relative; display: grid; place-items: center; width: 100%; height: 150px; border: 1px dashed #525252; border-radius: 12px; }
    .handle { width: 56px; height: 56px; border-radius: 14px; background: #93c5fd; cursor: grab; }
    .tiles { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; width: 100%; }
    .tile { aspect-ratio: 1; border-radius: 10px; }
  `,
})
export class App {
  readonly open = signal(true);
  readonly colours = signal(['#fde047', '#f9a8d4', '#93c5fd', '#86efac', '#fdba74', '#c4b5fd', '#fca5a5', '#67e8f9']);

  shuffle() {
    this.colours.update(list => [...list].sort(() => Math.random() - 0.5));
  }
}
