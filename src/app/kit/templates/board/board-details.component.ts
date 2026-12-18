import { ChangeDetectionStrategy, Component, input, model, output } from '@angular/core';
import { KitAvatarComponent, KitDrawerComponent } from '../../ui';
import { COLUMNS, ColumnId, LABELS, PEOPLE, Task } from './board-data';

/** The task details drawer: status buttons that move the card, fields, description and a checklist. */
@Component({
  selector: 'board-details',
  imports: [KitAvatarComponent, KitDrawerComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './board-details.component.scss',
  templateUrl: './board-details.component.html',
})
export class BoardDetailsComponent {
  readonly open = model(false);
  readonly task = input<Task | null>(null);
  readonly column = input<ColumnId | null>(null);
  readonly move = output<ColumnId>();
  readonly toggle = output<number>();

  readonly columns = COLUMNS;
  readonly labels = LABELS;
  readonly people = PEOPLE;
  done(t: Task) { return t.checklist?.filter(c => c.done).length ?? 0; }
}
