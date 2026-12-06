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
import { ProHeroParallaxComponent } from './sections/hero/hero-parallax.component';
import { ProScrollStoryComponent } from './sections/scroll/scroll-story.component';
import { ProHorizontalScrollComponent } from './sections/scroll/horizontal-scroll.component';
import { ProVelocityMarqueeComponent } from './sections/scroll/velocity-marquee.component';
import { ProHeroAgentComponent } from './sections/hero/hero-agent.component';
import { ProHeroPhoneComponent } from './sections/hero/hero-phone.component';
import { ProHeroDeskComponent } from './sections/hero/hero-desk.component';
import { ProTiltFeaturesComponent } from './sections/features/tilt-features.component';
import { ProSwipeReviewComponent } from './sections/showcase/swipe-review.component';
import { ProUseCaseCarouselComponent } from './sections/showcase/use-case-carousel.component';
import {
  CommerceDemo, DrawerDemo, GradientDemo, MarqueeDemo, RotatingDemo, ScrambleDemo, SplitTextDemo, TickerDemo, TypewriterDemo,
} from './components/demos';

import { ProTemplate, TEMPLATES, Tier } from './templates.list';

export type { ProTemplate, Tier };
export { TEMPLATES };

export interface ProBlock {
  id: string; tier: Tier; title: string; description: string; category: string;
  /** The live component rendered in the gallery. */
  component: Type<unknown>;
  /** ngx-motion features it leans on, shown as tags. */
  uses: string[];
}

export const SECTIONS: ProBlock[] = [
  { id: 'navbar-launch', tier: 'pro', category: 'Navigation', title: 'Sticky navbar', component: ProNavLaunchComponent,
    description: 'Blurred sticky bar; the mobile menu drops in with staggered links and animates out on close.', uses: ['motionIf', 'exit', 'stagger', 'whileTap'] },
  { id: 'hero-reveal', tier: 'pro', category: 'Hero', title: 'Hero: masked reveal', component: ProHeroRevealComponent,
    description: 'Headline rises letter by letter from a mask, then a product board whose uptime rows wipe in.', uses: ['split text', 'clipPath', 'repeat'] },
  { id: 'hero-rotating', tier: 'pro', category: 'Hero', title: 'Hero: rotating word', component: ProHeroRotatingComponent,
    description: 'Split layout with an email capture and a live incident timeline that posts update by update.', uses: ['rotating words', 'stagger', 'number ticker'] },
  { id: 'hero-terminal', tier: 'pro', category: 'Hero', title: 'Hero: terminal', component: ProHeroTerminalComponent,
    description: 'Developer hero: a command types itself, the output prints line by line, the key phrase shimmers.', uses: ['typewriter', 'delayChildren', 'gradient sweep'] },
  { id: 'hero-parallax', tier: 'pro', category: 'Hero', title: 'Hero: parallax layers', component: ProHeroParallaxComponent,
    description: 'Copy, visual and glow leave at different speeds as the hero scrolls away.', uses: ['motionScroll', 'split text'] },
  { id: 'hero-agent', tier: 'pro', category: 'Hero', title: 'Hero: AI agent', component: ProHeroAgentComponent,
    description: 'A light that follows the pointer, magnetic buttons, and a chat demo that types, runs tools and streams its answer.', uses: ['motionFollowPointer', 'motionMagnetic', 'split text'] },
  { id: 'hero-phone', tier: 'pro', category: 'Hero', title: 'Hero: app phone', component: ProHeroPhoneComponent,
    description: 'A phone with flashcards you can swipe; it sinks and turns as you scroll while floating badges drift at their own speeds.', uses: ['motionDrag', 'motionScroll', 'motionMagnetic'] },
  { id: 'hero-desk', tier: 'pro', category: 'Hero', title: 'Hero: desk', component: ProHeroDeskComponent,
    description: 'A desk of polaroids, notes and odds and ends to pick up and throw; the last one picked up comes to the top, and "Tidy up" springs them back.', uses: ['motionDrag', 'motionFollowPointer', 'moveTo'] },
  { id: 'scroll-story', tier: 'pro', category: 'Scroll', title: 'Pinned scroll story', component: ProScrollStoryComponent,
    description: 'A sticky stage whose captions cross-fade with the scroll; project a visual and drive it from the story progress.', uses: ['motionScroll', 'progress signal', 'sticky'] },
  { id: 'horizontal-scroll', tier: 'pro', category: 'Scroll', title: 'Horizontal scroll track', component: ProHorizontalScrollComponent,
    description: 'The section pins and its cards slide sideways, one pixel across for every pixel down.', uses: ['motionScroll', 'sticky'] },
  { id: 'velocity-marquee', tier: 'pro', category: 'Scroll', title: 'Velocity marquee', component: ProVelocityMarqueeComponent,
    description: 'Oversized marquee rows that skew with your scroll speed and settle when you stop.', uses: ['scroll velocity', 'marquee'] },
  { id: 'logo-wall', tier: 'pro', category: 'Social proof', title: 'Logo wall', component: ProLogoWallComponent,
    description: 'Bordered grid of wordmarks that fades up tile by tile on first view.', uses: ['runInView', 'stagger'] },
  { id: 'testimonial-marquee', tier: 'pro', category: 'Social proof', title: 'Testimonial marquee', component: ProTestimonialMarqueeComponent,
    description: 'Two rows of quotes drifting in opposite directions; hover pauses a row.', uses: ['marquee', 'runInView'] },
  { id: 'bento', tier: 'pro', category: 'Features', title: 'Bento features', component: ProBentoComponent,
    description: 'Six cells, each with a small live illustration: bars, a ticker, avatars, a decoding domain, an event log, a marquee.', uses: ['runInView', 'stagger', 'spring', 'number ticker', 'scramble'] },
  { id: 'tilt-features', tier: 'pro', category: 'Features', title: 'Tilt feature cards', component: ProTiltFeaturesComponent,
    description: 'Cards tilt toward the pointer in 3D with a glare that follows it.', uses: ['motionTilt', 'runInView', 'stagger'] },
  { id: 'swipe-review', tier: 'pro', category: 'Interactive', title: 'Swipe to review', component: ProSwipeReviewComponent,
    description: 'A stack of proposed actions: drag right to approve, left to send back; the next card rises into place.', uses: ['motionDrag', 'spring', 'number ticker'] },
  { id: 'use-case-carousel', tier: 'pro', category: 'Interactive', title: 'Draggable carousel', component: ProUseCaseCarouselComponent,
    description: 'Cards you drag or flick sideways; they snap into place. Buttons, arrow keys and a progress bar.', uses: ['motionDrag', 'dragSnap', 'motionTilt'] },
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
  { id: 'drawer', tier: 'pro', category: 'Overlay', title: 'Drawer', component: DrawerDemo,
    description: 'Side sheet that slides in over a scrim and out before it leaves. Modal: focus in and back, Esc and scrim close.', uses: ['motionIf', 'exit'] },
  { id: 'swatches-stepper', tier: 'pro', category: 'Commerce', title: 'Swatches and stepper', component: CommerceDemo,
    description: 'Colour swatches with a ring that springs to the choice, and a quantity stepper whose number rolls with the change.', uses: ['spring', 'animate on state'] },
];
