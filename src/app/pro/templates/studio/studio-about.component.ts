import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MotionOneDirective } from 'ngx-motion';
import { ProSplitTextComponent } from '../../components/split-text.component';
import { ProCardComponent, ProEyebrowComponent, ProRevealDirective, ProRevealGroupDirective, ProSectionComponent } from '../../ui';
import { STUDIO_TEAM } from './studio-data';

/** Studio page: statement, numbered principles, team. */
@Component({
  selector: 'pro-studio-about',
  imports: [MotionOneDirective, ProSplitTextComponent, ProCardComponent, ProEyebrowComponent, ProRevealDirective, ProRevealGroupDirective, ProSectionComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    :host { display: block; }
    h1 { font-size: clamp(40px, 6vw, 88px); line-height: 1; letter-spacing: -0.045em; font-weight: 600; max-width: 18ch; }
    ol { list-style: none; margin: 24px 0 0; padding: 0; }
    li { display: grid; grid-template-columns: 120px 1fr 1fr; gap: 32px; padding: 36px 0; border-top: 1px solid var(--pro-border); }
    li:last-child { border-bottom: 1px solid var(--pro-border); }
    li h3 { font-size: 28px; font-weight: 600; letter-spacing: -0.03em; }
    li p { font-size: 17px; line-height: 1.55; color: var(--pro-muted); }
    .people { margin-top: 32px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 32px 24px; }
    .face { aspect-ratio: 4 / 5; display: grid; place-items: center; font-size: 56px; font-weight: 600; letter-spacing: -0.04em; color: var(--pro-border-strong); border-radius: 6px; }
    .person b { display: block; margin-top: 14px; font-weight: 600; }
    .person span { font-size: 14px; color: var(--pro-subtle); }
    @media (max-width: 900px) { li { grid-template-columns: 1fr; gap: 8px; } .people { grid-template-columns: 1fr 1fr; } }
  `],
  template: `
    <section proSection width="wide" space="lg">
      <h1><pro-split-text text="Twelve years, six people, one rule: ship the simple version first." [stagger]="0.04" [delay]="0.35" /></h1>
    </section>

    <section proSection width="wide" space="none" aria-labelledby="studio-principles">
      <pro-eyebrow><h2 id="studio-principles" style="font: inherit">How we work</h2></pro-eyebrow>
      <ol proRevealGroup [transition]="{ staggerChildren: 0.1 }">
        @for (p of principles; track p.title; let i = $index) {
          <li proReveal><pro-eyebrow>0{{ i + 1 }}</pro-eyebrow><h3>{{ p.title }}</h3><p>{{ p.text }}</p></li>
        }
      </ol>
    </section>

    <section proSection width="wide" space="lg" aria-labelledby="studio-team">
      <pro-eyebrow><h2 id="studio-team" style="font: inherit">The team</h2></pro-eyebrow>
      <div class="people" proRevealGroup [transition]="{ staggerChildren: 0.07 }">
        @for (m of team; track m.name) {
          <div class="person" proReveal [initial]="{ opacity: 0, y: 32 }">
            <div proCard pad="none" class="face" aria-hidden="true">
              <span motionone [whileHover]="{ scale: 1.08 }" [transition]="{ type: 'spring', stiffness: 260, damping: 20 }">{{ initials(m.name) }}</span>
            </div>
            <b>{{ m.name }}</b><span>{{ m.role }}</span>
          </div>
        }
      </div>
    </section>
  `,
})
export class StudioAboutComponent {
  readonly team = STUDIO_TEAM;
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
