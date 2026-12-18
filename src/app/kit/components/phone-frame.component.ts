import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * A CSS phone: rounded body, a camera island and a status bar, with the
 * screen's content projected. Width sets the size; the height follows.
 *
 *   <kit-phone [width]="280"><my-screen /></kit-phone>
 */
@Component({
  selector: 'kit-phone',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[style.--pw]': 'width() + "px"' },
  styleUrl: './phone-frame.component.scss',
  templateUrl: './phone-frame.component.html',
})
export class KitPhoneComponent {
  readonly width = input(300);
  readonly time = input('9:41');
}
