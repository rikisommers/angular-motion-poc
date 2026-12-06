import { Component, ChangeDetectionStrategy } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { MotionOneDirective } from '../directives/motion-one.directive';
import { MotionStyleDirective } from '../directives/motion-style.directive';
import { motionSignal } from '../values/motion-signals';
import { MotionAnimationService } from '../services/motion-animation.service';
import { applySvgPath, readSvgPath, withSvgPathContext } from './svg-path.utils';
import { getEasing } from './easing.utils';

const wait = (ms: number) => new Promise(r => setTimeout(r, ms));
const svgEl = (tag: string) => document.createElementNS('http://www.w3.org/2000/svg', tag);

@Component({
  imports: [MotionOneDirective, MotionStyleDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg viewBox="0 0 100 100" width="100" height="100">
      <path class="draw" d="M0 50 L100 50" stroke="black"
        motionone [initial]="{ pathLength: 0, opacity: 0 }" [animate]="{ pathLength: 1, opacity: 1 }" [transition]="{ duration: 0.3, ease: 'linear' }" />
      <circle class="dash" cx="50" cy="50" r="40" stroke="black" fill="none"
        motionone [initial]="{ pathLength: 0.25, pathSpacing: 0.75 }" [animate]="{ pathOffset: 1 }" [transition]="{ duration: 0.3, ease: 'linear' }" />
      <path class="bound" d="M0 20 L100 20" stroke="black" [motionStyle]="{ pathLength: progress }" />
    </svg>`,
})
class DrawHost {
  readonly progress = motionSignal(0.2);
}

describe('SVG line drawing', () => {
  it('writes and reads pathLength, pathSpacing and pathOffset as attributes', () => {
    const path = svgEl('path');
    applySvgPath(path, { pathLength: 0.3 });
    expect(path.getAttribute('pathLength')).toBe('1');
    expect(path.getAttribute('stroke-dasharray')).toBe('0.3 1');
    applySvgPath(path, { pathOffset: 0.5 });
    expect(path.getAttribute('stroke-dasharray')).toBe('0.3 1');
    expect(path.getAttribute('stroke-dashoffset')).toBe('-0.5');
    expect(readSvgPath(path)).toEqual({ pathLength: 0.3, pathOffset: 0.5 });
    applySvgPath(path, { pathLength: null, pathOffset: null });
    expect(path.hasAttribute('stroke-dasharray')).toBeFalse();
  });

  it('holds the dash still when only the offset animates', () => {
    const circle = svgEl('circle');
    applySvgPath(circle, { pathLength: 0.25, pathSpacing: 0.75 });
    expect(withSvgPathContext(circle, { pathOffset: 1 })).toEqual({ pathOffset: [0, 1], pathLength: [0.25, 0.25], pathSpacing: [0.75, 0.75] });
    // Starts from what is drawn, not from the pathLength="1" attribute
    expect(withSvgPathContext(circle, { pathLength: 1 })['pathLength']).toEqual([0.25, 1]);
    expect(withSvgPathContext(document.createElement('div'), { opacity: 1 })).toEqual({ opacity: 1 });
  });

  it('draws from initial to animate, and binds to motion signals', async () => {
    const fixture = TestBed.createComponent(DrawHost);
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;
    const draw = root.querySelector('.draw')!;
    expect(parseFloat(draw.getAttribute('stroke-dasharray')!)).toBeLessThan(0.5);
    const bound = root.querySelector('.bound')!;
    expect(bound.getAttribute('stroke-dasharray')).toBe('0.2 1');
    fixture.componentInstance.progress.set(0.7);
    expect(bound.getAttribute('stroke-dasharray')).toBe('0.7 1');

    for (let t = 0; t < 2000 && readSvgPath(draw).pathLength !== 1; t += 50) await wait(50);
    expect(readSvgPath(draw).pathLength).toBe(1);
    // Initial styles on SVG shapes are attributes, as Motion writes them: an inline style would keep it hidden
    expect(getComputedStyle(draw).opacity).toBe('1');
    const dash = readSvgPath(root.querySelector('.dash')!);
    expect(dash.pathLength).toBeCloseTo(0.25, 5);
    expect(dash.pathSpacing).toBeCloseTo(0.75, 5);
    expect(dash.pathOffset).toBeCloseTo(1, 2);
    fixture.destroy();
  });
});

describe('getEasing', () => {
  it("passes Motion's easing names and functions through", () => {
    const motion = TestBed.inject(MotionAnimationService);
    expect(getEasing('linear', motion)).toBe('linear');
    expect(getEasing('backOut', motion)).toBe('backOut');
    const fn = (t: number) => t * t;
    expect(getEasing(fn, motion)).toBe(fn);
    expect(getEasing('easeInOutCirc', motion)).toBe('circInOut');
    spyOn(console, 'warn');
    expect(getEasing('nonsense', motion)).toBe(motion.easeInOut);
    expect(console.warn).toHaveBeenCalled();
  });
});
