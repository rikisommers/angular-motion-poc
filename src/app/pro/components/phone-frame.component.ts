import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * A CSS phone: rounded body, a camera island and a status bar, with the
 * screen's content projected. Width sets the size; the height follows.
 *
 *   <pro-phone [width]="280"><my-screen /></pro-phone>
 */
@Component({
  selector: 'pro-phone',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[style.--pw]': 'width() + "px"' },
  styles: [`
    :host { display: block; width: var(--pw); aspect-ratio: 300 / 620; flex-shrink: 0; }
    .body { position: relative; height: 100%; box-sizing: border-box; padding: calc(var(--pw) * 0.035); border-radius: calc(var(--pw) * 0.16);
      background: linear-gradient(160deg, #2b2b30, #0c0c0e); box-shadow: 0 0 0 1px rgba(255, 255, 255, .08) inset, var(--pro-shadow); }
    .screen { position: relative; height: 100%; overflow: hidden; border-radius: calc(var(--pw) * 0.13); background: var(--screen-bg, var(--pro-bg));
      color: var(--pro-fg); display: flex; flex-direction: column; isolation: isolate; }
    .island { position: absolute; z-index: 5; top: calc(var(--pw) * 0.03); left: 50%; translate: -50% 0; width: 32%; height: calc(var(--pw) * 0.085);
      border-radius: 999px; background: #000; }
    .status { display: flex; justify-content: space-between; align-items: center; padding: calc(var(--pw) * 0.045) calc(var(--pw) * 0.09) 0;
      height: calc(var(--pw) * 0.1); font-size: calc(var(--pw) * 0.043); font-weight: 600; flex-shrink: 0; }
    .status i { display: inline-block; width: calc(var(--pw) * 0.075); height: calc(var(--pw) * 0.036); border-radius: 3px; border: 1.5px solid currentColor;
      position: relative; }
    .status i::after { content: ''; position: absolute; inset: 1px; right: 30%; background: currentColor; border-radius: 1px; }
    .content { flex: 1; min-height: 0; display: flex; flex-direction: column; }
  `],
  template: `
    <div class="body">
      <div class="screen">
        <span class="island" aria-hidden="true"></span>
        <div class="status" aria-hidden="true"><span>{{ time() }}</span><i></i></div>
        <div class="content"><ng-content /></div>
      </div>
    </div>
  `,
})
export class ProPhoneComponent {
  readonly width = input(300);
  readonly time = input('9:41');
}
