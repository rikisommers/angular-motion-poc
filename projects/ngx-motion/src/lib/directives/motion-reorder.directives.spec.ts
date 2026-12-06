import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MotionReorderGroupDirective, MotionReorderItemDirective } from './motion-reorder.directives';

const wait = (ms: number) => new Promise(r => setTimeout(r, ms));
const ty = (el: Element) => new DOMMatrix(getComputedStyle(el).transform).m42;

function fire(el: Element, type: string, x: number, y: number) {
  el.dispatchEvent(new PointerEvent(type, { clientX: x, clientY: y, pointerId: 1, button: 0, pointerType: 'mouse', bubbles: true, isPrimary: true }));
}

@Component({
  imports: [MotionReorderGroupDirective, MotionReorderItemDirective],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <ul style="position: fixed; left: 0; top: 0; width: 200px; margin: 0; padding: 0; list-style: none"
      [(motionReorderGroup)]="items" [reorderTransition]="{ duration: 0.3 }" (reorderEnd)="ended = $event">
      @for (item of items(); track item) {
        <li [motionReorderItem]="item" [attr.data-v]="item" tabindex="0" [dragTransition]="{ duration: 0.05 }"
          [style.height.px]="item === 'b' ? 80 : 40">{{ item }}</li>
      }
    </ul>
  `,
})
class ReorderHost {
  readonly items = signal(['a', 'b', 'c', 'd']);
  ended: string[] | null = null;
}

describe('Motion reorder', () => {
  let fixture: ComponentFixture<ReorderHost>;
  let root: HTMLElement;
  let host: ReorderHost;
  const item = (v: string) => root.querySelector<HTMLElement>(`[data-v="${v}"]`)!;

  beforeEach(async () => {
    fixture = TestBed.createComponent(ReorderHost);
    document.body.appendChild(fixture.nativeElement);
    fixture.detectChanges();
    root = fixture.nativeElement;
    host = fixture.componentInstance;
    await wait(50);
  });
  afterEach(() => fixture.destroy());

  it('only moves along the axis, raised while away from its slot', async () => {
    const a = item('a');
    fire(a, 'pointerdown', 50, 20);
    fire(a, 'pointermove', 90, 30);
    await wait(30);
    expect(new DOMMatrix(getComputedStyle(a).transform).m41).toBe(0);
    expect(ty(a)).toBeCloseTo(10, 0);
    fixture.detectChanges();
    expect(a.style.zIndex).toBe('1');
    fire(a, 'pointerup', 90, 30);
  });

  it('swaps with a neighbour once it passes the middle, and stays under the pointer', async () => {
    const a = item('a');
    fire(a, 'pointerdown', 50, 20);
    // a (0–40) dragged down 50: its bottom (90) passes the middle of b (40–120 → 80)
    for (const y of [30, 45, 60, 70]) { fire(a, 'pointermove', 50, y); await wait(16); }
    fixture.detectChanges();
    await wait(30);
    expect(host.items()).toEqual(['b', 'a', 'c', 'd']);
    // Now laid out at 80; still drawn where the pointer has it (50 below its old slot)
    expect(a.offsetTop).toBe(80);
    expect(a.getBoundingClientRect().top).toBeCloseTo(50, 0);
    fire(a, 'pointerup', 50, 70);
    await wait(200);
    expect(ty(a)).toBeCloseTo(0, 0);
    expect(host.ended).toEqual(['b', 'a', 'c', 'd']);
  });

  it('does not swap before the middle', async () => {
    const a = item('a');
    fire(a, 'pointerdown', 50, 20);
    for (const y of [25, 30, 35]) { fire(a, 'pointermove', 50, y); await wait(16); }
    fixture.detectChanges();
    await wait(30);
    expect(host.items()).toEqual(['a', 'b', 'c', 'd']);
    fire(a, 'pointerup', 50, 35);
  });

  it('moves past several items in one drag, upwards too', async () => {
    const d = item('d');
    // d sits at 160–200
    fire(d, 'pointerdown', 50, 180);
    for (let y = 175; y >= 20; y -= 10) { fire(d, 'pointermove', 50, y); fixture.detectChanges(); await wait(20); }
    await wait(30);
    expect(host.items()).toEqual(['d', 'a', 'b', 'c']);
    fire(d, 'pointerup', 50, 20);
  });

  it('glides the displaced item from its old place', async () => {
    const a = item('a'), b = item('b');
    fire(a, 'pointerdown', 50, 20);
    for (const y of [30, 45, 60, 70]) { fire(a, 'pointermove', 50, y); await wait(16); }
    fixture.detectChanges();
    // b moved up from 40 to 0 in the layout and is animating from +40
    expect(b.offsetTop).toBe(0);
    expect(ty(b)).toBeCloseTo(40, 0);
    await wait(60);
    expect(ty(b)).toBeGreaterThan(2);
    expect(ty(b)).toBeLessThan(40);
    await wait(400);
    expect(ty(b)).toBeCloseTo(0, 0);
    fire(a, 'pointerup', 50, 70);
  });

  it('moves the focused item with Alt + arrow keys and keeps focus', async () => {
    const c = item('c');
    c.focus();
    c.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowUp', altKey: true, bubbles: true }));
    fixture.detectChanges();
    await wait(30);
    expect(host.items()).toEqual(['a', 'c', 'b', 'd']);
    expect(document.activeElement).toBe(c);
    expect(host.ended).toEqual(['a', 'c', 'b', 'd']);
    // Not past the ends
    item('a').focus();
    item('a').dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowUp', altKey: true, bubbles: true }));
    fixture.detectChanges();
    expect(host.items()).toEqual(['a', 'c', 'b', 'd']);
  });
});
