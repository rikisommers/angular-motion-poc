# ngx-motion Pro: premium templates plan

Status: draft, content only. No payments, licensing or gating yet.
Research date: December 2026.

## 1. What the market looks like

| Product | Free | Paid | Price |
|---|---|---|---|
| Motion+ (motion.dev) | Library and basic examples | 570+ example sources, 50 sections, premium components, AI kit | $399 one-time (personal). Business is per developer per year |
| Aceternity UI Pro | 100+ components | 200+ blocks, 15+ templates, 5 landing pages | $169–$199 one-time. Templates $49–$79 each |
| Magic UI Pro | 70+ components | 9+ templates (SaaS, AI, portfolio, changelog…), 50+ sections | $199 lifetime |
| React Bits Pro | Open-source components | 400 page blocks, 18 landing templates | $129–$349 one-time |
| Tailwind Plus | — | Blocks, templates, Catalyst kit | $299 personal |
| GSAP | Everything (free since April 2025) | — | Free |

Takeaways:
- **Give the library away and sell polished, composed content.** Motion, Aceternity and Magic UI all do this. The paid part is full templates and sections, not API features.
- **Pricing has converged on one-time $129–$399, lifetime updates, and a team tier at roughly 5–10x.**
- **Delivery has converged on a CLI registry (shadcn-style) plus an AI/MCP kit.** A private GitHub repo is the simpler fallback.
- **The Angular gap is real.** There's no Angular animated template or block product. spartan/ui and Zard UI are unanimated primitives. An Angular-native premium motion tier has no direct competitor.

Most common categories, by how often they appear across catalogues:
1. Hero sections.
2. SaaS / AI landing pages.
3. Text effects.
4. Pricing, FAQ, CTA and testimonial/logo marquees.
5. Bento and feature showcases.
6. Portfolio and agency sites.
7. Carousels and galleries.
8. Cursor and button effects.
9. Page transitions.
10. Navigation and mega menus.

**Guardrail: everything must be original.**
- Motion+'s licence forbids porting or reimplementing its premium APIs and FX.
- Aceternity and Magic UI designs are their own.
- We design our own layouts and effects and don't read paid source.

## 2. Product shape

- **Free (today):** single-concept examples (springs, stagger, presence…) and the docs.
- **Pro (new), three content types:**
  - **Templates:** full multi-section pages, and multi-page where routing is the point (agency, docs). Each is browsable as a live site.
  - **Sections:** drop-in blocks such as heroes, pricing, FAQ, bento and testimonials. Templates are built from them.
  - **Components:** premium interactive pieces such as a text-effects pack, number ticker, marquee, mega menu and morphing dialog.

Library features (scroll-linked values, layout animations…) stay free. Pro sells the craft, not the API.

## 3. Library prerequisites (free, in ngx-motion)

Most "high-end" sections need features ngx-motion doesn't have yet. In priority order, by how much content each one unlocks:

| # | Feature | Unlocks |
|---|---|---|
| L1 | **Scroll-linked values**: element/page scroll progress mapped to styles (`useScroll` + `useTransform` equivalent) | Parallax heroes, sticky feature scroll, scroll storytelling, progress bars, scroll-velocity marquee |
| L2 | **Layout / shared-element animations**: FLIP on layout change, a `layoutId` equivalent across views | Tab and nav indicators, mega menu, expanding cards, morphing dialog, gallery→detail |
| L3 | **Pointer-driven motion values**: springs that follow the pointer | Magnetic buttons, cursor followers, 3D tilt cards |
| L4 | **Drag**: constraints, inertia, snap | Draggable carousels, card stacks, sortable lists |
| L5 | **Utilities**: split text (chars/words/lines with masks), animate number, seamless marquee, SVG `pathLength` | Text-effects pack, tickers, logo walls, line drawings |

L5 can start inside Pro as components and graduate to the library later.

## 4. Content roadmap

Each phase ships something visible, ordered so it never waits on unbuilt library work.

### Phase 1: buildable now (no library work)
- **Template: SaaS landing ("Launch").**
  - Navbar with mobile menu (presence).
  - Hero with split-text reveal.
  - Logo marquee.
  - Bento features (`whileInView` stagger).
  - Pricing with a monthly/yearly toggle (presence swap).
  - FAQ accordion.
  - Testimonials.
  - CTA and footer.
- **Template: Agency / portfolio ("Studio"),** multi-page. It reuses our route transitions (page and elements) and adds a project grid, a case-study page and a contact page.
- **Components: Text effects pack:**
  - split reveal (chars, words, lines)
  - typewriter
  - scramble
  - number ticker
  - gradient sweep
  - rotating words
- **Sections, set 1:**
  - 3 heroes
  - 2 pricing
  - FAQ
  - testimonial marquee
  - logo wall
  - 2 CTAs
  - 2 footers
  - navbar with animated mobile menu

### Phase 2: after L1 (scroll-linked values). L1 and the scroll sections built, December 2026
- **Template: product launch / scroll story ("Reveal"):**
  - pinned sections
  - scroll-driven product reveal
  - progress indicator
  - parallax imagery
- **Sections:**
  - parallax hero
  - sticky feature scroller
  - scroll-progress header
  - scroll-velocity marquee
  - "stats count up on scroll"

### Phase 3: after L2 (layout / shared element)
- **Components:**
  - mega menu with a morphing highlight
  - morphing dialog/popover
  - animated tabs
  - expanding cards
- **Template: gallery / e-commerce ("Gallery").** Grid → detail with a shared-element image transition, plus a cart drawer (presence). Built as Canvas (gallery) and Shop (e-commerce), December 2026.
- ~~**Template: docs / changelog ("Docs")**~~ dropped: docs are not a good fit for motion.

### Phase 4: after L3/L4 (pointer and drag)
- **Components:**
  - magnetic buttons
  - cursor follower
  - 3D tilt cards
  - draggable carousel
  - swipe card stack
- **Template: AI product landing ("Agent")** combining the above with an animated chat demo. Built, December 2026.

## 5. Quality bar (what makes it "Pro")

Every Pro item must meet this checklist:
- **Original design** that matches the site's monochrome-plus-yellow look, and themeable via CSS variables.
- **Self-contained Angular standalone components** with no app-specific services, so they can be copied into any project.
- **Reduced motion:** honours `prefers-reduced-motion` (falls back to fades or instant states).
- **Performance:** animates transforms and opacity only, with no layout thrash, and passes a Lighthouse check.
- **SSR- and prerender-safe**, and correct at 390px wide and on desktop.
- **Accessible:** focus states, keyboard support, ARIA for menus, dialogs and tabs.
- **Documented:** a short page per item covering what it is, the techniques used, its inputs, and how to customise it.

## 6. How it lives in this repo (no gating yet)

- A new top-level **Templates** area (`/templates`):
  - a gallery with category filters and counts
  - a "Pro" tag
  - a featured/spotlight item
  - live preview: full-screen for templates, framed for sections
- Code layout: `src/app/pro/templates/<name>/`, `src/app/pro/sections/<category>/<name>/` and `src/app/pro/components/<name>/`.
- A registry with a `tier: 'free' | 'pro'` field, like the examples registry. Later, gating only means hiding the source view and code download for `pro` items.
- Shared design tokens for Pro content: colours, radii and type scale as CSS variables.
- Later, not now:
  - delivery (private repo, or an `ng add`/CLI registry, the Angular equivalent of the shadcn registry)
  - an MCP/AI kit
  - payments

## 7. Suggested first milestone

1. Text effects pack (Phase 1 components). It's needed by every hero.
2. Sections set 1, built from the pack.
3. The "Launch" SaaS template, assembled from those sections.
4. The `/templates` gallery page and registry, showing Launch plus the sections.

Library track in parallel: L1, scroll-linked values. It unblocks Phase 2 and is the single biggest gap.

### Milestone 1 status (December 2026): built, not yet released

- **Text effects pack** (`src/app/pro/components/`): split text, typewriter, scramble, number ticker, gradient sweep, rotating words, and marquee (pulled forward from L5).
- **Sections set 1** (`src/app/pro/sections/`), 14 in all:
  - navbar
  - 3 heroes (masked reveal, rotating word, terminal)
  - logo wall
  - testimonial marquee
  - bento features
  - 2 pricing (tiers, usage slider)
  - FAQ
  - 2 CTAs (accent panel, signup)
  - 2 footers (columns with wordmark, minimal)
- **Launch template** at `/templates/launch`, a full-page route with the site navbar hidden (`data.bare`).
- **`/templates` gallery**, with three tabs:
  - templates, with a live scaled thumbnail
  - sections, filterable by category and rendered when near the viewport
  - components, with replay
- **Registry** in `src/app/pro/registry.ts`, with a `tier` field.
- **Shared pieces:** `.pro` design tokens (`pro-theme.scss`), and a `proPage` directive that handles reduced motion through Motion's `skipAnimations` and keeps in-page links on the route.
- **Library fixes found while building**, both covered by specs:
  - `transition.delayChildren` is now honoured.
  - A `runInView` parent now runs full orchestration when it enters the viewport: nested children, children's own delays, and in-view children it drives. Before this, it animated its direct children flat.

### Studio template (December 2026): built

- `/templates/studio`, a multi-page agency site for a fictional studio, Fieldwork. It's on a light theme, done by overriding the `--pro-*` tokens.
- **Curtain route transition:** the `studioCurtain` canDeactivate guard covers the page with the destination's name, the route swaps, and the shell lifts the curtain on NavigationEnd.
- **Pages:**
  - work index, with a hover-driven sticky preview
  - four prerendered case studies, each with a clip-path cover reveal, in-view sections, stat tickers and a next-project link
  - about
  - contact, with spring chips and a presence swap on send
- Generated SVG cover art, so there are no image assets.
- Server routes are now registered (`withRoutes(serverRoutes)`), with `getPrerenderParams` for the case studies.

Not done yet:
- A source/code view per item.
- Per-item docs pages.
- Lighthouse pass.

### Light/dark themes and UI primitives (December 2026): built

- **Themes:** `pro-theme.scss` defines a dark and a light token set, scoped by `data-pro-theme`, so they nest.
  - `proPage="dark|light"` sets a page's default theme. The visitor's choice (`ProThemeService`, stored under `localStorage['pro-theme']` and synced across iframes) overrides it.
  - `pro-theme-toggle` flips the theme.
  - Launch defaults to dark and Studio to light; Studio has its own warm palette for each theme.
  - Accent-coloured text uses `--pro-accent-ink`, which darkens in light mode; `--pro-accent` is for fills.
- **Primitives** (`src/app/pro/ui`): button, badge, eyebrow, brand, status dot, avatar, card, check list, segmented, email capture, accordion, section, section header, reveal / reveal group, theme toggle, choice chips and arrow link.
  - Every section and template page is composed from these, plus the text-effect components.
  - Sections take their copy as inputs.
- **Gallery:** the chrome stays dark (`[followChoice]="false"`). A "Preview in Dark / Light" switch themes section frames, component frames and live thumbnails, and an opened template keeps the same choice.

### L1 scroll-linked values (December 2026): built

- **Library (free):** `motionScroll` directive in ngx-motion.
  - It maps keyframes to scroll progress as a scroll-driven animation, and exposes `progress()` and `velocity()` signals.
  - Targets: the element itself, the whole container, or another element. Offsets come from Motion; `SCROLL_WHILE_VISIBLE` and `SCROLL_THROUGH` are provided.
  - It auto-detects the nearest scroll container and warns in dev mode if that container isn't positioned. It respects reduced motion.
  - Not released yet (README "Unreleased").
- **Library fix:** a `runInView` element nested in another motion parent now plays its own children. This had broken the split-text heading in the CTA panel, Launch included.
- **Sections:** parallax hero, pinned scroll story (exposes progress for a projected visual), horizontal scroll track, velocity marquee, and a `pro-scroll-progress` primitive (also an option on the navbar).
- **Template:** a scroll-story template ("Reveal", a desk-lamp product page) was built, then dropped: too specific, and the lamp visual was weak. The sections stay; a better subject for a scroll-story template is still to be chosen.
- **Template pager:** every template has the examples-style overlay pager (prev / next / all templates, Esc). No top nav.
- **Bundle note:** Motion's scroll modules (about 8 kB) land in `main` once any lazy chunk uses `scroll()`. esbuild places them there because `main` already imports Motion's entry point. The initial total is about 515 kB against the 520 kB budget.
### Canvas template (December 2026): built

- `/templates/canvas`: Open Field, a fictional online exhibition of 30 generated works (seeded SVG, no image assets).
- **`pro-infinite-grid` (reusable component):**
  - An endless plane: items repeat in every direction.
  - Pan with the wheel or trackpad on both axes, drag with inertia, or the arrow keys. Tiles take keyboard focus and pan into view.
  - Only the visible window of tiles is rendered. Panning moves one transformed plane outside change detection, and tiles re-render only when the view crosses a cell boundary.
  - Tile content comes from an `ng-template`.
- **Detail view:**
  - The chosen work flies from its tile into the detail layout (FLIP with ngx-motion springs).
  - Prev/next with the buttons or the arrow keys; Esc or the backdrop closes.
  - On close it flies back to the nearest tile showing the current work.
  - Esc is captured, so it closes the detail view before the page pager sees it.

### Shop template (December 2026): built

- `/templates/shop`: Kiln, a fictional ceramics shop. Multi-page (catalog, 12 prerendered product pages) with a cart drawer. Generated SVG product art, no image assets.
- **Catalog:** category chips and a sort switch re-flow the grid with FLIP (cards that leave fade out, the rest glide, new ones grow in). Glaze dots preview colours on each card; quick add from the grid.
- **Shared element across routes:** the clicked card's image flies into the product page; going back, it lands on its card again at the saved scroll position (`ShopStore.flight`).
- **Product page:** swatches, quantity stepper, add to cart (a copy of the image arcs into the header's cart and the badge pops), check list, details accordion, related products.
- **Cart drawer:** lines enter and slide out on remove, steppers, free-shipping meter, subtotal ticker. Checkout is not wired up (content only).
- Cart is kept in localStorage, restored after hydration.
- **New primitives:** `pro-drawer`, `pro-quantity-stepper`, `pro-swatches` (also in the gallery's Components tab).
- **App:** routes with `data.ownTransitions` (Shop, Studio) skip the site-wide view-transition crossfade between their own pages.
- **Bundle notes:** component-level `providers` and `linkedSignal` each pulled about 2.5 kB of Angular core into `main` (nothing else in the app used them); the store is a root service and the product page uses plain signals. Initial total about 515 kB.

### L3/L4 pointer and drag, and the Agent template (December 2026): built

- **Library (free), not released yet (README "Unreleased"):**
  - `motionMagnetic`, `motionTilt` (also sets `--motion-pointer-x/y` for a glare) and `motionFollowPointer`. Springs; mouse and pen only; still with reduced motion.
  - `motionDrag`: axis, constraints (`'parent'`, an element or pixel bounds; works for elements larger than the parent, like carousel tracks), elastic edges, momentum, snap points, `moveTo()`, `x()`/`y()`/`dragging()` signals and start/move/end outputs. Swallows the click that ends a drag; sets `touch-action` per axis.
  - Specs for all four (38 library tests).
- **Pro components:** `pro-chat-demo` (a scripted agent conversation: typing, thinking, tool calls that check off and expand, streamed answer, result card; loops), `pro-drag-carousel`, `pro-swipe-stack`, `pro-cursor-glow`, and a `.pro-glare` utility in the theme.
- **Sections:** agent hero, tilt feature cards, swipe-to-review, use-case carousel.
- **Template:** `/templates/agent`, Relay, a fictional AI agent product (violet accent, dark by default).
- **Rolled into existing pages:**
  - Launch: magnetic hero and CTA buttons; tilt with glare on the bento cells.
  - Studio: a "View" bubble follows the pointer over the project index; magnetic footer link.
  - Shop: draggable "Pairs well with" carousel, tilting product image, magnetic add to cart.
  - Canvas: magnetic close and prev/next.
  - Examples: new Scroll-Linked, Pointer and Drag examples (grid tiles, sidebar, pager).
- **Dropped:** the docs template (not a good fit for motion).

### App and Desk templates (December 2026): built

- **App** (`/templates/app`): Pip, a fictional language-learning app (coral accent, light by default).
  - The hero phone holds a real swipe stack of flashcards ("Again" / "Got it" fills the progress bar). The phone sinks and turns as the hero scrolls out, and three badges drift at different speeds.
  - "How it works" is the pinned scroll story with a projected phone: it turns with the story's progress and its screen changes per step.
  - Also: a velocity marquee of greetings, tilt features, a draggable tour of six tilting phone screens, pricing, FAQ, CTA and a minimal footer.
- **Desk** (`/templates/desk`): Juno Park, a fictional designer's one-page portfolio (paper and tangerine, light by default).
  - The hero is a desk of polaroids, notes, a business card, a sticker, a ticket, a mug and a pencil. Each can be dragged and thrown and stays on the desk; the last one picked up comes to the top. A "drag me" label follows the pointer over them, and "Tidy up" springs everything back with `moveTo()`.
  - Also: selected work as a horizontal scroll track, a playground of tilt cards with glare, a velocity marquee, a draggable quote carousel, and a contact section with a magnetic email and a cursor glow.
- **New pieces:** `pro-phone` (a CSS phone frame), the `hero-phone` and `hero-desk` sections (in the gallery under Hero).
- **Examples page:** Scroll-Linked, Pointer and Drag moved up, right after Showcase and the route transitions (tiles, pager order, and a new "Featured" sidebar group).

### Board template, pan/swipe and reorder (December 2026): built

- **Library (2.1.0):** `motionPan` (pan events, `whilePan`, `swipe`) and drag-to-reorder lists (`motionReorderGroup` / `motionReorderItem`).
- **Board** (`/templates/board`): Lanes, a fictional team task board (blue accent, dark by default). An app screen rather than a landing page.
  - Drag uses the overlay pattern: `motionPan` detects the pick-up, the card lifts into a floating copy that follows the pointer and tilts with its speed, and a dashed placeholder moves through the lists (across columns too) while the other cards glide aside (FLIP). On release the card flies into its slot. Esc puts it back. The board auto-scrolls near its edges.
  - Cross-column moves recreate the card's element (each column has its own `@for`), which is why the drag is tracked on the window after the pick-up rather than by the card's own directive. Reorder directives stay single-list, like Framer's.
  - Keyboard: Alt + arrows move the focused card within and across columns; Enter opens it; moves are announced in a live region.
  - Also: label filters, add a card, column counters with a WIP limit that shakes when exceeded, sprint progress, and a details drawer (status buttons move the card; a checklist).
  - Touch: a grip handle starts the drag on coarse pointers, so the rest of the card still scrolls the board.

## 8. Decisions needed

- Name: "ngx-motion Pro"? A different brand?
- Should library features (L1–L4) stay free? Recommended: yes, as Motion does it.
- Delivery model when we get there: private repo, CLI registry, or both.
- Price anchor when we get there: one-time, in the $129–$249 range against competitors.
