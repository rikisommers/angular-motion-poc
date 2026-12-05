import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { MotionOneDirective } from 'ngx-motion';
import { ProSplitTextComponent } from '../../components/split-text.component';
import { ProNumberTickerComponent } from '../../components/number-ticker.component';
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
  imports: [RouterLink, MotionOneDirective, ProSplitTextComponent, ProNumberTickerComponent, StudioArtComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    :host { display: block; }
    .wrap { max-width: 1320px; margin: 0 auto; padding: 0 32px; }
    .head { padding: 96px 0 48px; display: grid; grid-template-columns: 1fr auto; gap: 32px; align-items: end; }
    h1 { font-size: clamp(56px, 10vw, 160px); line-height: 0.9; letter-spacing: -0.06em; font-weight: 600; }
    dl { margin: 0; display: grid; grid-template-columns: auto auto; gap: 6px 24px; font-size: 14px; }
    dt { color: var(--pro-subtle); } dd { margin: 0; }
    .cover { height: min(72vh, 720px); border-radius: 6px; overflow: hidden; }
    .cover studio-art { width: 100%; height: 100%; }
    .body { display: grid; grid-template-columns: 0.35fr 0.65fr; gap: 48px; padding: 120px 0 0; }
    .label { font-family: var(--pro-font-mono); font-size: 12px; letter-spacing: .14em; text-transform: uppercase; color: var(--pro-subtle); padding-top: 10px; }
    .lead { font-size: clamp(24px, 2.6vw, 36px); line-height: 1.25; letter-spacing: -0.02em; }
    .steps p { font-size: 18px; line-height: 1.6; color: var(--pro-muted); }
    .steps p + p { margin-top: 20px; }
    .stats { margin-top: 120px; display: grid; grid-template-columns: repeat(3, 1fr); border-top: 1px solid var(--pro-fg); }
    .stats div { padding: 24px 24px 0 0; }
    .stats b { display: block; font-size: clamp(44px, 6vw, 88px); font-weight: 600; letter-spacing: -0.05em; line-height: 1; }
    .stats span { display: block; margin-top: 12px; font-size: 15px; color: var(--pro-muted); }
    .next { display: block; margin-top: 160px; padding: 48px 0 96px; border-top: 1px solid var(--pro-border); }
    .next small { display: block; font-family: var(--pro-font-mono); font-size: 12px; letter-spacing: .14em; text-transform: uppercase; color: var(--pro-subtle); }
    .next span { display: inline-flex; align-items: center; gap: .2em; margin-top: 12px; font-size: clamp(48px, 9vw, 140px); font-weight: 600; letter-spacing: -0.055em; line-height: 0.95; }
    .next i { font-style: normal; display: inline-block; transition: transform .5s cubic-bezier(.22, 1, .36, 1); }
    .next:hover i, .next:focus-visible i { transform: translateX(0.25em); }
    @media (max-width: 900px) {
      .wrap { padding: 0 20px; }
      .head { grid-template-columns: 1fr; padding-top: 72px; }
      .body { grid-template-columns: 1fr; gap: 16px; padding-top: 72px; }
      .stats { grid-template-columns: 1fr; } .stats div { padding: 24px 0; border-bottom: 1px solid var(--pro-border); }
    }
  `],
  template: `
    @for (p of current(); track p.slug) {
      <article class="wrap">
        <header class="head">
          <h1><pro-split-text [text]="p.title" by="chars" [stagger]="0.035" [delay]="0.4" /></h1>
          <dl motionone [initial]="{ opacity: 0 }" [animate]="{ opacity: 1 }" [transition]="{ duration: 0.8, delay: 0.9 }">
            <dt>Client</dt><dd>{{ p.client }}</dd>
            <dt>Work</dt><dd>{{ p.discipline }}</dd>
            <dt>Year</dt><dd>{{ p.year }}</dd>
          </dl>
        </header>

        <div class="cover" motionone
          [initial]="{ clipPath: 'inset(40% 8% 40% 8% round 6px)' }"
          [animate]="{ clipPath: 'inset(0% 0% 0% 0% round 6px)' }"
          [transition]="{ duration: 1.2, ease: ease, delay: 0.5 }">
          <studio-art [project]="p" />
        </div>

        <section class="body" motionone runInView="once" [initial]="none" [animate]="none" [transition]="{ staggerChildren: 0.1 }">
          <h2 class="label" motionone [initial]="rise" [animate]="risen" [transition]="riseT">The problem</h2>
          <p class="lead" motionone [initial]="rise" [animate]="risen" [transition]="riseT">{{ p.challenge }}</p>
        </section>

        <section class="body" motionone runInView="once" [initial]="none" [animate]="none" [transition]="{ staggerChildren: 0.1 }">
          <h2 class="label" motionone [initial]="rise" [animate]="risen" [transition]="riseT">What we did</h2>
          <div class="steps" motionone [initial]="none" [animate]="none" [transition]="{ staggerChildren: 0.12 }">
            @for (s of p.approach; track $index) {
              <p motionone [initial]="rise" [animate]="risen" [transition]="riseT">{{ s }}</p>
            }
          </div>
        </section>

        <section class="body" motionone runInView="once" [initial]="none" [animate]="none" [transition]="{ staggerChildren: 0.1 }">
          <h2 class="label" motionone [initial]="rise" [animate]="risen" [transition]="riseT">Outcome</h2>
          <p class="lead" motionone [initial]="rise" [animate]="risen" [transition]="riseT">{{ p.outcome }}</p>
        </section>

        <div class="stats" motionone runInView="once" [initial]="none" [animate]="none" [transition]="{ staggerChildren: 0.1 }">
          @for (s of p.stats; track s.label) {
            <div motionone [initial]="rise" [animate]="risen" [transition]="riseT">
              <b><pro-number-ticker [value]="s.value" [decimals]="s.decimals ?? 0" [suffix]="s.suffix" /></b>
              <span>{{ s.label }}</span>
            </div>
          }
        </div>

        <a class="next" [routerLink]="['/templates/studio/work', next().slug]">
          <small>Next project</small>
          <span>{{ next().title }} <i aria-hidden="true">→</i></span>
        </a>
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
  readonly none = {};
  readonly rise = { opacity: 0, y: 24 };
  readonly risen = { opacity: 1, y: 0 };
  readonly riseT = { duration: 0.9, ease: EASE };
}
