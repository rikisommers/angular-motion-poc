/*
 * Kept free of component imports: the app shell reads this list (for the
 * template pager) and must not pull the Pro sections into the main bundle.
 */

/**
 * Everything in the Templates area. `tier` is the only thing payment gating
 * would read later (e.g. hide source for 'pro'); nothing is gated today.
 */
export type Tier = 'free' | 'pro';

export interface ProTemplate {
  id: string; tier: Tier; title: string; description: string; route: string; sections: string[];
  /** For multi-page templates: the pages it ships. */
  pages?: string[];
}

export const TEMPLATES: ProTemplate[] = [
  {
    id: 'launch', tier: 'pro', title: 'Launch',
    description: 'SaaS landing page for a fictional status-page product: hero, logos, bento features, pricing, testimonials, FAQ and footer.',
    route: '/templates/launch',
    sections: ['navbar-launch', 'hero-reveal', 'logo-wall', 'bento', 'pricing-tiers', 'testimonial-marquee', 'faq', 'cta-panel', 'footer-columns'],
  },
  {
    id: 'agent', tier: 'pro', title: 'Agent',
    description: 'AI product landing page: a chat demo that runs tools and streams its answer, a cursor-following light, magnetic buttons, tilt cards, swipe-to-approve and a draggable carousel.',
    route: '/templates/agent',
    sections: ['navbar-launch', 'hero-agent', 'logo-wall', 'tilt-features', 'swipe-review', 'use-case-carousel', 'pricing-tiers', 'faq', 'cta-panel', 'footer-columns'],
  },
  {
    id: 'app', tier: 'pro', title: 'App',
    description: 'Mobile app launch page: a phone whose flashcards you can swipe, a pinned scroll story where the phone turns and changes screen, a velocity marquee and a draggable tour of every screen.',
    route: '/templates/app',
    sections: ['navbar-launch', 'hero-phone', 'scroll-story', 'velocity-marquee', 'tilt-features', 'pricing-tiers', 'faq', 'cta-panel', 'footer-minimal'],
  },
  {
    id: 'desk', tier: 'pro', title: 'Desk',
    description: 'Playful portfolio: a desk of polaroids, notes and odds and ends you can pick up and throw, work that slides sideways as you scroll, tilt cards, a draggable quote carousel and a magnetic contact link.',
    route: '/templates/desk',
    sections: ['navbar-launch', 'hero-desk', 'horizontal-scroll', 'velocity-marquee', 'footer-minimal'],
  },
  {
    id: 'board', tier: 'pro', title: 'Board',
    description: 'Kanban board app: cards lift, follow the pointer and tilt as you drag; the others glide aside across columns and the card flies into its slot. Keyboard moves, label filters, add card, WIP limits and a details drawer.',
    route: '/templates/board',
    sections: [],
    pages: ['Board', 'Task drawer'],
  },
  {
    id: 'studio', tier: 'pro', title: 'Studio',
    description: 'Multi-page agency site on a light theme: curtain route transitions, a project index with hover preview, case studies, about and an animated contact brief.',
    route: '/templates/studio',
    sections: [],
    pages: ['Work index', 'Case study ×4', 'Studio', 'Contact'],
  },
  {
    id: 'canvas', tier: 'pro', title: 'Canvas',
    description: 'Infinite gallery: an endless grid of works you pan in any direction (drag, wheel, trackpad, arrow keys). A work flies from its tile into a detail view and back.',
    route: '/templates/canvas',
    sections: [],
    pages: ['Infinite grid', 'Detail view'],
  },
  {
    id: 'album', tier: 'pro', title: 'Album',
    description: 'Photo library: filters and grid sizes re-flow with layout animations (cells glide and resize, the selected pill slides), photos grow out of the grid into a lightbox you can swipe through, and fly back on close. Favourites, keyboard and a phone layout.',
    route: '/templates/album',
    sections: [],
    pages: ['Library', 'Lightbox'],
  },
  {
    id: 'dashboard', tier: 'pro', title: 'Pulse',
    description: 'Analytics dashboard: switch project or range and everything re-targets. Numbers count on springs, the chart line morphs point by point with a spring crosshair, channels and top pages re-sort with layout animations, a live feed slides events in and out, and the sidebar collapses.',
    route: '/templates/dashboard',
    sections: [],
    pages: ['Overview'],
  },
  {
    id: 'shop', tier: 'pro', title: 'Shop',
    description: 'E-commerce for a fictional ceramics studio: the catalog re-flows as you filter and sort, product images carry over between pages, add to cart flies into the cart, and a cart drawer with a free-shipping meter.',
    route: '/templates/shop',
    sections: [],
    pages: ['Catalog', 'Product ×12', 'Cart drawer'],
  },
];
