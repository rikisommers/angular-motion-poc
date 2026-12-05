import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * Oversized link with a caption and an arrow that slides on hover/focus.
 *
 *   <a proArrowLink caption="Next project" routerLink="/work/atlas">Atlas Field</a>
 */
@Component({
  selector: 'a[proArrowLink]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (caption()) { <small>{{ caption() }}</small> }
    <span class="text"><ng-content /> <i aria-hidden="true">→</i></span>
  `,
  styles: [`
    :host { display: block; }
    small { display: block; font-family: var(--pro-font-mono); font-size: 12px; letter-spacing: .14em; text-transform: uppercase; opacity: .6; }
    .text { display: inline-block; margin-top: 12px; font-size: clamp(44px, 8.5vw, 136px); font-weight: 600; letter-spacing: -0.055em; line-height: 0.95; }
    i { font-style: normal; display: inline-block; transition: transform .5s cubic-bezier(.22, 1, .36, 1); }
    :host(:hover) i, :host(:focus-visible) i { transform: translateX(0.22em); }
  `],
})
export class ProArrowLinkComponent {
  readonly caption = input('');
}
