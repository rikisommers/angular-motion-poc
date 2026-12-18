import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { KitSplitTextComponent } from '../../components/split-text.component';
import { KitNumberTickerComponent } from '../../components/number-ticker.component';
import { KitArrowLinkComponent, KitEyebrowComponent, KitRevealDirective, KitRevealGroupDirective, KitSectionComponent } from '../../ui';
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
  selector: 'kit-studio-project',
  imports: [
    RouterLink, KitSplitTextComponent, KitNumberTickerComponent, KitArrowLinkComponent, KitEyebrowComponent, KitRevealDirective,
    KitRevealGroupDirective, KitSectionComponent, StudioArtComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './studio-project.component.scss',
  templateUrl: './studio-project.component.html',
})
export class StudioProjectComponent {
  private readonly slug = toSignal(inject(ActivatedRoute).paramMap.pipe(map(p => p.get('slug') ?? '')), { initialValue: '' });
  private readonly index = computed(() => Math.max(0, STUDIO_PROJECTS.findIndex(p => p.slug === this.slug())));
  /** One-item list keyed by slug: a new project re-creates the view and replays its entrance. */
  readonly current = computed(() => [STUDIO_PROJECTS[this.index()]]);
  readonly next = computed(() => STUDIO_PROJECTS[(this.index() + 1) % STUDIO_PROJECTS.length]);
  readonly ease = EASE;
}
