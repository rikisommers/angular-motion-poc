import { Type } from '@angular/core';
import { KitNavLaunchComponent } from './sections/navbar/nav-launch.component';
import { KitHeroRevealComponent } from './sections/hero/hero-reveal.component';
import { KitHeroRotatingComponent } from './sections/hero/hero-rotating.component';
import { KitHeroTerminalComponent } from './sections/hero/hero-terminal.component';
import { KitLogoWallComponent } from './sections/logos/logo-wall.component';
import { KitBentoComponent } from './sections/features/bento.component';
import { KitPricingTiersComponent } from './sections/pricing/pricing-tiers.component';
import { KitPricingSliderComponent } from './sections/pricing/pricing-slider.component';
import { KitFaqComponent } from './sections/faq/faq.component';
import { KitTestimonialMarqueeComponent } from './sections/testimonials/testimonial-marquee.component';
import { KitCtaPanelComponent } from './sections/cta/cta-panel.component';
import { KitCtaSignupComponent } from './sections/cta/cta-signup.component';
import { KitFooterColumnsComponent } from './sections/footer/footer-columns.component';
import { KitFooterMinimalComponent } from './sections/footer/footer-minimal.component';
import { KitHeroParallaxComponent } from './sections/hero/hero-parallax.component';
import { KitScrollStoryComponent } from './sections/scroll/scroll-story.component';
import { KitHorizontalScrollComponent } from './sections/scroll/horizontal-scroll.component';
import { KitVelocityMarqueeComponent } from './sections/scroll/velocity-marquee.component';
import { KitHeroAgentComponent } from './sections/hero/hero-agent.component';
import { KitHeroPhoneComponent } from './sections/hero/hero-phone.component';
import { KitHeroDeskComponent } from './sections/hero/hero-desk.component';
import { KitTiltFeaturesComponent } from './sections/features/tilt-features.component';
import { KitSwipeReviewComponent } from './sections/showcase/swipe-review.component';
import { KitUseCaseCarouselComponent } from './sections/showcase/use-case-carousel.component';
import {
  CommerceDemo, DrawerDemo, GradientDemo, MarqueeDemo, RotatingDemo, ScrambleDemo, SplitTextDemo, TickerDemo, TypewriterDemo,
} from './components/demos';

import { KitTemplate, TEMPLATES } from './templates.list';

export type { KitTemplate };
export { TEMPLATES };

export interface KitBlock {
  id: string; title: string; description: string; category: string;
  /** The live component rendered in the gallery. */
  component: Type<unknown>;
  /** ngx-motion features it leans on, shown as tags. */
  uses: string[];
}

export const SECTIONS: KitBlock[] = [
  { id: 'navbar-launch', category: 'Navigation', title: 'Sticky navbar', component: KitNavLaunchComponent,
    description: 'Blurred sticky bar; the mobile menu drops in with staggered links and animates out on close.', uses: ['motionIf', 'exit', 'stagger', 'whileTap'] },
  { id: 'hero-reveal', category: 'Hero', title: 'Hero: masked reveal', component: KitHeroRevealComponent,
    description: 'Headline rises letter by letter from a mask, then a product board whose uptime rows wipe in.', uses: ['split text', 'clipPath', 'repeat'] },
  { id: 'hero-rotating', category: 'Hero', title: 'Hero: rotating word', component: KitHeroRotatingComponent,
    description: 'Split layout with an email capture and a live incident timeline that posts update by update.', uses: ['rotating words', 'stagger', 'number ticker'] },
  { id: 'hero-terminal', category: 'Hero', title: 'Hero: terminal', component: KitHeroTerminalComponent,
    description: 'Developer hero: a command types itself, the output prints line by line, the key phrase shimmers.', uses: ['typewriter', 'delayChildren', 'gradient sweep'] },
  { id: 'hero-parallax', category: 'Hero', title: 'Hero: parallax layers', component: KitHeroParallaxComponent,
    description: 'Copy, visual and glow leave at different speeds as the hero scrolls away.', uses: ['motionScroll', 'split text'] },
  { id: 'hero-agent', category: 'Hero', title: 'Hero: AI agent', component: KitHeroAgentComponent,
    description: 'A light that follows the pointer, magnetic buttons, and a chat demo that types, runs tools and streams its answer.', uses: ['motionFollowPointer', 'motionMagnetic', 'split text'] },
  { id: 'hero-phone', category: 'Hero', title: 'Hero: app phone', component: KitHeroPhoneComponent,
    description: 'A phone with flashcards you can swipe; it sinks and turns as you scroll while floating badges drift at their own speeds.', uses: ['motionDrag', 'motionScroll', 'motionMagnetic'] },
  { id: 'hero-desk', category: 'Hero', title: 'Hero: desk', component: KitHeroDeskComponent,
    description: 'A desk of polaroids, notes and odds and ends to pick up and throw; the last one picked up comes to the top, and "Tidy up" springs them back.', uses: ['motionDrag', 'motionFollowPointer', 'moveTo'] },
  { id: 'scroll-story', category: 'Scroll', title: 'Pinned scroll story', component: KitScrollStoryComponent,
    description: 'A sticky stage whose captions cross-fade with the scroll; project a visual and drive it from the story progress.', uses: ['motionScroll', 'progress signal', 'sticky'] },
  { id: 'horizontal-scroll', category: 'Scroll', title: 'Horizontal scroll track', component: KitHorizontalScrollComponent,
    description: 'The section pins and its cards slide sideways, one pixel across for every pixel down.', uses: ['motionScroll', 'sticky'] },
  { id: 'velocity-marquee', category: 'Scroll', title: 'Velocity marquee', component: KitVelocityMarqueeComponent,
    description: 'Oversized marquee rows that skew with your scroll speed and settle when you stop.', uses: ['scroll velocity', 'marquee'] },
  { id: 'logo-wall', category: 'Social proof', title: 'Logo wall', component: KitLogoWallComponent,
    description: 'Bordered grid of wordmarks that fades up tile by tile on first view.', uses: ['runInView', 'stagger'] },
  { id: 'testimonial-marquee', category: 'Social proof', title: 'Testimonial marquee', component: KitTestimonialMarqueeComponent,
    description: 'Two rows of quotes drifting in opposite directions; hover pauses a row.', uses: ['marquee', 'runInView'] },
  { id: 'bento', category: 'Features', title: 'Bento features', component: KitBentoComponent,
    description: 'Six cells, each with a small live illustration: bars, a ticker, avatars, a decoding domain, an event log, a marquee.', uses: ['runInView', 'stagger', 'spring', 'number ticker', 'scramble'] },
  { id: 'tilt-features', category: 'Features', title: 'Tilt feature cards', component: KitTiltFeaturesComponent,
    description: 'Cards tilt toward the pointer in 3D with a glare that follows it.', uses: ['motionTilt', 'runInView', 'stagger'] },
  { id: 'swipe-review', category: 'Interactive', title: 'Swipe to review', component: KitSwipeReviewComponent,
    description: 'A stack of proposed actions: drag right to approve, left to send back; the next card rises into place.', uses: ['motionDrag', 'spring', 'number ticker'] },
  { id: 'use-case-carousel', category: 'Interactive', title: 'Draggable carousel', component: KitUseCaseCarouselComponent,
    description: 'Cards you drag or flick sideways; they snap into place. Buttons, arrow keys and a progress bar.', uses: ['motionDrag', 'dragSnap', 'motionTilt'] },
  { id: 'pricing-tiers', category: 'Pricing', title: 'Pricing: three tiers', component: KitPricingTiersComponent,
    description: 'Monthly/yearly switch with a spring thumb; prices ease to their new values.', uses: ['animate on state', 'spring', 'number ticker'] },
  { id: 'pricing-slider', category: 'Pricing', title: 'Pricing: usage slider', component: KitPricingSliderComponent,
    description: 'Drag the subscriber count; price and unit rate ease, the plan name rolls over.', uses: ['number ticker', 'animate on state'] },
  { id: 'faq', category: 'FAQ', title: 'FAQ accordion', component: KitFaqComponent,
    description: 'Accessible accordion: height opens to fit, answers fade up, the plus turns to a cross.', uses: ['animate on state', 'spring', 'runInView'] },
  { id: 'cta-panel', category: 'CTA', title: 'CTA: accent panel', component: KitCtaPanelComponent,
    description: 'Solid accent panel that scales into place; the headline rises word by word.', uses: ['runInView', 'split text'] },
  { id: 'cta-signup', category: 'CTA', title: 'CTA: signup', component: KitCtaSignupComponent,
    description: 'Email capture that swaps to a confirmation with an exit-then-enter animation.', uses: ['motionIf', 'exit', 'spring'] },
  { id: 'footer-columns', category: 'Footer', title: 'Footer: columns and wordmark', component: KitFooterColumnsComponent,
    description: 'Link columns over an oversized wordmark that rises letter by letter.', uses: ['runInView', 'stagger'] },
  { id: 'footer-minimal', category: 'Footer', title: 'Footer: minimal', component: KitFooterMinimalComponent,
    description: 'One row: brand, links with drawn underlines, a pulsing status dot.', uses: ['repeat'] },
];

export const COMPONENTS: KitBlock[] = [
  { id: 'split-text', category: 'Text', title: 'Split text', component: SplitTextDemo,
    description: 'Masked or blurred reveal by word or letter, on load or in view.', uses: ['stagger', 'runInView'] },
  { id: 'typewriter', category: 'Text', title: 'Typewriter', component: TypewriterDemo,
    description: 'Types, holds, deletes, cycles. Blinking caret.', uses: ['repeat'] },
  { id: 'scramble', category: 'Text', title: 'Scramble', component: ScrambleDemo,
    description: 'Decodes from random glyphs without shifting the layout. Plays in view or on hover.', uses: [] },
  { id: 'number-ticker', category: 'Text', title: 'Number ticker', component: TickerDemo,
    description: 'Counts up in view, then eases to any new value.', uses: ['motion animate()'] },
  { id: 'gradient-sweep', category: 'Text', title: 'Gradient sweep', component: GradientDemo,
    description: 'A band of accent colour travels through the text on a loop.', uses: ['repeat', 'repeatDelay'] },
  { id: 'rotating-words', category: 'Text', title: 'Rotating words', component: RotatingDemo,
    description: 'Words roll through one slot sized to the longest, so nothing around it moves.', uses: ['animate on state'] },
  { id: 'marquee', category: 'Layout', title: 'Marquee', component: MarqueeDemo,
    description: 'Seamless loop of any template, pauses on hover and focus, fades at the edges.', uses: [] },
  { id: 'drawer', category: 'Overlay', title: 'Drawer', component: DrawerDemo,
    description: 'Side sheet that slides in over a scrim and out before it leaves. Modal: focus in and back, Esc and scrim close.', uses: ['motionIf', 'exit'] },
  { id: 'swatches-stepper', category: 'Commerce', title: 'Swatches and stepper', component: CommerceDemo,
    description: 'Colour swatches with a ring that springs to the choice, and a quantity stepper whose number rolls with the change.', uses: ['spring', 'animate on state'] },
];
