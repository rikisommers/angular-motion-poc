import {
  ChangeDetectionStrategy, Component, DestroyRef, ElementRef, Injector, OnInit, PLATFORM_ID, afterNextRender, inject, input, signal, viewChild,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { MotionOneDirective } from '@hilux/ngx-motion';
import { onFirstInView, prefersReducedMotion } from '../shared/kit-page';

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
 *   <kit-chat-demo [script]="steps" title="Relay" />
 *
 * With reduced motion the finished conversation is shown, without playback.
 */
@Component({
  selector: 'kit-chat-demo',
  imports: [MotionOneDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  // The server renders the finished conversation (for crawlers and no-JS); the browser starts empty and plays it
  host: { ngSkipHydration: 'true' },
  styleUrl: './chat-demo.component.scss',
  templateUrl: './chat-demo.component.html',
})
export class KitChatDemoComponent implements OnInit {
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
