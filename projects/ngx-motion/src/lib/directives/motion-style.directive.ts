import { Directive, ElementRef, effect, inject, input, isSignal, untracked } from '@angular/core';
import { MotionSignal, isMotionSignal } from '../values/motion-signals';
import { applySvgPath, isSvgPathKey } from '../utils/svg-path.utils';

/** Transform shortcuts, in the order they are applied (as in Framer Motion). */
const TRANSFORMS = ['x', 'y', 'z', 'scale', 'scaleX', 'scaleY', 'rotate', 'rotateX', 'rotateY', 'rotateZ', 'skewX', 'skewY'] as const;
const TRANSFORM_FN: Record<string, string> = { x: 'translateX', y: 'translateY', z: 'translateZ' };
/** Numbers are written as-is for these; other numbers get px. */
const UNITLESS = new Set(['opacity', 'zIndex', 'fontWeight', 'lineHeight', 'flex', 'flexGrow', 'flexShrink', 'order', 'zoom', 'fillOpacity', 'strokeOpacity']);

export type MotionStyleValue = MotionSignal<number | string> | (() => number | string) | number | string | null | undefined;

/**
 * Binds styles to motion signals (Framer Motion's `style={{ x, opacity }}`).
 * Each change is written straight to the element, without change detection,
 * so values that change every frame cost nothing to render.
 *
 *   <div [motionStyle]="{ x: smoothX, rotate: tilt, opacity: fade, backgroundColor: colour }"></div>
 *
 * - Transform shortcuts: x, y, z (px), scale, scaleX, scaleY, rotate,
 *   rotateX/Y/Z, skewX/Y (deg). They are combined into `transform`, so don't
 *   animate the same element's transform another way.
 * - SVG line drawing: pathLength, pathOffset, pathSpacing (0 to 1), e.g.
 *   `{ pathLength: scroll.progress }` draws a line as the page scrolls.
 * - Other styles take camelCase names; numbers get px except unitless ones
 *   (opacity, zIndex, …). CSS custom properties (`'--progress'`) take any value.
 * - Values can be motion signals, plain Angular signals (updated with change
 *   detection) or constants.
 */
@Directive({ selector: '[motionStyle]' })
export class MotionStyleDirective {
  readonly motionStyle = input<Record<string, MotionStyleValue> | null>(null);

  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly transform = new Map<string, number | string>();

  constructor() {
    effect(onCleanup => {
      const styles = this.motionStyle() ?? {};
      const stops: (() => void)[] = [];
      for (const [key, v] of Object.entries(styles)) {
        if (isMotionSignal<number | string>(v)) {
          this.write(key, v.get());
          stops.push(v.on(value => this.write(key, value)));
        } else if (isSignal(v) || typeof v === 'function') {
          // A plain signal: read here, so this effect re-runs when it changes
          const value = (v as () => number | string)();
          untracked(() => this.write(key, value));
        } else {
          this.write(key, v);
        }
      }
      onCleanup(() => {
        stops.forEach(stop => stop());
        // Keys that are no longer bound go back to the stylesheet
        for (const key of Object.keys(styles)) if (!(key in (untracked(this.motionStyle) ?? {}))) this.write(key, null);
      });
    });
  }

  private write(key: string, value: number | string | null | undefined) {
    if (isSvgPathKey(key)) return applySvgPath(this.el, { [key]: value });
    if ((TRANSFORMS as readonly string[]).includes(key)) {
      if (value == null) this.transform.delete(key); else this.transform.set(key, value);
      this.el.style.transform = this.transformString();
      return;
    }
    const css = value == null ? '' : typeof value === 'number' && !UNITLESS.has(key) && !key.startsWith('--') ? `${value}px` : String(value);
    if (key.startsWith('--')) this.el.style.setProperty(key, css);
    else (this.el.style as unknown as Record<string, string>)[key] = css;
  }

  private transformString() {
    let out = '';
    for (const key of TRANSFORMS) {
      const v = this.transform.get(key);
      if (v === undefined) continue;
      const unit = typeof v !== 'number' ? '' : key === 'x' || key === 'y' || key === 'z' ? 'px' : key.startsWith('scale') ? '' : 'deg';
      out += `${TRANSFORM_FN[key] ?? key}(${v}${unit}) `;
    }
    return out.trim();
  }
}
