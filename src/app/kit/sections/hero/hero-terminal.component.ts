import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { MotionOneDirective } from '@hilux/ngx-motion';
import { KitGradientTextComponent } from '../../components/gradient-text.component';
import { KitTypewriterComponent } from '../../components/typewriter.component';
import { KitButtonComponent, KitRevealDirective, KitRevealGroupDirective } from '../../ui';

export interface TerminalLine { mark: string; tone: 'ok' | 'hl'; text: string }

/**
 * Developer hero. The command types itself into a terminal, then the output
 * prints line by line. The key phrase in the headline carries a moving
 * highlight. The terminal is always dark: it sets data-kit-theme="dark", so
 * it keeps dark tokens inside a light page.
 */
@Component({
  selector: 'kit-hero-terminal',
  imports: [MotionOneDirective, KitGradientTextComponent, KitTypewriterComponent, KitButtonComponent, KitRevealDirective, KitRevealGroupDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './hero-terminal.component.scss',
  templateUrl: './hero-terminal.component.html',
})
export class KitHeroTerminalComponent {
  readonly headline = input('One command to a');
  readonly highlight = input('public status page');
  readonly sub = input('Point Beacon at your health checks. It builds the page, watches the endpoints and posts incidents for you.');
  readonly command = input('npx beacon init');
  readonly cta = input('Read the quickstart');
  readonly install = input('npm i -g beacon');
  readonly output = input<TerminalLine[]>([
    { mark: '✓', tone: 'ok', text: 'Found 4 health checks in beacon.config.ts' },
    { mark: '✓', tone: 'ok', text: 'Created page acme.beacon.page' },
    { mark: '✓', tone: 'ok', text: 'Connected #incidents in Slack' },
    { mark: '→', tone: 'hl', text: 'Live at https://status.acme.dev' },
  ]);
}
