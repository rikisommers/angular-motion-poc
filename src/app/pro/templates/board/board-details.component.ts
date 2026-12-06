import { ChangeDetectionStrategy, Component, input, model, output } from '@angular/core';
import { ProAvatarComponent, ProDrawerComponent } from '../../ui';
import { COLUMNS, ColumnId, LABELS, PEOPLE, Task } from './board-data';

/** The task details drawer: status buttons that move the card, fields, description and a checklist. */
@Component({
  selector: 'board-details',
  imports: [ProAvatarComponent, ProDrawerComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    .d-head { display: flex; align-items: center; gap: 12px; padding: 20px 24px; border-bottom: 1px solid var(--pro-border); }
    .label { display: inline-flex; align-items: center; gap: 6px; font-size: 12px; font-weight: 600; color: var(--pro-muted); }
    .label i { width: 8px; height: 8px; border-radius: 50%; }
    .key { font-size: 12px; color: var(--pro-subtle); font-family: var(--pro-font-mono); }
    .x { margin-left: auto; width: 36px; height: 36px; border-radius: 50%; border: 1px solid var(--pro-border); background: transparent; color: var(--pro-fg);
      font-size: 20px; cursor: pointer; }
    .d-body { padding: 24px; overflow-y: auto; display: grid; gap: 24px; align-content: start; }
    h2 { font-size: 22px; line-height: 1.25; font-weight: 600; letter-spacing: -0.02em; }
    dl { display: grid; grid-template-columns: 96px 1fr; gap: 12px; font-size: 14px; align-items: center; margin: 0; }
    dt { color: var(--pro-subtle); }
    dd { margin: 0; display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
    dd pro-avatar { color: #fff; }
    .status button { height: 28px; padding: 0 10px; border-radius: 999px; border: 1px solid var(--pro-border); background: transparent; color: var(--pro-muted);
      font-size: 12px; cursor: pointer; }
    .status button[aria-pressed='true'] { background: var(--pro-accent); border-color: var(--pro-accent); color: var(--pro-accent-fg); }
    p { font-size: 15px; line-height: 1.6; color: var(--pro-muted); }
    h4 { display: flex; justify-content: space-between; font-size: 13px; font-weight: 600; margin-bottom: 10px; }
    h4 span { font-weight: 400; color: var(--pro-subtle); }
    .bar { height: 4px; border-radius: 4px; background: var(--pro-surface-2); overflow: hidden; margin-bottom: 10px; }
    .bar span { display: block; height: 100%; background: var(--pro-success); transition: width .4s cubic-bezier(.22, 1, .36, 1); }
    label { display: flex; align-items: center; gap: 10px; padding: 8px 0; font-size: 14px; cursor: pointer; }
    input { width: 18px; height: 18px; accent-color: var(--pro-success); }
    label.done span { text-decoration: line-through; color: var(--pro-subtle); }
  `],
  template: `
    <pro-drawer [(open)]="open" label="Task details">
      @if (task(); as t) {
        <div class="d-head">
          <span class="label"><i [style.background]="labels[t.label].color"></i>{{ labels[t.label].name }}</span>
          <span class="key">{{ t.id.toUpperCase() }}</span>
          <button class="x" type="button" aria-label="Close" (click)="open.set(false)">×</button>
        </div>
        <div class="d-body">
          <h2>{{ t.title }}</h2>
          <dl>
            <dt>Status</dt>
            <dd class="status">
              @for (c of columns; track c.id) {
                <button type="button" [attr.aria-pressed]="column() === c.id" (click)="move.emit(c.id)">{{ c.title }}</button>
              }
            </dd>
            <dt>Assignee</dt>
            <dd><pro-avatar [name]="people[t.who].name" [color]="people[t.who].color" [size]="24" />{{ people[t.who].name }}</dd>
            @if (t.due) { <dt>Due</dt><dd>{{ t.due }}</dd> }
            @if (t.points) { <dt>Estimate</dt><dd>{{ t.points }} points</dd> }
          </dl>
          @if (t.body) { <p>{{ t.body }}</p> }
          @if (t.checklist?.length) {
            <div>
              <h4>Checklist <span>{{ done(t) }} of {{ t.checklist!.length }}</span></h4>
              <div class="bar"><span [style.width.%]="done(t) / t.checklist!.length * 100"></span></div>
              @for (item of t.checklist; track item.text; let i = $index) {
                <label [class.done]="item.done"><input type="checkbox" [checked]="item.done" (change)="toggle.emit(i)" /><span>{{ item.text }}</span></label>
              }
            </div>
          }
        </div>
      }
    </pro-drawer>
  `,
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
