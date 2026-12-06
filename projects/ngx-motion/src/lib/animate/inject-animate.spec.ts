import { Component, ChangeDetectionStrategy } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { injectAnimate } from './inject-animate';
import { motionSignal, springSignal } from '../values/motion-signals';
import { provideMotionConfig } from '../config/motion-config';
import { MotionOneDirective } from '../directives/motion-one.directive';

const wait = (ms: number) => new Promise(r => setTimeout(r, ms));

@Component({
  selector: 'animate-host',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<div class="a"></div><div class="b"></div>`,
})
class AnimateHost {
  readonly animate = injectAnimate();
  readonly count = motionSignal(0);
  readonly smooth = springSignal(0);
}

@Component({
  imports: [AnimateHost],
  template: `<div class="a outside"></div><animate-host />`,
})
class Outer {}

@Component({
  imports: [MotionOneDirective],
  template: `<div class="m" motionone [initial]="{ x: -100, opacity: 0 }" [animate]="{ x: 0, opacity: 1 }" [transition]="{ duration: 1 }"></div>`,
})
class DirectiveHost {}

describe('injectAnimate', () => {
  it('animates selectors inside its own host only', async () => {
    const fixture = TestBed.createComponent(Outer);
    fixture.detectChanges();
    const host = fixture.debugElement.children[1].componentInstance as AnimateHost;
    await host.animate('.a', { opacity: 0.5 }, { duration: 0.05 });
    await wait(50);
    const root = fixture.nativeElement as HTMLElement;
    expect(getComputedStyle(root.querySelector('animate-host .a')!).opacity).toBe('0.5');
    expect(getComputedStyle(root.querySelector('.outside')!).opacity).toBe('1');
    fixture.destroy();
  });

  it('plays sequences, and animates number signals', async () => {
    const fixture = TestBed.createComponent(AnimateHost);
    fixture.detectChanges();
    const c = fixture.componentInstance;
    const b = (fixture.nativeElement as HTMLElement).querySelector('.b') as HTMLElement;
    const seen: number[] = [];
    c.count.on(v => seen.push(v));
    const run = c.animate([
      ['.a', { opacity: 0 }, { duration: 0.1 }],
      [c.count, 100, { duration: 0.1 }],
      ['.b', { opacity: 0.2 }, { duration: 0.1 }],
    ]);
    await wait(60);
    // The second step hasn't started yet
    expect(c.count()).toBe(0);
    expect(getComputedStyle(b).opacity).toBe('1');
    await run;
    expect(c.count()).toBe(100);
    expect(seen.length).toBeGreaterThan(1);
    // Motion commits an element's final style a moment after the sequence resolves
    for (let i = 0; i < 20 && getComputedStyle(b).opacity !== '0.2'; i++) await wait(10);
    expect(getComputedStyle(b).opacity).toBe('0.2');

    await c.animate(c.count, 40, { duration: 0.05 });
    expect(c.count()).toBe(40);
    await c.animate(c.smooth, [0, 10, 5], { duration: 0.05 });
    expect(c.smooth()).toBe(5);
    fixture.destroy();
  });

  it('stops what it started when the component is destroyed', async () => {
    const fixture = TestBed.createComponent(AnimateHost);
    fixture.detectChanges();
    const c = fixture.componentInstance;
    c.animate(c.count, 1000, { duration: 2 });
    await wait(100);
    fixture.destroy();
    const at = c.count();
    await wait(150);
    expect(c.count()).toBe(at);
    expect(at).toBeLessThan(1000);
  });
});

describe('reduced motion', () => {
  beforeEach(() => TestBed.configureTestingModule({ providers: [provideMotionConfig({ reducedMotion: 'always' })] }));

  it('makes movement instant and keeps fades', async () => {
    const fixture = TestBed.createComponent(AnimateHost);
    fixture.detectChanges();
    const a = (fixture.nativeElement as HTMLElement).querySelector('.a') as HTMLElement;
    fixture.componentInstance.animate(a, { x: 100, opacity: 0 }, { duration: 1 });
    await wait(150);
    expect(new DOMMatrix(getComputedStyle(a).transform).m41).toBe(100);
    const o = +getComputedStyle(a).opacity;
    expect(o).toBeGreaterThan(0.2);
    expect(o).toBeLessThan(1);
    fixture.destroy();
  });

  it('applies to motionone too', async () => {
    const fixture = TestBed.createComponent(DirectiveHost);
    fixture.detectChanges();
    const m = (fixture.nativeElement as HTMLElement).querySelector('.m') as HTMLElement;
    await wait(250);
    expect(new DOMMatrix(getComputedStyle(m).transform).m41).toBe(0);
    expect(+getComputedStyle(m).opacity).toBeLessThan(1);
    fixture.destroy();
  });
});
