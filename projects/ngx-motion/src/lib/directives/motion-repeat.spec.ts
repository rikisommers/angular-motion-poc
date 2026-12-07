import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { MotionOneDirective } from './motion-one.directive';

const wait = (ms: number) => new Promise(r => setTimeout(r, ms));

// Templates can't read the global Infinity, so the docs recommend `repeat: true`
@Component({
  imports: [MotionOneDirective],
  template: `
    <div class="forever" motionone [initial]="{ opacity: 0 }" [animate]="{ opacity: [0, 1] }"
      [transition]="{ duration: 0.05, repeat: true, repeatType: 'mirror' }"></div>
    <div class="twice" motionone [initial]="{ opacity: 0 }" [animate]="{ opacity: [0, 1] }"
      [transition]="{ duration: 0.05, repeat: 2 }"></div>`,
})
class RepeatHost {}

describe('repeat in a template transition', () => {
  it('repeat: true keeps looping; a number stops after that many repeats', async () => {
    const fixture = TestBed.createComponent(RepeatHost);
    document.body.appendChild(fixture.nativeElement);
    fixture.detectChanges();
    const opacity = (s: string) => +getComputedStyle(fixture.nativeElement.querySelector(s)).opacity;
    /** Distinct opacity values over about 100 ms (two runs of 50 ms). */
    const sample = async (s: string) => {
      const seen = new Set<number>();
      for (let i = 0; i < 8; i++) { seen.add(Math.round(opacity(s) * 100)); await wait(12); }
      return seen.size;
    };

    // Long after one run (50 ms) and after three runs (repeat: 2) have ended
    await wait(400);
    expect(await sample('.forever')).toBeGreaterThan(2);
    expect(await sample('.twice')).toBe(1);
    expect(opacity('.twice')).toBe(1);

    fixture.destroy();
  });
});
