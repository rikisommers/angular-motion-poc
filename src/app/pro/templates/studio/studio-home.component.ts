import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MotionOneDirective } from 'ngx-motion';
import { ProSplitTextComponent } from '../../components/split-text.component';
import { ProRotatingWordsComponent } from '../../components/rotating-words.component';
import { StudioArtComponent } from './studio-art.component';
import { STUDIO_PROJECTS, STUDIO_SERVICES } from './studio-data';

const EASE = [0.22, 1, 0.36, 1];

/** Studio home: statement, project index with a hover-driven preview, services. */
@Component({
  selector: 'pro-studio-home',
  imports: [RouterLink, MotionOneDirective, ProSplitTextComponent, ProRotatingWordsComponent, StudioArtComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    :host { display: block; }
    .wrap { max-width: 1320px; margin: 0 auto; padding: 0 32px; }
    .hero { padding: 120px 0 96px; }
    h1 { font-size: clamp(44px, 7.4vw, 112px); line-height: 0.98; letter-spacing: -0.05em; font-weight: 600; max-width: 13ch; }
    .lede { margin-top: 40px; display: flex; gap: 48px; align-items: baseline; flex-wrap: wrap; font-size: 20px; color: var(--pro-muted); }
    .lede b { color: var(--pro-fg); font-weight: 500; }
    .label { font-family: var(--pro-font-mono); font-size: 12px; letter-spacing: .14em; text-transform: uppercase; color: var(--pro-subtle); }

    .index { display: grid; grid-template-columns: 1fr 0.9fr; gap: 48px; padding: 48px 0 120px; border-top: 1px solid var(--pro-border); }
    ol { list-style: none; margin: 24px 0 0; padding: 0; }
    li a { display: grid; grid-template-columns: 1fr auto; align-items: baseline; gap: 4px 24px; padding: 28px 0; border-bottom: 1px solid var(--pro-border); }
    .title { font-size: clamp(32px, 4vw, 56px); font-weight: 600; letter-spacing: -0.04em; line-height: 1; transition: color .3s; }
    .meta { font-size: 14px; color: var(--pro-subtle); text-align: right; }
    .summary { grid-column: 1 / -1; font-size: 15px; color: var(--pro-muted); }
    ol.dim li a:not(.hot) .title { color: var(--pro-border-strong); }
    .preview { position: sticky; top: 96px; height: min(70vh, 560px); margin-top: 24px; border-radius: 6px; overflow: hidden; display: grid; }
    .preview > * { grid-area: 1 / 1; }
    .preview studio-art { width: 100%; height: 100%; }
    .inline-art { display: none; grid-column: 1 / -1; aspect-ratio: 4 / 3; border-radius: 6px; overflow: hidden; margin-top: 12px; }

    .services { padding: 96px 0 120px; border-top: 1px solid var(--pro-border); }
    .services h2 { margin-top: 16px; font-size: clamp(32px, 4.4vw, 60px); letter-spacing: -0.04em; font-weight: 600; line-height: 1.02; max-width: 16ch; }
    .grid { margin-top: 56px; display: grid; grid-template-columns: repeat(4, 1fr); gap: 32px; }
    .grid div { border-top: 1px solid var(--pro-fg); padding-top: 20px; }
    .grid span { font-family: var(--pro-font-mono); font-size: 13px; color: var(--pro-subtle); }
    .grid h3 { margin-top: 32px; font-size: 22px; font-weight: 600; letter-spacing: -0.02em; }
    .grid p { margin-top: 10px; font-size: 15px; line-height: 1.55; color: var(--pro-muted); }

    @media (max-width: 900px) {
      .index { grid-template-columns: 1fr; }
      .preview { display: none; }
      .inline-art { display: block; }
      .grid { grid-template-columns: 1fr 1fr; }
      .wrap { padding: 0 20px; }
      .hero { padding-top: 72px; }
    }
  `],
  template: `
    <div class="wrap">
      <section class="hero">
        <h1><pro-split-text text="We design calm software for noisy markets." [stagger]="0.06" [delay]="0.35" /></h1>
        <div class="lede" motionone [initial]="{ opacity: 0, y: 12 }" [animate]="{ opacity: 1, y: 0 }" [transition]="{ duration: 0.8, ease: ease, delay: 0.9 }">
          <span class="label">Fieldwork, independent studio</span>
          <span>Currently doing <b><pro-rotating-words [words]="disciplines" /></b></span>
        </div>
      </section>

      <section class="index" aria-labelledby="studio-work">
        <div>
          <h2 class="label" id="studio-work">Selected work, {{ projects.length }}</h2>
          <ol [class.dim]="hovered() !== null" motionone runInView="once" [initial]="none" [animate]="none" [transition]="{ staggerChildren: 0.08 }">
            @for (p of projects; track p.slug; let i = $index) {
              <li motionone [initial]="{ opacity: 0, y: 24 }" [animate]="{ opacity: 1, y: 0 }" [transition]="{ duration: 0.8, ease: ease }">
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
            <studio-art [project]="p" motionone
              [initial]="i === 0 ? shown : hidden"
              [animate]="i === (hovered() ?? last()) ? shown : hidden"
              [transition]="{ duration: 0.6, ease: ease }" />
          }
        </div>
      </section>

      <section class="services" motionone runInView="once" [initial]="none" [animate]="none" [transition]="{ staggerChildren: 0.08 }">
        <p class="label" motionone [initial]="rise" [animate]="risen" [transition]="riseT">What we do</p>
        <h2 motionone [initial]="rise" [animate]="risen" [transition]="riseT">Small team, senior hands, one project at a time.</h2>
        <div class="grid" motionone [initial]="none" [animate]="none" [transition]="{ staggerChildren: 0.08 }">
          @for (s of services; track s.n) {
            <div motionone [initial]="rise" [animate]="risen" [transition]="riseT">
              <span>{{ s.n }}</span><h3>{{ s.title }}</h3><p>{{ s.text }}</p>
            </div>
          }
        </div>
      </section>
    </div>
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
  readonly none = {};
  readonly rise = { opacity: 0, y: 20 };
  readonly risen = { opacity: 1, y: 0 };
  readonly riseT = { duration: 0.8, ease: EASE };
  readonly shown = { opacity: 1, scale: 1, clipPath: 'inset(0% 0% 0% 0%)' };
  readonly hidden = { opacity: 0, scale: 1.06, clipPath: 'inset(0% 0% 0% 0%)' };

  hover(i: number) {
    this.hovered.set(i);
    this.last.set(i);
  }

  unhover() {
    this.hovered.set(null);
  }
}
