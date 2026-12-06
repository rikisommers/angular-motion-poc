import { ChangeDetectionStrategy, Component, ViewChild } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DragInfo, MotionDragDirective, MotionDragHandleDirective } from './motion-drag.directive';

const wait = (ms: number) => new Promise(r => setTimeout(r, ms));
const tx = (el: Element) => new DOMMatrix(getComputedStyle(el).transform).m41;
const ty = (el: Element) => new DOMMatrix(getComputedStyle(el).transform).m42;

let t = 0;
function fire(el: Element, type: string, x: number, y: number) {
  t += 16;
  el.dispatchEvent(new PointerEvent(type, { clientX: x, clientY: y, pointerId: 1, button: 0, pointerType: 'mouse', bubbles: true, isPrimary: true }));
}
/** Drag in steps of 16 ms; `pause` holds still before letting go (no throw). */
async function drag(el: Element, from: [number, number], to: [number, number], steps = 8, pause = 0) {
  fire(el, 'pointerdown', ...from);
  for (let i = 1; i <= steps; i++) {
    fire(el, 'pointermove', from[0] + ((to[0] - from[0]) * i) / steps, from[1] + ((to[1] - from[1]) * i) / steps);
    await wait(16);
  }
  if (pause) await wait(pause);
  fire(el, 'pointerup', ...to);
}

@Component({
  imports: [MotionDragDirective],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <div class="win" style="position: fixed; left: 0; top: 0; width: 300px; height: 100px; overflow: hidden">
      <div class="track" style="width: 900px; height: 100px" motionDrag="x" dragConstraints="parent" [dragMomentum]="false" #track="motionDrag"
        (dragEnd)="ended = $event" (click)="clicks = clicks + 1"></div>
    </div>
    <div class="snap" style="position: fixed; left: 0; top: 200px; width: 100px; height: 100px"
      motionDrag="x" [dragSnap]="{ x: [0, -300, -600] }" #snap="motionDrag"></div>
    <div class="free" style="position: fixed; left: 400px; top: 200px; width: 50px; height: 50px"
      motionDrag [dragConstraints]="{ left: -100, right: 100, top: -50, bottom: 50 }" [dragMomentum]="false" #free="motionDrag"></div>
  `,
})
class DragHost {
  @ViewChild('track') track!: MotionDragDirective;
  @ViewChild('snap') snap!: MotionDragDirective;
  @ViewChild('free') free!: MotionDragDirective;
  ended: DragInfo | null = null;
  clicks = 0;
}

describe('MotionDragDirective', () => {
  let fixture: ComponentFixture<DragHost>;
  let root: HTMLElement;

  beforeEach(async () => {
    fixture = TestBed.createComponent(DragHost);
    document.body.appendChild(fixture.nativeElement);
    fixture.detectChanges();
    root = fixture.nativeElement;
    await wait(50);
  });
  afterEach(() => fixture.destroy());

  it('follows the pointer on its axis only, and sets touch-action for that axis', async () => {
    const track = root.querySelector<HTMLElement>('.track')!;
    expect(track.style.touchAction).toBe('pan-y');
    fire(track, 'pointerdown', 200, 50);
    fire(track, 'pointermove', 150, 80);
    fire(track, 'pointermove', 100, 90);
    await wait(30);
    expect(tx(track)).toBeCloseTo(-100, 0);
    expect(ty(track)).toBe(0);
    expect(fixture.componentInstance.track.dragging()).toBeTrue();
    fire(track, 'pointerup', 100, 90);
  });

  it('stays inside a parent constraint, stretching past it and settling back', async () => {
    const track = root.querySelector('.track')!;
    await drag(track, [100, 50], [250, 50], 8, 120); // right: the track's left edge is already at the window's
    expect(fixture.componentInstance.ended!.x).toBe(0);
    await wait(900);
    expect(tx(track)).toBeCloseTo(0, 0);
    await drag(track, [250, 50], [-600, 50], 8, 120); // far left: bound is -(900 - 300)
    expect(fixture.componentInstance.ended!.x).toBeCloseTo(-600, 0);
    await wait(900);
    expect(tx(track)).toBeCloseTo(-600, 0);
    expect(fixture.componentInstance.track.x()).toBeCloseTo(-600, 0);
  });

  it('swallows the click that ends a drag but not a plain click', async () => {
    const track = root.querySelector('.track')!;
    await drag(track, [200, 50], [150, 50], 4, 100);
    track.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    expect(fixture.componentInstance.clicks).toBe(0);
    fire(track, 'pointerdown', 150, 50);
    fire(track, 'pointerup', 150, 50);
    track.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    expect(fixture.componentInstance.clicks).toBe(1);
  });

  it('settles on the snap point nearest where a throw was heading', async () => {
    const el = root.querySelector('.snap')!;
    await drag(el, [50, 250], [-40, 250], 6); // a flick left
    await wait(1000);
    expect(tx(el)).toBeCloseTo(-300, 0);
    await drag(el, [50, 250], [60, 250], 2, 120); // a small nudge back, held: stays
    await wait(1000);
    expect(tx(el)).toBeCloseTo(-300, 0);
  });

  it('starts even when the first movement leaves the element', async () => {
    const el = root.querySelector('.free')!; // 50px wide, at x 400
    fire(el, 'pointerdown', 420, 220);
    window.dispatchEvent(new PointerEvent('pointermove', { clientX: 500, clientY: 220, pointerId: 1, pointerType: 'mouse' }));
    window.dispatchEvent(new PointerEvent('pointermove', { clientX: 520, clientY: 220, pointerId: 1, pointerType: 'mouse' }));
    await wait(30);
    expect(fixture.componentInstance.free.dragging()).toBeTrue();
    window.dispatchEvent(new PointerEvent('pointerup', { clientX: 520, clientY: 220, pointerId: 1, pointerType: 'mouse' }));
    await wait(900);
    expect(tx(el)).toBeCloseTo(100, 0);
  });

  it('respects pixel bounds on both axes', async () => {
    const el = root.querySelector('.free')!;
    await drag(el, [420, 220], [720, 420], 8, 120);
    await wait(900);
    expect(tx(el)).toBeCloseTo(100, 0);
    expect(ty(el)).toBeCloseTo(50, 0);
  });

  it('moveTo glides to an offset and updates the signals', async () => {
    fixture.componentInstance.snap.moveTo(-600);
    await wait(1000);
    expect(tx(root.querySelector('.snap')!)).toBeCloseTo(-600, 0);
    expect(fixture.componentInstance.snap.x()).toBeCloseTo(-600, 0);
  });
});

@Component({
  imports: [MotionDragDirective, MotionDragHandleDirective],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <div class="win" style="position: fixed; left: 0; top: 0; width: 200px; height: 120px"
      motionDrag [dragMomentum]="false" #win="motionDrag">
      <div class="bar" style="height: 30px" [motionDragHandle]="win" (click)="barClicks = barClicks + 1"></div>
      <div class="body" style="height: 90px"></div>
    </div>
    <div class="sheet" style="position: fixed; left: 300px; top: 0; width: 100px; height: 100px"
      motionDrag="y" [dragListener]="false" [dragMomentum]="false" #sheet="motionDrag"></div>
    <div class="grip" style="position: fixed; left: 300px; top: 200px; width: 40px; height: 20px"
      (pointerdown)="sheet.start($event)"></div>
  `,
})
class HandleHost {
  @ViewChild('win') win!: MotionDragDirective;
  @ViewChild('sheet') sheet!: MotionDragDirective;
  barClicks = 0;
}

describe('Drag handles', () => {
  let fixture: ComponentFixture<HandleHost>;
  let root: HTMLElement;
  const q = (s: string) => root.querySelector(s)!;

  beforeEach(async () => {
    fixture = TestBed.createComponent(HandleHost);
    document.body.appendChild(fixture.nativeElement);
    fixture.detectChanges();
    root = fixture.nativeElement;
    await wait(50);
  });
  afterEach(() => fixture.destroy());

  it('with a motionDragHandle, only the handle starts a drag', async () => {
    await drag(q('.body'), [100, 80], [160, 100], 8, 120);
    await wait(50);
    expect(tx(q('.win'))).toBe(0);
    // The element itself no longer blocks scrolling; the handle does
    expect((q('.win') as HTMLElement).style.touchAction).toBe('');
    expect((q('.bar') as HTMLElement).style.touchAction).toBe('none');

    await drag(q('.bar'), [100, 15], [160, 45], 8, 120);
    // The click that ends the drag on the handle is swallowed
    q('.bar').dispatchEvent(new MouseEvent('click', { bubbles: true }));
    expect(fixture.componentInstance.barClicks).toBe(0);
    await wait(400);
    expect(tx(q('.win'))).toBeCloseTo(60, 0);
    expect(ty(q('.win'))).toBeCloseTo(30, 0);
  });

  it('dragListener=false with start() from another element', async () => {
    await drag(q('.sheet'), [350, 50], [350, 110], 8, 120);
    await wait(50);
    expect(ty(q('.sheet'))).toBe(0);
    await drag(q('.grip'), [320, 210], [320, 270], 8, 120);
    await wait(400);
    expect(ty(q('.sheet'))).toBeCloseTo(60, 0);
    expect(tx(q('.sheet'))).toBe(0);
  });
});
