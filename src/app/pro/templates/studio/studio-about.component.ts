import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MotionOneDirective } from 'ngx-motion';
import { ProSplitTextComponent } from '../../components/split-text.component';
import { STUDIO_TEAM } from './studio-data';

const EASE = [0.22, 1, 0.36, 1];

/** Studio page: statement, numbered principles, team. */
@Component({
  selector: 'pro-studio-about',
  imports: [MotionOneDirective, ProSplitTextComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    :host { display: block; }
    .wrap { max-width: 1320px; margin: 0 auto; padding: 0 32px; }
    h1 { padding: 120px 0 96px; font-size: clamp(40px, 6vw, 88px); line-height: 1; letter-spacing: -0.045em; font-weight: 600; max-width: 18ch; }
    .label { font-family: var(--pro-font-mono); font-size: 12px; letter-spacing: .14em; text-transform: uppercase; color: var(--pro-subtle); }
    ol { list-style: none; margin: 24px 0 0; padding: 0; counter-reset: p; }
    li { display: grid; grid-template-columns: 120px 1fr 1fr; gap: 32px; padding: 36px 0; border-top: 1px solid var(--pro-border); }
    li:last-child { border-bottom: 1px solid var(--pro-border); }
    li span { font-family: var(--pro-font-mono); font-size: 13px; color: var(--pro-subtle); }
    li h3 { font-size: 28px; font-weight: 600; letter-spacing: -0.03em; }
    li p { font-size: 17px; line-height: 1.55; color: var(--pro-muted); }
    .team { padding: 120px 0; }
    .people { margin-top: 32px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 32px 24px; }
    .face { aspect-ratio: 4 / 5; border-radius: 6px; background: var(--pro-surface); display: grid; place-items: center; font-size: 56px; font-weight: 600;
      letter-spacing: -0.04em; color: var(--pro-border-strong); overflow: hidden; }
    .person b { display: block; margin-top: 14px; font-weight: 600; }
    .person span { font-size: 14px; color: var(--pro-subtle); }
    @media (max-width: 900px) {
      .wrap { padding: 0 20px; } h1 { padding-top: 72px; }
      li { grid-template-columns: 1fr; gap: 8px; }
      .people { grid-template-columns: 1fr 1fr; }
    }
  `],
  template: `
    <div class="wrap">
      <h1><pro-split-text text="Twelve years, six people, one rule: ship the simple version first." [stagger]="0.04" [delay]="0.35" /></h1>

      <section aria-labelledby="studio-principles">
        <h2 class="label" id="studio-principles">How we work</h2>
        <ol motionone runInView="once" [initial]="none" [animate]="none" [transition]="{ staggerChildren: 0.1 }">
          @for (p of principles; track p.title; let i = $index) {
            <li motionone [initial]="{ opacity: 0, y: 24 }" [animate]="{ opacity: 1, y: 0 }" [transition]="{ duration: 0.8, ease: ease }">
              <span>0{{ i + 1 }}</span><h3>{{ p.title }}</h3><p>{{ p.text }}</p>
            </li>
          }
        </ol>
      </section>

      <section class="team" aria-labelledby="studio-team">
        <h2 class="label" id="studio-team">The team</h2>
        <div class="people" motionone runInView="once" [initial]="none" [animate]="none" [transition]="{ staggerChildren: 0.07 }">
          @for (m of team; track m.name) {
            <div class="person" motionone [initial]="{ opacity: 0, y: 32 }" [animate]="{ opacity: 1, y: 0 }" [transition]="{ duration: 0.8, ease: ease }">
              <div class="face" aria-hidden="true">
                <span motionone [whileHover]="{ scale: 1.08 }" [transition]="{ type: 'spring', stiffness: 260, damping: 20 }">{{ initials(m.name) }}</span>
              </div>
              <b>{{ m.name }}</b><span>{{ m.role }}</span>
            </div>
          }
        </div>
      </section>
    </div>
  `,
})
export class StudioAboutComponent {
  readonly team = STUDIO_TEAM;
  readonly ease = EASE;
  readonly none = {};
  readonly principles = [
    { title: 'Talk to the people who use it', text: 'Every project starts with a week of interviews. Opinions in the room come second.' },
    { title: 'One senior team, start to finish', text: 'The people who pitch are the people who do the work. No hand-offs.' },
    { title: 'Prototype in the real material', text: 'We design in code from week two, so motion and data are tested, not imagined.' },
    { title: 'Leave it better documented', text: 'You get the system, the reasons behind it and the people trained to extend it.' },
  ];

  initials(name: string) {
    return name.split(' ').map(p => p[0]).join('');
  }
}
