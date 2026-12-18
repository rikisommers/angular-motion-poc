import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MotionFollowPointerDirective, MotionOneDirective } from '@hilux/ngx-motion';
import { KitSplitTextComponent } from '../../components/split-text.component';
import { KitRotatingWordsComponent } from '../../components/rotating-words.component';
import { KitEyebrowComponent, KitRevealDirective, KitRevealGroupDirective, KitSectionComponent } from '../../ui';
import { StudioArtComponent } from './studio-art.component';
import { STUDIO_PROJECTS, STUDIO_SERVICES } from './studio-data';

const EASE = [0.22, 1, 0.36, 1];

/** Studio home: statement, project index with a hover-driven preview, services. */
@Component({
  selector: 'kit-studio-home',
  imports: [
    RouterLink, MotionOneDirective, MotionFollowPointerDirective, KitSplitTextComponent, KitRotatingWordsComponent, KitEyebrowComponent, KitRevealDirective,
    KitRevealGroupDirective, KitSectionComponent, StudioArtComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './studio-home.component.scss',
  templateUrl: './studio-home.component.html',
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
