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
- **Gestures:** `whileHover`, `whileTap` and `whileFocus` animate in and spring back out.
- **Stagger orchestration:** `staggerChildren`, `delayChildren` and `staggerDirection`. Nested parents orchestrate their own children.
- **Scroll / in-view:** `runInView="once"` or `"always"`, and `whileInView`.
- **Exit animations:** `*motionIf` and `*motionPresence` keep elements in the DOM until their exit animation finishes. If shown again mid-exit, they animate back in.
- **Variants:** named, reusable animation states.
- **Timelines:** sequence several steps on one element.
- **Transform shortcuts:** `x`, `y`, `scale`, `rotate` and `skew`, instead of transform strings.
- **Repeat:** `repeat: Infinity` with `loop`, `reverse` or `mirror`.
- **Per-property transitions:** different timing for each property.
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
| `whileHover` / `whileTap` / `whileFocus` | `[whileHover]` / `[whileTap]` / `[whileFocus]` |
| `whileInView`, `viewport={{ once: true }}` | `[whileInView]`, `runInView="once"` |
| `variants` + `staggerChildren` | `[variants]` + `[transition]="{ staggerChildren }"` |
| `transition={{ type: 'spring' }}` | `[transition]="{ type: 'spring' }"` |
| `<AnimatePresence>` | `*motionIf` or `*motionPresence` |

## Changelog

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
- `[0.4, 0, 0.2, 1]` - Custom cubic bezier
- `{ type: 'spring', stiffness: 400, damping: 17 }` - Spring physics

## FAQ

### Is this Framer Motion for Angular?
It's the closest equivalent. Framer Motion (now Motion for React) is React-only. ngx-motion offers the same model in Angular templates: `initial`/`animate`/`exit` states, gesture states, variants, stagger, springs and presence. It uses the same Motion engine underneath.

### Which Angular versions are supported?
2.x supports Angular 21 and 22 (Angular 21 from 2.10.0). 1.x supports Angular 19.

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
Put `motionone` on each `@for` item for enter animations. Wrap items in `*motionPresence` (or `*motionIf`) to animate them out before they are removed. See the [Dynamic List example](https://rikisommers.github.io/angular-motion-poc/examples/dynamic-list).

### How do I animate on scroll?
Add `runInView="once"` to play `animate` the first time the element scrolls into view. Use `runInView="always"` to reset it when it leaves and replay it when it returns. See the [Run In View example](https://rikisommers.github.io/angular-motion-poc/examples/in-view).

## Project Structure

```
angular-motion-poc/
├── projects/ngx-motion/          # Library source (published as @hilux/ngx-motion)
│   ├── src/lib/directives/       # motionone, *motionIf, *motionPresence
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
