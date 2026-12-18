import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { KitSplitTextComponent } from './split-text.component';
import { KitTypewriterComponent } from './typewriter.component';
import { KitScrambleTextComponent } from './scramble-text.component';
import { KitNumberTickerComponent } from './number-ticker.component';
import { KitGradientTextComponent } from './gradient-text.component';
import { KitRotatingWordsComponent } from './rotating-words.component';
import { KitMarqueeComponent } from './marquee.component';
import { KitButtonComponent, KitDrawerComponent, KitQuantityStepperComponent, KitSwatchesComponent } from '../ui';

/** Small stages for the gallery: each shows one component doing its thing. */

const STAGE = `
  :host { display: flex; align-items: center; justify-content: center; min-height: 220px; padding: 32px; text-align: center; }
  .t { font-size: 40px; line-height: 1.05; letter-spacing: -0.035em; font-weight: 600; }
  .m { font-family: var(--kit-font-mono); font-size: 22px; letter-spacing: 0.02em; }
  .chip { display: inline-flex; align-items: center; height: 40px; padding: 0 16px; border-radius: 999px; border: 1px solid var(--kit-border);
    background: var(--kit-bg); font-size: 14px; color: var(--kit-muted); white-space: nowrap; }
`;

@Component({
  selector: 'kit-demo-split', imports: [KitSplitTextComponent], changeDetection: ChangeDetectionStrategy.OnPush, styles: [STAGE],
  template: `<div style="display:grid;gap:12px">
    <span class="t"><kit-split-text text="Rise by letter" by="chars" [stagger]="0.03" /></span>
    <span class="t" style="color:var(--kit-muted)"><kit-split-text text="or soft by word" [mask]="false" [stagger]="0.08" [delay]="0.5" /></span></div>`,
})
export class SplitTextDemo {}

@Component({
  selector: 'kit-demo-typewriter', imports: [KitTypewriterComponent], changeDetection: ChangeDetectionStrategy.OnPush, styles: [STAGE],
  template: `<span class="t">Built for <span style="color:var(--kit-accent-ink)"><kit-typewriter [words]="['deploys', 'incidents', 'launches']" /></span></span>`,
})
export class TypewriterDemo {}

@Component({
  selector: 'kit-demo-scramble', imports: [KitScrambleTextComponent], changeDetection: ChangeDetectionStrategy.OnPush, styles: [STAGE],
  template: `<div style="display:grid;gap:10px"><span class="m"><kit-scramble-text text="ALL SYSTEMS NORMAL" trigger="hover" [duration]="1000" /></span>
    <span style="font-size:13px;color:var(--kit-subtle)">Hover to decode again</span></div>`,
})
export class ScrambleDemo {}

@Component({
  selector: 'kit-demo-ticker', imports: [KitNumberTickerComponent], changeDetection: ChangeDetectionStrategy.OnPush, styles: [STAGE + `
    .row { display: flex; gap: 40px; flex-wrap: wrap; justify-content: center; } small { display: block; font-size: 13px; color: var(--kit-subtle); font-weight: 400; letter-spacing: 0; }
    button { margin-top: 20px; height: 34px; padding: 0 14px; border-radius: 999px; border: 1px solid var(--kit-border-strong); background: transparent; cursor: pointer; font-size: 13px; }`],
  template: `<div><div class="row">
      <span class="t"><kit-number-ticker [value]="users()" /><small>active users</small></span>
      <span class="t"><kit-number-ticker [value]="99.98" [decimals]="2" suffix="%" /><small>uptime</small></span></div>
    <button type="button" (click)="users.set(users() + 1250)">Add 1,250 users</button></div>`,
})
export class TickerDemo { readonly users = signal(48210); }

@Component({
  selector: 'kit-demo-gradient', imports: [KitGradientTextComponent], changeDetection: ChangeDetectionStrategy.OnPush, styles: [STAGE],
  template: `<span class="t">Status pages <kit-gradient-text>people trust</kit-gradient-text></span>`,
})
export class GradientDemo {}

@Component({
  selector: 'kit-demo-rotating', imports: [KitRotatingWordsComponent], changeDetection: ChangeDetectionStrategy.OnPush, styles: [STAGE],
  template: `<span class="t">Made for<br><span style="color:var(--kit-accent-ink)"><kit-rotating-words align="center" [words]="['startups', 'platforms', 'agencies', 'you']" /></span></span>`,
})
export class RotatingDemo {}

@Component({
  selector: 'kit-demo-marquee', imports: [KitMarqueeComponent], changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [STAGE + `:host { padding: 32px 0; } .rows { display: grid; gap: 12px; width: 100%; }`],
  template: `<div class="rows">
    <kit-marquee [items]="a" [duration]="22"><ng-template let-x><span class="chip">{{ x }}</span></ng-template></kit-marquee>
    <kit-marquee [items]="b" [duration]="26" [reverse]="true"><ng-template let-x><span class="chip">{{ x }}</span></ng-template></kit-marquee></div>`,
})
export class MarqueeDemo {
  readonly a = ['Slack', 'PagerDuty', 'Datadog', 'GitHub', 'Opsgenie', 'Teams'];
  readonly b = ['Grafana', 'Webhooks', 'Linear', 'Sentry', 'RSS', 'Email'];
}

@Component({
  selector: 'kit-demo-drawer', imports: [KitDrawerComponent, KitButtonComponent], changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [STAGE + `:host { min-height: 360px; }
    .body { padding: 24px; display: grid; gap: 12px; justify-items: start; text-align: left; }
    .body h3 { font-size: 20px; font-weight: 600; } .body p { color: var(--kit-muted); font-size: 14px; line-height: 1.5; }`],
  template: `<button kitButton="primary" type="button" (click)="open.set(true)">Open drawer</button>
    <kit-drawer [(open)]="open" label="Example drawer"><div class="body"><h3>Drawer</h3>
      <p>Slides in over a scrim and out again before it leaves. Esc or the scrim closes it; focus moves in and back.</p>
      <button kitButton="secondary" size="sm" type="button" (click)="open.set(false)">Close</button></div></kit-drawer>`,
})
export class DrawerDemo { readonly open = signal(false); }

@Component({
  selector: 'kit-demo-commerce', imports: [KitQuantityStepperComponent, KitSwatchesComponent], changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [STAGE + `.col { display: grid; gap: 20px; justify-items: center; } .l { font-size: 14px; color: var(--kit-muted); }`],
  template: `<div class="col">
    <kit-swatches label="Glaze" [options]="glazes" [(value)]="glaze" /><span class="l">{{ glaze() }} · {{ qty() }} × $42</span>
    <kit-quantity-stepper label="Quantity" [(value)]="qty" /></div>`,
})
export class CommerceDemo {
  readonly glazes = [{ name: 'Celadon', color: '#9fbcb0' }, { name: 'Iron', color: '#4a3b33' }, { name: 'Honey', color: '#d39b3f' }, { name: 'Chalk', color: '#ece7dc' }];
  readonly glaze = signal('Celadon');
  readonly qty = signal(1);
}
