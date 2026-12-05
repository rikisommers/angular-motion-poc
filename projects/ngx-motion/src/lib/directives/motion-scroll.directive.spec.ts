import { ChangeDetectionStrategy, Component, ViewChild } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MotionScrollDirective, SCROLL_THROUGH } from './motion-scroll.directive';

const frames = (n = 4) => new Promise<void>(resolve => {
  const step = (i: number) => (i <= 0 ? resolve() : requestAnimationFrame(() => step(i - 1)));
  step(n);
});
const opacity = (el: Element) => parseFloat(getComputedStyle(el).opacity);
const translateY = (el: Element) => new DOMMatrix(getComputedStyle(el).transform).m42;

function create<T>(type: new (...args: any[]) => T): ComponentFixture<T> {
  const fixture = TestBed.createComponent(type);
  document.body.appendChild(fixture.nativeElement);
  fixture.detectChanges();
  return fixture;
}

@Component({
  imports: [MotionScrollDirective],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <div class="scroller" style="position: relative; height: 200px; overflow-y: auto">
      <div style="height: 200px"></div>
      <div class="box" style="height: 100px" [motionScroll]="{ opacity: [0, 1], y: [0, -100] }" #box="motionScroll"></div>
      <div style="height: 200px"></div>
      <section class="story" style="height: 600px" motionScroll #story="motionScroll" [scrollOffset]="through"></section>
    </div>
  `,
})
class ScrollHost {
  readonly through = SCROLL_THROUGH;
  @ViewChild('box') box!: MotionScrollDirective;
  @ViewChild('story') story!: MotionScrollDirective;
}

describe('MotionScrollDirective', () => {
  let fixture: ComponentFixture<ScrollHost>;
  let scroller: HTMLElement;

  beforeEach(async () => {
    fixture = create(ScrollHost);
    scroller = fixture.nativeElement.querySelector('.scroller');
    await frames();
  });
  afterEach(() => fixture.destroy());

  async function scrollTo(y: number) {
    scroller.scrollTop = y;
    scroller.dispatchEvent(new Event('scroll'));
    await frames(6);
  }

  it('tracks progress against the nearest scrollable ancestor', async () => {
    // Box top enters the bottom edge at scrollTop 0 and leaves the top edge at scrollTop 300.
    expect(fixture.componentInstance.box.progress()).toBeCloseTo(0, 1);
    await scrollTo(150);
    expect(fixture.componentInstance.box.progress()).toBeCloseTo(0.5, 1);
    await scrollTo(300);
    expect(fixture.componentInstance.box.progress()).toBeCloseTo(1, 1);
  });

  it('maps progress to style keyframes', async () => {
    const box = fixture.nativeElement.querySelector('.box') as HTMLElement;
    await scrollTo(150);
    expect(opacity(box)).toBeCloseTo(0.5, 1);
    expect(translateY(box)).toBeCloseTo(-50, -1);
  });

  it('supports a custom offset for pinned sections', async () => {
    // The story section starts at 500 and is 600 tall in a 200 viewport: 500 → 900.
    await scrollTo(700);
    expect(fixture.componentInstance.story.progress()).toBeCloseTo(0.5, 1);
  });
});
