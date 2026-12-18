import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MotionOneDirective, MotionScrollDirective, MotionTiltDirective, SCROLL_THROUGH } from '@hilux/ngx-motion';
import { KitPageDirective } from '../../shared/kit-page';
import { NavLink, KitNavLaunchComponent } from '../../sections/navbar/nav-launch.component';
import { KitHeroPhoneComponent } from '../../sections/hero/hero-phone.component';
import { KitScrollStoryComponent, StoryStep } from '../../sections/scroll/scroll-story.component';
import { KitVelocityMarqueeComponent } from '../../sections/scroll/velocity-marquee.component';
import { KitTiltFeaturesComponent, TiltFeature } from '../../sections/features/tilt-features.component';
import { PricingTier, KitPricingTiersComponent } from '../../sections/pricing/pricing-tiers.component';
import { FaqItem, KitFaqComponent } from '../../sections/faq/faq.component';
import { KitCtaPanelComponent } from '../../sections/cta/cta-panel.component';
import { KitFooterMinimalComponent } from '../../sections/footer/footer-minimal.component';
import { KitPhoneComponent } from '../../components/phone-frame.component';
import { KitDragCarouselComponent } from '../../components/drag-carousel.component';
import { KitSectionComponent, KitSectionHeaderComponent, KitRevealDirective } from '../../ui';

interface Screen { name: string; caption: string; bg: string; kind: 'home' | 'cards' | 'listen' | 'streak' | 'chat' | 'words'; }

/**
 * "App": launch page for Pip, a fictional language-learning app. A hero phone
 * you can swipe, a pinned scroll story whose phone turns and changes screen as
 * you scroll, a velocity marquee of greetings, tilt feature cards and a
 * draggable carousel of every screen.
 */
@Component({
  selector: 'kit-app-template',
  imports: [
    MotionOneDirective, MotionScrollDirective, MotionTiltDirective, KitPageDirective, KitNavLaunchComponent, KitHeroPhoneComponent,
    KitScrollStoryComponent, KitVelocityMarqueeComponent, KitTiltFeaturesComponent, KitPricingTiersComponent, KitFaqComponent, KitCtaPanelComponent,
    KitFooterMinimalComponent, KitPhoneComponent, KitDragCarouselComponent, KitSectionComponent, KitSectionHeaderComponent, KitRevealDirective,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './app-template.component.scss',
  templateUrl: './app-template.component.html',
})
export class AppTemplateComponent {
  readonly through = SCROLL_THROUGH;
  readonly enter = { opacity: 0, y: 16 };
  readonly shown = { opacity: 1, y: 0 };
  readonly t = { duration: 0.45, ease: [0.22, 1, 0.36, 1] };
  readonly wave = [40, 70, 100, 60, 90, 50, 80, 110, 64, 36, 72, 48];
  readonly week = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  readonly month = Array.from({ length: 35 }, (_, i) => i < 30 && i % 9 !== 4);

  readonly links: NavLink[] = [
    { label: 'How it works', href: '#how' },
    { label: 'Why it sticks', href: '#features' },
    { label: 'Tour', href: '#screens' },
    { label: 'Pricing', href: '#pricing' },
  ];
  readonly steps: StoryStep[] = [
    { meta: '01 · Plan', title: 'Five minutes, every day', text: 'Pick a goal and Pip builds a daily set around it: new words, plus the ones you are about to forget.' },
    { meta: '02 · Swipe', title: 'Swipe what you know', text: 'Right if you knew it, left if you did not. Every swipe tunes when you will see that card again.' },
    { meta: '03 · Speak', title: 'Hear it, then say it', text: 'Native recordings for every word and phrase, and instant feedback on your pronunciation.' },
    { meta: '04 · Keep going', title: 'A streak worth keeping', text: 'Gentle reminders at the time you usually practise. Miss a day and a streak freeze has your back.' },
  ];
  readonly greetings = ['Hola', 'Bonjour', 'Ciao', 'Hallo', 'Olá', 'Hej', 'Merhaba', 'こんにちは'];
  readonly features: TiltFeature[] = [
    { glyph: '◷', title: 'Spaced repetition', body: 'Cards come back just before you would forget them, so five minutes goes a long way.', tag: 'adaptive' },
    { glyph: '♪', title: 'Real voices', body: 'Every word recorded by native speakers, at normal speed and slowed down.', tag: '24 languages' },
    { glyph: '✎', title: 'Your own decks', body: 'Add words from a menu, a book or a conversation; Pip adds the audio and example sentences.', tag: 'import CSV' },
    { glyph: '☾', title: 'Works offline', body: 'Download a week of lessons for the flight. Progress syncs when you land.', tag: 'no signal needed' },
  ];
  readonly screens: Screen[] = [
    { name: 'Today', caption: 'Your daily set, ready when you are.', bg: 'linear-gradient(135deg, #ff8a65, #ffcf70)', kind: 'home' },
    { name: 'Review', caption: 'Swipe through what is due.', bg: 'linear-gradient(135deg, #7dd3fc, #a78bfa)', kind: 'cards' },
    { name: 'Speak', caption: 'Say it back, get a score.', bg: 'linear-gradient(135deg, #86efac, #22d3ee)', kind: 'listen' },
    { name: 'Chat', caption: 'Practise a real conversation.', bg: 'linear-gradient(135deg, #ff6a3d, #ff3d77)', kind: 'chat' },
    { name: 'Words', caption: 'Everything you have learned, searchable.', bg: 'linear-gradient(135deg, #fde68a, #fb923c)', kind: 'words' },
    { name: 'Streak', caption: 'A calendar of good days.', bg: 'linear-gradient(135deg, #c4b5fd, #f472b6)', kind: 'streak' },
  ];
  readonly tiers: PricingTier[] = [
    { name: 'Free', blurb: 'Every course, at your pace.', monthly: 0, yearly: 0, cta: 'Get Pip',
      features: ['All 24 languages', '20 new cards a day', 'Native audio', 'Streaks and reminders'] },
    { name: 'Plus', blurb: 'For learning faster.', monthly: 8, yearly: 6, cta: 'Try Plus free', featured: true,
      features: ['Unlimited cards', 'Speaking practice', 'Offline lessons', 'Your own decks', 'No ads'] },
    { name: 'Family', blurb: 'Plus for up to six people.', monthly: 14, yearly: 11, cta: 'Start Family',
      features: ['Everything in Plus', 'Six accounts', 'Shared decks', 'Kids mode'] },
  ];
  readonly faq: FaqItem[] = [
    { q: 'How long until I can hold a conversation?', a: 'Most people manage simple everyday exchanges after about three months of daily five-minute sessions. Speaking practice in Plus speeds that up.' },
    { q: 'Which languages are there?', a: 'Twenty-four today, including Spanish, French, Italian, German, Portuguese, Japanese, Korean and Mandarin. Each has native-speaker audio throughout.' },
    { q: 'Does it work without a connection?', a: 'Yes, with Plus you can download lessons ahead of time. Progress syncs the next time you are online.' },
    { q: 'Can I cancel Plus any time?', a: 'Yes. You keep Plus until the end of the period you paid for, then drop back to Free with your progress intact.' },
  ];
  readonly footer = ['Languages', 'For schools', 'Help', 'Privacy', 'Terms'];
}
