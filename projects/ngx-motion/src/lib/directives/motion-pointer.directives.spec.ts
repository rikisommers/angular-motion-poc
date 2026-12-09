import { ChangeDetectionStrategy, Component, ViewChild } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MotionFollowPointerDirective, MotionMagneticDirective, MotionTiltDirective } from './motion-pointer.directives';

const frames = (n = 4) => new Promise<void>(resolve => {
  const step = (i: number) => (i <= 0 ? resolve() : requestAnimationFrame(() => step(i - 1)));
  step(n);
});
const wait = (ms: number) => new Promise(r => setTimeout(r, ms));
const matrix = (el: Element) => new DOMMatrix(getComputedStyle(el).transform);
const move = (target: EventTarget, x: number, y: number, pointerType = 'mouse') =>
  target.dispatchEvent(new PointerEvent('pointermove', { clientX: x, clientY: y, pointerType, bubbles: true }));

@Component({
  imports: [MotionMagneticDirective, MotionTiltDirective, MotionFollowPointerDirective],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <div style="position: fixed; left: 0; top: 0; width: 600px; height: 400px">
      <button class="mag" style="position: absolute; left: 100px; top: 100px; width: 100px; height: 40px" [motionMagnetic]="0.5" #mag="motionMagnetic">Go</button>
      <div class="tilt" style="position: absolute; left: 300px; top: 100px; width: 200px; height: 200px" [motionTilt]="10" #tilt="motionTilt"></div>
    </div>
    <div class="area" style="position: fixed; left: 0; top: 500px; width: 400px; height: 200px">
      <span class="dot" style="position: absolute; left: 0; top: 0; width: 20px; height: 20px" motionFollowPointer #follow="motionFollowPointer"></span>
    </div>
  `,
})
class PointerHost {
  @ViewChild('mag') mag!: MotionMagneticDirective;
  @ViewChild('tilt') tilt!: MotionTiltDirective;
  @ViewChild('follow') follow!: MotionFollowPointerDirective;
}

describe('pointer directives', () => {
  let fixture: ComponentFixture<PointerHost>;
  let root: HTMLElement;

  beforeEach(async () => {
    fixture = TestBed.createComponent(PointerHost);
    document.body.appendChild(fixture.nativeElement);
    fixture.detectChanges();
    root = fixture.nativeElement;
    await frames();
  });
  afterEach(() => fixture.destroy());

  it('motionMagnetic pulls toward a nearby pointer and springs back when it leaves', async () => {
    const btn = root.querySelector('.mag')!;
    move(document, 190, 120); // 40px right of centre (150, 120)
    await wait(600);
    expect(fixture.componentInstance.mag.active()).toBeTrue();
    expect(matrix(btn).m41).toBeCloseTo(20, 0);
    move(document, 500, 380);
    await wait(900);
    expect(fixture.componentInstance.mag.active()).toBeFalse();
    expect(Math.abs(matrix(btn).m41)).toBeLessThan(1);
  });

  it('motionMagnetic ignores touch', async () => {
    move(document, 190, 120, 'touch');
    await wait(300);
    expect(fixture.componentInstance.mag.active()).toBeFalse();
  });

  it('motionTilt rotates toward the pointer and sets pointer variables', async () => {
    const card = root.querySelector<HTMLElement>('.tilt')!;
    move(card, 500, 100); // top-right corner
    await wait(700);
    expect(fixture.componentInstance.tilt.hovering()).toBeTrue();
    expect(card.style.getPropertyValue('--motion-pointer-x')).toBe('100.0%');
    expect(card.style.getPropertyValue('--motion-pointer-y')).toBe('0.0%');
    // Read the rendered matrix, not style.transform: Motion 15 runs transforms as a
    // Web Animation and leaves the inline style empty. m31 is sin(rotateY) and m23
    // sin(rotateX), both times the hover scale: sin(10deg) is about 0.17.
    expect(matrix(card).m31).toBeCloseTo(0.17, 1);
    expect(matrix(card).m23).toBeCloseTo(0.17, 1);
    card.dispatchEvent(new PointerEvent('pointerleave', { pointerType: 'mouse' }));
    await wait(900);
    expect(Math.abs(matrix(card).m31)).toBeLessThan(0.01);
    expect(Math.abs(matrix(card).m23)).toBeLessThan(0.01);
  });

  it('motionFollowPointer centres on the pointer inside its parent and hides when it leaves', async () => {
    const area = root.querySelector('.area')!;
    const dot = root.querySelector('.dot')!;
    expect(getComputedStyle(dot).opacity).toBe('0');
    move(area, 100, 550);
    await wait(50);
    move(area, 200, 600);
    await wait(900);
    expect(fixture.componentInstance.follow.active()).toBeTrue();
    const r = dot.getBoundingClientRect();
    expect(r.left + r.width / 2).toBeCloseTo(200, 0);
    expect(r.top + r.height / 2).toBeCloseTo(600, 0);
    area.dispatchEvent(new PointerEvent('pointerleave', { pointerType: 'mouse' }));
    await wait(500);
    expect(fixture.componentInstance.follow.active()).toBeFalse();
    expect(parseFloat(getComputedStyle(dot).opacity)).toBeLessThan(0.05);
  });
});
