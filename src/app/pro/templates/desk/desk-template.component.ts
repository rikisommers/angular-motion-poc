import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MotionMagneticDirective, MotionTiltDirective } from 'ngx-motion';
import { ProPageDirective } from '../../shared/pro-page';
import { NavLink, ProNavLaunchComponent } from '../../sections/navbar/nav-launch.component';
import { ProHeroDeskComponent } from '../../sections/hero/hero-desk.component';
import { HorizontalItem, ProHorizontalScrollComponent } from '../../sections/scroll/horizontal-scroll.component';
import { ProVelocityMarqueeComponent } from '../../sections/scroll/velocity-marquee.component';
import { ProFooterMinimalComponent } from '../../sections/footer/footer-minimal.component';
import { ProDragCarouselComponent } from '../../components/drag-carousel.component';
import { ProCursorGlowComponent } from '../../components/cursor-glow.component';
import { ProRevealDirective, ProRevealGroupDirective, ProSectionComponent, ProSectionHeaderComponent } from '../../ui';

interface Experiment { title: string; note: string; art: string; }
interface Quote { quote: string; name: string; role: string; }

/**
 * "Desk": a playful one-page portfolio for a fictional designer. The hero is
 * a desk of things you can pick up and throw around; selected work slides
 * sideways as you scroll; experiments tilt toward the pointer; kind words are
 * a draggable carousel; and the contact email pulls toward the cursor.
 */
@Component({
  selector: 'pro-desk-template',
  imports: [
    MotionMagneticDirective, MotionTiltDirective, ProPageDirective, ProNavLaunchComponent, ProHeroDeskComponent, ProHorizontalScrollComponent,
    ProVelocityMarqueeComponent, ProFooterMinimalComponent, ProDragCarouselComponent, ProCursorGlowComponent, ProRevealDirective, ProRevealGroupDirective,
    ProSectionComponent, ProSectionHeaderComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    :host { display: block; }
    .page { height: 100vh; overflow-y: auto; overflow-x: hidden; scroll-padding-top: 72px; position: relative; }
    /* Paper and a tangerine accent */
    .page[data-pro-theme='light'] { --pro-bg: #f4efe6; --pro-surface: #fbf8f2; --pro-surface-2: #ece5d8; --pro-border: #e0d8c9; --pro-border-strong: #cfc5b3;
      --pro-accent: #ff5a1f; --pro-accent-fg: #ffffff; --pro-accent-ink: #c2410c; }
    .page[data-pro-theme='dark'] { --pro-bg: #13110e; --pro-surface: #1b1814; --pro-surface-2: #25211b; --pro-border: #2e2922; --pro-border-strong: #40392f;
      --pro-accent: #ff7a45; --pro-accent-fg: #1a0a03; --pro-accent-ink: #ffa278; }

    /* Playground */
    .grid { margin-top: 48px; display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 20px; }
    .exp { display: block; border-radius: var(--pro-radius); overflow: hidden; background: var(--pro-surface); border: 1px solid var(--pro-border); }
    .art { aspect-ratio: 4 / 3; background: var(--art); }
    .exp div:last-child { padding: 16px 18px 18px; }
    .exp h3 { font-size: 16px; font-weight: 600; }
    .exp p { margin-top: 4px; font-size: 14px; color: var(--pro-muted); }

    /* Kind words */
    pro-drag-carousel { margin-top: 48px; }
    blockquote { margin: 0; height: 300px; box-sizing: border-box; display: flex; flex-direction: column; padding: 28px; border-radius: var(--pro-radius);
      background: var(--pro-surface); border: 1px solid var(--pro-border); }
    blockquote p { font-size: 20px; line-height: 1.4; letter-spacing: -0.01em; }
    blockquote footer { margin-top: auto; font-size: 14px; }
    blockquote footer span { display: block; color: var(--pro-subtle); }

    /* Contact */
    .contact { position: relative; overflow: hidden; padding: 140px 24px; text-align: center; border-top: 1px solid var(--pro-border); }
    .contact > *:not(pro-cursor-glow) { position: relative; z-index: 1; }
    .contact p { font-size: 18px; color: var(--pro-muted); }
    .mail { display: inline-block; margin-top: 20px; font-size: clamp(34px, 7vw, 96px); font-weight: 650; letter-spacing: -0.05em; line-height: 1.1;
      background: linear-gradient(currentColor, currentColor) 0 100% / 0 3px no-repeat; transition: background-size .5s cubic-bezier(.22, 1, .36, 1); }
    .mail:hover, .mail:focus-visible { background-size: 100% 3px; }
    .socials { margin-top: 40px; display: flex; justify-content: center; gap: 12px; flex-wrap: wrap; }
    .socials a { padding: 10px 18px; border-radius: 999px; border: 1px solid var(--pro-border-strong); font-size: 14px; transition: background .2s; }
    .socials a:hover { background: var(--pro-surface-2); }
  `],
  template: `
    <div class="page" proPage="light" id="top">
      <pro-nav-launch brand="Juno Park" [links]="links" cta="Get in touch" />
      <main>
        <pro-hero-desk />

        <div id="work">
          <pro-horizontal-scroll eyebrow="Selected work" title="A few things I'm proud of" subtitle="Keep scrolling; the projects slide past." [items]="work" />
        </div>

        <section proSection id="playground">
          <pro-section-header eyebrow="Playground" title="Experiments and side quests" subtitle="Small things made to learn something. Move your cursor over them." />
          <div class="grid" proRevealGroup>
            @for (e of experiments; track e.title) {
              <div proReveal>
                <a class="exp pro-glare" href="#" [motionTilt]="10" [style.--art]="e.art">
                  <div class="art" aria-hidden="true"></div>
                  <div><h3>{{ e.title }}</h3><p>{{ e.note }}</p></div>
                </a>
              </div>
            }
          </div>
        </section>

        <pro-velocity-marquee [words]="marquee" />

        <section proSection id="words">
          <pro-section-header eyebrow="Kind words" title="From people I've worked with" subtitle="Drag, flick or use the arrows." />
          <pro-drag-carousel proReveal [items]="quotes" label="Kind words" [itemWidth]="380" [gap]="20">
            <ng-template let-q>
              <blockquote>
                <p>“{{ q.quote }}”</p>
                <footer>{{ q.name }}<span>{{ q.role }}</span></footer>
              </blockquote>
            </ng-template>
          </pro-drag-carousel>
        </section>

        <section class="contact" id="contact">
          <pro-cursor-glow [size]="560" />
          <p proReveal>Have a project, or just want to say hi?</p>
          <a class="mail" href="#" [motionMagnetic]="0.12" [magneticRadius]="80" proReveal>juno&#64;example.com</a>
          <div class="socials" proReveal>
            @for (s of socials; track s) { <a href="#" [motionMagnetic]="0.3">{{ s }}</a> }
          </div>
        </section>
      </main>
      <pro-footer-minimal brand="Juno Park" [links]="footer" note="Based in Wellington, working everywhere" />
    </div>
  `,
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
