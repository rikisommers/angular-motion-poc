import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { ProSplitTextComponent } from './split-text.component';
import { ProTypewriterComponent } from './typewriter.component';
import { ProScrambleTextComponent } from './scramble-text.component';
import { ProNumberTickerComponent } from './number-ticker.component';
import { ProGradientTextComponent } from './gradient-text.component';
import { ProRotatingWordsComponent } from './rotating-words.component';
import { ProMarqueeComponent } from './marquee.component';
import { ProButtonComponent, ProDrawerComponent, ProQuantityStepperComponent, ProSwatchesComponent } from '../ui';

/** Small stages for the gallery: each shows one Pro component doing its thing. */

const STAGE = `
  :host { display: flex; align-items: center; justify-content: center; min-height: 220px; padding: 32px; text-align: center; }
  .t { font-size: 40px; line-height: 1.05; letter-spacing: -0.035em; font-weight: 600; }
  .m { font-family: var(--pro-font-mono); font-size: 22px; letter-spacing: 0.02em; }
  .chip { display: inline-flex; align-items: center; height: 40px; padding: 0 16px; border-radius: 999px; border: 1px solid var(--pro-border);
    background: var(--pro-bg); font-size: 14px; color: var(--pro-muted); white-space: nowrap; }
`;

@Component({
  selector: 'pro-demo-split', imports: [ProSplitTextComponent], changeDetection: ChangeDetectionStrategy.OnPush, styles: [STAGE],
  template: `<div style="display:grid;gap:12px">
    <span class="t"><pro-split-text text="Rise by letter" by="chars" [stagger]="0.03" /></span>
    <span class="t" style="color:var(--pro-muted)"><pro-split-text text="or soft by word" [mask]="false" [stagger]="0.08" [delay]="0.5" /></span></div>`,
})
export class SplitTextDemo {}

@Component({
  selector: 'pro-demo-typewriter', imports: [ProTypewriterComponent], changeDetection: ChangeDetectionStrategy.OnPush, styles: [STAGE],
  template: `<span class="t">Built for <span style="color:var(--pro-accent-ink)"><pro-typewriter [words]="['deploys', 'incidents', 'launches']" /></span></span>`,
})
export class TypewriterDemo {}

@Component({
  selector: 'pro-demo-scramble', imports: [ProScrambleTextComponent], changeDetection: ChangeDetectionStrategy.OnPush, styles: [STAGE],
  template: `<div style="display:grid;gap:10px"><span class="m"><pro-scramble-text text="ALL SYSTEMS NORMAL" trigger="hover" [duration]="1000" /></span>
    <span style="font-size:13px;color:var(--pro-subtle)">Hover to decode again</span></div>`,
})
export class ScrambleDemo {}

@Component({
  selector: 'pro-demo-ticker', imports: [ProNumberTickerComponent], changeDetection: ChangeDetectionStrategy.OnPush, styles: [STAGE + `
    .row { display: flex; gap: 40px; flex-wrap: wrap; justify-content: center; } small { display: block; font-size: 13px; color: var(--pro-subtle); font-weight: 400; letter-spacing: 0; }
    button { margin-top: 20px; height: 34px; padding: 0 14px; border-radius: 999px; border: 1px solid var(--pro-border-strong); background: transparent; cursor: pointer; font-size: 13px; }`],
  template: `<div><div class="row">
      <span class="t"><pro-number-ticker [value]="users()" /><small>active users</small></span>
      <span class="t"><pro-number-ticker [value]="99.98" [decimals]="2" suffix="%" /><small>uptime</small></span></div>
    <button type="button" (click)="users.set(users() + 1250)">Add 1,250 users</button></div>`,
})
export class TickerDemo { readonly users = signal(48210); }

@Component({
  selector: 'pro-demo-gradient', imports: [ProGradientTextComponent], changeDetection: ChangeDetectionStrategy.OnPush, styles: [STAGE],
  template: `<span class="t">Status pages <pro-gradient-text>people trust</pro-gradient-text></span>`,
})
export class GradientDemo {}

@Component({
  selector: 'pro-demo-rotating', imports: [ProRotatingWordsComponent], changeDetection: ChangeDetectionStrategy.OnPush, styles: [STAGE],
  template: `<span class="t">Made for<br><span style="color:var(--pro-accent-ink)"><pro-rotating-words align="center" [words]="['startups', 'platforms', 'agencies', 'you']" /></span></span>`,
})
export class RotatingDemo {}

@Component({
  selector: 'pro-demo-marquee', imports: [ProMarqueeComponent], changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [STAGE + `:host { padding: 32px 0; } .rows { display: grid; gap: 12px; width: 100%; }`],
  template: `<div class="rows">
    <pro-marquee [items]="a" [duration]="22"><ng-template let-x><span class="chip">{{ x }}</span></ng-template></pro-marquee>
    <pro-marquee [items]="b" [duration]="26" [reverse]="true"><ng-template let-x><span class="chip">{{ x }}</span></ng-template></pro-marquee></div>`,
})
export class MarqueeDemo {
  readonly a = ['Slack', 'PagerDuty', 'Datadog', 'GitHub', 'Opsgenie', 'Teams'];
  readonly b = ['Grafana', 'Webhooks', 'Linear', 'Sentry', 'RSS', 'Email'];
}

@Component({
  selector: 'pro-demo-drawer', imports: [ProDrawerComponent, ProButtonComponent], changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [STAGE + `:host { min-height: 360px; }
    .body { padding: 24px; display: grid; gap: 12px; justify-items: start; text-align: left; }
    .body h3 { font-size: 20px; font-weight: 600; } .body p { color: var(--pro-muted); font-size: 14px; line-height: 1.5; }`],
  template: `<button proButton="primary" type="button" (click)="open.set(true)">Open drawer</button>
    <pro-drawer [(open)]="open" label="Example drawer"><div class="body"><h3>Drawer</h3>
      <p>Slides in over a scrim and out again before it leaves. Esc or the scrim closes it; focus moves in and back.</p>
      <button proButton="secondary" size="sm" type="button" (click)="open.set(false)">Close</button></div></pro-drawer>`,
})
export class DrawerDemo { readonly open = signal(false); }

@Component({
  selector: 'pro-demo-commerce', imports: [ProQuantityStepperComponent, ProSwatchesComponent], changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [STAGE + `.col { display: grid; gap: 20px; justify-items: center; } .l { font-size: 14px; color: var(--pro-muted); }`],
  template: `<div class="col">
    <pro-swatches label="Glaze" [options]="glazes" [(value)]="glaze" /><span class="l">{{ glaze() }} · {{ qty() }} × $42</span>
    <pro-quantity-stepper label="Quantity" [(value)]="qty" /></div>`,
})
export class CommerceDemo {
  readonly glazes = [{ name: 'Celadon', color: '#9fbcb0' }, { name: 'Iron', color: '#4a3b33' }, { name: 'Honey', color: '#d39b3f' }, { name: 'Chalk', color: '#ece7dc' }];
  readonly glaze = signal('Celadon');
  readonly qty = signal(1);
}
