import {
  ChangeDetectionStrategy, Component, DestroyRef, ElementRef, Injector, OnInit, PLATFORM_ID, afterNextRender, inject, input, signal, viewChild,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { MotionOneDirective } from 'ngx-motion';
import { onFirstInView, prefersReducedMotion } from '../shared/pro-page';

export interface ChatTool { name: string; detail: string; result: string; }
export interface ChatCard { title: string; meta: string; actions: string[]; }
export type ChatStep =
  | { role: 'user'; text: string }
  | { role: 'agent'; text: string; tools?: ChatTool[]; card?: ChatCard };

interface ToolView extends ChatTool { done: boolean; open: boolean; }
interface Entry { id: number; role: 'user' | 'agent'; text: string; thinking: boolean; tools: ToolView[]; card?: ChatCard; showCard: boolean; }

const EASE = [0.22, 1, 0.36, 1];

/**
 * A scripted agent conversation that plays itself: the question is typed into
 * the composer and sent, the agent thinks, runs tools (each one spins, then
 * checks off and can be expanded to see its result), streams its answer word
 * by word and offers a result card. Starts in view and loops.
 *
 *   <pro-chat-demo [script]="steps" title="Relay" />
 *
 * With reduced motion the finished conversation is shown, without playback.
 */
@Component({
  selector: 'pro-chat-demo',
  imports: [MotionOneDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  // The server renders the finished conversation (for crawlers and no-JS); the browser starts empty and plays it
  host: { ngSkipHydration: 'true' },
  styles: [`
    :host { display: flex; flex-direction: column; height: 520px; border-radius: 20px; border: 1px solid var(--pro-border); background: var(--pro-surface);
      box-shadow: var(--pro-shadow); overflow: hidden; text-align: left; }
    .bar { display: flex; align-items: center; gap: 10px; padding: 14px 18px; border-bottom: 1px solid var(--pro-border); font-size: 14px; font-weight: 600; }
    .bar i { width: 8px; height: 8px; border-radius: 50%; background: var(--pro-success); box-shadow: 0 0 0 4px color-mix(in srgb, var(--pro-success) 20%, transparent); }
    .bar span { margin-left: auto; font-weight: 400; font-size: 12px; color: var(--pro-subtle); font-family: var(--pro-font-mono); }
    .log { flex: 1; overflow-y: auto; padding: 20px 18px; display: flex; flex-direction: column; gap: 14px; scrollbar-width: none; }
    .msg { max-width: 88%; font-size: 15px; line-height: 1.55; }
    .user { align-self: flex-end; padding: 10px 14px; border-radius: 16px 16px 4px 16px; background: var(--pro-fg); color: var(--pro-bg); }
    .agent { align-self: flex-start; display: grid; gap: 10px; }
    .who { display: flex; align-items: center; gap: 8px; font-size: 13px; color: var(--pro-subtle); }
    .avatar { width: 22px; height: 22px; border-radius: 7px; background: var(--pro-accent); display: grid; place-items: center; color: var(--pro-accent-fg); font-size: 12px; font-weight: 700; }
    .dots { display: inline-flex; gap: 4px; padding: 10px 0; }
    .dots b { width: 6px; height: 6px; border-radius: 50%; background: var(--pro-subtle); animation: dot 1s infinite ease-in-out; }
    .dots b:nth-child(2) { animation-delay: .15s; } .dots b:nth-child(3) { animation-delay: .3s; }
    @keyframes dot { 0%, 80%, 100% { opacity: .3; transform: translateY(0); } 40% { opacity: 1; transform: translateY(-3px); } }
    .tool { border: 1px solid var(--pro-border); border-radius: 12px; background: var(--pro-bg); font-size: 13px; overflow: hidden; }
    .tool button { width: 100%; display: flex; align-items: center; gap: 10px; padding: 9px 12px; border: 0; background: none; cursor: pointer; text-align: left; color: var(--pro-fg); }
    .tool code { font-family: var(--pro-font-mono); font-size: 12px; }
    .tool .d { color: var(--pro-muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; flex: 1; }
    .spin { width: 14px; height: 14px; border-radius: 50%; border: 2px solid var(--pro-border-strong); border-top-color: var(--pro-fg); animation: spin .7s linear infinite; flex-shrink: 0; }
    @keyframes spin { to { transform: rotate(360deg); } }
    .ok { width: 14px; height: 14px; border-radius: 50%; background: var(--pro-success); color: var(--pro-bg); display: grid; place-items: center; font-size: 9px; font-weight: 800; flex-shrink: 0; }
    .chev { color: var(--pro-subtle); transition: transform .3s; } .open .chev { transform: rotate(90deg); }
    .res { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .35s cubic-bezier(.22, 1, .36, 1); }
    .open .res { grid-template-rows: 1fr; }
    .res > div { overflow: hidden; }
    .res p { padding: 0 12px 10px 36px; font-family: var(--pro-font-mono); font-size: 12px; color: var(--pro-muted); line-height: 1.5; }
    .text { white-space: pre-wrap; }
    .caret { display: inline-block; width: 7px; height: 1em; margin-left: 2px; vertical-align: -2px; background: var(--pro-fg); animation: blink 1s steps(1) infinite; }
    @keyframes blink { 50% { opacity: 0; } }
    .card { border: 1px solid var(--pro-border-strong); border-radius: 14px; padding: 14px; display: grid; gap: 4px; background: var(--pro-bg); }
    .card b { font-size: 14px; } .card small { color: var(--pro-subtle); font-size: 12px; font-family: var(--pro-font-mono); }
    .acts { display: flex; gap: 8px; margin-top: 8px; }
    .acts span { height: 30px; padding: 0 12px; border-radius: 999px; display: inline-flex; align-items: center; font-size: 13px; border: 1px solid var(--pro-border-strong); }
    .acts span:first-child { background: var(--pro-accent); color: var(--pro-accent-fg); border-color: transparent; font-weight: 600; }
    .composer { display: flex; align-items: center; gap: 10px; margin: 0 14px 14px; padding: 8px 8px 8px 16px; border-radius: 14px; border: 1px solid var(--pro-border-strong); background: var(--pro-bg); min-height: 44px; }
    .composer .t { flex: 1; font-size: 15px; color: var(--pro-fg); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .composer .t.ph { color: var(--pro-subtle); }
    .send { width: 32px; height: 32px; border-radius: 10px; display: grid; place-items: center; background: var(--pro-surface-2); color: var(--pro-subtle); transition: background-color .2s, color .2s; }
    .send.ready { background: var(--pro-fg); color: var(--pro-bg); }
  `],
  template: `
    <div class="bar"><i aria-hidden="true"></i>{{ title() }}<span>{{ status() }}</span></div>
    <div class="log" #log role="log" aria-live="off" [attr.aria-label]="title() + ' conversation (example)'">
      @for (e of entries(); track e.id) {
        @if (e.role === 'user') {
          <div class="msg user" motionone [initial]="{ opacity: 0, y: 12, scale: 0.96 }" [animate]="{ opacity: 1, y: 0, scale: 1 }"
            [transition]="{ type: 'spring', stiffness: 400, damping: 30 }">{{ e.text }}</div>
        } @else {
          <div class="msg agent" motionone [initial]="{ opacity: 0, y: 8 }" [animate]="{ opacity: 1, y: 0 }" [transition]="{ duration: 0.4, ease: ease }">
            <span class="who"><span class="avatar" aria-hidden="true">{{ title()[0] }}</span>{{ title() }}</span>
            @if (e.thinking) { <span class="dots" aria-label="Thinking"><b></b><b></b><b></b></span> }
            @for (t of e.tools; track t.name) {
              <div class="tool" [class.open]="t.open" motionone [initial]="{ opacity: 0, y: 6 }" [animate]="{ opacity: 1, y: 0 }" [transition]="{ duration: 0.35, ease: ease }">
                <button type="button" [attr.aria-expanded]="t.open" (click)="toggle(e, t)" [disabled]="!t.done">
                  @if (t.done) { <span class="ok" aria-hidden="true">✓</span> } @else { <span class="spin" aria-hidden="true"></span> }
                  <code>{{ t.name }}</code><span class="d">{{ t.detail }}</span><span class="chev" aria-hidden="true">›</span>
                </button>
                <div class="res"><div><p>{{ t.result }}</p></div></div>
              </div>
            }
            @if (e.text || (!e.thinking && !e.tools.length)) {
              <div class="text">{{ e.text }}@if (streaming() === e.id) {<span class="caret" aria-hidden="true"></span>}</div>
            }
            @if (e.card && e.showCard) {
              <div class="card" motionone [initial]="{ opacity: 0, y: 10, scale: 0.97 }" [animate]="{ opacity: 1, y: 0, scale: 1 }"
                [transition]="{ type: 'spring', stiffness: 320, damping: 26 }">
                <b>{{ e.card.title }}</b><small>{{ e.card.meta }}</small>
                <div class="acts">@for (a of e.card.actions; track a) { <span>{{ a }}</span> }</div>
              </div>
            }
          </div>
        }
      }
    </div>
    <div class="composer" aria-hidden="true">
      <span class="t" [class.ph]="!draft()">{{ draft() || 'Ask ' + title() + ' anything…' }}</span>
      <span class="send" [class.ready]="!!draft()">↑</span>
    </div>
  `,
})
export class ProChatDemoComponent implements OnInit {
  readonly script = input.required<ChatStep[]>();
  readonly title = input('Relay');
  readonly loop = input(true);
  readonly ease = EASE;

  readonly entries = signal<Entry[]>([]);
  readonly draft = signal('');
  readonly streaming = signal<number | null>(null);
  readonly status = signal('idle');

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly log = viewChild.required<ElementRef<HTMLElement>>('log');
  private readonly injector = inject(Injector);
  private readonly destroyRef = inject(DestroyRef);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private run = 0;
  private ids = 0;

  ngOnInit() {
    if (!this.isBrowser || prefersReducedMotion()) { this.showAll(); return; }
    const stop = onFirstInView(this.host.nativeElement, () => this.play());
    this.destroyRef.onDestroy(() => { stop(); this.run++; });
  }

  toggle(e: Entry, t: ToolView) {
    this.entries.update(list => list.map(x => (x === e ? { ...x, tools: x.tools.map(y => (y === t ? { ...y, open: !y.open } : y)) } : x)));
  }

  /** The whole conversation, finished: for the server render and reduced motion. */
  private showAll() {
    this.entries.set(this.script().map(s => s.role === 'user'
      ? this.entry('user', s.text)
      : { ...this.entry('agent', s.text), tools: (s.tools ?? []).map(t => ({ ...t, done: true, open: false })), card: s.card, showCard: true }));
    this.status.set('done');
  }

  private entry(role: 'user' | 'agent', text = ''): Entry {
    return { id: this.ids++, role, text, thinking: false, tools: [], showCard: false };
  }

  private async play() {
    const run = ++this.run;
    const live = () => run === this.run;
    const wait = (ms: number) => new Promise<boolean>(r => setTimeout(() => r(live()), ms));
    const patch = (id: number, fn: (e: Entry) => Entry) => {
      this.entries.update(list => list.map(e => (e.id === id ? fn(e) : e)));
      this.scrollDown();
    };

    do {
      this.entries.set([]);
      for (const step of this.script()) {
        if (step.role === 'user') {
          this.status.set('typing');
          for (let i = 1; i <= step.text.length; i++) {
            this.draft.set(step.text.slice(0, i));
            if (!(await wait(18 + Math.random() * 30))) return;
          }
          if (!(await wait(350))) return;
          this.draft.set('');
          this.entries.update(l => [...l, this.entry('user', step.text)]);
          this.scrollDown();
          if (!(await wait(500))) return;
          continue;
        }
        const e = { ...this.entry('agent'), thinking: true };
        this.entries.update(l => [...l, e]);
        this.scrollDown();
        this.status.set('thinking');
        if (!(await wait(900))) return;
        patch(e.id, x => ({ ...x, thinking: false }));
        for (const tool of step.tools ?? []) {
          this.status.set(tool.name);
          patch(e.id, x => ({ ...x, tools: [...x.tools, { ...tool, done: false, open: false }] }));
          if (!(await wait(1000 + Math.random() * 500))) return;
          patch(e.id, x => ({ ...x, tools: x.tools.map(t => (t.name === tool.name ? { ...t, done: true } : t)) }));
          if (!(await wait(250))) return;
        }
        this.status.set('writing');
        this.streaming.set(e.id);
        const words = step.text.split(/(\s+)/);
        let text = '';
        for (const w of words) {
          text += w;
          patch(e.id, x => ({ ...x, text }));
          if (w.trim() && !(await wait(28 + Math.random() * 40))) return;
        }
        this.streaming.set(null);
        if (step.card) {
          if (!(await wait(300))) return;
          patch(e.id, x => ({ ...x, card: step.card, showCard: true }));
        }
        if (!(await wait(700))) return;
      }
      this.status.set('done');
      if (!this.loop() || !(await wait(5000))) return;
    } while (live());
  }

  private scrollDown() {
    afterNextRender(() => {
      const el = this.log().nativeElement;
      el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
    }, { injector: this.injector });
  }
}
