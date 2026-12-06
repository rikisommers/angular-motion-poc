import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MotionFollowPointerDirective, MotionOneDirective } from 'ngx-motion';
import { ProSplitTextComponent } from '../../components/split-text.component';
import { ProRotatingWordsComponent } from '../../components/rotating-words.component';
import { ProEyebrowComponent, ProRevealDirective, ProRevealGroupDirective, ProSectionComponent } from '../../ui';
import { StudioArtComponent } from './studio-art.component';
import { STUDIO_PROJECTS, STUDIO_SERVICES } from './studio-data';

const EASE = [0.22, 1, 0.36, 1];

/** Studio home: statement, project index with a hover-driven preview, services. */
@Component({
  selector: 'pro-studio-home',
  imports: [
    RouterLink, MotionOneDirective, MotionFollowPointerDirective, ProSplitTextComponent, ProRotatingWordsComponent, ProEyebrowComponent, ProRevealDirective,
    ProRevealGroupDirective, ProSectionComponent, StudioArtComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    :host { display: block; }
    h1 { font-size: clamp(44px, 7.4vw, 112px); line-height: 0.98; letter-spacing: -0.05em; font-weight: 600; max-width: 13ch; }
    .lede { margin-top: 40px; display: flex; gap: 48px; align-items: baseline; flex-wrap: wrap; font-size: 20px; color: var(--pro-muted); }
    .lede b { color: var(--pro-fg); font-weight: 500; }
    .index { display: grid; grid-template-columns: 1fr 0.9fr; gap: 48px; border-top: 1px solid var(--pro-border); }
    ol { list-style: none; margin: 24px 0 0; padding: 0; }
    li a { display: grid; grid-template-columns: 1fr auto; align-items: baseline; gap: 4px 24px; padding: 28px 0; border-bottom: 1px solid var(--pro-border); }
    .title { font-size: clamp(32px, 4vw, 56px); font-weight: 600; letter-spacing: -0.04em; line-height: 1; transition: color .3s; }
    .meta { font-size: 14px; color: var(--pro-subtle); text-align: right; }
    .summary { grid-column: 1 / -1; font-size: 15px; color: var(--pro-muted); }
    ol.dim li a:not(.hot) .title { color: var(--pro-border-strong); }
    .list { position: relative; }
    /* Follows the pointer over the index (mouse only; hidden until the pointer is over it) */
    .view { position: absolute; left: 0; top: 0; z-index: 2; width: 92px; height: 92px; border-radius: 50%; display: grid; place-items: center;
      background: var(--pro-fg); color: var(--pro-bg); font-size: 14px; font-weight: 600; pointer-events: none; }
    .preview { position: sticky; top: 96px; height: min(70vh, 560px); margin-top: 24px; border-radius: 6px; overflow: hidden; display: grid; }
    .preview > * { grid-area: 1 / 1; width: 100%; height: 100%; }
    .inline-art { display: none; grid-column: 1 / -1; aspect-ratio: 4 / 3; border-radius: 6px; overflow: hidden; margin-top: 12px; }
    .services { border-top: 1px solid var(--pro-border); }
    .services h2 { margin-top: 16px; font-size: clamp(32px, 4.4vw, 60px); letter-spacing: -0.04em; font-weight: 600; line-height: 1.02; max-width: 16ch; }
    .grid { margin-top: 56px; display: grid; grid-template-columns: repeat(4, 1fr); gap: 32px; }
    .grid > div { border-top: 1px solid var(--pro-fg); padding-top: 20px; }
    .grid h3 { margin-top: 32px; font-size: 22px; font-weight: 600; letter-spacing: -0.02em; }
    .grid p { margin-top: 10px; font-size: 15px; line-height: 1.55; color: var(--pro-muted); }
    @media (max-width: 900px) {
      .index { grid-template-columns: 1fr; }
      .preview { display: none; }
      .inline-art { display: block; }
      .grid { grid-template-columns: 1fr 1fr; }
    }
  `],
  template: `
    <section proSection width="wide" space="lg">
      <h1><pro-split-text text="We design calm software for noisy markets." [stagger]="0.06" [delay]="0.35" /></h1>
      <div class="lede" proReveal [transition]="{ duration: 0.8, ease: ease, delay: 0.9 }">
        <pro-eyebrow>Fieldwork, independent studio</pro-eyebrow>
        <span>Currently doing <b><pro-rotating-words [words]="disciplines" /></b></span>
      </div>
    </section>

    <section proSection width="wide" space="sm" aria-labelledby="studio-work">
      <div class="index">
        <div class="list">
          <span class="view" motionFollowPointer aria-hidden="true">View</span>
          <pro-eyebrow><h2 id="studio-work" style="font: inherit">Selected work, {{ projects.length }}</h2></pro-eyebrow>
          <ol [class.dim]="hovered() !== null" proRevealGroup>
            @for (p of projects; track p.slug; let i = $index) {
              <li proReveal [initial]="{ opacity: 0, y: 24 }">
                <a [routerLink]="['work', p.slug]" [class.hot]="hovered() === i"
                  (mouseenter)="hover(i)" (mouseleave)="unhover()" (focus)="hover(i)" (blur)="unhover()">
                  <span class="title">{{ p.title }}</span>
                  <span class="meta">{{ p.discipline }} · {{ p.year }}</span>
                  <span class="summary">{{ p.summary }}</span>
                  <studio-art class="inline-art" [project]="p" />
                </a>
              </li>
            }
          </ol>
        </div>
        <div class="preview" aria-hidden="true">
          @for (p of projects; track p.slug; let i = $index) {
            <studio-art [project]="p" motionone [initial]="i === 0 ? shown : hidden" [animate]="i === (hovered() ?? last()) ? shown : hidden"
              [transition]="{ duration: 0.6, ease: ease }" />
          }
        </div>
      </div>
    </section>

    <section proSection width="wide" space="lg">
      <div class="services" proRevealGroup>
        <pro-eyebrow proReveal style="padding-top: 48px">What we do</pro-eyebrow>
        <h2 proReveal>Small team, senior hands, one project at a time.</h2>
        <div class="grid" proRevealGroup>
          @for (s of services; track s.n) {
            <div proReveal><pro-eyebrow>{{ s.n }}</pro-eyebrow><h3>{{ s.title }}</h3><p>{{ s.text }}</p></div>
          }
        </div>
      </div>
    </section>
  `,
})
export class StudioHomeComponent {
  readonly projects = STUDIO_PROJECTS;
  readonly services = STUDIO_SERVICES;
  readonly disciplines = ['product design', 'brand systems', 'data maps', 'motion'];
  readonly hovered = signal<number | null>(null);
  /** The preview keeps showing the last project hovered. */
  readonly last = signal(0);

  readonly ease = EASE;
  readonly shown = { opacity: 1, scale: 1 };
  readonly hidden = { opacity: 0, scale: 1.06 };

  hover(i: number) {
    this.hovered.set(i);
    this.last.set(i);
  }

  unhover() {
    this.hovered.set(null);
  }
}
