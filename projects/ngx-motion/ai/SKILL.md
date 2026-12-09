---
name: ngx-motion
description: Write Angular animations with @hilux/ngx-motion, a Framer Motion-style directive library (motionone, *motionIf, *motionKey, motionLayout, motionDrag, motionScroll, injectAnimate). Use when adding or changing enter/exit animations, springs, gestures, drag, layout animations or scroll effects in an Angular 21+ app that depends on @hilux/ngx-motion.
---

# ngx-motion

`@hilux/ngx-motion` brings Framer Motion's declarative API to Angular templates, built on Motion (motion.dev). If you know Framer Motion, most of it carries over: see the mapping at the end.

Full reference: https://rikisommers.github.io/angular-motion-poc/llms-full.txt
Examples: https://rikisommers.github.io/angular-motion-poc/examples

## Setup

```bash
npm install @hilux/ngx-motion motion
```

Angular 21 or 22 and `motion` 12–15. Every feature is a standalone directive or function: import exactly what the template uses.

| In the template or code | Import |
|---|---|
| `motionone` (states, gestures, stagger, variants, in-view) | `MotionOneDirective` |
| `*motionIf` / `*motionPresence` / `*motionKey` | `MotionIfDirective` / `MotionPresenceDirective` / `MotionKeyDirective` |
| `motionLayout`, `motionLayoutId` | `MotionLayoutDirective` (one directive for both) |
| `motionDrag`, `[motionDragHandle]` | `MotionDragDirective`, `MotionDragHandleDirective` |
| `motionPan` | `MotionPanDirective` |
| `[(motionReorderGroup)]`, `[motionReorderItem]` | `MotionReorderGroupDirective`, `MotionReorderItemDirective` |
| `[motionScroll]` | `MotionScrollDirective` (and `SCROLL_THROUGH`) |
| `motionMagnetic`, `motionTilt`, `motionFollowPointer` | `MotionMagneticDirective`, `MotionTiltDirective`, `MotionFollowPointerDirective` |
| `[motionStyle]` | `MotionStyleDirective` |
| `motionSignal`, `mapSignal`, `springSignal`, `velocitySignal`, `scrollSignal` | functions of the same name |
| `injectAnimate()`, `stagger()` | functions of the same name |
| `provideMotionConfig()` | function, in `app.config.ts` providers |

All from `'@hilux/ngx-motion'`.

## Core: `motionone`

```html
<div motionone
  [initial]="{ opacity: 0, y: 20 }"
  [animate]="{ opacity: 1, y: 0 }"
  [transition]="{ type: 'spring', stiffness: 300, damping: 20 }">
</div>
```

- States are plain objects. Use the shortcuts `x`, `y`, `z`, `scale`, `scaleX`, `scaleY`, `rotate`, `rotateX/Y/Z`, `skewX/Y`, never a `transform` string. Numbers mean px (or deg for rotation); other CSS properties use camelCase.
- Durations and delays are in **seconds** (`duration: 0.3`), not milliseconds.
- `transition`: `duration`, `delay`, `ease` (`'easeOut'`, `'backOut'`, `[0.4, 0, 0.2, 1]`…), `type: 'spring'` with `stiffness` and `damping`, `repeat: true` (forever) or a count, with `repeatType: 'loop' | 'reverse' | 'mirror'`. Templates can't see the global `Infinity`, so use `true` there; in TypeScript `Infinity` works too. Per property: `{ opacity: { duration: 0.2 }, x: { type: 'spring' } }`. A state can carry its own: `[exit]="{ opacity: 0, transition: { duration: 0.2 } }"`.
- Keyframes: `{ x: [0, 20, 0] }`.
- A variant name is a plain string, so it needs no brackets: `initial="hidden"`, `whileHover="hover"`. Objects need brackets: `[initial]="{ … }"`.
- `(animationComplete)` fires when an animation finishes.

### Gestures

```html
<button motionone [whileHover]="{ scale: 1.05 }" [whileTap]="{ scale: 0.95 }" [whileFocus]="{ scale: 1.02 }"
  [transition]="{ type: 'spring', stiffness: 400, damping: 17 }">Save</button>
```

They spring back when the gesture ends. Priority: drag > tap > focus > hover.

### Variants and orchestration

```html
<ul motionone [variants]="list" initial="hidden" animate="visible">
  @for (item of items(); track item.id) {
    <li motionone [variants]="row">{{ item.name }}</li>
  }
</ul>
```

```ts
list = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.06, delayChildren: 0.1 } } };
row = { hidden: { opacity: 0, x: -12 }, visible: { opacity: 1, x: 0 } };
```

- Children inherit the parent's variant names, so they need only `[variants]`.
- Stagger without variants: `[staggerChildren]="0.08"` on a `motionone` parent that has its own `[initial]` and `[animate]` (empty objects are fine).
- Gesture variants pass down: `whileHover="hover"` on a parent animates every `motionone` child that has a `hover` variant (give children `initial="rest"` plus a `rest` variant).

### In view

`runInView="once"` plays `animate` when the element scrolls into view; `"always"` replays it each time. `[whileInView]="{ … }"` applies a state while visible.

## Exit animations

Angular's `@if` and `@for` remove elements at once, so an `[exit]` alone never plays. Wrap what leaves in a structural directive:

```html
<div *motionIf="open()">
  <div motionone [initial]="{ opacity: 0, scale: 0.9 }" [animate]="{ opacity: 1, scale: 1 }"
    [exit]="{ opacity: 0, scale: 0.9 }"></div>
</div>
```

- `*motionIf` waits for every `[exit]` in its content (on the element itself or inside it), then removes it. Shown again mid-exit, it animates back in. `*motionPresence` is the same directive under the Framer name.
- Swap content when a value changes with `*motionKey`; the key is available with `let`:

```html
<div class="stage" style="display: grid">
  <div *motionKey="step(); mode: 'wait'; let s" style="grid-area: 1 / 1"
    motionone [initial]="{ opacity: 0, x: 40 }" [animate]="{ opacity: 1, x: 0 }" [exit]="{ opacity: 0, x: -40 }">
    {{ steps[s].title }}
  </div>
</div>
```

- Modes: `'sync'` (default; exit and enter overlap, so stack them, e.g. in one grid cell), `'wait'` (enter after exit), `'popLayout'` (the leaving element is absolutely positioned where it was, so what follows moves up at once; **its parent needs `position: relative`**). `*motionIf` takes `mode: 'popLayout'` too, for lists where any item can leave:

```html
<div style="position: relative">
  @for (n of notes(); track n.id) {
    <div *motionIf="!gone().has(n.id); mode: 'popLayout'" motionLayout>
      <div motionone [exit]="{ opacity: 0, x: 80 }">{{ n.title }}</div>
    </div>
  }
</div>
```

## Layout animations

```html
@for (item of items(); track item.id) {
  <li motionLayout>{{ item.name }}</li>
}
```

- `motionLayout` animates any layout change (reorder, filter, flex to grid, a class toggle) from where the element was to where it is now. `motionLayout="position"` moves without resizing, so text never stretches. Inner content marked `motionLayoutCorrect` keeps its size while the box scales.
- `motionLayoutId="pill"`: a shared element. A new element with the same id starts from the old one's place and size (tab underlines, thumbnail to lightbox).
- There is no `LayoutGroup`: every layout element is measured after each render.

## Drag, pan, reorder

```html
<div motionDrag dragConstraints="parent" motionone [whileDrag]="{ scale: 1.1 }"></div>
<div class="track" motionDrag="x" [dragSnap]="{ x: [0, -320, -640] }" #c="motionDrag"></div>
<button (click)="c.moveTo(-320)">Next</button>

<div class="window" motionDrag #win="motionDrag">
  <header [motionDragHandle]="win">Title bar</header>
</div>

<div motionPan="x" (swipe)="$event.direction === 'left' ? next() : prev()"></div>

<ul [(motionReorderGroup)]="tasks">
  @for (t of tasks(); track t) { <li [motionReorderItem]="t" tabindex="0">{{ t }}</li> }
</ul>
```

- `motionDrag` inputs: axis (`'x'`, `'y'` or empty), `dragConstraints` (`'parent'`, an element or `{ top, right, bottom, left }`), `dragElastic`, `dragMomentum`, `dragSnap`, `dragTransition`, `[dragListener]="false"` with `win.start($event)` to start from elsewhere. Outputs `dragStart`, `dragMove`, `dragEnd`; signals `x()`, `y()`, `dragging()`.
- `whileDrag` needs `motionone` on the same element as `motionDrag`.
- `motionReorderGroup` binds a **signal** two-way; `(reorderEnd)` fires after each move.

## Scroll and pointer

```html
<div class="progress" [motionScroll]="{ scaleX: [0, 1] }" scrollTarget="container"></div>
<img [motionScroll]="{ y: [0, -120], opacity: [1, 0] }">
<button motionMagnetic>Magnetic</button>
<article [motionTilt]="12">Tilt card</article>
```

## Values that change every frame

```ts
readonly drag = motionSignal(0);
readonly x = springSignal(this.drag, { stiffness: 500, damping: 40 });
readonly bg = mapSignal(this.x, [-100, 0, 100], ['#f87171', '#444', '#86efac']);
```

```html
<div motionPan="x" (pan)="drag.set($event.offset.x)" (panEnd)="drag.set(0)" [motionStyle]="{ x: x, backgroundColor: bg }"></div>
```

Pass the signal itself to `[motionStyle]` (`x`, not `x()`): it writes to the element without change detection. Create `springSignal`, `velocitySignal` and `scrollSignal` in a field or the constructor.

## From code

```ts
private readonly animate = injectAnimate();

async celebrate() {
  await this.animate([
    ['.badge', { scale: [1, 1.2, 1] }, { duration: 0.4 }],
    ['.badge path', { pathLength: [0, 1] }, { duration: 0.3, at: '-0.1' }],
  ]);
  this.animate('li', { opacity: [0, 1], y: [8, 0] }, { delay: stagger(0.04) });
}
```

Selectors are scoped to the component's own element. Everything stops when the component is destroyed. Use this instead of `setTimeout`, `ngAfterViewInit` DOM code or calling Motion's `animate` directly.

## Rules

1. Don't give an element animated with `x`/`y`/`scale`/`rotate`, `motionLayout` or `motionDrag` a CSS `transform` of its own: the library owns `transform`. Wrap the element instead.
2. Don't mix `@angular/animations` triggers or `animate.enter`/`animate.leave` with `motionone` on the same element.
3. Track `@for` items by identity (`track item.id`), not `$index`, so layout and reorder animations follow the right element.
4. Reduced motion is handled: movement jumps to its end, fades still play. Don't add your own `prefers-reduced-motion` checks; change it app-wide with `provideMotionConfig({ reducedMotion: 'user' | 'always' | 'never' })`.
5. Animations run outside change detection and do nothing on the server. Don't wrap them in `NgZone` or `isPlatformBrowser`.
6. Plain CSS is the better choice for simple colour or opacity transitions on hover and focus. Use ngx-motion for springs, gestures, exits, layout, drag and scroll.

## Framer Motion → ngx-motion

| Framer Motion | ngx-motion |
|---|---|
| `<motion.div initial animate exit>` | `<div motionone [initial] [animate] [exit]>` |
| `whileHover` / `whileTap` / `whileFocus` / `whileDrag` / `whileInView` | same names as inputs |
| `viewport={{ once: true }}` | `runInView="once"` |
| `<AnimatePresence>` | `*motionIf` / `*motionPresence` |
| `<AnimatePresence mode="wait">` + `key` | `*motionKey="value; mode: 'wait'"` |
| `layout` / `layoutId` | `motionLayout` / `motionLayoutId` |
| `drag`, `dragConstraints`, `useDragControls` | `motionDrag`, `dragConstraints`, `[motionDragHandle]` / `start($event)` |
| `onPan`, `whilePan` | `motionPan` `(pan)`, `[whilePan]` |
| `Reorder.Group` / `Reorder.Item` | `[(motionReorderGroup)]` / `[motionReorderItem]` |
| `useScroll` + `useTransform` | `[motionScroll]`, or `scrollSignal` + `mapSignal` |
| `useMotionValue`, `useSpring`, `useVelocity` | `motionSignal`, `springSignal`, `velocitySignal` |
| `style={{ x }}` | `[motionStyle]="{ x: x }"` |
| `useAnimate` | `injectAnimate()` |
| `<MotionConfig reducedMotion>` | `provideMotionConfig({ reducedMotion })` |
