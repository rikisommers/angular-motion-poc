import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BlockCodeComponent } from '../../components/blocks/block-code/block-code.component';

interface Section {
  id: string;
  title: string;
  since: string;
  intro: string;
  code: string;
  api: [name: string, what: string][];
  example: string;
}

/** Docs for the interaction and layout directives (2.1 and 2.2): one article each, with code, the main options and a link to the live example. */
@Component({
  selector: 'docs-interaction',
  imports: [BlockCodeComponent, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'contents' },
  template: `
    @for (s of sections; track s.id) {
      <article class="flex flex-col gap-16" [id]="s.id">
        <div class="flex flex-wrap gap-12 items-center">
          <h2 class="text-2xl font-bold text-gray-100">{{ s.title }}</h2>
          <span class="px-8 py-2 text-xs text-gray-300 rounded-full border border-gray-700">since {{ s.since }}</span>
        </div>
        <p class="text-sm text-gray-400">{{ s.intro }}</p>
        <block-code [code]="s.code" language="html" />
        <dl class="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-x-16 gap-y-8 text-sm">
          @for (a of s.api; track a[0]) {
            <dt><code class="text-gray-200">{{ a[0] }}</code></dt>
            <dd class="m-0 text-gray-400">{{ a[1] }}</dd>
          }
        </dl>
        <a [routerLink]="s.example" class="self-start text-sm text-yellow-300 hover:underline">See the live example →</a>
      </article>
    }
  `,
})
export class DocsInteractionComponent {
  readonly sections: Section[] = [
    {
      id: 'scroll', title: 'Scroll-Linked Values', since: '2.1',
      intro: 'Map scroll progress to styles, like useScroll + useTransform: parallax, progress bars and pinned sections. The values follow the scroll position directly, so scrolling back plays them in reverse.',
      code: `<!-- Page progress bar -->
<div class="bar" [motionScroll]="{ scaleX: [0, 1] }" scrollTarget="container"></div>

<!-- Parallax: rises 120px and fades while it crosses the viewport -->
<img src="hero.png" [motionScroll]="{ y: [0, -120], opacity: [1, 0] }" />

<!-- Pinned section: read progress as a signal -->
<section motionScroll #story="motionScroll" [scrollOffset]="['start start', 'end end']" style="height: 300vh">
  <div style="position: sticky; top: 0">{{ story.progress() | percent }}</div>
</section>`,
      api: [
        ['[motionScroll]', 'Keyframes per style, spread across the scroll range. Empty to only track progress.'],
        ['scrollTarget', 'The element itself (default), or "container" for the whole scroll container.'],
        ['scrollOffset', 'Start and end of the range; [\'start end\', \'end start\'] by default.'],
        ['progress(), velocity()', 'Signals, via #s="motionScroll". Scrolling itself never triggers change detection.'],
      ],
      example: '/examples/scroll',
    },
    {
      id: 'pointer', title: 'Pointer Motion', since: '2.1',
      intro: 'Elements that react to the pointer, on springs: magnetic buttons, 3D tilt cards and cursor followers. Nothing moves on touch screens or with reduced motion.',
      code: `<!-- Leans toward the pointer (strength 0 to 1) -->
<button [motionMagnetic]="0.4">Get started</button>

<!-- Tilts in 3D toward the pointer (max degrees) -->
<article class="card" [motionTilt]="12" [tiltScale]="1.03">…</article>

<!-- Follows the pointer around its parent -->
<section style="position: relative">
  <div class="glow" motionFollowPointer></div>
</section>`,
      api: [
        ['motionMagnetic', 'Strength (0 to 1, default 0.3); magneticRadius for extra reach.'],
        ['motionTilt', 'Max degrees (default 10), tiltScale, tiltPerspective. Sets --motion-pointer-x/y for a glare.'],
        ['motionFollowPointer', 'Follows the pointer around its parent, the window or an element; hides when it leaves.'],
      ],
      example: '/examples/pointer',
    },
    {
      id: 'drag', title: 'Drag', since: '2.1',
      intro: 'Drag an element, with constraints, elastic edges, momentum and snap points, like Framer Motion\'s drag props. For carousels, sliders, bottom sheets and card stacks.',
      code: `<!-- A carousel that snaps to slides; the buttons call moveTo() -->
<div class="window">
  <div class="track" motionDrag="x" dragConstraints="parent"
       [dragSnap]="{ x: [0, -320, -640] }" #drag="motionDrag" (dragEnd)="onEnd($event)">…</div>
</div>
<button (click)="drag.moveTo(-320)">Next</button>`,
      api: [
        ['motionDrag', 'The axis: "x", "y", or empty for both.'],
        ['dragConstraints', '"parent", an element, or { top, right, bottom, left } in px.'],
        ['dragElastic, dragMomentum', 'Stretch past the constraints (0.35), and glide on after a throw.'],
        ['dragSnap, moveTo()', 'Settle on the nearest snap point; move it from code via #drag="motionDrag".'],
        ['whileDrag (2.8)', 'With motionone on the same element: styles, or a variant name passed to children, while dragged.'],
        ['motionDragHandle (2.9)', 'Drag only by a handle: [motionDragHandle]="drag" on a title bar or grip; or drag.start($event) with [dragListener]="false".'],
      ],
      example: '/examples/drag',
    },
    {
      id: 'pan', title: 'Pan & Swipe', since: '2.1',
      intro: 'Pointer movement without moving anything for you: you get offset, delta and velocity, and decide what happens. Swipe reports a direction when the pan was long or fast enough.',
      code: `<div motionPan="x"
     [whilePan]="{ scale: 0.98 }"
     (pan)="offset.set($event.offset.x)"
     (swipe)="$event.direction === 'left' ? next() : prev()">…</div>`,
      api: [
        ['motionPan', 'The axis; on touch screens the other axis still scrolls.'],
        ['(panStart), (pan), (panEnd)', 'Each with point, delta, offset and velocity.'],
        ['(swipe)', 'A direction, once swipeDistance or swipeVelocity is passed.'],
        ['whilePan', 'Styles while panning, sprung back afterwards.'],
      ],
      example: '/examples/gestures',
    },
    {
      id: 'reorder', title: 'Reorder', since: '2.1',
      intro: 'Drag-to-reorder lists, like Reorder.Group and Reorder.Item. The order is two-way bound, so your array updates as you drag, and the other items glide aside. Alt + arrow keys move the focused item.',
      code: `<ul [(motionReorderGroup)]="tasks" (reorderEnd)="save($event)">
  @for (t of tasks(); track t) {
    <li [motionReorderItem]="t" tabindex="0">{{ t }}</li>
  }
</ul>`,
      api: [
        ['[(motionReorderGroup)]', 'The values in order (a signal); reorderAxis is "y" by default.'],
        ['[motionReorderItem]', 'The item\'s value. Track by identity in @for, not $index.'],
        ['(reorderEnd)', 'The order after a drag or key move.'],
      ],
      example: '/examples/reorder',
    },
    {
      id: 'gesture-variants', title: 'Gesture Variants', since: '2.7',
      intro: 'Give whileHover, whileTap or whileFocus a variant name instead of styles and it passes down: while the parent is hovered, every motion child with a variant of that name animates to it. One hover, many parts, each with its own motion, optionally staggered.',
      code: `<a motionone whileHover="hover" whileTap="press"
   [variants]="{ hover: { y: -4, transition: { staggerChildren: 0.04 } }, press: { scale: 0.97 } }">
  <div motionone initial="rest"
       [variants]="{ rest: { rotate: 0 }, hover: { rotate: -15, scale: 1.1 } }">★</div>
  <span motionone initial="rest"
        [variants]="{ rest: { x: 0 }, hover: { x: 6 } }">→</span>
</a>`,
      api: [
        ['whileHover="name"', 'Also whileTap and whileFocus. Children with a variant of that name animate to it.'],
        ['Stagger', 'staggerChildren, delayChildren and staggerDirection in the parent variant\'s transition.'],
        ['Ending', 'Back to animate, else initial; values only the gesture set go back to neutral or what they were.'],
        ['Layering', 'Tap over focus over hover: release a press while hovering and it returns to the hover state.'],
      ],
      example: '/examples/hover',
    },
    {
      id: 'presence-modes', title: 'Presence Modes', since: '2.8',
      intro: '*motionKey swaps content whenever a key changes: the old content plays its exit states and is removed, the new one enters, like a changing key inside AnimatePresence. Choose whether they run together, one after the other, or with the leaving element lifted out of the layout. Unlike a View Transition, the real elements animate, stay clickable and can be interrupted.',
      code: `<!-- One step at a time -->
<div *motionKey="step(); mode: 'wait'; let s"
     motionone [initial]="{ opacity: 0, x: 40 }" [animate]="{ opacity: 1, x: 0 }"
     [exit]="{ opacity: 0, x: -40 }">Step {{ s }}</div>

<!-- A list where the rest glide up as one leaves -->
<div class="list" style="position: relative">
  @for (n of notes; track n.id) {
    <div *motionIf="!gone().has(n.id); mode: 'popLayout'" motionLayout>
      <div motionone [exit]="{ opacity: 0, x: 80 }">{{ n.title }}</div>
    </div>
  }
</div>`,
      api: [
        ["mode: 'sync'", 'The default: exit and enter together; stack them in one grid cell.'],
        ["mode: 'wait'", 'The new content enters once the exit has finished; only the latest key is shown.'],
        ["mode: 'popLayout'", 'The leaving element is lifted out of the layout so what follows moves up at once (glides with motionLayout). Parent needs position: relative.'],
        ['*motionIf, *motionPresence', 'Take mode: \'popLayout\' too. Back to a leaving key (or condition) and it animates back in.'],
      ],
      example: '/examples/presence-modes',
    },
    {
      id: 'values', title: 'Motion Values', since: '2.4',
      intro: 'Values that change every frame, as Angular signals (Framer Motion\'s useMotionValue, useTransform, useSpring, useVelocity and useScroll). Read one in a template like any signal, or bind it with [motionStyle], which writes each change straight to the element so nothing re-renders while it moves.',
      code: `readonly drag = motionSignal(0);
readonly x = springSignal(this.drag, { stiffness: 500, damping: 40 });
readonly colour = mapSignal(this.x, [-140, 0, 140], ['#f87171', '#3a3a3a', '#86efac']);
readonly label = mapSignal(this.x, v => \`\${Math.round(v)}px\`);
readonly scroll = scrollSignal();
readonly skew = mapSignal(velocitySignal(this.scroll.offset), [-3000, 3000], [-10, 10]);

<div motionPan="x" (pan)="drag.set($event.offset.x)" (panEnd)="drag.set(0)"
     [motionStyle]="{ x: x, backgroundColor: colour }">{{ label() }}</div>`,
      api: [
        ['motionSignal(initial)', 'A writable value: x(), x.get(), x.set(v), x.on(fn) outside change detection, x.getVelocity().'],
        ['mapSignal(...)', 'A range to another range (numbers, colours, units; clamped), or any function of one or more values.'],
        ['springSignal(target | source)', 'Springs to set() targets or follows a source, keeping its speed; jump() skips the spring.'],
        ['velocitySignal, scrollSignal', 'Speed per second; scroll progress, offset and velocity for the page or an element.'],
        ['[motionStyle]', 'Binds them to styles: x, y, scale, rotate… combine into transform; other styles by camelCase name.'],
      ],
      example: '/examples/values',
    },
    {
      id: 'draw', title: 'SVG Line Drawing', since: '2.5',
      intro: 'Animate how much of a line is drawn (Framer Motion\'s pathLength) on any SVG shape: path, circle, rect, line, polyline. The keys work in every state and trigger. A simple hover draw is fine in plain CSS (pathLength="1" and a stroke-dashoffset transition); use these when a line should draw as it scrolls into view, one part after another, as the page scrolls, on exit, follow a value on a spring, or spring and loop on hover and settle smoothly when the pointer leaves.',
      code: `<!-- Draws in view, one part after another -->
<svg motionone runInView="always" [staggerChildren]="0.12" [initial]="{}" [animate]="{}">
  <path d="…" motionone [initial]="{ pathLength: 0 }" [animate]="{ pathLength: 1 }" />
  <path d="…" motionone [initial]="{ pathLength: 0 }" [animate]="{ pathLength: 1 }" />
</svg>

<!-- Draws as the page scrolls -->
<path d="…" [motionScroll]="{ pathLength: [0, 1] }" />

<!-- Follows a value on a spring -->
readonly smooth = springSignal(this.value);
readonly length = mapSignal(this.smooth, [0, 100], [0, 1]);
<path d="…" [motionStyle]="{ pathLength: length }" />`,
      api: [
        ['pathLength', 'How much is drawn, 0 to 1, as a fraction of the shape\'s own length.'],
        ['pathOffset', 'Where the drawn part starts, 0 to 1. Animate it alone to move a dash along the line.'],
        ['pathSpacing', 'The gap after each drawn part (default 1). Dash + gap = 1 repeats evenly and loops seamlessly.'],
        ['Round line caps', 'A line at pathLength 0 still shows a dot: fade it in too, with opacity 0 → 1.'],
        ['Hover', 'whileHover with a spring, or a repeating loop: on leave it settles from where it is (a CSS loop snaps back).'],
      ],
      example: '/examples/draw',
    },
    {
      id: 'animate', title: 'Animate from Code', since: '2.6',
      intro: 'Like Framer Motion\'s useAnimate. Templates cover states; injectAnimate() covers what happens in code: a click handler, the result of a request, a sequence of steps. Selectors are looked up inside the component, and everything it started stops when the component is destroyed.',
      code: `private readonly animate = injectAnimate();
readonly visits = motionSignal(0);

async send() {
  await this.animate([
    ['.button', { scale: 0.92 }, { duration: 0.12 }],
    ['.button', { scale: 1 }, { duration: 0.3, ease: 'backOut' }],
    ['.tick path', { pathLength: [0, 1] }, { duration: 0.3, at: '-0.1' }],
  ]);
}

async load() {
  this.animate('li', { opacity: [0, 1] }, { delay: stagger(0.04) });
  await this.animate(this.visits, await this.fetchTotal(), { duration: 1.2 });
}`,
      api: [
        ['animate(target, keyframes, options)', 'A selector (inside the component), element, list or ElementRef.'],
        ['animate(signal, to, options)', 'A motionSignal or springSignal: count up, then bind it with [motionStyle].'],
        ['animate([...steps])', 'A sequence; `at` places a step: \'-0.2\', \'<\', a time or a label.'],
        ['Controls', 'Await it, or stop(), pause(), play(), complete(), speed, time. animate.stop() stops all it started.'],
        ['provideMotionConfig', 'reducedMotion: \'user\' (default: movement jumps, fades play), \'always\' or \'never\'.'],
      ],
      example: '/examples/animate-code',
    },
    {
      id: 'layout', title: 'Layout Animations', since: '2.2',
      intro: 'Change the layout however you like (reorder, filter, flex to grid, a class) and motionLayout animates each element from where it was to where it is now. motionLayoutId hands one element\'s place to the next with the same id: sliding tab pills, and thumbnails that grow into a lightbox and fly back.',
      code: `<!-- Glides to its new place and size -->
@for (p of photos(); track p.id) {
  <div class="cell" motionLayout>
    <img [src]="p.src" />
    <span motionLayoutCorrect>{{ p.title }}</span>
  </div>
}

<!-- Shared element: a new pill starts where the last one was -->
@for (tab of tabs; track tab) {
  <button (click)="active.set(tab)">
    @if (active() === tab) { <span class="pill" motionLayoutId="pill"></span> }
    {{ tab }}
  </button>
}`,
      api: [
        ['motionLayout', 'Position and size; "position" only moves, "size" only resizes.'],
        ['motionLayoutId', 'Shared id. While two are mounted the newer shows; remove it and the older flies back from it.'],
        ['motionLayoutCorrect', 'On content inside: counter-scaled, so text keeps its size. Corner radii are corrected for you.'],
        ['layoutTransition', 'The transition (a spring by default). Events: layoutAnimationStart, layoutAnimationComplete.'],
      ],
      example: '/examples/layout',
    },
  ];
}
