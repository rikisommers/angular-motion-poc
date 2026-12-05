import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { ProSplitTextComponent } from '../../components/split-text.component';
import { ProNumberTickerComponent } from '../../components/number-ticker.component';
import { ProArrowLinkComponent, ProEyebrowComponent, ProRevealDirective, ProRevealGroupDirective, ProSectionComponent } from '../../ui';
import { StudioArtComponent } from './studio-art.component';
import { STUDIO_PROJECTS } from './studio-data';

const EASE = [0.22, 1, 0.36, 1];

/**
 * Case study. The cover opens from a band to full width as the page reveals,
 * sections rise in as you read, stats count up, and a large "next project"
 * link closes the page. Re-keyed by slug, so moving between case studies
 * replays the entrance even though Angular reuses the component.
 */
@Component({
  selector: 'pro-studio-project',
  imports: [
    RouterLink, ProSplitTextComponent, ProNumberTickerComponent, ProArrowLinkComponent, ProEyebrowComponent, ProRevealDirective,
    ProRevealGroupDirective, ProSectionComponent, StudioArtComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    :host { display: block; }
    .head { display: grid; grid-template-columns: 1fr auto; gap: 32px; align-items: end; padding-bottom: 48px; }
    h1 { font-size: clamp(56px, 10vw, 160px); line-height: 0.9; letter-spacing: -0.06em; font-weight: 600; }
    dl { margin: 0; display: grid; grid-template-columns: auto auto; gap: 6px 24px; font-size: 14px; }
    dt { color: var(--pro-subtle); } dd { margin: 0; }
    .cover { height: min(72vh, 720px); }
    .cover studio-art { width: 100%; height: 100%; border-radius: 6px; }
    .body { display: grid; grid-template-columns: 0.35fr 0.65fr; gap: 48px; padding-top: 120px; }
    .body pro-eyebrow { padding-top: 10px; }
    .lead { font-size: clamp(24px, 2.6vw, 36px); line-height: 1.25; letter-spacing: -0.02em; }
    .steps p { font-size: 18px; line-height: 1.6; color: var(--pro-muted); }
    .steps p + p { margin-top: 20px; }
    .stats { margin-top: 120px; display: grid; grid-template-columns: repeat(3, 1fr); border-top: 1px solid var(--pro-fg); }
    .stats div { padding: 24px 24px 0 0; }
    .stats b { display: block; font-size: clamp(44px, 6vw, 88px); font-weight: 600; letter-spacing: -0.05em; line-height: 1; }
    .stats span { display: block; margin-top: 12px; font-size: 15px; color: var(--pro-muted); }
    .next { margin-top: 160px; padding: 48px 0 48px; border-top: 1px solid var(--pro-border); }
    @media (max-width: 900px) {
      .head { grid-template-columns: 1fr; }
      .body { grid-template-columns: 1fr; gap: 16px; padding-top: 72px; }
      .stats { grid-template-columns: 1fr; } .stats div { padding: 24px 0; border-bottom: 1px solid var(--pro-border); }
    }
  `],
  template: `
    @for (p of current(); track p.slug) {
      <article proSection width="wide" space="lg">
        <header class="head">
          <h1><pro-split-text [text]="p.title" by="chars" [stagger]="0.035" [delay]="0.4" /></h1>
          <dl proReveal [initial]="{ opacity: 0 }" [animate]="{ opacity: 1 }" [transition]="{ duration: 0.8, delay: 0.9 }">
            <dt>Client</dt><dd>{{ p.client }}</dd>
            <dt>Work</dt><dd>{{ p.discipline }}</dd>
            <dt>Year</dt><dd>{{ p.year }}</dd>
          </dl>
        </header>

        <div class="cover" proReveal
          [initial]="{ clipPath: 'inset(40% 8% 40% 8% round 6px)' }" [animate]="{ clipPath: 'inset(0% 0% 0% 0% round 6px)' }"
          [transition]="{ duration: 1.2, ease: ease, delay: 0.5 }">
          <studio-art [project]="p" />
        </div>

        <section class="body" proRevealGroup>
          <pro-eyebrow proReveal><h2 style="font: inherit">The problem</h2></pro-eyebrow>
          <p class="lead" proReveal>{{ p.challenge }}</p>
        </section>

        <section class="body" proRevealGroup>
          <pro-eyebrow proReveal><h2 style="font: inherit">What we did</h2></pro-eyebrow>
          <div class="steps" proRevealGroup [transition]="{ staggerChildren: 0.12 }">
            @for (s of p.approach; track $index) { <p proReveal>{{ s }}</p> }
          </div>
        </section>

        <section class="body" proRevealGroup>
          <pro-eyebrow proReveal><h2 style="font: inherit">Outcome</h2></pro-eyebrow>
          <p class="lead" proReveal>{{ p.outcome }}</p>
        </section>

        <div class="stats" proRevealGroup>
          @for (s of p.stats; track s.label) {
            <div proReveal>
              <b><pro-number-ticker [value]="s.value" [decimals]="s.decimals ?? 0" [suffix]="s.suffix" /></b>
              <span>{{ s.label }}</span>
            </div>
          }
        </div>

        <a class="next" proArrowLink caption="Next project" [routerLink]="['/templates/studio/work', next().slug]">{{ next().title }}</a>
      </article>
    }
  `,
})
export class StudioProjectComponent {
  private readonly slug = toSignal(inject(ActivatedRoute).paramMap.pipe(map(p => p.get('slug') ?? '')), { initialValue: '' });
  private readonly index = computed(() => Math.max(0, STUDIO_PROJECTS.findIndex(p => p.slug === this.slug())));
  /** One-item list keyed by slug: a new project re-creates the view and replays its entrance. */
  readonly current = computed(() => [STUDIO_PROJECTS[this.index()]]);
  readonly next = computed(() => STUDIO_PROJECTS[(this.index() + 1) % STUDIO_PROJECTS.length]);
  readonly ease = EASE;
}
