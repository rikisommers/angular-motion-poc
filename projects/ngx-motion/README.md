# ngx-motion: Framer Motion-style animations for Angular

[![npm](https://img.shields.io/npm/v/@hilux/ngx-motion.svg)](https://www.npmjs.com/package/@hilux/ngx-motion)
[![license](https://img.shields.io/npm/l/@hilux/ngx-motion.svg)](LICENSE)
![Angular 21+](https://img.shields.io/badge/Angular-21%2B-dd0031)

**@hilux/ngx-motion** is an Angular animation library that brings a Framer Motion-style declarative API to Angular templates. Add `motionone` to any element and describe its `initial`, `animate` and `exit` states. You also get spring physics, hover/tap/focus gestures, staggered children, scroll-triggered (in-view) animation and exit animations. It's built on [Motion](https://motion.dev) (motion.dev), so animations run on the Web Animations API where possible.

**[Live demo and examples →](https://rikisommers.github.io/angular-motion-poc/examples)** · **[Try it on StackBlitz →](https://stackblitz.com/github/rikisommers/angular-motion-poc/tree/main/starter?file=src%2Fapp%2Fapp.ts)** · **[Docs →](https://rikisommers.github.io/angular-motion-poc/docs)** · **[npm →](https://www.npmjs.com/package/@hilux/ngx-motion)**

[![ngx-motion demos: an infinite canvas, a drag-and-drop board, swipe cards and a layout shuffle](https://raw.githubusercontent.com/rikisommers/angular-motion-poc/main/.github/assets/demo.gif)](https://rikisommers.github.io/angular-motion-poc/examples)

## Quick start

No install needed to try it: the [StackBlitz starter](https://stackblitz.com/github/rikisommers/angular-motion-poc/tree/main/starter?file=src%2Fapp%2Fapp.ts) is a small Angular app with hover, exit, drag and layout animations to edit in the browser.

```bash
npm install @hilux/ngx-motion motion
```

```typescript
import { Component } from '@angular/core';
import { MotionOneDirective } from '@hilux/ngx-motion';

@Component({
  selector: 'app-card',
  imports: [MotionOneDirective],
  template: `
    <div motionone
      [initial]="{ opacity: 0, y: 40 }"
      [animate]="{ opacity: 1, y: 0 }"
      [whileHover]="{ scale: 1.05 }"
      [transition]="{ type: 'spring', stiffness: 300, damping: 20 }">
      Hello
    </div>
  `
})
export class CardComponent {}
```

## Using with AI coding assistants

AI assistants don't know ngx-motion yet, so they guess its API. The package ships a short guide for them at `node_modules/@hilux/ngx-motion/ai/SKILL.md`: what to import, the main patterns, the mistakes to avoid and the Framer Motion mapping. Every example in it compiles.

- **Any agent that reads `AGENTS.md`** (Codex, Copilot, Cursor, Gemini CLI and others): add a line to it. Pointing at the package keeps the guide up to date as you upgrade.

  ```markdown
  For animations, use @hilux/ngx-motion and follow node_modules/@hilux/ngx-motion/ai/SKILL.md.
  ```

- **Claude Code:** install it as a skill, which loads when a task involves animation.

  ```bash
  mkdir -p .claude/skills/ngx-motion && cp node_modules/@hilux/ngx-motion/ai/SKILL.md .claude/skills/ngx-motion/
  ```

- **Cursor:** `cp node_modules/@hilux/ngx-motion/ai/SKILL.md .cursor/rules/ngx-motion.mdc`
- **Chat assistants:** paste or link the [full reference as one markdown file](https://rikisommers.github.io/angular-motion-poc/llms-full.txt) or the [guide](https://rikisommers.github.io/angular-motion-poc/ai/SKILL.md). The site also has an [`llms.txt`](https://rikisommers.github.io/angular-motion-poc/llms.txt).

## Requirements

| Package | Version |
|---------|---------|
| Angular (`@angular/core`, `@angular/common`) | 21 or 22 (for Angular 19, use `@hilux/ngx-motion@1`) |
| `motion` | 12, 13, 14 or 15 |
| Node.js | What your Angular version needs (Angular 22: 22.22+ or 24.15+) |

## Features

- **Declarative states:** `initial`, `animate` and `exit`, written as plain objects in the template.
- **Spring physics:** `transition: { type: 'spring', stiffness, damping }`.
- **Gestures:** `whileHover`, `whileTap`, `whileFocus` and `whileDrag` animate in and spring back out.
- **Stagger orchestration:** `staggerChildren`, `delayChildren` and `staggerDirection`. Nested parents orchestrate their own children.
- **Scroll / in-view:** `runInView="once"` or `"always"`, and `whileInView`.
- **Scroll-linked values:** `[motionScroll]` maps scroll progress to styles (parallax, progress bars, pinned sections) and exposes `progress()` and `velocity()` signals.
- **Pointer motion:** `motionMagnetic`, `motionTilt` and `motionFollowPointer` for magnetic buttons, 3D tilt cards and cursor followers, on springs.
- **Drag:** `motionDrag` with constraints, elastic edges, momentum and snap points (carousels, sliders, card stacks).
- **Pan and swipe:** `motionPan` reports pointer movement and swipe directions, with `whilePan` styles.
- **Reorder:** `motionReorderGroup` and `motionReorderItem` for drag-to-reorder lists, with keyboard support.
- **Motion values:** `motionSignal`, `mapSignal`, `springSignal`, `velocitySignal` and `scrollSignal`: values that change every frame, as Angular signals, bound to styles with `[motionStyle]` without change detection.
- **Animate from code:** `injectAnimate()` runs animations, staggers and sequences from TypeScript, scoped to the component and stopped when it's destroyed.
- **SVG line drawing:** `pathLength`, `pathOffset` and `pathSpacing` on any SVG shape, with every trigger (enter, hover, in view, scroll, `[motionStyle]`).
- **Layout animations:** `motionLayout` glides elements to their new place and size after any layout change, and `motionLayoutId` makes shared-element transitions.
- **Exit animations:** `*motionIf` and `*motionPresence` keep elements in the DOM until their exit animation finishes. If shown again mid-exit, they animate back in.
- **Presence modes:** `*motionKey` swaps content when a key changes, with `mode: 'wait'`, `'sync'` or `'popLayout'` (the leaving element is taken out of the layout so the rest glide up at once).
- **Variants:** named, reusable animation states.
- **Timelines:** sequence several steps on one element.
- **Transform shortcuts:** `x`, `y`, `scale`, `rotate` and `skew`, instead of transform strings.
- **Repeat:** `repeat: true` (forever) or a count, with `loop`, `reverse` or `mirror`.
- **Per-property transitions:** different timing for each property.
- **Reduced motion:** with `prefers-reduced-motion`, movement jumps to its end while fades still play. Change it with `provideMotionConfig`.
- **Performance:** animations, timers and listeners run outside Angular's change detection, and gesture listeners are only attached when used.
- **SSR-safe:** animation code only runs in the browser.
- **Typed:** full TypeScript types for states, transitions and variants.

## Basic Usage

Import the directive in your component:

```typescript
import { MotionOneDirective } from '@hilux/ngx-motion';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MotionOneDirective],
  template: `
    <div
      motionone
      [initial]="{ opacity: 0, y: 50 }"
      [animate]="{ opacity: 1, y: 0 }"
      [transition]="{ duration: 0.5, ease: 'easeOut' }"
    >
      Animated content
    </div>
  `
})
export class ExampleComponent {}
```

## Animation Examples

### Hover Animations
```html
<button
  motionone
  [initial]="{ scale: 1 }"
  [whileHover]="{ scale: 1.05 }"
  [whileTap]="{ scale: 0.95 }"
  [transition]="{ type: 'spring', stiffness: 400, damping: 17 }"
>
  Hover me!
</button>
```

### Stagger Children
```html
<div
  motionone
  [initial]="{ opacity: 0 }"
  [animate]="{ opacity: 1 }"
  [transition]="{ staggerChildren: 0.1, delayChildren: 0.3 }"
>
  <div motionone [initial]="{ x: -50, opacity: 0 }" [animate]="{ x: 0, opacity: 1 }">Item 1</div>
  <div motionone [initial]="{ x: -50, opacity: 0 }" [animate]="{ x: 0, opacity: 1 }">Item 2</div>
  <div motionone [initial]="{ x: -50, opacity: 0 }" [animate]="{ x: 0, opacity: 1 }">Item 3</div>
</div>
```

### Variants
```typescript
@Component({
  template: `
    <div
      motionone
      [variants]="containerVariants"
      [initial]="'hidden'"
      [animate]="'visible'"
    >
      <div motionone [variants]="itemVariants">Item 1</div>
      <div motionone [variants]="itemVariants">Item 2</div>
    </div>
  `
})
export class VariantsExample {
  containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  itemVariants = {
    hidden: { x: -20, opacity: 0 },
    visible: { x: 0, opacity: 1 }
  };
}
```

### Gesture Variants
Give `whileHover`, `whileTap` or `whileFocus` a variant name instead of styles, and it passes down: while the parent is hovered, every motion child with a variant of that name animates to it (as in Framer Motion). One hover, many parts:

```html
<a motionone whileHover="hover" whileTap="press"
   [variants]="{ hover: { y: -4, transition: { staggerChildren: 0.04 } }, press: { scale: 0.97 } }">
  <div motionone initial="rest" [variants]="{ rest: { rotate: 0 }, hover: { rotate: -15, scale: 1.1 } }">★</div>
  <span motionone initial="rest" [variants]="{ rest: { scaleX: 0 }, hover: { scaleX: 1 } }"></span>
  <span motionone initial="rest" [variants]="{ rest: { x: 0 }, hover: { x: 6 } }">→</span>
</a>
```

- Children without that variant are left alone; grandchildren get it through their own parent.
- The parent's variant transition can stagger them: `staggerChildren`, `delayChildren`, `staggerDirection`.
- When the gesture ends, everything returns to its `animate` state, else its `initial` one. Values only a gesture sets return to neutral (`x: 0`, `scale: 1`…) or to what they were before.
- Gestures layer: tap over focus over hover. Release a press while still hovering and it goes back to the hover state.

### Conditional Animation with motionIf
```html
<button (click)="isVisible = !isVisible">Toggle</button>

<div *motionIf="isVisible">
  <div
    motionone
    [initial]="{ scale: 0, opacity: 0 }"
    [animate]="{ scale: 1, opacity: 1 }"
    [exit]="{ scale: 0, opacity: 0 }"
    [transition]="{ duration: 0.3 }"
  >
    This will animate in and out!
  </div>
</div>
```


### Timeline Animations
```typescript
@Component({
  template: `
    <div
      motionone
      [timeline]="complexTimeline"
      [animate]="{ opacity: 1 }"
    >
      Complex sequenced animation
    </div>
  `
})
export class TimelineExample {
  complexTimeline = [
    { prop: 'x', to: 100, duration: 1, atTime: 0 },
    { prop: 'rotate', to: 180, duration: 0.5, atTime: 0.5 },
    { prop: 'scale', to: 1.2, duration: 0.3, atTime: 1.2 }
  ];
}
```

### Scroll-Linked Values
`motionScroll` spreads style keyframes across a scroll range, like Framer Motion's `useScroll` + `useTransform`. The keyframes run as a scroll-driven animation (the browser's ScrollTimeline where available), so scrolling never triggers change detection.

```typescript
import { MotionScrollDirective, SCROLL_THROUGH } from '@hilux/ngx-motion';

@Component({
  imports: [MotionScrollDirective],
  template: `
    <!-- Page progress bar -->
    <div class="bar" [motionScroll]="{ scaleX: [0, 1] }" scrollTarget="container"></div>

    <!-- Parallax: rises 120px and fades while it crosses the viewport -->
    <img src="hero.png" [motionScroll]="{ y: [0, -120], opacity: [1, 0] }">

    <!-- Pinned section: read progress as a signal -->
    <section motionScroll #story="motionScroll" [scrollOffset]="through" style="height: 300vh">
      <div style="position: sticky; top: 0">{{ story.progress() | percent }}</div>
    </section>
  `
})
export class ScrollExample {
  through = SCROLL_THROUGH; // ['start start', 'end end']
}
```

| Input | Default | |
|---|---|---|
| `motionScroll` | none | Keyframes per style, e.g. `{ y: [0, -100] }`. Leave empty to only track progress. |
| `scrollTarget` | `'self'` | Element to track, or `'container'` for the whole scroll container. |
| `scrollContainer` | `'auto'` | Nearest scrollable ancestor, `'page'`, or an element. A scrolling ancestor must be positioned (`position: relative`). |
| `scrollOffset` | `['start end', 'end start']` | Start and end of the range, in Motion's offset syntax. |
| `scrollAxis` | `'y'` | `'x'` for horizontal scrollers. |
| `scrollTransition` | none | Extra options for the keyframes, e.g. `{ times: [0, 0.3, 1] }` or `{ ease: 'easeOut' }`. |
| `respectReducedMotion` | `true` | With reduced motion the keyframes are not applied. Progress is still tracked. |

`progress()` (0 to 1) and `velocity()` (px/s) are signals on the directive (`exportAs: 'motionScroll'`). Reading them in a template re-renders that view as you scroll, so keep those reads small.

### Pointer Motion
Springs that react to the pointer. Each moves the element with `x` / `y` / `rotate`, so it composes with `whileHover` and `whileTap`. Touch input is ignored, and with `prefers-reduced-motion` they stay still.

```html
<!-- Leans toward the pointer (0 to 1; default 0.3), springs back when it leaves -->
<button motionMagnetic>Get started</button>

<!-- Tilts in 3D toward the pointer (max degrees; default 10) -->
<article class="card" [motionTilt]="12">…</article>

<!-- Follows the pointer around its parent; scales in on enter, out on leave -->
<section style="position: relative">
  <div class="glow" motionFollowPointer></div>
</section>
```

`motionTilt` also sets `--motion-pointer-x` / `--motion-pointer-y` (0% to 100%) on the element, for a glare in CSS:

```css
.card::after { background: radial-gradient(circle at var(--motion-pointer-x) var(--motion-pointer-y), #fff3, transparent 50%); }
```

| Directive | Inputs |
|---|---|
| `motionMagnetic` | strength (0 to 1), `magneticRadius` (px of extra reach, 24), `magneticTransition` |
| `motionTilt` | max degrees, `tiltScale` (1.02), `tiltPerspective` (900), `tiltTransition` |
| `motionFollowPointer` | `'parent'` (default), `'window'` or an element; `followTransition`; `followHide` (true) |

Each exposes signals: `active()` (magnetic, follow) and `hovering()` (tilt).

### Drag
`motionDrag` makes an element draggable, like Framer Motion's `drag` prop.

```html
<!-- Free drag -->
<div motionDrag>Drag me</div>

<!-- A track that can't be dragged past the edges of its window -->
<div class="window"><div class="track" motionDrag="x" dragConstraints="parent">…</div></div>

<!-- A carousel that snaps to slides; buttons call moveTo() -->
<div class="track" motionDrag="x" [dragSnap]="{ x: [0, -320, -640] }" #drag="motionDrag" (dragEnd)="onEnd($event)">…</div>
<button (click)="drag.moveTo(-320)">Next</button>
```

| Input | Default | What it does |
|---|---|---|
| `motionDrag` | both | Axis: `'x'`, `'y'` or both |
| `dragConstraints` | none | `'parent'`, an element, or `{ top, right, bottom, left }` px from the resting position |
| `dragElastic` | 0.35 | How far it stretches past the constraints (0 to 1) |
| `dragMomentum` | true | Glide on after release in the direction it was thrown |
| `dragSnap` | none | `{ x: [...], y: [...] }`: settle on the point nearest where it was heading |
| `dragTransition` | spring | Spring for settling and `moveTo()` |
| `dragThreshold` | 3 | Pixels to move before a drag starts, so clicks inside still work |
| `dragListener` | auto | Whether pressing the element itself starts a drag: yes, unless it has a `motionDragHandle` |

Outputs: `dragStart`, `dragMove` and `dragEnd`, each with `{ x, y, offset, velocity }`. Signals: `x()`, `y()`, `dragging()`. Methods: `moveTo(x, y?)`, `start(event)`.

**Drag handles.** To drag only by a title bar or a grip, give that element `[motionDragHandle]`. The element itself then stops starting drags, so text and inputs inside work normally. For a handle somewhere else on the page, call `start(event)` from its `pointerdown` (and give it `touch-action: none`), like Framer Motion's `dragControls`:

```html
<div class="window" motionDrag dragConstraints="parent" #win="motionDrag">
  <header [motionDragHandle]="win">notes.txt</header>
  <p>Text here can be selected.</p>
</div>

<!-- A bottom sheet dragged from a grip outside it -->
<div class="sheet" motionDrag="y" [dragListener]="false" #sheet="motionDrag">…</div>
<button class="grip" style="touch-action: none" (pointerdown)="sheet.start($event)"></button>
```

Add `motionone` to the same element for `whileDrag`: styles while it's dragged, sprung back when it's let go. A variant name passes down to children, as with the other gestures. Drag owns `x` and `y`, so they're left out of `whileDrag`, and ending a gesture never pulls the element back from where it was dropped.

```html
<div motionDrag motionone [whileDrag]="{ scale: 1.1, rotate: -4, boxShadow: '0 16px 32px rgba(0,0,0,.4)' }">…</div>

<!-- Every card on the track shrinks while the track is dragged -->
<div class="track" motionDrag="x" motionone whileDrag="grab">
  <div class="card" motionone [variants]="{ grab: { scale: 0.92 } }">…</div>
</div>
```

The click that ends a drag is swallowed, so links inside a draggable don't open by accident. It sets `touch-action` for the axis (dragging along x still lets the page scroll vertically on touch screens). Don't give the dragged element a CSS transform of its own; wrap it instead.

### Pan and Swipe
`motionPan` reports pointer movement without moving the element, like Framer Motion's `onPan` and `whilePan`. Use it to drive your own effects, or for swipe gestures.

```html
<!-- Pan: offset, delta, velocity and point -->
<div motionPan [whilePan]="{ scale: 0.97 }" (pan)="offset.set($event.offset)" (panEnd)="offset.set({ x: 0, y: 0 })">…</div>

<!-- Swipe: fires on release with 'left' | 'right' | 'up' | 'down' -->
<div motionPan="x" (swipe)="$event.direction === 'left' ? next() : prev()">…</div>
```

| Input | Default | What it does |
|---|---|---|
| `motionPan` | both | Axis: `'x'`, `'y'` or both. One axis lets the other scroll on touch screens |
| `whilePan` | none | Styles while panning. On release, transforms return to neutral and other styles to what they were |
| `panThreshold` | 3 | Pixels to move before a pan starts, so clicks inside still work |
| `swipeDistance` | 50 | A pan this long along its main axis is a swipe |
| `swipeVelocity` | 500 | A flick this fast (px/s) is a swipe, even if short |

Outputs: `panStart`, `pan`, `panEnd` (each `{ point, delta, offset, velocity }`) and `swipe` (the same plus `direction`). Signal: `panning()`. The element gets the `motion-panning` class while panning.

### Reorder
Drag-to-reorder lists, like Framer Motion's `Reorder.Group` and `Reorder.Item`. The order is two-way bound, so your array updates as you drag, and the other items glide into their new places.

```html
<ul [(motionReorderGroup)]="tasks" (reorderEnd)="save($event)">
  @for (task of tasks(); track task) {
    <li [motionReorderItem]="task" tabindex="0">{{ task }}</li>
  }
</ul>

<!-- Horizontal -->
<div [(motionReorderGroup)]="colors" reorderAxis="x">…</div>
```

- `motionReorderGroup`: the values in order (a signal, bound with `[( )]`), `reorderAxis` (`'y'` by default), `reorderTransition` (the spring the others move on) and `reorderEnd` (the order after a drag or key move).
- `motionReorderItem`: the item's value. It drags along the group's axis and springs into its slot on release. It accepts `dragTransition` and `dragDisabled`, and emits `dragStart`, `dragMove` and `dragEnd`.
- Keyboard: on a focused item (give it `tabindex="0"`), Alt + arrow keys move it one place.
- Track items by identity in `@for` (not `$index`) so elements move with their values. Items can be different sizes.

### Motion Values
Values that change every frame, like Framer Motion's `useMotionValue`, `useTransform`, `useSpring`, `useVelocity` and `useScroll`, as Angular signals. Read one in a template like any signal, or bind it with `[motionStyle]`: the directive writes each change straight to the element, so nothing re-renders while it moves.

```typescript
import { MotionStyleDirective, mapSignal, motionSignal, scrollSignal, springSignal, velocitySignal } from '@hilux/ngx-motion';

@Component({
  imports: [MotionStyleDirective, MotionPanDirective],
  template: `
    <div motionPan="x" (pan)="drag.set($event.offset.x)" (panEnd)="drag.set(0)"
         [motionStyle]="{ x: x, backgroundColor: colour }">{{ label() }}</div>
    <div class="bar" [motionStyle]="{ scaleX: scroll.progress, skewY: skew }"></div>
  `,
})
export class Example {
  readonly drag = motionSignal(0);                                    // useMotionValue
  readonly x = springSignal(this.drag, { stiffness: 500, damping: 40 }); // useSpring: follows drag
  readonly colour = mapSignal(this.x, [-140, 0, 140], ['#f87171', '#3a3a3a', '#86efac']); // useTransform
  readonly label = mapSignal(this.x, v => `${Math.round(v)}px`);
  readonly scroll = scrollSignal();                                   // useScroll: progress, offset, velocity
  readonly skew = mapSignal(velocitySignal(this.scroll.offset), [-3000, 3000], [-10, 10]); // useVelocity
}
```

| Function | What it gives you |
|---|---|
| `motionSignal(initial)` | A writable value: `x()` (tracked), `x.get()` (untracked), `x.set(v)`, `x.on(fn)` (every change, outside change detection), `x.getVelocity()` |
| `mapSignal(source, [in], [out], { clamp, ease })` | Maps a range to another: numbers, colours, or strings with units. Clamped by default |
| `mapSignal(source, fn)` / `mapSignal([a, b], fn)` | Any function of one or more values |
| `springSignal(target \| source, { stiffness, damping, mass })` | Springs to `set()` targets, or follows a source; keeps its speed when the target changes. `jump(v)` skips the spring |
| `velocitySignal(source)` | Speed per second; back to 0 when the source stops |
| `scrollSignal({ container, target, offset, axis })` | `progress` (0 to 1), `offset` (px) and `velocity` for the page or an element; `container` and `target` can be `viewChild` signals |

- Sources can be motion signals or any Angular signal (those update with change detection).
- `springSignal`, `velocitySignal` and `scrollSignal` must be created in an injection context (a field or the constructor), or given `{ injector }`. They clean up when it's destroyed.
- `[motionStyle]`: transform shortcuts `x`, `y`, `z` (px), `scale`, `scaleX`, `scaleY`, `rotate`, `rotateX/Y/Z`, `skewX/Y` (deg) are combined into `transform`, so don't animate the same element's transform another way. Other styles use camelCase names; numbers get px except unitless ones such as `opacity`. CSS custom properties (`'--progress'`) take any value.
- With reduced motion, and on the server, springs go straight to their target.

### SVG Line Drawing
Like Framer Motion's `pathLength`. Animate how much of a line is drawn, from 0 to 1, on any SVG shape: `path`, `circle`, `rect`, `line`, `polyline`, `polygon`, `ellipse`. It works with every trigger.

A simple hover draw is fine in plain CSS: give the shape `pathLength="1"`, set `stroke-dasharray: 1; stroke-dashoffset: 1` and transition `stroke-dashoffset`. Use ngx-motion when a line should draw when it scrolls into view, one part after another, as the page scrolls (in every browser), on exit, follow a value on a spring, or spring and loop on hover and settle smoothly when the pointer leaves (a CSS loop snaps back).

```html
<!-- Draws when scrolled into view, one part after another -->
<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="6"
  motionone runInView="once" [staggerChildren]="0.12" [initial]="{}" [animate]="{}">
  <circle cx="50" cy="50" r="42"
    motionone [initial]="{ pathLength: 0 }" [animate]="{ pathLength: 1 }" />
  <path d="M30 52 L45 66 L72 36"
    motionone [initial]="{ pathLength: 0 }" [animate]="{ pathLength: 1 }" />
</svg>

<!-- Draws as the page scrolls -->
<path d="…" [motionScroll]="{ pathLength: [0, 1] }" />

<!-- On hover: draws in and runs off the end, round and round; on leave it finishes forward -->
<path d="…" motionone
  [initial]="{ pathLength: 0, pathOffset: 1 }"
  [whileHover]="{ pathLength: [0, 1, 0], pathOffset: [0, 0, 1], transition: { duration: 1.6, repeat: true } }" />

<!-- A dash running round a circle: dash 0.25 + gap 0.75 = 1, so it loops seamlessly -->
<circle cx="50" cy="50" r="40"
  motionone [initial]="{ pathLength: 0.25, pathSpacing: 0.75, pathOffset: 0 }" [animate]="{ pathOffset: 1 }"
  [transition]="{ duration: 1.2, ease: 'linear', repeat: true }" />

<!-- Or follow a value on a spring (a gauge) -->
<path d="…" [motionStyle]="{ pathLength: length }" />
<!-- readonly length = mapSignal(springSignal(this.value), [0, 100], [0, 1]); -->
```

- `pathLength`: how much is drawn (0 to 1). `pathOffset`: where the drawn part starts. `pathSpacing`: the gap after each drawn part (default 1).
- They are fractions of the shape's own length: the shape gets `pathLength="1"`, and `stroke-dasharray` / `stroke-dashoffset` are set for you.
- With round or square line caps a line at `pathLength: 0` still shows a dot, so fade it in too (`opacity: 0` → `1`).
- Animating only `pathOffset` or `pathSpacing` keeps the dash length it had.

### Layout Animations
Like Framer Motion's `layout` and `layoutId`. Change the layout however you like (reorder or filter a list, switch flex to grid, toggle a class) and `motionLayout` animates each element from where it was drawn to where it is now. No positions to calculate.

```html
<!-- Glides to its new place in the list -->
@for (item of items(); track item.id) {
  <li motionLayout="position">{{ item.name }}</li>
}

<!-- Moved by justify-content alone -->
<button [class.justify-end]="on()" (click)="on.set(!on())">
  <span class="knob" motionLayout></span>
</button>

<!-- Shared element: each tab renders its own pill, and the new pill starts where the old one was -->
@for (tab of tabs; track tab) {
  <button (click)="active.set(tab)">
    @if (active() === tab) { <span class="pill" motionLayoutId="tab-pill"></span> }
    {{ tab }}
  </button>
}
```

- `motionLayout`: what animates. Empty (the default) animates position and size, `"position"` only moves (size changes jump, so text never stretches), and `"size"` only resizes.
- `motionLayoutId`: a shared id. When an element with the same id appears (in the same render or soon after the old one is removed), it starts from the old one's position and size. Works on its own or with `motionLayout`, and across scroll containers.
- Shared elements that stay mounted, like a thumbnail and its lightbox: while both are mounted the newer one is shown and the older one hidden (`visibility: hidden`). Remove the newer one and the older one reappears and flies back from where it was:

```html
@for (p of photos; track p.id) {
  <button class="thumb" [motionLayoutId]="p.id" (click)="open.set(p)"><img [src]="p.src" /></button>
}
@if (open(); as p) {
  <div class="lightbox" [motionLayoutId]="p.id" (click)="open.set(null)"><img [src]="p.src" /></div>
}
```
- `layoutTransition`: the transition (a spring by default). `layoutAnimationStart` and `layoutAnimationComplete` are emitted, and `animating()` is a signal, via `exportAs: 'motionLayout'`.
- Size is animated with scale. Corner radii (in px) are corrected so they stay round. Mark content inside with `motionLayoutCorrect` and it is counter-scaled, so text keeps its size while the box grows or shrinks: `<li motionLayout><span motionLayoutCorrect>{{ item }}</span></li>`. Or use `"position"` to animate position only.
- Every layout element is measured after every render, so elements whose own component wasn't re-rendered (OnPush siblings) still animate when something else pushes them. There is no `LayoutGroup` to add.
- While it moves the element has the class `motion-layout-animating`, for example to raise it above its neighbours with `z-index`.
- Layout animations use the element's `transform`, so don't give it a CSS transform of its own; wrap it instead.
- Interrupted animations continue from where the element is drawn. Resizing the window re-measures without animating, and with reduced motion nothing animates.

### Animate from Code
Like Framer Motion's `useAnimate`. Templates cover states; `injectAnimate()` covers what happens in code: a click handler, the result of a request, a sequence of steps.

```typescript
import { injectAnimate, stagger, motionSignal } from '@hilux/ngx-motion';

export class SendButton {
  private readonly animate = injectAnimate();
  readonly visits = motionSignal(0);

  async send() {
    // A sequence: each step starts when the one before ends; `at` moves it
    await this.animate([
      ['.button', { scale: 0.92 }, { duration: 0.12 }],
      ['.button', { scale: 1 }, { duration: 0.3, ease: 'backOut' }],
      ['.plane', { x: 140, y: -90, opacity: 0 }, { duration: 0.45, at: '-0.2' }],
      ['.tick path', { pathLength: [0, 1] }, { duration: 0.3 }],
    ]);
  }

  async load() {
    // Staggered, and a number signal counting up to a result
    this.animate('li', { opacity: [0, 1], y: [10, 0] }, { delay: stagger(0.04, { from: 'center' }) });
    const total = await firstValueFrom(this.http.get<number>('/api/visits'));
    await this.animate(this.visits, total, { duration: 1.2 });
  }
}
```

- `animate(target, keyframes, options)`: a selector, element, element list or `ElementRef`. Selectors are looked up inside the component's own element (or `injectAnimate({ scope })`), never elsewhere on the page.
- `animate(signal, to, options)`: a `motionSignal` or `springSignal`; bind it with `[motionStyle]` or read it in the template.
- `animate([...steps], options)`: a sequence. Steps can be elements or signals; `at` places a step (`'-0.2'`, `'<'`, a time or a label).
- It returns the running animation: `await` it, or call `stop()`, `pause()`, `play()`, `complete()`, and set `speed` or `time`.
- `animate.stop()` stops everything that function started. Everything is stopped when the component is destroyed.
- `stagger(each, { from, ease, startDelay })` is Motion's, re-exported.
- Runs outside change detection, does nothing on the server, and follows the reduced-motion setting.
- Call it in an injection context (a field or the constructor), or pass `{ injector }`.

### Reduced Motion
When the user asks for reduced motion (`prefers-reduced-motion: reduce`), movement (`x`, `y`, `scale`, `rotate`, size) jumps straight to its end, while fades, colours and line drawing still play. This applies to every directive and to `injectAnimate`, like Framer Motion's `reducedMotion="user"`. Layout animations, pointer effects and scroll-linked keyframes stay still, and springs go straight to their target.

```typescript
// app.config.ts: 'user' (default), 'always' or 'never'
providers: [provideMotionConfig({ reducedMotion: 'never' })]
```

## Angular Control Flow Integration

Angular's control flow (`@if`, `@for`, etc.) removes elements immediately from the DOM when conditions change. To support exit animations, `@hilux/ngx-motion` provides structural directives that manage the animation lifecycle.

### Using `*motionIf` Directive

The `*motionIf` structural directive wraps Angular's template logic and manages enter/exit animations:

```typescript
@Component({
  selector: 'app-example',
  imports: [MotionOneDirective, MotionIfDirective],
  template: `
    <button (click)="show = !show">
      {{ show ? 'Hide' : 'Show' }}
    </button>
    
    <div *motionIf="show">
      <div
        motionone
        [initial]="{ x: -100, opacity: 0 }"
        [animate]="{ x: 0, opacity: 1 }"
        [exit]="{ x: 100, opacity: 0 }"
        [transition]="{ duration: 0.4, ease: { type: 'spring', stiffness: 300 } }"
      >
        Slides in from left, slides out to right
      </div>
    </div>
  `
})
export class ControlFlowExample {
  show = true;
}
```

**How it works:**
- `*motionIf` uses `ViewContainerRef` to control when views are created/destroyed
- When condition becomes `true`, it creates the view and triggers enter animation
- When condition becomes `false`, it triggers exit animation then removes from DOM
- Automatically calculates the longest animation duration to ensure smooth exit
- Supports multiple animated elements in a single template

### Using `*motionPresence` Directive

Alternative structural directive with identical functionality, named for developers familiar with Framer Motion's `<AnimatePresence>`:

```html
<div *motionPresence="isVisible">
  <div motionone 
       [initial]="{ opacity: 0, scale: 0.8 }"
       [animate]="{ opacity: 1, scale: 1 }"
       [exit]="{ opacity: 0, scale: 0.8 }">
    Content
  </div>
</div>
```

### Presence Modes and `*motionKey`

`*motionKey` re-creates its content whenever the key changes, like a changing `key` inside Framer Motion's `<AnimatePresence>`: the old content plays its `exit` states and is removed, the new content plays its enter animation. The key is available as `let`.

```html
<!-- One step at a time: the next comes in once the last has gone -->
<div *motionKey="step(); mode: 'wait'; let s"
     motionone [initial]="{ opacity: 0, x: 40 }" [animate]="{ opacity: 1, x: 0 }" [exit]="{ opacity: 0, x: -40 }">
  Step {{ s }}
</div>

<!-- A counter: the old number is lifted out of the line while the new one comes in -->
<span *motionKey="count(); mode: 'popLayout'; let n"
      motionone [initial]="{ y: 20, opacity: 0 }" [animate]="{ y: 0, opacity: 1 }" [exit]="{ y: -20, opacity: 0 }">{{ n }}</span>
```

| Mode | What happens |
|---|---|
| `sync` (default) | The exit and the enter run together. Stack them in CSS (e.g. both in one grid cell) |
| `wait` | The new content enters once the exit has finished. Change the key several times meanwhile and only the latest is shown |
| `popLayout` | The leaving element is taken out of the layout (absolutely positioned where it was) as its exit starts, so what follows moves up at once; give those elements `motionLayout` and they glide. Its parent needs `position: relative` |

Change the key back while the old content is still leaving (before anything new is shown) and it animates back in. `*motionIf` and `*motionPresence` take `popLayout` too, which suits lists where each item can leave:

```html
<div class="list" style="position: relative">
  @for (n of notes; track n.id) {
    <div *motionIf="!dismissed().has(n.id); mode: 'popLayout'" motionLayout>
      <div motionone [exit]="{ opacity: 0, x: 80 }">{{ n.title }}</div>
    </div>
  }
</div>
```

Why not View Transitions? `document.startViewTransition` can cross-fade a swap too, but it animates snapshots of the page while it runs, plays one transition at a time, and restarts if you click again. Presence modes animate the real elements with your own `exit` states, stay clickable, interrupt smoothly (back to a leaving key and it returns), and work in every browser. For a full route change, View Transitions remain a good choice.

### Using with Angular's New Control Flow

The directives work seamlessly with Angular's new control flow syntax:

```html
<!-- With @if -->
<div *motionIf="condition">
  <div motionone [animate]="..." [exit]="...">Content</div>
</div>

<!-- With @for -->
<div *motionPresence="items.length > 0">
  @for (item of items; track item.id) {
    <div motionone [animate]="..." [exit]="...">
      {{ item.name }}
    </div>
  }
</div>
```

### Coming from Framer Motion (React)

| Framer Motion (React) | ngx-motion (Angular) |
|----------------------|---------------------|
| `<motion.div>` | `<div motionone>` |
| `initial` / `animate` / `exit` props | `[initial]` / `[animate]` / `[exit]` inputs |
| `whileHover` / `whileTap` / `whileFocus` / `whileDrag` | `[whileHover]` / `[whileTap]` / `[whileFocus]` / `[whileDrag]` |
| `whileHover="hover"` passed down to children's `variants` | `whileHover="hover"` with `[variants]` on the children |
| `whileInView`, `viewport={{ once: true }}` | `[whileInView]`, `runInView="once"` |
| `variants` + `staggerChildren` | `[variants]` + `[transition]="{ staggerChildren }"` |
| `transition={{ type: 'spring' }}` | `[transition]="{ type: 'spring' }"` |
| `<AnimatePresence>` | `*motionIf` or `*motionPresence` |
| `<AnimatePresence mode="wait">` with a changing `key` | `*motionKey="value; mode: 'wait'"` (also `'sync'`, `'popLayout'`) |
| `useScroll` + `useTransform` | `[motionScroll]` |
| `drag`, `dragConstraints`, `dragElastic`, `dragMomentum` | `motionDrag`, `dragConstraints`, `dragElastic`, `dragMomentum` |
| `useDragControls()`, `dragListener={false}` | `[motionDragHandle]="drag"`, or `drag.start($event)` with `[dragListener]="false"` |
| `onPan`, `whilePan` | `motionPan` with `(pan)`, `[whilePan]` |
| `<Reorder.Group values onReorder>` / `<Reorder.Item value>` | `[(motionReorderGroup)]` / `[motionReorderItem]` |
| `useMotionValue`, `useTransform`, `useSpring`, `useVelocity`, `useScroll` | `motionSignal`, `mapSignal`, `springSignal`, `velocitySignal`, `scrollSignal` |
| `style={{ x, opacity }}` with motion values | `[motionStyle]="{ x: x, opacity: opacity }"` |
| `pathLength`, `pathOffset`, `pathSpacing` | the same keys in `[initial]`, `[animate]`, `[whileHover]`, `[motionScroll]`, `[motionStyle]` |
| `useAnimate`, `animate(sequence)`, `stagger()` | `injectAnimate()`, `animate(sequence)`, `stagger()` |
| `<MotionConfig reducedMotion="user">` | `provideMotionConfig({ reducedMotion: 'user' })` (the default) |
| `layout`, `layout="position"` | `motionLayout`, `motionLayout="position"` |
| `layoutId` | `motionLayoutId` |
| `<LayoutGroup>` | not needed: every layout element is measured after every render |

## CSS or ngx-motion?
A lot of animation is plain CSS now, and where CSS is enough it is the better choice: no JavaScript, and it runs off the main thread. ngx-motion is for what CSS can't do: physics, the pointer's position and speed, smooth interruption, removing elements after they animate out, and layout animations on a page that stays interactive. Browser support below is as of mid-2026.

| Feature | Plain CSS | What ngx-motion adds |
|---|---|---|
| Transitions and keyframes | ✅ `transition`, `@keyframes`, separate `translate` / `scale` / `rotate` | Plain objects in the template, values that can change at runtime (signals) |
| Easing and springs | ⚠️ `linear()` can draw a spring-shaped curve, but it has a fixed duration and no physics | Real springs: an interrupted spring carries its speed into the next one |
| Interrupting an animation | ⚠️ Transitions re-aim from the current value but lose their speed; keyframes restart | Continues from where the element is and how fast it's moving |
| Hover, tap, focus | ✅ `:hover`, `:active`, `:focus-visible` | Physics spring-back; `whileTap` on touch screens; composes with drag and pointer effects |
| Enter animations | ✅ `@starting-style`; Angular's `animate.enter` | Declarative `initial` → `animate` states |
| Exit animations | ⚠️ Only for elements that stay in the DOM (`allow-discrete`, popovers, dialogs); Angular's `animate.leave` waits for a CSS animation | `*motionIf` / `*motionPresence` with `exit` states; shown again mid-exit, it animates back in |
| Swapping content | ⚠️ View Transitions cross-fade snapshots, one at a time, restarting if interrupted | `*motionKey` with `wait`, `sync` or `popLayout`: real elements, your own exit states, interruptible |
| Stagger | ⚠️ A delay per item via custom properties; `sibling-index()` only in Chrome | `staggerChildren`, `delayChildren`, direction, nested parents |
| Sequences | ⚠️ Percentages in one `@keyframes`; several elements need hand-tuned delays | Timelines, `repeat` with `mirror` / `reverse`, per-property transitions |
| Play once when scrolled into view | ❌ No trigger yet (`animation-trigger` is experimental); needs IntersectionObserver | `runInView`, `whileInView` |
| Scroll-linked values | ✅ / ⚠️ `animation-timeline: scroll()` / `view()` in Chrome and Safari 26, not in Firefox by default | Same API everywhere (uses the native timeline where available), plus `progress()` and `velocity()` signals |
| SVG line drawing | ✅ / ⚠️ `pathLength="1"` plus a `stroke-dashoffset` transition or `@keyframes` covers simple hover, enter and looping spinners; no springs, a loop snaps back when hover ends, no in-view trigger, scroll-linked only with scroll timelines | Hover that springs or loops and settles on leave; draw when scrolled into view, staggered; scroll-linked in every browser; undraw on exit; follow a value on a spring |
| Magnetic, tilt, follow-pointer | ❌ CSS can't read the pointer position | `motionMagnetic`, `motionTilt` (sets `--motion-pointer-x/y` for CSS), `motionFollowPointer` |
| Drag | ❌ | Constraints, elastic edges, momentum, snap points |
| Pan and swipe | ❌ Only `touch-action` and scroll snap | Offset, delta, velocity and swipe direction |
| Drag to reorder | ❌ | Two-way bound order, keyboard moves, neighbours glide aside |
| Layout changes | ⚠️ View Transitions animate layout changes, but snapshot the whole page as an image, run one at a time and restart if interrupted; `interpolate-size` animates `height: auto` (Chrome only) | `motionLayout`: the real elements animate and stay clickable, several at once, interruptible, on springs; text can keep its size and corners stay round |
| Shared elements | ✅ / ⚠️ `view-transition-name` covers a thumbnail growing into a detail view | `motionLayoutId`: across scroll containers, while the page stays interactive, no `startViewTransition` call |
| Reduced motion | ✅ `@media (prefers-reduced-motion)` | Movement jumps to its end and fades still play, in every directive and `injectAnimate`; `provideMotionConfig` changes it |
| Change detection and SSR | No JavaScript | Runs outside Angular's change detection; does nothing on the server |

**Use CSS for** hover and focus styling, simple enter animations, looping decorations and fixed-length transitions. **Use ngx-motion for** gestures and pointer effects, interruptible springs, exits from `@if` and `@for`, scroll triggers, and layout animations inside a page. For full-page route changes, View Transitions are often the better tool (the demo's Route Transitions examples use them).

## Changelog

**2.10.0**
- Angular 21 support: the peer range is now `^21.0.0 || ^22.0.0`. Nothing in 2.x needed Angular 22; the library tests pass on both.
- `motion` 15 support.
- Fix: `injectAnimate()` selectors stayed inside their component only with `motion` up to 12.29. From 12.30 (and in 13 and 14), Motion changed `createScopedAnimate`, so `animate('.card', …)` matched `.card` anywhere on the page. Selectors are scoped again with every supported `motion` version.
- CI runs the library tests against Angular 21 and the latest `motion` too, not just the versions in the lockfile.

**2.9.1**
- A guide for AI coding assistants ships in the package at `ai/SKILL.md`, and the docs site has the full reference as one markdown file (`llms-full.txt`). See [Using with AI coding assistants](#using-with-ai-coding-assistants).
- Docs: infinite repeats in templates use `repeat: true`. Templates can't read the global `Infinity`, so the earlier `repeat: Infinity` examples didn't compile.

**2.9.0**
- Drag handles: `[motionDragHandle]="drag"` makes an element (a title bar, a grip) the only place a drag starts; `start(event)` starts one from any `pointerdown`, and `dragListener` turns the element's own listener off, like Framer Motion's `dragControls`. See [Drag](#drag).
- The click that ends a drag is now swallowed wherever the drag started (a handle outside the element too).

**2.8.0**
- `*motionKey`: swap content with exit and enter animations whenever a key changes, with presence modes `wait`, `sync` and `popLayout`. See [Presence Modes](#presence-modes-and-motionkey).
- `popLayout` for `*motionIf` and `*motionPresence` (`*motionIf="open(); mode: 'popLayout'"`): the leaving element is taken out of the layout so what follows moves up at once, gliding with `motionLayout`.
- `whileDrag` on `motionone` with `motionDrag`: styles or a variant name (passed down to children) while dragged. Drag sits above tap, focus and hover. See [Drag](#drag).
- Fixed: on a `motionDrag` element whose resting state set `x` or `y` (an enter that slides in, say), the end of a `whileTap` or other gesture pulled it back there, away from where it was dropped.

**2.7.0**
- Gesture variants: `whileHover`, `whileTap` and `whileFocus` take a variant name that passes down to children with that variant, with `staggerChildren` / `delayChildren` from the parent's variant. See [Gesture Variants](#gesture-variants).
- Gestures layer like Framer Motion's: tap over focus over hover. Releasing a press while hovering goes back to the hover state, not to rest.
- Fixed: an element with only `whileHover` (or tap or focus) and no `initial` or `animate` stayed in its gesture state after the gesture ended. Its values now return to neutral (`x: 0`, `scale: 1`…) or to what they were before.

**2.6.0**
- `injectAnimate()`: animate elements, number signals and sequences from TypeScript, with Motion's `stagger()`. Scoped to the component and stopped when it's destroyed. See [Animate from Code](#animate-from-code).
- Reduced motion now applies to `motionone` too (before, only layout, pointer, scroll and spring signals respected it): movement jumps to its end and fades still play. New `provideMotionConfig({ reducedMotion: 'user' | 'always' | 'never' })` to change it. See [Reduced Motion](#reduced-motion).
- Easing names: `easeInCirc`, `easeOutCirc`, `easeInOutCirc`, `easeInBack`, `easeOutBack` and `easeInOutBack` are accepted as Motion's `circIn`, `backOut` and so on. An unknown name warns in development (it still falls back to ease-in-out).

**2.5.0**
- SVG line drawing: `pathLength`, `pathOffset` and `pathSpacing` on any SVG shape, in every state (`initial`, `animate`, `whileHover`, `whileInView`, `exit`), in `[motionScroll]` and in `[motionStyle]`. See [SVG Line Drawing](#svg-line-drawing).
- Fixed: SVG shapes (path, circle…) with styles in `initial`, such as `opacity: 0`, stayed at those values. The starting values are now written as attributes, which is how Motion animates SVG, so the animation shows.
- Fixed: Motion's easing names (`'linear'`, `'easeOut'`, `'backOut'`, `'anticipate'`…) and easing functions were replaced by ease-in-out. They are now passed to Motion as given.
- Fixed: `springSignal` following a value that changes every frame (pointer, drag) no longer jitters: the spring keeps its position and speed, and only its target moves.

**2.4.0**
- Motion values as Angular signals: `motionSignal`, `mapSignal`, `springSignal`, `velocitySignal` and `scrollSignal`, and the `[motionStyle]` directive, which writes them to the element without change detection. See [Motion Values](#motion-values).

**2.3.0**
- Shared layout elements that stay mounted: while two elements with the same `motionLayoutId` are mounted, the newer one is shown and the older hidden, and when the newer one is removed the older one flies back from it (thumbnail and lightbox).
- Layout animations keep corner radii round while scaling, and add the class `motion-layout-animating` while an element moves.
- Fixed: a window resize no longer leaves a shared element starting from its pre-resize position, and a late frame after a layout animation finished can no longer leave a small offset behind.

**2.2.0**
- New layout animations: `motionLayout` animates elements to their new position and size after any layout change (with `motionLayoutCorrect` to keep content from stretching), and `motionLayoutId` makes shared-element transitions. See [Layout Animations](#layout-animations).

**2.1.0**
- New `motionPan` directive: pan events with offset, delta and velocity, `whilePan` styles, and `swipe` with a direction. See [Pan and Swipe](#pan-and-swipe).
- New drag-to-reorder lists: `motionReorderGroup` and `motionReorderItem`, with two-way bound order and keyboard support. See [Reorder](#reorder).
- New pointer directives: `motionMagnetic`, `motionTilt` and `motionFollowPointer`. See [Pointer Motion](#pointer-motion).
- New `motionDrag` directive: drag with constraints, elastic edges, momentum, snap points, `moveTo()` and `rebase()`. See [Drag](#drag).
- New `motionScroll` directive for scroll-linked values: keyframes mapped to scroll progress, plus `progress()` and `velocity()` signals. See [Scroll-Linked Values](#scroll-linked-values).
- A `runInView` element nested inside another motion parent now plays its own children when it scrolls into view. Before, only the element itself animated (so, for example, split-text letters inside an in-view group never appeared).

**2.0.1**
- `delayChildren` set inside `[transition]` is now honoured, as in Framer Motion. Before, only the `[delayChildren]` input was read.
- A `runInView` parent now orchestrates its children fully when it scrolls into view: stagger slots, `delayChildren`, each child's own `delay`, and nested children. Before, its direct children animated flat, grandchildren never played, and an in-view child inside it never played.

## Upgrading from 1.x

2.0 fixes several behaviours, some of which change how existing animations look:

- **`staggerChildren` defaults to `0`** (was 1 second), matching Framer Motion. Set it explicitly if you relied on the old default.
- **Stagger delays are applied once.** 1.x applied each child's stagger delay twice, so staggered sequences now run twice as fast; double your `staggerChildren` value to keep the old timing.
- **Plain child elements are no longer animated with their parent.** 1.x animated every non-`motionone` child to the parent's target too, compounding transforms.
- **Parents only orchestrate their direct `motionone` children**; nested parents pass the animation down. `childMotionDirectives` is now an array of direct children.
- **Requires Angular 22+** (2.10.0 adds Angular 21). `@angular/router` is no longer a peer dependency.

## Development Setup

### Prerequisites
- Node.js 22.22+ or 24.15+ (required by Angular 22)
- Angular 21 or 22 (for Angular 19, use `@hilux/ngx-motion@1`)
- `motion` 12, 13, 14 or 15

### Running the Demo
```bash
# Install dependencies
npm install

# Start development server
npm start

# Build the library
npm run build:lib

# Test library build
npm run pack:lib
```

### Building for Production
```bash
# Build demo app
npm run build

# Build and publish library
npm run publish:lib
```

## API Reference

### Inputs

| Input | Type | Description |
|-------|------|-------------|
| `initial` | `VariantWithTransition \| string` | Initial animation state |
| `animate` | `VariantWithTransition \| string` | Target animation state |
| `exit` | `VariantWithTransition \| string` | Exit animation state |
| `transition` | `TransitionOptions \| Record<string, TransitionOptions>` | Animation transition configuration |
| `variants` | `Record<string, VariantWithTransition>` | Named animation variants |
| `whileHover` | `VariantWithTransition` | Animation while hovering |
| `whileTap` | `VariantWithTransition` | Animation while pressing |
| `whileFocus` | `VariantWithTransition` | Animation while focused |
| `whileDrag` | `VariantWithTransition \| string` | Animation while dragged (with `motionDrag` on the same element) |
| `whileInView` | `VariantWithTransition` | Animation while the element is in the viewport |
| `runInView` | `'once' \| 'always' \| 'never'` | Play `animate` when scrolled into view: once, or reset and replay every time |
| `staggerChildren` | `number` | Seconds between direct `motionone` children (default `0`) |
| `delayChildren` | `number` | Seconds before the first child starts |
| `timeline` | `TimelineStep[]` | Sequential animation timeline |

### Outputs

| Output | Description |
|--------|-------------|
| `animationComplete` | Emits when an animation finishes |

### Transition Options

```typescript
interface TransitionOptions {
  duration?: number;
  delay?: number;
  ease?: string | number[] | { type: 'spring'; stiffness?: number; damping?: number };
  type?: 'spring' | 'tween';
  stiffness?: number;
  damping?: number;
  repeat?: number | boolean;
  repeatType?: 'loop' | 'mirror' | 'reverse' | 'forwards' | 'pingPong';
  repeatDelay?: number;
  staggerChildren?: number;
  staggerDirection?: number;
  when?: 'beforeChildren' | 'afterChildren' | 'together';
  delayChildren?: number;
}
```

### Available Easing Functions
- `'ease'` - Default CSS ease
- `'ease-in'` - CSS ease-in
- `'ease-out'` - CSS ease-out
- `'ease-in-out'` - CSS ease-in-out
- `'linear'`, `'easeIn'`, `'easeOut'`, `'easeInOut'`, `'circIn'`, `'circOut'`, `'circInOut'`, `'backIn'`, `'backOut'`, `'backInOut'`, `'anticipate'` - Motion's named easings
- `'easeInCirc'`, `'easeOutCirc'`, `'easeInOutCirc'`, `'easeInBack'`, `'easeOutBack'`, `'easeInOutBack'` - Aliases for Motion's `circIn`, `backOut` and so on
- `(t) => number` - An easing function
- `[0.4, 0, 0.2, 1]` - Custom cubic bezier
- `{ type: 'spring', stiffness: 400, damping: 17 }` - Spring physics

## FAQ

### Is this Framer Motion for Angular?
It's the closest equivalent. Framer Motion (now Motion for React) is React-only. ngx-motion offers the same model in Angular templates: `initial`/`animate`/`exit` states, gesture states, variants, stagger, springs and presence. It uses the same Motion engine underneath.

### Which Angular versions are supported?
2.x supports Angular 21 and 22 (Angular 21 from 2.10.0). 1.x supports Angular 19.

### Do I need it, or is CSS enough?
Often CSS is enough. See [CSS or ngx-motion?](#css-or-ngx-motion) for a feature-by-feature table.

### How is it different from Angular's built-in animations?
Angular's `animate.enter` / `animate.leave` (and the older `@angular/animations`) are built around CSS classes and state-transition triggers. ngx-motion adds things those don't cover:
- physics springs
- hover, tap and focus gestures
- staggered children
- scroll-triggered animation
- interruptible animations that start from the element's current value

### Does it work with server-side rendering?
Yes. Animation code only runs in the browser, so server rendering outputs the elements without errors.

### Does it trigger change detection on every frame?
No. Animations, timers and gesture listeners run outside Angular's zone.

### How do I animate a list as items are added and removed?
Put `motionone` on each `@for` item for enter animations. Wrap items in `*motionPresence` (or `*motionIf`) to animate them out before they are removed; add `mode: 'popLayout'` and `motionLayout` so the rest glide up as one leaves. See the [Dynamic List example](https://rikisommers.github.io/angular-motion-poc/examples/dynamic-list).

### Can I start animations from TypeScript?
Yes. `injectAnimate()` animates elements (by selector, inside the component), number signals and sequences from any method, for example after a request. It returns controls you can await, pause or stop, and cleans up when the component is destroyed. See [Animate from Code](#animate-from-code).

### How does it handle reduced motion?
With `prefers-reduced-motion: reduce`, movement jumps to its end while fades, colours and line drawing still play, everywhere in the library. Use `provideMotionConfig({ reducedMotion: 'never' })` to turn that off or `'always'` to force it. See [Reduced Motion](#reduced-motion).

### Can animated values be Angular signals?
Yes. `motionSignal`, `mapSignal`, `springSignal`, `velocitySignal` and `scrollSignal` are signals that change every frame, and `[motionStyle]` writes them to the element without change detection. See [Motion Values](#motion-values).

### Can it draw SVG lines?
Yes: animate `pathLength` (0 to 1), `pathOffset` and `pathSpacing` on any SVG shape, with any trigger. A simple hover draw is fine in plain CSS; ngx-motion adds drawing when scrolled into view, staggered, scroll-linked in every browser, on exit, on a spring and from a signal. See [SVG Line Drawing](#svg-line-drawing).

### How do I animate on scroll?
Add `runInView="once"` to play `animate` the first time the element scrolls into view. Use `runInView="always"` to reset it when it leaves and replay it when it returns. See the [Run In View example](https://rikisommers.github.io/angular-motion-poc/examples/in-view). To tie styles to the scroll position itself (parallax, progress bars, pinned sections), use [`motionScroll`](#scroll-linked-values).

## Project Structure

```
angular-motion-poc/
├── projects/ngx-motion/          # Library source (published as @hilux/ngx-motion)
│   ├── src/lib/directives/       # motionone, *motionIf, *motionPresence, drag, pan, layout…
│   ├── src/lib/values/           # Motion values as signals
│   ├── src/lib/animate/          # injectAnimate
│   ├── src/lib/services/         # Animation services
│   └── src/public-api.ts         # Library exports
├── src/app/                      # Demo and docs site
│   ├── examples/                 # One component per example
│   ├── pages/                    # Docs and examples pages
│   └── components/               # Demo UI components
└── dist/ngx-motion/              # Built library output
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details

## Links

- [Live demo and examples](https://rikisommers.github.io/angular-motion-poc/examples)
- [Documentation](https://rikisommers.github.io/angular-motion-poc/docs)
- [npm package](https://www.npmjs.com/package/@hilux/ngx-motion)
- [Motion documentation](https://motion.dev/)
- [Angular documentation](https://angular.dev/)
