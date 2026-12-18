import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MotionOneDirective } from '@hilux/ngx-motion';
import { KitSplitTextComponent } from '../../components/split-text.component';
import { KitCardComponent, KitEyebrowComponent, KitRevealDirective, KitRevealGroupDirective, KitSectionComponent } from '../../ui';
import { STUDIO_TEAM } from './studio-data';

/** Studio page: statement, numbered principles, team. */
@Component({
  selector: 'kit-studio-about',
  imports: [MotionOneDirective, KitSplitTextComponent, KitCardComponent, KitEyebrowComponent, KitRevealDirective, KitRevealGroupDirective, KitSectionComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './studio-about.component.scss',
  templateUrl: './studio-about.component.html',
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
