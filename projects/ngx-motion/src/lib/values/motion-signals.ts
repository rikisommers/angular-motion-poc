import {
  DestroyRef, ElementRef, Injector, NgZone, PLATFORM_ID, Signal, afterNextRender, assertInInjectionContext, effect, inject, signal, untracked,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { MotionAnimationService } from '../services/motion-animation.service';
import { scroll as motionScroll, transform as motionTransform } from 'motion';

const BRAND = Symbol('MotionSignal');

/**
 * A value that changes often (every frame while something moves), like
 * Framer Motion's MotionValue, that is also an Angular signal.
 *
 * - Read it in a template (`{{ x() }}`) and that view updates as it changes.
 * - Or bind it with `[motionStyle]`: the directive listens with `on()` and
 *   writes the style directly, so nothing re-renders while it moves.
 */
export interface MotionSignal<T = number> extends Signal<T> {
  /** The current value, without tracking it. */
  get(): T;
  /** Called synchronously on every change, outside change detection. Returns a function that stops listening. */
  on(listener: (value: T) => void): () => void;
  /** How fast it is changing, per second (numbers only; 0 once it settles). */
  getVelocity(): number;
}

export interface WritableMotionSignal<T = number> extends MotionSignal<T> {
  set(value: T): void;
}

/** A spring-driven value: `set()` springs to the new target, `jump()` goes there at once. */
export interface SpringSignal extends MotionSignal<number> {
  set(target: number): void;
  jump(value: number): void;
}

/** Anything these functions accept as an input: a motion signal or any Angular signal. */
export type MotionSource<T = number> = MotionSignal<T> | Signal<T>;

export interface MotionSignalOptions {
  /** For calls outside an injection context (constructor or field initialiser). */
  injector?: Injector;
}

export function isMotionSignal<T = unknown>(value: unknown): value is MotionSignal<T> {
  return typeof value === 'function' && (value as unknown as Record<symbol, unknown>)[BRAND] === true;
}

/** Settled after this long without a change: velocity reads 0. */
const SETTLE_MS = 50;
/** Velocity is measured over at least about a frame. */
const MIN_SPAN_MS = 16;

/**
 * A writable motion signal (Framer Motion's `useMotionValue`).
 *
 *   readonly x = motionSignal(0);
 *   (dragMove)="x.set($event.x)"
 */
export function motionSignal<T = number>(initial: T): WritableMotionSignal<T> {
  const state = signal(initial);
  const listeners = new Set<(value: T) => void>();
  /** Recent numeric samples, for velocity: several sets within one frame must not divide by ~0 ms. */
  let samples: { t: number; v: number }[] = [];
  let lastTime = 0;
  const now = () => (typeof performance !== 'undefined' ? performance.now() : Date.now());

  const read = (() => state()) as WritableMotionSignal<T>;
  Object.defineProperty(read, BRAND, { value: true });
  read.get = () => untracked(state);
  read.on = listener => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  };
  read.getVelocity = () => {
    const t = now();
    if (t - lastTime > SETTLE_MS || samples.length < 2) return 0;
    const last = samples[samples.length - 1];
    // Measure against the newest sample at least a frame older than the last one
    let ref = samples[0];
    for (let i = samples.length - 2; i >= 0; i--) if (last.t - samples[i].t >= MIN_SPAN_MS) { ref = samples[i]; break; }
    const dt = last.t - ref.t;
    return dt >= MIN_SPAN_MS / 2 ? ((last.v - ref.v) / dt) * 1000 : 0;
  };
  read.set = value => {
    const previous = untracked(state);
    if (Object.is(previous, value)) return;
    const t = now();
    if (typeof value === 'number') {
      // A fresh start after a pause: no velocity carried over from before it
      if (t - lastTime > SETTLE_MS) samples = [];
      samples.push({ t, v: value });
      if (samples.length > 8) samples = samples.slice(-8);
    }
    lastTime = t;
    state.set(value);
    for (const listener of [...listeners]) listener(value);
  };
  return read;
}

/**
 * A value derived from others (Framer Motion's `useTransform`).
 *
 *   // Map a range: -200..200 px → 0..1..0 opacity (clamped; colours and units work too)
 *   readonly opacity = mapSignal(x, [-200, 0, 200], [0, 1, 0]);
 *   readonly colour = mapSignal(x, [-200, 200], ['#f43f5e', '#22c55e']);
 *
 *   // Or a function of one or more sources
 *   readonly label = mapSignal(x, v => `${Math.round(v)}px`);
 *   readonly area = mapSignal([w, h], ([w, h]) => w * h);
 *
 * Plain Angular signals are accepted as sources too; they update it on the
 * next change detection, so call it in an injection context for those.
 */
export function mapSignal<O>(source: MotionSource<number>, input: number[], output: O[], options?: MotionSignalOptions & { clamp?: boolean; ease?: unknown }): MotionSignal<O>;
export function mapSignal<I, O>(source: MotionSource<I>, map: (value: I) => O, options?: MotionSignalOptions): MotionSignal<O>;
export function mapSignal<O>(sources: MotionSource<any>[], map: (values: any[]) => O, options?: MotionSignalOptions): MotionSignal<O>;
export function mapSignal(
  source: MotionSource<any> | MotionSource<any>[],
  mapOrInput: ((value: any) => unknown) | number[],
  outputOrOptions?: unknown[] | (MotionSignalOptions & { clamp?: boolean; ease?: unknown }),
  rangeOptions?: MotionSignalOptions & { clamp?: boolean; ease?: unknown },
): MotionSignal<unknown> {
  const sources = Array.isArray(source) ? source : [source];
  let compute: () => unknown;
  let options: MotionSignalOptions | undefined;
  const value = (s: MotionSource<any>) => (isMotionSignal(s) ? s.get() : untracked(s));

  if (typeof mapOrInput === 'function') {
    const map = mapOrInput;
    options = outputOrOptions as MotionSignalOptions | undefined;
    compute = Array.isArray(source) ? () => map(sources.map(value)) : () => map(value(sources[0]));
  } else {
    options = rangeOptions;
    const mapper = motionTransform(mapOrInput, outputOrOptions as unknown[], { clamp: rangeOptions?.clamp ?? true, ease: rangeOptions?.ease as never });
    compute = () => mapper(value(sources[0]));
  }

  const out = motionSignal(compute());
  connect(sources, () => out.set(compute()), options);
  return out;
}

/**
 * A value that follows a target on a spring (Framer Motion's `useSpring`).
 *
 *   // Springs towards whatever it's set to
 *   readonly count = springSignal(0, { stiffness: 120, damping: 20 });
 *   count.set(1200);
 *
 *   // Or follows another value, smoothing it out
 *   readonly smoothX = springSignal(x);
 *
 * Keeps its speed when the target changes mid-way. With reduced motion (and
 * on the server) it goes straight to the target. Call it in an injection
 * context, or pass `injector`.
 */
export function springSignal(
  source: number | MotionSource<number>,
  options: MotionSignalOptions & { stiffness?: number; damping?: number; mass?: number; restDelta?: number; restSpeed?: number } = {},
): SpringSignal {
  const injector = injectorFor(springSignal, options);
  const zone = injector.get(NgZone);
  const browser = isPlatformBrowser(injector.get(PLATFORM_ID)) && typeof requestAnimationFrame !== 'undefined';
  const reduced = browser && injector.get(MotionAnimationService).reducedMotion();
  const { stiffness = 300, damping = 30, mass = 1, restDelta = 0.01, restSpeed = 0.05 } = options;

  const start = typeof source === 'number' ? source : isMotionSignal<number>(source) ? source.get() : untracked(source);
  const value = motionSignal(start);
  // The spring is integrated here, once per frame. A new target only moves the
  // goal: nothing restarts, so a target that changes every frame (a pointer,
  // a drag) is followed smoothly, keeping position and speed.
  let position = start;
  let velocity = 0;
  let target = start;
  let raf = 0;
  let last = 0;

  const stop = () => { if (raf) cancelAnimationFrame(raf); raf = 0; };
  const step = (time: number) => {
    // Long gaps (a background tab) are capped, so it doesn't leap
    let dt = Math.min(time > last ? time - last : 16, 64) / 1000;
    last = time;
    // Small fixed sub-steps keep stiff springs stable
    while (dt > 0) {
      const h = Math.min(dt, 0.004);
      const accel = (-stiffness * (position - target) - damping * velocity) / mass;
      velocity += accel * h;
      position += velocity * h;
      dt -= h;
    }
    if (Math.abs(velocity) < restSpeed && Math.abs(position - target) < restDelta) {
      position = target;
      velocity = 0;
      raf = 0;
    } else {
      raf = requestAnimationFrame(step);
    }
    value.set(position);
  };

  const out = (() => value()) as SpringSignal;
  Object.defineProperty(out, BRAND, { value: true });
  out.get = value.get;
  out.on = value.on;
  out.getVelocity = () => velocity;
  out.jump = v => {
    stop();
    position = target = v;
    velocity = 0;
    value.set(v);
  };
  out.set = next => {
    if (!browser || reduced) return out.jump(next);
    target = next;
    if (raf || (position === target && velocity === 0)) return;
    last = performance.now();
    zone.runOutsideAngular(() => (raf = requestAnimationFrame(step)));
  };

  if (typeof source !== 'number') connect([source], () => out.set(isMotionSignal<number>(source) ? source.get() : untracked(source)), options);
  injector.get(DestroyRef).onDestroy(stop);
  return out;
}

/**
 * How fast another value is changing, per second (Framer Motion's
 * `useVelocity`); back to 0 once it stops. Call it in an injection context,
 * or pass `injector`.
 *
 *   readonly speed = velocitySignal(scrollY);
 *   readonly skew = mapSignal(speed, [-2000, 2000], [-8, 8]);
 */
export function velocitySignal(source: MotionSignal<number>, options: MotionSignalOptions = {}): MotionSignal<number> {
  const injector = injectorFor(velocitySignal, options);
  const zone = injector.get(NgZone);
  const out = motionSignal(0);
  let raf = 0;
  const check = () => {
    raf = 0;
    const v = source.getVelocity();
    out.set(v);
    if (v !== 0) raf = requestAnimationFrame(check);
  };
  const stop = source.on(() => {
    out.set(source.getVelocity());
    // Keep checking each frame, so it falls to 0 when the source stops
    if (!raf && typeof requestAnimationFrame !== 'undefined') zone.runOutsideAngular(() => (raf = requestAnimationFrame(check)));
  });
  injector.get(DestroyRef).onDestroy(() => {
    stop();
    if (raf) cancelAnimationFrame(raf);
  });
  return out;
}

export interface ScrollSignals {
  /** 0 to 1 through the scroll range. */
  progress: MotionSignal<number>;
  /** Scroll position in px. */
  offset: MotionSignal<number>;
  /** Scroll speed in px per second. */
  velocity: MotionSignal<number>;
}

type ElementSource = Element | ElementRef<Element> | (() => Element | ElementRef<Element> | null | undefined) | null | undefined;

/**
 * Scroll position as motion signals (Framer Motion's `useScroll`). The page by
 * default; pass a scrolling `container` and/or a `target` element whose
 * progress through it you want (with `offset`). Element options can be
 * functions, so `viewChild` signals work. Call it in an injection context, or
 * pass `injector`.
 *
 *   readonly scrollY = scrollSignal();
 *   readonly width = mapSignal(this.scrollY.progress, [0, 1], ['0%', '100%']);
 */
export function scrollSignal(
  options: MotionSignalOptions & { container?: ElementSource; target?: ElementSource; offset?: string[]; axis?: 'x' | 'y' } = {},
): ScrollSignals {
  const injector = injectorFor(scrollSignal, options);
  const progress = motionSignal(0);
  const offset = motionSignal(0);
  const velocity = motionSignal(0);
  let cancel: (() => void) | undefined;

  if (isPlatformBrowser(injector.get(PLATFORM_ID))) {
    afterNextRender(() => {
      const resolve = (e: ElementSource): Element | undefined => {
        const v = typeof e === 'function' ? e() : e;
        return v instanceof ElementRef ? v.nativeElement : v ?? undefined;
      };
      const container = resolve(options.container);
      const target = resolve(options.target);
      const axis = options.axis ?? 'y';
      injector.get(NgZone).runOutsideAngular(() => {
        cancel = motionScroll((p: number, info: { x: AxisInfo; y: AxisInfo }) => {
          progress.set(p);
          offset.set(info[axis].current);
          velocity.set(info[axis].velocity);
        }, { container: container as HTMLElement | undefined, target, offset: options.offset as never, axis });
      });
    }, { injector });
  }
  injector.get(DestroyRef).onDestroy(() => cancel?.());
  return { progress, offset, velocity };
}

interface AxisInfo { current: number; velocity: number; }

/** Run `update` whenever any source changes: motion signals directly, Angular signals via an effect. */
function connect(sources: MotionSource<any>[], update: () => void, options?: MotionSignalOptions) {
  const stops = sources.filter(isMotionSignal).map(s => s.on(update));
  const plain = sources.filter(s => !isMotionSignal(s));
  const injector = options?.injector ?? tryInject();
  if (plain.length) {
    if (!injector) throw new Error('ngx-motion: a plain Angular signal source needs an injection context or the `injector` option.');
    effect(() => { for (const s of plain) s(); untracked(update); }, { injector });
  }
  if (stops.length && injector) injector.get(DestroyRef).onDestroy(() => stops.forEach(stop => stop()));
}

function tryInject(): Injector | undefined {
  try { return inject(Injector); } catch { return undefined; }
}

function injectorFor(fn: Function, options: MotionSignalOptions): Injector {
  if (options.injector) return options.injector;
  assertInInjectionContext(fn);
  return inject(Injector);
}
