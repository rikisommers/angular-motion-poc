import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';
import { MotionMagneticDirective, MotionScrollDirective, ScrollOffset } from '@hilux/ngx-motion';
import { KitSplitTextComponent } from '../../components/split-text.component';
import { KitPhoneComponent } from '../../components/phone-frame.component';
import { KitSwipeStackComponent, SwipeEvent } from '../../components/swipe-stack.component';
import { KitCursorGlowComponent } from '../../components/cursor-glow.component';
import { EASE_OUT } from '../../shared/motion-presets';
import { KitButtonComponent, KitRevealDirective } from '../../ui';

export interface Flashcard { word: string; say: string; means: string; lang: string; }

/** From the top of the section until it has scrolled out. */
const OUT: ScrollOffset = ['start start', 'end start'];

/**
 * Mobile app hero: headline and magnetic calls to action beside a phone you
 * can actually use. Swipe its flashcards right ("Got it") or left ("Again");
 * the progress bar fills as you learn. As the page scrolls, the phone sinks
 * and turns while the floating badges drift at their own speeds.
 */
@Component({
  selector: 'kit-hero-phone',
  imports: [
    MotionMagneticDirective, MotionScrollDirective, KitSplitTextComponent, KitPhoneComponent, KitSwipeStackComponent, KitCursorGlowComponent,
    KitButtonComponent, KitRevealDirective,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './hero-phone.component.scss',
  templateUrl: './hero-phone.component.html',
})
export class KitHeroPhoneComponent {
  readonly kicker = input('New: speaking practice');
  readonly headline = input('Five minutes a day. A new language by spring.');
  readonly sub = input('Pip turns words into a quick daily swipe. Keep what you know, see the rest again tomorrow, at exactly the right moment.');
  readonly primaryCta = input('Get Pip, free');
  readonly secondaryCta = input('How it works');
  readonly rating = input('4.9 from 38,000 learners');
  readonly goal = input(10);
  readonly cards = input<Flashcard[]>([
    { lang: 'Spanish', word: 'la mariposa', say: 'mah-ree-POH-sah', means: 'the butterfly' },
    { lang: 'French', word: 'le parapluie', say: 'luh pah-rah-PLWEE', means: 'the umbrella' },
    { lang: 'Italian', word: 'la colazione', say: 'koh-lah-TSYOH-neh', means: 'breakfast' },
    { lang: 'German', word: 'die Brücke', say: 'dee BRÜK-uh', means: 'the bridge' },
    { lang: 'Portuguese', word: 'a saudade', say: 'sow-DAH-jee', means: 'a longing for something gone' },
    { lang: 'Japanese', word: 'ありがとう', say: 'a-ri-ga-tō', means: 'thank you' },
  ]);

  readonly learned = signal(3);
  readonly out = OUT;
  readonly ease = EASE_OUT;

  onSwipe(e: SwipeEvent<Flashcard>) {
    if (e.direction === 'right') this.learned.update(n => (n >= this.goal() ? 1 : n + 1));
  }
}
