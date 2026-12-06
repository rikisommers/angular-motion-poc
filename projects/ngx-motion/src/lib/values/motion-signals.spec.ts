import { ChangeDetectionStrategy, Component, Injector, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { MotionStyleDirective } from '../directives/motion-style.directive';
import { mapSignal, motionSignal, springSignal, velocitySignal } from './motion-signals';

const wait = (ms: number) => new Promise(r => setTimeout(r, ms));
const frame = () => new Promise(r => requestAnimationFrame(() => r(null)));

describe('motion signals', () => {
  it('motionSignal: reads, sets, notifies listeners and stops', () => {
    const x = motionSignal(0);
    const seen: number[] = [];
    const stop = x.on(v => seen.push(v));
    x.set(5);
    x.set(5);
    x.set(8);
    stop();
    x.set(9);
    expect(x()).toBe(9);
    expect(x.get()).toBe(9);
    expect(seen).toEqual([5, 8]);
  });

  it('motionSignal: velocity while changing, 0 once settled', async () => {
    const x = motionSignal(0);
    x.set(10);
    await wait(20);
    x.set(20);
    expect(x.getVelocity()).toBeGreaterThan(100);
    // Many sets within a moment don't divide by ~0 ms
    for (let i = 0; i < 5; i++) x.set(20 + i);
    expect(Math.abs(x.getVelocity())).toBeLessThan(5000);
    await wait(80);
    expect(x.getVelocity()).toBe(0);
  });

  it('mapSignal: ranges (clamped), colours, functions and several sources', () => {
    const x = motionSignal(0);
    const y = motionSignal(2);
    const fade = mapSignal(x, [-100, 0, 100], [0, 1, 0]);
    const colour = mapSignal(x, [0, 100], ['#000000', '#ffffff']);
    const label = mapSignal(x, v => `${v}px`);
    const sum = mapSignal([x, y], ([a, b]) => a + b);
    expect(fade()).toBe(1);
    x.set(50);
    expect(fade()).toBeCloseTo(0.5);
    expect(colour()).toMatch(/rgba\(\s*1(80|88)/);
    expect(label()).toBe('50px');
    expect(sum()).toBe(52);
    x.set(400);
    expect(fade()).toBe(0);
    y.set(3);
    expect(sum()).toBe(403);
  });

  it('mapSignal: follows a plain Angular signal after change detection', () => {
    TestBed.runInInjectionContext(() => {
      const s = signal(1);
      const double = mapSignal(s, v => v * 2);
      expect(double()).toBe(2);
      s.set(4);
      TestBed.tick();
      expect(double()).toBe(8);
    });
  });

  it('springSignal: springs to a target, and follows a source', async () => {
    const injector = TestBed.inject(Injector);
    const count = springSignal(0, { injector, stiffness: 400, damping: 40 });
    count.set(100);
    await frame();
    await wait(60);
    const mid = count();
    expect(mid).toBeGreaterThan(0);
    expect(mid).toBeLessThan(100);
    for (let t = 0; t < 3000 && count() !== 100; t += 50) await wait(50);
    expect(count()).toBe(100);

    const x = motionSignal(0);
    const smooth = springSignal(x, { injector, stiffness: 400, damping: 40 });
    x.set(50);
    for (let t = 0; t < 3000 && smooth() !== 50; t += 50) await wait(50);
    expect(smooth()).toBe(50);
    smooth.jump(10);
    expect(smooth()).toBe(10);
  });

  it('springSignal: follows a source that moves every frame without jitter', async () => {
    const injector = TestBed.inject(Injector);
    const x = motionSignal(0);
    const smooth = springSignal(x, { injector, stiffness: 200, damping: 25 });
    const seen: number[] = [];
    const stop = smooth.on(v => seen.push(v));
    // A pointer moving steadily one way: the spring must never step back
    for (let i = 1; i <= 40; i++) { x.set(i * 8); await frame(); }
    stop();
    let reversals = 0;
    for (let i = 1; i < seen.length; i++) if (seen[i] < seen[i - 1] - 0.01) reversals++;
    expect(seen.length).toBeGreaterThan(20);
    expect(reversals).toBe(0);
  });

  it('velocitySignal: reports speed and falls back to 0', async () => {
    const injector = TestBed.inject(Injector);
    const x = motionSignal(0);
    const v = velocitySignal(x, { injector });
    for (let i = 1; i <= 5; i++) { x.set(i * 10); await wait(16); }
    expect(v()).toBeGreaterThan(100);
    await wait(200);
    expect(v()).toBe(0);
  });
});

@Component({
  imports: [MotionStyleDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<div class="box" [motionStyle]="styles()"></div>`,
})
class StyleHost {
  readonly x = motionSignal(0);
  readonly fade = mapSignal(this.x, [0, 100], [1, 0]);
  readonly width = signal(10);
  readonly styles = signal<Record<string, unknown>>({ x: this.x, rotate: 45, opacity: this.fade, width: this.width, '--p': this.x });
}

describe('MotionStyleDirective', () => {
  it('writes motion signals straight to the element, without change detection', () => {
    const fixture = TestBed.createComponent(StyleHost);
    fixture.detectChanges();
    const box = fixture.nativeElement.querySelector('.box') as HTMLElement;
    expect(box.style.transform).toBe('translateX(0px) rotate(45deg)');
    expect(box.style.opacity).toBe('1');
    expect(box.style.width).toBe('10px');

    fixture.componentInstance.x.set(50);
    // No detectChanges: written by the listener
    expect(box.style.transform).toBe('translateX(50px) rotate(45deg)');
    expect(box.style.opacity).toBe('0.5');
    expect(box.style.getPropertyValue('--p')).toBe('50');

    // A plain signal updates with change detection
    fixture.componentInstance.width.set(20);
    fixture.detectChanges();
    expect(box.style.width).toBe('20px');

    // Unbound keys are cleared; listeners stop
    fixture.componentInstance.styles.set({ x: fixture.componentInstance.x });
    fixture.detectChanges();
    expect(box.style.opacity).toBe('');
    expect(box.style.transform).toBe('translateX(50px)');
    fixture.destroy();
  });
});
