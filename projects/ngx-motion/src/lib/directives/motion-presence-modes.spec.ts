import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MotionOneDirective } from './motion-one.directive';
import { MotionKeyDirective } from './motion-key.directive';
import { MotionIfDirective } from './motion-if.directive';
import { MotionDragDirective } from './motion-drag.directive';
import { PresenceMode } from '../utils/presence.utils';

const wait = (ms: number) => new Promise(r => setTimeout(r, ms));
const scaleOf = (el: Element) => new DOMMatrix(getComputedStyle(el).transform).a;
const tx = (el: Element) => new DOMMatrix(getComputedStyle(el).transform).m41;

@Component({
  imports: [MotionOneDirective, MotionKeyDirective, MotionIfDirective],
  template: `
    <div class="stage" style="position: relative">
      <p class="slide" *motionKey="step(); mode: mode(); let s" [attr.data-step]="s"
        motionone [initial]="{ opacity: 0 }" [animate]="{ opacity: 1 }"
        [exit]="{ opacity: 0, transition: { duration: 0.15 } }" [transition]="{ duration: 0.05 }"
        style="height: 40px; margin: 0">{{ s }}</p>
      <div class="after" style="height: 20px"></div>
    </div>
    <div class="list" style="position: relative">
      <div class="top" *motionIf="showTop(); mode: 'popLayout'" style="height: 50px">
        <div motionone [initial]="{ opacity: 0 }" [animate]="{ opacity: 1 }"
          [exit]="{ opacity: 0, transition: { duration: 0.15 } }" [transition]="{ duration: 0.05 }">top</div>
      </div>
      <div class="below" style="height: 20px"></div>
    </div>`,
})
class KeyHost {
  step = signal(1);
  mode = signal<PresenceMode>('sync');
  showTop = signal(true);
}

describe('Presence modes', () => {
  let fixture: ComponentFixture<KeyHost>;
  let root: HTMLElement;
  const slides = () => [...root.querySelectorAll('.slide')].map(e => (e as HTMLElement).dataset['step']);
  const set = (fn: (h: KeyHost) => void) => {
    fn(fixture.componentInstance);
    fixture.detectChanges();
  };

  beforeEach(async () => {
    fixture = TestBed.createComponent(KeyHost);
    document.body.appendChild(fixture.nativeElement);
    fixture.detectChanges();
    root = fixture.nativeElement;
    await wait(100);
  });
  afterEach(() => fixture.destroy());

  it('*motionKey sync: the old content exits while the new one enters', async () => {
    expect(slides()).toEqual(['1']);
    set(h => h.step.set(2));
    expect(slides()).toEqual(['1', '2']);
    await wait(350);
    expect(slides()).toEqual(['2']);
  });

  it('*motionKey wait: the new content comes after the exit, and only the latest key', async () => {
    set(h => h.mode.set('wait'));
    set(h => h.step.set(2));
    expect(slides()).toEqual(['1']);
    set(h => h.step.set(3));
    await wait(350);
    expect(slides()).toEqual(['3']);
  });

  it('*motionKey wait: back to the leaving key brings it back', async () => {
    set(h => h.mode.set('wait'));
    set(h => h.step.set(2));
    await wait(60);
    set(h => h.step.set(1));
    await wait(350);
    expect(slides()).toEqual(['1']);
    expect(Number(getComputedStyle(root.querySelector('.slide')!).opacity)).toBeCloseTo(1, 1);
    // And it can leave again normally
    set(h => h.step.set(2));
    await wait(400);
    expect(slides()).toEqual(['2']);
  });

  it('*motionKey popLayout: the leaving content is out of the layout at once', async () => {
    set(h => h.mode.set('popLayout'));
    const after = root.querySelector('.after') as HTMLElement;
    const before = after.offsetTop;
    set(h => h.step.set(2));
    const [old, next] = [...root.querySelectorAll('.slide')] as HTMLElement[];
    expect(old.style.position).toBe('absolute');
    expect(old.style.pointerEvents).toBe('none');
    expect(next.style.position).toBe('');
    // Only the new slide takes space, so what follows hasn't moved
    expect(after.offsetTop).toBe(before);
    await wait(350);
    expect(slides()).toEqual(['2']);
  });

  it('*motionIf popLayout: what follows moves up as soon as the exit starts; shown again, it is back in the layout', async () => {
    const below = root.querySelector('.below') as HTMLElement;
    expect(below.offsetTop).toBe(50);
    set(h => h.showTop.set(false));
    expect(below.offsetTop).toBe(0);
    expect(root.querySelector('.top')).not.toBeNull();
    set(h => h.showTop.set(true));
    expect(below.offsetTop).toBe(50);
    expect((root.querySelector('.top') as HTMLElement).style.position).toBe('');
  });
});

let t = 0;
function fire(el: Element, type: string, x: number, y: number) {
  t += 16;
  el.dispatchEvent(new PointerEvent(type, { clientX: x, clientY: y, pointerId: 1, button: 0, pointerType: 'mouse', bubbles: true, isPrimary: true }));
}

@Component({
  imports: [MotionOneDirective, MotionDragDirective],
  template: `
    <div class="card" style="position: fixed; left: 0; top: 0; width: 80px; height: 80px"
      motionDrag [dragMomentum]="false" motionone [initial]="{ opacity: 0, y: 20 }" [animate]="{ opacity: 1, y: 0 }"
      [transition]="{ duration: 0.05 }" [whileDrag]="{ scale: 1.2, x: 999, transition: { duration: 0.05 } }"></div>
    <div class="named" style="position: fixed; left: 200px; top: 0; width: 80px; height: 80px"
      motionDrag [dragMomentum]="false" motionone whileDrag="lift"
      [variants]="{ lift: { scale: 0.8, transition: { duration: 0.05 } } }">
      <span class="dot" style="display: block; width: 10px; height: 10px" motionone [variants]="{ lift: { x: 30, transition: { duration: 0.05 } } }"></span>
    </div>`,
})
class DragHost {}

describe('whileDrag', () => {
  let fixture: ComponentFixture<DragHost>;
  let root: HTMLElement;

  beforeEach(async () => {
    fixture = TestBed.createComponent(DragHost);
    document.body.appendChild(fixture.nativeElement);
    fixture.autoDetectChanges();
    root = fixture.nativeElement;
    await wait(200);
  });
  afterEach(() => fixture.destroy());

  it('animates while dragged, leaves x/y to the drag, and stays where it was dropped', async () => {
    const card = root.querySelector('.card')!;
    fire(card, 'pointerdown', 40, 40);
    for (let i = 1; i <= 6; i++) {
      fire(card, 'pointermove', 40 + i * 10, 40);
      await wait(16);
    }
    await wait(150);
    expect(scaleOf(card)).toBeCloseTo(1.2, 2);
    // x follows the pointer, not whileDrag's x
    expect(tx(card)).toBeCloseTo(60, 0);
    fire(card, 'pointerup', 100, 40);
    await wait(300);
    expect(scaleOf(card)).toBeCloseTo(1, 2);
    // The resting state has y: 0 but nothing pulls x back
    expect(tx(card)).toBeCloseTo(60, 0);
  });

  it('a whileDrag variant name passes down to children', async () => {
    const named = root.querySelector('.named')!;
    const dot = root.querySelector('.dot')!;
    fire(named, 'pointerdown', 240, 40);
    for (let i = 1; i <= 4; i++) {
      fire(named, 'pointermove', 240, 40 + i * 10);
      await wait(16);
    }
    await wait(150);
    expect(scaleOf(named)).toBeCloseTo(0.8, 2);
    expect(tx(dot)).toBeCloseTo(30, 0);
    fire(named, 'pointerup', 240, 80);
    await wait(300);
    expect(scaleOf(named)).toBeCloseTo(1, 2);
    expect(tx(dot)).toBeCloseTo(0, 0);
  });
});
