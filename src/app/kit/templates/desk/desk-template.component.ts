import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MotionMagneticDirective, MotionTiltDirective } from '@hilux/ngx-motion';
import { KitPageDirective } from '../../shared/kit-page';
import { NavLink, KitNavLaunchComponent } from '../../sections/navbar/nav-launch.component';
import { KitHeroDeskComponent } from '../../sections/hero/hero-desk.component';
import { HorizontalItem, KitHorizontalScrollComponent } from '../../sections/scroll/horizontal-scroll.component';
import { KitVelocityMarqueeComponent } from '../../sections/scroll/velocity-marquee.component';
import { KitFooterMinimalComponent } from '../../sections/footer/footer-minimal.component';
import { KitDragCarouselComponent } from '../../components/drag-carousel.component';
import { KitCursorGlowComponent } from '../../components/cursor-glow.component';
import { KitRevealDirective, KitRevealGroupDirective, KitSectionComponent, KitSectionHeaderComponent } from '../../ui';

interface Experiment { title: string; note: string; art: string; }
interface Quote { quote: string; name: string; role: string; }

/**
 * "Desk": a playful one-page portfolio for a fictional designer. The hero is
 * a desk of things you can pick up and throw around; selected work slides
 * sideways as you scroll; experiments tilt toward the pointer; kind words are
 * a draggable carousel; and the contact email pulls toward the cursor.
 */
@Component({
  selector: 'kit-desk-template',
  imports: [
    MotionMagneticDirective, MotionTiltDirective, KitPageDirective, KitNavLaunchComponent, KitHeroDeskComponent, KitHorizontalScrollComponent,
    KitVelocityMarqueeComponent, KitFooterMinimalComponent, KitDragCarouselComponent, KitCursorGlowComponent, KitRevealDirective, KitRevealGroupDirective,
    KitSectionComponent, KitSectionHeaderComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './desk-template.component.scss',
  templateUrl: './desk-template.component.html',
})
export class DeskTemplateComponent {
  readonly links: NavLink[] = [
    { label: 'Work', href: '#work' },
    { label: 'Playground', href: '#playground' },
    { label: 'Kind words', href: '#words' },
    { label: 'Contact', href: '#contact' },
  ];
  readonly work: HorizontalItem[] = [
    { meta: '2026 · Transit app', title: 'Wayfinding for a city', text: 'A calmer journey planner: one screen per trip, live platform changes and a map you can read at a glance.',
      swatch: 'linear-gradient(150deg, #ff7a45, #ffd166 60%, #06d6a0)' },
    { meta: '2025 · Museum', title: 'Tiny planets', text: 'An interactive installation where visitors build planets from scanned rocks. Ran for six months, 90,000 planets made.',
      swatch: 'radial-gradient(circle at 40% 40%, #c4b5fd, #312e81 70%)' },
    { meta: '2025 · Fintech', title: 'Budgets that forgive', text: 'Reworked a budgeting app around weeks instead of months. Retention up 23% in the first quarter.',
      swatch: 'linear-gradient(135deg, #a7f3d0, #065f46)' },
    { meta: '2024 · Design system', title: 'Lantern UI', text: 'Tokens, 60 components and the docs to go with them, for a team of 40 across web and mobile.',
      swatch: 'linear-gradient(135deg, #fde68a, #f97316 70%, #7c2d12)' },
    { meta: '2023 · Illustration', title: 'Field guide to weeds', text: 'Forty illustrated species for a community gardening book, printed in two colours on recycled stock.',
      swatch: 'linear-gradient(160deg, #d9f99d, #4d7c0f)' },
  ];
  readonly experiments: Experiment[] = [
    { title: 'Bouncy type', note: 'Letters on springs you can flick.', art: 'repeating-linear-gradient(45deg, #ffd166 0 14px, #ff7a45 14px 28px)' },
    { title: 'Gradient garden', note: 'Flowers grown from noise.', art: 'radial-gradient(circle at 30% 70%, #f472b6, transparent 40%), radial-gradient(circle at 70% 30%, #a78bfa, transparent 45%), #fef3c7' },
    { title: 'Pocket synth', note: 'Four knobs, one good sound.', art: 'conic-gradient(from 90deg, #06d6a0, #118ab2, #073b4c, #06d6a0)' },
    { title: 'Weather in colour', note: 'A week of forecasts as a palette.', art: 'linear-gradient(90deg, #93c5fd 0 20%, #fde68a 20% 40%, #fdba74 40% 60%, #a5b4fc 60% 80%, #cbd5e1 80%)' },
    { title: 'Slow clock', note: 'Tells the time to the nearest hour.', art: 'radial-gradient(circle, #fbf8f2 0 30%, #1f2937 31% 33%, #fbf8f2 34%)' },
    { title: 'Paper shapes', note: 'Cut-outs that cast real shadows.', art: 'radial-gradient(circle at 35% 45%, #ff5a1f 0 22%, transparent 23%), linear-gradient(135deg, #e0d8c9, #f4efe6)' },
  ];
  readonly marquee = ['Available for freelance', 'From March 2027', 'Say hello'];
  readonly quotes: Quote[] = [
    { quote: 'Juno has a rare knack for making serious software feel friendly without making it silly.', name: 'Sam Rivera', role: 'Head of Product, transit app' },
    { quote: 'The installation was the most photographed room in the museum for six months straight.', name: 'Ana Lindqvist', role: 'Curator' },
    { quote: 'Our design system finally has docs people read. That alone was worth it.', name: 'Theo Grant', role: 'Engineering lead' },
    { quote: 'Fast, kind in critique, and always shows three options before committing to one.', name: 'Priya Natarajan', role: 'Founder, budgeting app' },
    { quote: 'I still have the weed field guide on my kitchen shelf. Beautiful work.', name: 'Mere Walker', role: 'Community garden organiser' },
  ];
  readonly socials = ['Read.cv', 'Instagram', 'Dribbble', 'LinkedIn'];
  readonly footer = ['Work', 'Playground', 'Colophon'];
}
