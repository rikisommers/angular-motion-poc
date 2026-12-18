import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** List of features with check marks. */
@Component({
  selector: 'kit-check-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './check-list.component.html',
  styleUrl: './check-list.component.scss',
})
export class KitCheckListComponent {
  readonly items = input.required<string[]>();
}
