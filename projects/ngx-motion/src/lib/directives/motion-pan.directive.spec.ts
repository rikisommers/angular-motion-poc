import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MotionPanDirective, PanInfo, SwipeInfo } from './motion-pan.directive';

const wait = (ms: number) => new Promise(r => setTimeout(r, ms));
const scale = (el: Element) => new DOMMatrix(getComputedStyle(el).transform).a;

function fire(el: Element, type: string, x: number, y: number) {
  el.dispatchEvent(new PointerEvent(type, { clientX: x, clientY: y, pointerId: 1, button: 0, pointerType: 'mouse', bubbles: true, isPrimary: true }));
}
async function pan(el: Element, from: [number, number], to: [number, number], steps = 6, pause = 0) {
  fire(el, 'pointerdown', ...from);
  for (let i = 1; i <= steps; i++) {
    fire(el, 'pointermove', from[0] + ((to[0] - from[0]) * i) / steps, from[1] + ((to[1] - from[1]) * i) / steps);
    await wait(16);
  }
  if (pause) await wait(pause);
  fire(el, 'pointerup', ...to);
}

@Component({
  imports: [MotionPanDirective],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <div class="pad" style="position: fixed; left: 0; top: 0; width: 300px; height: 300px"
      motionPan [whilePan]="{ scale: 0.9, transition: { duration: 0.05 } }" [panTransition]="{ duration: 0.05 }"
      (panStart)="starts = starts + 1" (pan)="moves.push($event)" (panEnd)="ended = $event" (swipe)="swiped = $event"
      (click)="clicks = clicks + 1"></div>
    <div class="row" style="position: fixed; left: 0; top: 400px; width: 300px; height: 100px" motionPan="x" (pan)="rowMoves.push($event)"></div>
  `,
})
class PanHost {
  starts = 0;
  moves: PanInfo[] = [];
  rowMoves: PanInfo[] = [];
  ended: PanInfo | null = null;
  swiped: SwipeInfo | null = null;
  clicks = 0;
}

describe('MotionPanDirective', () => {
  let fixture: ComponentFixture<PanHost>;
  let root: HTMLElement;
  let host: PanHost;

  beforeEach(async () => {
    fixture = TestBed.createComponent(PanHost);
    document.body.appendChild(fixture.nativeElement);
    fixture.detectChanges();
    root = fixture.nativeElement;
    host = fixture.componentInstance;
    await wait(50);
  });
  afterEach(() => fixture.destroy());

  it('reports pan start, moves and end with offsets, without moving the element', async () => {
    const pad = root.querySelector<HTMLElement>('.pad')!;
    await pan(pad, [100, 100], [160, 130], 6, 120);
    expect(host.starts).toBe(1);
    expect(host.moves.length).toBeGreaterThan(3);
    const last = host.moves[host.moves.length - 1];
    expect(last.offset.x).toBeCloseTo(60, 0);
    expect(last.offset.y).toBeCloseTo(30, 0);
    expect(last.point).toEqual({ x: 160, y: 130 });
    expect(host.ended?.offset.x).toBeCloseTo(60, 0);
    expect(new DOMMatrix(getComputedStyle(pad).transform).m41).toBe(0);
  });

  it('does not start below the threshold, so a click is still a click', async () => {
    const pad = root.querySelector<HTMLElement>('.pad')!;
    fire(pad, 'pointerdown', 100, 100);
    fire(pad, 'pointermove', 101, 101);
    fire(pad, 'pointerup', 101, 101);
    pad.click();
    expect(host.starts).toBe(0);
    expect(host.clicks).toBe(1);
  });

  it('swallows the click that ends a pan', async () => {
    const pad = root.querySelector<HTMLElement>('.pad')!;
    await pan(pad, [100, 100], [150, 100]);
    pad.click();
    expect(host.clicks).toBe(0);
  });

  it('fires swipe for a long pan, with its direction', async () => {
    const pad = root.querySelector<HTMLElement>('.pad')!;
    await pan(pad, [200, 150], [200, 60], 6, 120);
    expect(host.swiped?.direction).toBe('up');
  });

  it('fires swipe for a short fast flick, but not a short slow pan', async () => {
    const pad = root.querySelector<HTMLElement>('.pad')!;
    await pan(pad, [100, 100], [130, 100], 6, 120);
    expect(host.swiped).toBeNull();
    fire(pad, 'pointerdown', 100, 100);
    fire(pad, 'pointermove', 110, 100);
    await wait(16);
    fire(pad, 'pointermove', 140, 100);
    fire(pad, 'pointerup', 140, 100);
    expect(host.swiped?.direction).toBe('right');
  });

  it('applies whilePan while panning and returns to neutral after', async () => {
    const pad = root.querySelector<HTMLElement>('.pad')!;
    fire(pad, 'pointerdown', 100, 100);
    fire(pad, 'pointermove', 130, 100);
    await wait(150);
    fixture.detectChanges();
    expect(scale(pad)).toBeCloseTo(0.9, 2);
    expect(pad.classList).toContain('motion-panning');
    fire(pad, 'pointerup', 130, 100);
    await wait(150);
    fixture.detectChanges();
    expect(scale(pad)).toBeCloseTo(1, 2);
    expect(pad.classList).not.toContain('motion-panning');
  });

  it('pans on one axis only and lets the other scroll', async () => {
    const row = root.querySelector<HTMLElement>('.row')!;
    expect(row.style.touchAction).toBe('pan-y');
    await pan(row, [100, 450], [160, 480]);
    const last = host.rowMoves[host.rowMoves.length - 1];
    expect(last.offset.x).toBeCloseTo(60, 0);
    expect(last.offset.y).toBe(0);
  });

  it('works out swipe directions', () => {
    const info = (x: number, y: number, vx = 0, vy = 0): PanInfo => ({ point: { x: 0, y: 0 }, delta: { x: 0, y: 0 }, offset: { x, y }, velocity: { x: vx, y: vy } });
    expect(MotionPanDirective.swipeOf(info(-80, 10), 50, 500)).toBe('left');
    expect(MotionPanDirective.swipeOf(info(10, 70), 50, 500)).toBe('down');
    expect(MotionPanDirective.swipeOf(info(20, 0, 900), 50, 500)).toBe('right');
    // A flick back against the pan is not a swipe
    expect(MotionPanDirective.swipeOf(info(20, 0, -900), 50, 500)).toBeNull();
    expect(MotionPanDirective.swipeOf(info(20, 70), 50, 500, 'x')).toBeNull();
  });
});
