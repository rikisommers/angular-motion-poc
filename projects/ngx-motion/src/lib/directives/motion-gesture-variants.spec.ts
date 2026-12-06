import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { MotionOneDirective } from './motion-one.directive';

const wait = (ms: number) => new Promise(r => setTimeout(r, ms));
const scaleOf = (el: Element) => new DOMMatrix(getComputedStyle(el).transform).a;
const xOf = (el: Element) => new DOMMatrix(getComputedStyle(el).transform).m41;

@Component({
  imports: [MotionOneDirective],
  template: `
    <div class="card" motionone whileHover="hover" whileTap="press" whileFocus="hover" tabindex="0"
      [variants]="{ hover: { scale: 1.1, transition: { duration: 0.05, staggerChildren: 0.08 } }, press: { scale: 0.9, transition: { duration: 0.05 } } }">
      <span class="icon" motionone initial="rest" animate="rest"
        [variants]="{ rest: { x: 0, transition: { duration: 0.05 } }, hover: { x: 20, transition: { duration: 0.05 } }, press: { x: -10, transition: { duration: 0.05 } } }"></span>
      <div>
        <span class="arrow" motionone [initial]="{ x: 0 }"
          [variants]="{ hover: { x: 40, transition: { duration: 0.05 } } }"></span>
      </div>
      <span class="plain" motionone [initial]="{ x: 0 }"></span>
      <div class="inner" motionone>
        <span class="deep" motionone [initial]="{ x: 0 }" [variants]="{ hover: { x: 60, transition: { duration: 0.05 } } }"></span>
      </div>
    </div>`,
})
class Host {}

describe('Gesture variants', () => {
  let card: HTMLElement, root: HTMLElement;
  const q = (s: string) => root.querySelector(s)!;

  beforeEach(async () => {
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    root = fixture.nativeElement;
    card = q('.card') as HTMLElement;
    await wait(200);
  });

  it('a hover variant name passes down to children (staggered) and back', async () => {
    card.dispatchEvent(new MouseEvent('mouseenter'));
    await wait(50);
    // The first child is on its way; the next waits for its stagger slot
    expect(xOf(q('.icon'))).toBeGreaterThan(0);
    expect(xOf(q('.arrow'))).toBe(0);
    await wait(300);
    expect(scaleOf(card)).toBeCloseTo(1.1, 2);
    expect(xOf(q('.icon'))).toBeCloseTo(20, 0);
    expect(xOf(q('.arrow'))).toBeCloseTo(40, 0);
    // Children without the variant stay put; grandchildren get it through their parent
    expect(xOf(q('.plain'))).toBe(0);
    expect(xOf(q('.deep'))).toBeCloseTo(60, 0);

    card.dispatchEvent(new MouseEvent('mouseleave'));
    await wait(400);
    expect(scaleOf(card)).toBeCloseTo(1, 2);
    expect(xOf(q('.icon'))).toBeCloseTo(0, 0);
    expect(xOf(q('.arrow'))).toBeCloseTo(0, 0);
    expect(xOf(q('.deep'))).toBeCloseTo(0, 0);
  });

  it('a quick leave cancels children still waiting for their stagger', async () => {
    card.dispatchEvent(new MouseEvent('mouseenter'));
    await wait(20);
    card.dispatchEvent(new MouseEvent('mouseleave'));
    await wait(500);
    expect(xOf(q('.arrow'))).toBeCloseTo(0, 0);
    expect(xOf(q('.deep'))).toBeCloseTo(0, 0);
  });

  it('releasing a press while hovered goes back to the hover state', async () => {
    card.dispatchEvent(new MouseEvent('mouseenter'));
    await wait(300);
    card.dispatchEvent(new MouseEvent('mousedown'));
    await wait(200);
    expect(scaleOf(card)).toBeCloseTo(0.9, 2);
    expect(xOf(q('.icon'))).toBeCloseTo(-10, 0);
    window.dispatchEvent(new MouseEvent('mouseup'));
    await wait(300);
    // Back to hover, not to rest: the press's scale is undone, hover's values stay
    expect(scaleOf(card)).toBeCloseTo(1.1, 2);
    expect(xOf(q('.icon'))).toBeCloseTo(20, 0);
    expect(xOf(q('.arrow'))).toBeCloseTo(40, 0);
    card.dispatchEvent(new MouseEvent('mouseleave'));
    await wait(400);
    expect(scaleOf(card)).toBeCloseTo(1, 2);
    expect(xOf(q('.icon'))).toBeCloseTo(0, 0);
  });

  it('works for tap and focus too', async () => {
    card.dispatchEvent(new MouseEvent('mousedown'));
    await wait(200);
    expect(xOf(q('.icon'))).toBeCloseTo(-10, 0);
    window.dispatchEvent(new MouseEvent('mouseup'));
    await wait(200);
    expect(xOf(q('.icon'))).toBeCloseTo(0, 0);

    card.dispatchEvent(new FocusEvent('focus'));
    await wait(300);
    expect(xOf(q('.icon'))).toBeCloseTo(20, 0);
    card.dispatchEvent(new FocusEvent('blur'));
    await wait(300);
    expect(xOf(q('.icon'))).toBeCloseTo(0, 0);
  });
});
