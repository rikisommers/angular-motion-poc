import { Type } from '@angular/core';
import { ProNavLaunchComponent } from './sections/navbar/nav-launch.component';
import { ProHeroRevealComponent } from './sections/hero/hero-reveal.component';
import { ProHeroRotatingComponent } from './sections/hero/hero-rotating.component';
import { ProHeroTerminalComponent } from './sections/hero/hero-terminal.component';
import { ProLogoWallComponent } from './sections/logos/logo-wall.component';
import { ProBentoComponent } from './sections/features/bento.component';
import { ProPricingTiersComponent } from './sections/pricing/pricing-tiers.component';
import { ProPricingSliderComponent } from './sections/pricing/pricing-slider.component';
import { ProFaqComponent } from './sections/faq/faq.component';
import { ProTestimonialMarqueeComponent } from './sections/testimonials/testimonial-marquee.component';
import { ProCtaPanelComponent } from './sections/cta/cta-panel.component';
import { ProCtaSignupComponent } from './sections/cta/cta-signup.component';
import { ProFooterColumnsComponent } from './sections/footer/footer-columns.component';
import { ProFooterMinimalComponent } from './sections/footer/footer-minimal.component';
import {
  GradientDemo, MarqueeDemo, RotatingDemo, ScrambleDemo, SplitTextDemo, TickerDemo, TypewriterDemo,
} from './components/demos';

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

export interface ProBlock {
  id: string; tier: Tier; title: string; description: string; category: string;
  /** The live component rendered in the gallery. */
  component: Type<unknown>;
  /** ngx-motion features it leans on, shown as tags. */
  uses: string[];
}

export const TEMPLATES: ProTemplate[] = [
  {
    id: 'launch', tier: 'pro', title: 'Launch',
    description: 'SaaS landing page for a fictional status-page product: hero, logos, bento features, pricing, testimonials, FAQ and footer.',
    route: '/templates/launch',
    sections: ['navbar-launch', 'hero-reveal', 'logo-wall', 'bento', 'pricing-tiers', 'testimonial-marquee', 'faq', 'cta-panel', 'footer-columns'],
  },
  {
    id: 'studio', tier: 'pro', title: 'Studio',
    description: 'Multi-page agency site on a light theme: curtain route transitions, a project index with hover preview, case studies, about and an animated contact brief.',
    route: '/templates/studio',
    sections: [],
    pages: ['Work index', 'Case study ×4', 'Studio', 'Contact'],
  },
];

export const SECTIONS: ProBlock[] = [
  { id: 'navbar-launch', tier: 'pro', category: 'Navigation', title: 'Sticky navbar', component: ProNavLaunchComponent,
    description: 'Blurred sticky bar; the mobile menu drops in with staggered links and animates out on close.', uses: ['motionIf', 'exit', 'stagger', 'whileTap'] },
  { id: 'hero-reveal', tier: 'pro', category: 'Hero', title: 'Hero: masked reveal', component: ProHeroRevealComponent,
    description: 'Headline rises letter by letter from a mask, then a product board whose uptime rows wipe in.', uses: ['split text', 'clipPath', 'repeat'] },
  { id: 'hero-rotating', tier: 'pro', category: 'Hero', title: 'Hero: rotating word', component: ProHeroRotatingComponent,
    description: 'Split layout with an email capture and a live incident timeline that posts update by update.', uses: ['rotating words', 'stagger', 'number ticker'] },
  { id: 'hero-terminal', tier: 'pro', category: 'Hero', title: 'Hero: terminal', component: ProHeroTerminalComponent,
    description: 'Developer hero: a command types itself, the output prints line by line, the key phrase shimmers.', uses: ['typewriter', 'delayChildren', 'gradient sweep'] },
  { id: 'logo-wall', tier: 'pro', category: 'Social proof', title: 'Logo wall', component: ProLogoWallComponent,
    description: 'Bordered grid of wordmarks that fades up tile by tile on first view.', uses: ['runInView', 'stagger'] },
  { id: 'testimonial-marquee', tier: 'pro', category: 'Social proof', title: 'Testimonial marquee', component: ProTestimonialMarqueeComponent,
    description: 'Two rows of quotes drifting in opposite directions; hover pauses a row.', uses: ['marquee', 'runInView'] },
  { id: 'bento', tier: 'pro', category: 'Features', title: 'Bento features', component: ProBentoComponent,
    description: 'Six cells, each with a small live illustration: bars, a ticker, avatars, a decoding domain, an event log, a marquee.', uses: ['runInView', 'stagger', 'spring', 'number ticker', 'scramble'] },
  { id: 'pricing-tiers', tier: 'pro', category: 'Pricing', title: 'Pricing: three tiers', component: ProPricingTiersComponent,
    description: 'Monthly/yearly switch with a spring thumb; prices ease to their new values.', uses: ['animate on state', 'spring', 'number ticker'] },
  { id: 'pricing-slider', tier: 'pro', category: 'Pricing', title: 'Pricing: usage slider', component: ProPricingSliderComponent,
    description: 'Drag the subscriber count; price and unit rate ease, the plan name rolls over.', uses: ['number ticker', 'animate on state'] },
  { id: 'faq', tier: 'pro', category: 'FAQ', title: 'FAQ accordion', component: ProFaqComponent,
    description: 'Accessible accordion: height opens to fit, answers fade up, the plus turns to a cross.', uses: ['animate on state', 'spring', 'runInView'] },
  { id: 'cta-panel', tier: 'pro', category: 'CTA', title: 'CTA: accent panel', component: ProCtaPanelComponent,
    description: 'Solid accent panel that scales into place; the headline rises word by word.', uses: ['runInView', 'split text'] },
  { id: 'cta-signup', tier: 'pro', category: 'CTA', title: 'CTA: signup', component: ProCtaSignupComponent,
    description: 'Email capture that swaps to a confirmation with an exit-then-enter animation.', uses: ['motionIf', 'exit', 'spring'] },
  { id: 'footer-columns', tier: 'pro', category: 'Footer', title: 'Footer: columns and wordmark', component: ProFooterColumnsComponent,
    description: 'Link columns over an oversized wordmark that rises letter by letter.', uses: ['runInView', 'stagger'] },
  { id: 'footer-minimal', tier: 'pro', category: 'Footer', title: 'Footer: minimal', component: ProFooterMinimalComponent,
    description: 'One row: brand, links with drawn underlines, a pulsing status dot.', uses: ['repeat'] },
];

export const COMPONENTS: ProBlock[] = [
  { id: 'split-text', tier: 'pro', category: 'Text', title: 'Split text', component: SplitTextDemo,
    description: 'Masked or blurred reveal by word or letter, on load or in view.', uses: ['stagger', 'runInView'] },
  { id: 'typewriter', tier: 'pro', category: 'Text', title: 'Typewriter', component: TypewriterDemo,
    description: 'Types, holds, deletes, cycles. Blinking caret.', uses: ['repeat'] },
  { id: 'scramble', tier: 'pro', category: 'Text', title: 'Scramble', component: ScrambleDemo,
    description: 'Decodes from random glyphs without shifting the layout. Plays in view or on hover.', uses: [] },
  { id: 'number-ticker', tier: 'pro', category: 'Text', title: 'Number ticker', component: TickerDemo,
    description: 'Counts up in view, then eases to any new value.', uses: ['motion animate()'] },
  { id: 'gradient-sweep', tier: 'pro', category: 'Text', title: 'Gradient sweep', component: GradientDemo,
    description: 'A band of accent colour travels through the text on a loop.', uses: ['repeat', 'repeatDelay'] },
  { id: 'rotating-words', tier: 'pro', category: 'Text', title: 'Rotating words', component: RotatingDemo,
    description: 'Words roll through one slot sized to the longest, so nothing around it moves.', uses: ['animate on state'] },
  { id: 'marquee', tier: 'pro', category: 'Layout', title: 'Marquee', component: MarqueeDemo,
    description: 'Seamless loop of any template, pauses on hover and focus, fades at the edges.', uses: [] },
];
