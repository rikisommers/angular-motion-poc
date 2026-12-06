import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MotionLayoutDirective } from './motion-layout.directive';

const wait = (ms: number) => new Promise(r => setTimeout(r, ms));
const frame = () => new Promise(r => requestAnimationFrame(() => r(null)));
/** Until no layout animation is running under `root` (rAF can be throttled in headless runs). */
const settle = async (root: Element, max = 4000) => {
  await frame();
  for (let t = 0; t < max && root.querySelector('.motion-layout-animating'); t += 50) await wait(50);
  await wait(30);
};
const matrix = (el: Element) => new DOMMatrix(getComputedStyle(el).transform);
/** Where the element is drawn now, relative to the viewport. */
const drawn = (el: Element) => el.getBoundingClientRect();

@Component({
  imports: [MotionLayoutDirective],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <div style="position: fixed; left: 0; top: 0; width: 400px">
      <div class="list" style="display: flex; flex-direction: column">
        @for (i of items(); track i) {
          <div class="item" [attr.data-i]="i" style="height: 40px" motionLayout [layoutTransition]="t"></div>
        }
      </div>
      <div class="box" motionLayout [layoutTransition]="t" [style.width.px]="wide() ? 300 : 100" style="height: 50px"><span class="label" motionLayoutCorrect style="display: inline-block; width: 40px; height: 10px"></span></div>
      <div class="text" motionLayout="position" [layoutTransition]="t" [style.width.px]="wide() ? 300 : 100" [style.margin-left.px]="wide() ? 50 : 0" style="height: 20px"></div>
      <div style="display: flex; gap: 20px">
        @for (col of cols; track col) {
          <div class="col" [attr.data-col]="col" style="width: 100px; height: 100px; overflow: auto">
            <div style="height: 300px; padding-top: 150px">
              @if (cardIn() === col) { <div class="card" motionLayoutId="card" [layoutTransition]="t" style="height: 20px"></div> }
            </div>
          </div>
        }
      </div>
      <div class="tabs" style="display: flex; gap: 20px">
        @for (tab of tabs; track tab) {
          <div style="width: 80px; height: 30px; position: relative">
            @if (active() === tab) { <span class="underline" [attr.data-tab]="tab" motionLayoutId="underline" [layoutTransition]="t"
              style="position: absolute; left: 0; right: 0; bottom: 0; height: 2px; display: block"></span> }
          </div>
        }
      </div>
    </div>
  `,
})
class LayoutHost {
  readonly items = signal(['a', 'b', 'c']);
  readonly wide = signal(false);
  readonly tabs = ['one', 'two', 'three'];
  readonly active = signal('one');
  readonly cols = ['left', 'right'];
  readonly cardIn = signal('left');
  t = { type: 'tween', duration: 0.3, ease: 'linear' };
}

describe('MotionLayoutDirective', () => {
  let fixture: ComponentFixture<LayoutHost>;
  let root: HTMLElement;
  let host: LayoutHost;

  beforeEach(async () => {
    fixture = TestBed.createComponent(LayoutHost);
    document.body.appendChild(fixture.nativeElement);
    fixture.detectChanges();
    root = fixture.nativeElement;
    host = fixture.componentInstance;
    await wait(30);
  });
  afterEach(() => fixture.destroy());

  it('does not animate on first render', () => {
    expect(matrix(root.querySelector('.item')!).isIdentity).toBeTrue();
  });

  it('moves an item from where it was to its new place', async () => {
    const c = root.querySelector<HTMLElement>('[data-i="c"]')!;
    expect(drawn(c).top).toBe(80);
    host.items.set(['c', 'a', 'b']);
    fixture.detectChanges();
    // Laid out at the top now, but still drawn at 80 until it moves
    expect(c.offsetTop).toBe(0);
    expect(drawn(c).top).toBeCloseTo(80, 0);
    await frame();
    await wait(140);
    const mid = drawn(c).top;
    expect(mid).toBeGreaterThan(5);
    expect(mid).toBeLessThan(75);
    await settle(root);
    expect(drawn(c).top).toBeCloseTo(0, 0);
    expect(matrix(c).isIdentity).toBeTrue();
  });

  it('animates size by scaling from the old size', async () => {
    const box = root.querySelector<HTMLElement>('.box')!;
    host.wide.set(true);
    fixture.detectChanges();
    expect(box.offsetWidth).toBe(300);
    expect(drawn(box).width).toBeCloseTo(100, 0);
    // Marked content keeps its own size while the box is scaled
    expect(drawn(box.querySelector('.label')!).width).toBeCloseTo(40, 0);
    await settle(root);
    expect(drawn(box).width).toBeCloseTo(300, 0);
  });

  it('"position" moves but does not scale', async () => {
    const text = root.querySelector<HTMLElement>('.text')!;
    const before = drawn(text);
    host.wide.set(true);
    fixture.detectChanges();
    // Full new width straight away; its centre starts where the old centre was (set synchronously)
    expect(drawn(text).width).toBeCloseTo(300, 0);
    expect(matrix(text).a).toBe(1);
    expect(drawn(text).left + 150).toBeCloseTo(before.left + 50, 0);
    await settle(root);
    expect(drawn(text).left).toBeCloseTo(50, 0);
  });

  it('a new element with the same layoutId starts where the old one was', async () => {
    const first = drawn(root.querySelector('.underline')!);
    host.active.set('three');
    fixture.detectChanges();
    const u = root.querySelector<HTMLElement>('.underline')!;
    expect(u.dataset['tab']).toBe('three');
    expect(drawn(u).left).toBeCloseTo(first.left, 0);
    await settle(root);
    expect(drawn(u).left).toBeCloseTo(200, 0);
  });

  it('a shared element hands over between scroll containers scrolled differently', async () => {
    const left = root.querySelector<HTMLElement>('[data-col="left"]')!;
    left.scrollTop = 100;
    fixture.detectChanges();
    await wait(20);
    const was = drawn(root.querySelector('.card')!);
    host.cardIn.set('right');
    fixture.detectChanges();
    const card = root.querySelector<HTMLElement>('.card')!;
    expect(card.closest('.col')!.getAttribute('data-col')).toBe('right');
    expect(drawn(card).top).toBeCloseTo(was.top, 0);
    expect(drawn(card).left).toBeCloseTo(was.left, 0);
    await settle(root);
    expect(drawn(card).left).toBeCloseTo(was.left + 120, 0);
    expect(drawn(card).top).toBeCloseTo(was.top + 100, 0);
  });

  it('carries on from where it is when interrupted', async () => {
    const c = root.querySelector<HTMLElement>('[data-i="c"]')!;
    host.items.set(['c', 'a', 'b']);
    fixture.detectChanges();
    await frame();
    await wait(150);
    const mid = drawn(c).top;
    host.items.set(['a', 'b', 'c']);
    fixture.detectChanges();
    // No jump: it continues from where it was drawn
    expect(drawn(c).top).toBeCloseTo(mid, 0);
    await settle(root);
    expect(drawn(c).top).toBeCloseTo(80, 0);
  });

  it('re-measures without animating after a window resize', async () => {
    const box = root.querySelector<HTMLElement>('.box')!;
    window.dispatchEvent(new Event('resize'));
    host.wide.set(true);
    fixture.detectChanges();
    await frame();
    expect(drawn(box).width).toBeCloseTo(300, 0);
  });
});

@Component({
  selector: 'still-child',
  imports: [MotionLayoutDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<div class="still" motionLayout [layoutTransition]="{ type: 'tween', duration: 0.3, ease: 'linear' }" style="height: 20px"></div>`,
})
class StillChild {}

@Component({
  imports: [MotionLayoutDirective, StillChild],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <div style="position: fixed; left: 0; top: 0; width: 600px">
      <div class="grow" [style.height.px]="tall() ? 100 : 20"></div>
      <still-child />
      <div class="thumb" motionLayoutId="photo" [layoutTransition]="t" style="width: 60px; height: 40px; margin-left: 20px"></div>
      <div class="round" motionLayout [layoutTransition]="t" [style.width.px]="wide() ? 200 : 100" style="height: 40px; border-radius: 10px"></div>
      @if (open()) {
        <div class="big" motionLayoutId="photo" [layoutTransition]="t" style="position: fixed; left: 200px; top: 200px; width: 300px; height: 200px"></div>
      }
    </div>
  `,
})
class SharedHost {
  readonly tall = signal(false);
  readonly open = signal(false);
  readonly wide = signal(false);
  t = { type: 'tween', duration: 0.3, ease: 'linear' };
}

describe('MotionLayoutDirective: shared elements, corners, siblings', () => {
  let fixture: ComponentFixture<SharedHost>;
  let root: HTMLElement;
  let host: SharedHost;

  beforeEach(async () => {
    fixture = TestBed.createComponent(SharedHost);
    document.body.appendChild(fixture.nativeElement);
    fixture.detectChanges();
    root = fixture.nativeElement;
    host = fixture.componentInstance;
    await wait(30);
  });
  afterEach(() => fixture.destroy());

  it('animates an element in an OnPush child that was not re-rendered', async () => {
    const still = root.querySelector<HTMLElement>('.still')!;
    const top = drawn(still).top;
    host.tall.set(true);
    fixture.detectChanges();
    expect(drawn(still).top).toBeCloseTo(top, 0);
    await settle(root);
    expect(drawn(still).top).toBeCloseTo(top + 80, 0);
  });

  it('opens from the thumbnail, hides it, and flies back to it when closed', async () => {
    const thumb = root.querySelector<HTMLElement>('.thumb')!;
    const t = drawn(thumb);
    host.open.set(true);
    fixture.detectChanges();
    const big = root.querySelector<HTMLElement>('.big')!;
    expect(drawn(big).width).toBeCloseTo(t.width, 0);
    expect(drawn(big).left).toBeCloseTo(t.left, 0);
    expect(getComputedStyle(thumb).visibility).toBe('hidden');
    await settle(root);
    expect(drawn(big).left).toBeCloseTo(200, 0);

    host.open.set(false);
    fixture.detectChanges();
    expect(getComputedStyle(thumb).visibility).toBe('visible');
    // Starts where the big one was
    expect(drawn(thumb).width).toBeCloseTo(300, 0);
    expect(drawn(thumb).left).toBeCloseTo(200, 0);
    await settle(root);
    expect(drawn(thumb).left).toBeCloseTo(t.left, 0);
    expect(drawn(thumb).width).toBeCloseTo(t.width, 0);
  });

  it('keeps corner radii round while scaling', async () => {
    const round = root.querySelector<HTMLElement>('.round')!;
    host.wide.set(true);
    fixture.detectChanges();
    // Scaled to half width: horizontal radii doubled so they draw as 10px
    expect(round.style.borderRadius).toContain('20px');
    expect(round.classList).toContain('motion-layout-animating');
    await settle(root);
    // Its own inline radius is put back
    expect(round.style.borderRadius).toBe('10px');
    expect(round.classList).not.toContain('motion-layout-animating');
  });
});
