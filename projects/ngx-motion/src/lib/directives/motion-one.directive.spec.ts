import { Component, ViewChild, ViewChildren, QueryList, signal, ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MotionOneDirective } from './motion-one.directive';
import { MotionIfDirective } from './motion-if.directive';
import { MotionPresenceDirective } from './motion-presence.directive';
import { MotionTimelineService } from '../services/motion-timeline.service';
import { MotionAnimationOptionsService } from '../services/motion-animation-options.service';
import { MotionAnimationService } from '../services/motion-animation.service';

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
const opacity = (el: Element) => parseFloat(getComputedStyle(el).opacity);
const translateX = (el: Element) => new DOMMatrix(getComputedStyle(el).transform).m41;

function create<T>(type: new (...args: any[]) => T): ComponentFixture<T> {
  const fixture = TestBed.createComponent(type);
  document.body.appendChild(fixture.nativeElement);
  fixture.detectChanges();
  return fixture;
}

@Component({
  standalone: true,
  imports: [MotionOneDirective],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <ul motionone [transition]="parentTransition">
      @for (i of [0, 1, 2]; track i) {
        <li motionone class="child" [initial]="{ opacity: 0 }" [animate]="{ opacity: 1 }"
            [transition]="childTransition">{{ i }}</li>
      }
    </ul>
  `
})
class StaggerHost {
  parentTransition: any = {};
  childTransition: any = { duration: 0.3 };
}

@Component({
  standalone: true,
  imports: [MotionOneDirective],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <div motionone #outer="motionone" [transition]="{ staggerChildren: 0.2 }">
      <div motionone #middle="motionone">
        <div motionone class="grandchild" [initial]="{ opacity: 0 }" [animate]="{ opacity: 1 }"></div>
      </div>
    </div>
  `
})
class NestedHost {
  @ViewChild('outer') outer!: MotionOneDirective;
  @ViewChild('middle') middle!: MotionOneDirective;
}

@Component({
  standalone: true,
  imports: [MotionOneDirective],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <div motionone id="keep" class="a" [initial]="{ x: 100, rotate: 45, opacity: 0.5 }"
         [animate]="{ x: 0, rotate: 0, opacity: 1 }" [transition]="{ duration: 0.4 }"></div>
  `
})
class TransformHost {
  @ViewChild(MotionOneDirective) dir!: MotionOneDirective;
}

@Component({
  standalone: true,
  imports: [MotionOneDirective],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <div motionone class="moving" [initial]="{ x: 0 }" [animate]="{ x: 100 }" [transition]="{ duration: 0.2 }">
      <span class="plain">plain child</span>
    </div>
  `
})
class PlainChildHost {}

@Component({
  standalone: true,
  imports: [MotionIfDirective, MotionPresenceDirective, MotionOneDirective],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <div *motionIf="showIf()">
      <div motionone class="if-content" [initial]="{ opacity: 0 }" [animate]="{ opacity: 1 }"
           [exit]="{ opacity: 0, transition: { duration: 0.4 } }"></div>
    </div>
    <div *motionPresence="showPresence()">
      <div motionone class="presence-content" [initial]="{ opacity: 0 }" [animate]="{ opacity: 1 }"
           [exit]="{ opacity: 0, transition: { duration: 0.4 } }"></div>
    </div>
  `
})
class ToggleHost {
  showIf = signal(true);
  showPresence = signal(true);
}

@Component({
  standalone: true,
  imports: [MotionIfDirective, MotionPresenceDirective, MotionOneDirective],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <div *motionIf="true">
      <ul motionone [transition]="{ staggerChildren: 0.3 }">
        @for (i of [0, 1, 2]; track i) {
          <li motionone class="if-child" [initial]="{ opacity: 0 }" [animate]="{ opacity: 1 }" [transition]="{ duration: 0.2 }"></li>
        }
      </ul>
    </div>
    <div *motionPresence="true">
      <ul motionone [transition]="{ staggerChildren: 0.3 }">
        @for (i of [0, 1, 2]; track i) {
          <li motionone class="presence-child" [initial]="{ opacity: 0 }" [animate]="{ opacity: 1 }" [transition]="{ duration: 0.2 }"></li>
        }
      </ul>
    </div>
  `
})
class StaggerInsidePresenceHost {}

@Component({
  standalone: true,
  imports: [MotionOneDirective],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <div motionone class="spring" [initial]="{ x: -120, opacity: 0 }" [animate]="{ x: 0, opacity: 1 }"
         [transition]="{ type: 'spring', stiffness: 300, damping: 8 }"></div>
  `
})
class SpringHost {
  @ViewChild(MotionOneDirective) dir!: MotionOneDirective;
}

/** A component that renders projected content inside its own motionone. */
@Component({
  selector: 'test-card',
  standalone: true,
  imports: [MotionOneDirective],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    @if (true) {
      <div motionone #inner="motionone" class="card" [initial]="{ opacity: 0 }" [animate]="{ opacity: 1 }"
        [transition]="{ duration: 0.1, staggerChildren: 0.05 }">
        <ng-content></ng-content>
      </div>
    }
  `
})
class CardComponent {
  @ViewChild('inner') inner!: MotionOneDirective;
}

@Component({
  standalone: true,
  imports: [MotionOneDirective, CardComponent],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <div motionone #grid="motionone" [transition]="{ staggerChildren: 0.6 }">
      <test-card>
        <span motionone class="projected" [initial]="{ opacity: 0 }" [animate]="{ opacity: 1 }" [transition]="{ duration: 0.1 }"></span>
        <span motionone class="projected" [initial]="{ opacity: 0 }" [animate]="{ opacity: 1 }" [transition]="{ duration: 0.1 }"></span>
      </test-card>
    </div>
  `
})
class ProjectionHost {
  @ViewChild('grid') grid!: MotionOneDirective;
  @ViewChild(CardComponent) card!: CardComponent;
}

@Component({
  standalone: true,
  imports: [MotionOneDirective],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <div motionone runInView="once" [initial]="{}" [animate]="{}" [transition]="{ staggerChildren: 0.05 }">
      <div motionone [initial]="{ opacity: 0 }" [animate]="{ opacity: 1 }" [transition]="{ duration: 0.1 }">
        <span motionone runInView="once" [initial]="{}" [animate]="{}" [transition]="{ staggerChildren: 0.02 }">
          <i motionone class="leaf" [initial]="{ opacity: 0 }" [animate]="{ opacity: 1 }" [transition]="{ duration: 0.1 }">a</i>
          <i motionone class="leaf" [initial]="{ opacity: 0 }" [animate]="{ opacity: 1 }" [transition]="{ duration: 0.1 }">b</i>
        </span>
      </div>
    </div>
  `
})
class NestedInViewHost {}

describe('ngx-motion', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  afterEach(() => document.body.querySelectorAll('[ng-version], .ng-star-inserted').forEach(n => n.remove()));

  describe('stagger', () => {
    it('plays the children of an in-view element nested inside an in-view group', async () => {
      const fixture = create(NestedInViewHost);
      await sleep(1200);
      const leaves = Array.from(fixture.nativeElement.querySelectorAll('.leaf')) as Element[];
      leaves.forEach(leaf => expect(opacity(leaf)).toBeGreaterThan(0.9));
    });

    it('animates children together when staggerChildren is not set (default 0)', async () => {
      const fixture = create(StaggerHost);
      await sleep(250);
      const children = Array.from(fixture.nativeElement.querySelectorAll('.child')) as Element[];
      children.forEach(child => expect(opacity(child)).toBeGreaterThan(0.3));
    });

    it('applies the stagger delay once, not twice', async () => {
      const fixture = TestBed.createComponent(StaggerHost);
      fixture.componentInstance.parentTransition = { staggerChildren: 0.3 };
      document.body.appendChild(fixture.nativeElement);
      fixture.detectChanges();
      // Third child starts at 0.6s and runs 0.3s. With the old doubled delay it started at 1.2s.
      await sleep(1000);
      const third = fixture.nativeElement.querySelectorAll('.child')[2];
      expect(opacity(third)).toBeGreaterThan(0.9);
    });

    it("adds a child's own transition.delay to its stagger slot", async () => {
      const fixture = TestBed.createComponent(StaggerHost);
      fixture.componentInstance.parentTransition = {};
      fixture.componentInstance.childTransition = { duration: 0.1, delay: 0.5 };
      document.body.appendChild(fixture.nativeElement);
      fixture.detectChanges();
      const child = fixture.nativeElement.querySelector('.child');
      await sleep(250);
      expect(opacity(child)).toBeLessThan(0.1);
      await sleep(600);
      expect(opacity(child)).toBeGreaterThan(0.9);
    });

    it('honours delayChildren set inside the transition, as Framer Motion does', async () => {
      const fixture = TestBed.createComponent(StaggerHost);
      fixture.componentInstance.parentTransition = { staggerChildren: 0.01, delayChildren: 0.5 };
      fixture.componentInstance.childTransition = { duration: 0.1 };
      document.body.appendChild(fixture.nativeElement);
      fixture.detectChanges();
      const child = fixture.nativeElement.querySelector('.child');
      await sleep(250);
      expect(opacity(child)).toBeLessThan(0.1);
      await sleep(600);
      expect(opacity(child)).toBeGreaterThan(0.9);
    });

    it('does not mutate the child transition input', async () => {
      const shared = { duration: 0.2, delay: 0.1 };
      const fixture = TestBed.createComponent(StaggerHost);
      fixture.componentInstance.parentTransition = { staggerChildren: 0.1 };
      fixture.componentInstance.childTransition = shared;
      document.body.appendChild(fixture.nativeElement);
      fixture.detectChanges();
      await sleep(600);
      expect(shared.delay).toBe(0.1);
    });

    it('only orchestrates direct children', async () => {
      const fixture = create(NestedHost);
      await sleep(50);
      const { outer, middle } = fixture.componentInstance;
      expect(Array.from(outer.childMotionDirectives)).toEqual([middle]);
      expect(Array.from(middle.childMotionDirectives).length).toBe(1);
      await sleep(600);
      expect(opacity(fixture.nativeElement.querySelector('.grandchild'))).toBeGreaterThan(0.9);
    });
  });

  describe('content projection', () => {
    it('projected children belong to the motionone they render inside, not the outer one', async () => {
      const fixture = create(ProjectionHost);
      await sleep(50);
      const { grid, card } = fixture.componentInstance;
      expect(Array.from(grid.childMotionDirectives)).toEqual([card.inner]);
      expect(card.inner.childMotionDirectives.length).toBe(2);
      // The outer stagger (0.6s per child) no longer delays the projected elements
      await sleep(350);
      fixture.nativeElement.querySelectorAll('.projected').forEach((el: Element) =>
        expect(opacity(el)).toBeGreaterThan(0.9));
    });
  });

  describe('initial styles and replay', () => {
    it('keeps an existing element id', () => {
      const fixture = create(TransformHost);
      expect(fixture.nativeElement.querySelector('.a').id).toBe('keep');
    });

    it('applies initial x/rotate as a CSS transform before animating', () => {
      const fixture = TestBed.createComponent(TransformHost);
      document.body.appendChild(fixture.nativeElement);
      fixture.detectChanges();
      const el = fixture.nativeElement.querySelector('.a') as HTMLElement;
      expect(el.style.transform).toContain('translateX(100px)');
      expect(el.style.transform).toContain('rotate(45deg)');
    });

    it('animates from x: 100 to 0', async () => {
      const fixture = create(TransformHost);
      const el = fixture.nativeElement.querySelector('.a');
      await sleep(150);
      const mid = translateX(el);
      expect(mid).toBeGreaterThan(5);
      expect(mid).toBeLessThan(95);
      await sleep(500);
      expect(Math.abs(translateX(el))).toBeLessThan(1);
    });

    it('replays from the initial state after restartAnimation()', async () => {
      const fixture = create(TransformHost);
      const el = fixture.nativeElement.querySelector('.a');
      await sleep(600);
      expect(opacity(el)).toBeCloseTo(1, 1);
      fixture.componentInstance.dir.restartAnimation();
      await sleep(200);
      // Before the fix Motion's cached values made this a no-op (stayed at 1 / x 0)
      expect(opacity(el)).toBeLessThan(0.98);
      expect(translateX(el)).toBeGreaterThan(5);
    });
  });

  it('does not animate plain (non-motionone) children with the parent', async () => {
    const fixture = create(PlainChildHost);
    await sleep(500);
    const parent = fixture.nativeElement.querySelector('.moving');
    const child = fixture.nativeElement.querySelector('.plain') as HTMLElement;
    expect(translateX(parent)).toBeCloseTo(100, 0);
    expect(child.style.transform).toBe('');
    // Child moves with its parent only: 100px, not 200px
    expect(child.getBoundingClientRect().left - parent.getBoundingClientRect().left).toBeLessThan(1);
  });

  it('rapid restarts of a spring stay in range and settle', async () => {
    const fixture = create(SpringHost);
    const el = fixture.nativeElement.querySelector('.spring');
    await sleep(300);
    // Clicking replay quickly used to stack plays and carry the interrupted
    // spring's velocity into each restart, sending x into the millions.
    for (let i = 0; i < 5; i++) {
      fixture.componentInstance.dir.restartAnimation();
      await sleep(60);
    }
    let maxAbs = 0;
    for (let t = 0; t < 15; t++) {
      maxAbs = Math.max(maxAbs, Math.abs(translateX(el)));
      await sleep(50);
    }
    expect(maxAbs).toBeLessThan(200);
    await sleep(1500);
    expect(Math.abs(translateX(el))).toBeLessThan(2);
  });

  it('a reset mid-animation is not overwritten by the stopped animation', async () => {
    const fixture = create(TransformHost);
    const el = fixture.nativeElement.querySelector('.a');
    await sleep(150); // mid-animation
    fixture.componentInstance.dir.forceResetToInitial();
    await sleep(100);
    expect(opacity(el)).toBeCloseTo(0.5, 2);
    expect(translateX(el)).toBeCloseTo(100, 0);
  });

  describe('*motionIf / *motionPresence', () => {
    for (const cls of ['if-child', 'presence-child']) {
      it(`keeps the parent's stagger for content inside the structural directive (${cls})`, async () => {
        const fixture = create(StaggerInsidePresenceHost);
        // Children start at 0s, 0.3s, 0.6s and run 0.2s. Previously the directive
        // replayed every descendant at once on enter, flattening the stagger.
        await sleep(350);
        const [first, , third] = Array.from(fixture.nativeElement.querySelectorAll('.' + cls)) as Element[];
        expect(opacity(first)).toBeGreaterThan(0.9);
        expect(opacity(third)).toBeLessThan(0.1);
        await sleep(700);
        expect(opacity(third)).toBeGreaterThan(0.9);
      });
    }

    it('motionIf keeps content when shown again during the exit animation', async () => {
      const fixture = create(ToggleHost);
      await sleep(50);
      fixture.componentInstance.showIf.set(false);
      fixture.detectChanges();
      await sleep(100);
      fixture.componentInstance.showIf.set(true);
      fixture.detectChanges();
      await sleep(700);
      const content = fixture.nativeElement.querySelector('.if-content');
      expect(content).not.toBeNull();
      expect(opacity(content)).toBeGreaterThan(0.9);
    });

    it('motionIf removes content after the exit animation', async () => {
      const fixture = create(ToggleHost);
      await sleep(50);
      fixture.componentInstance.showIf.set(false);
      fixture.detectChanges();
      await sleep(700);
      expect(fixture.nativeElement.querySelector('.if-content')).toBeNull();
    });

    it('motionPresence keeps content when shown again during the exit animation', async () => {
      const fixture = create(ToggleHost);
      await sleep(50);
      fixture.componentInstance.showPresence.set(false);
      fixture.detectChanges();
      await sleep(100);
      fixture.componentInstance.showPresence.set(true);
      fixture.detectChanges();
      await sleep(700);
      expect(fixture.nativeElement.querySelector('.presence-content')).not.toBeNull();
    });

    it('motionPresence removes content after the exit animation', async () => {
      const fixture = create(ToggleHost);
      await sleep(50);
      fixture.componentInstance.showPresence.set(false);
      fixture.detectChanges();
      await sleep(700);
      expect(fixture.nativeElement.querySelector('.presence-content')).toBeNull();
    });
  });

  describe('transitions', () => {
    it('does not treat spring or stagger transitions as per-property maps', () => {
      const timeline = TestBed.inject(MotionTimelineService);
      expect(timeline.isPerPropertyTransition({ type: 'spring', stiffness: 200 })).toBeFalse();
      expect(timeline.isPerPropertyTransition({ staggerChildren: 0.1 })).toBeFalse();
      expect(timeline.isPerPropertyTransition({})).toBeFalse();
      expect(timeline.isPerPropertyTransition({ opacity: { duration: 0.2 }, x: { duration: 1 } })).toBeTrue();
    });

    it('spring easing in tween contexts (timelines) does not throw', () => {
      const ease = TestBed.inject(MotionAnimationService).spring({ stiffness: 200, damping: 15 });
      expect(typeof ease).toBe('function');
    });

    it('turns transition { type: "spring" } into Motion spring options', () => {
      const options: any = TestBed.inject(MotionAnimationOptionsService).getAnimationOptions({
        targetState: { x: 100, transition: { type: 'spring', stiffness: 300, damping: 20 } as any },
        transition: {},
        delay: 0,
        easing: 'ease',
        duration: 0.3,
        repeat: false
      });
      expect(options.type).toBe('spring');
      expect(options.stiffness).toBe(300);
      expect(options.damping).toBe(20);
    });
  });
});
