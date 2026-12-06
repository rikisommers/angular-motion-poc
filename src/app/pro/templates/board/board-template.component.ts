import {
  ChangeDetectionStrategy, Component, DestroyRef, ElementRef, Injector, NgZone, afterNextRender, computed, inject, signal, viewChild,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { MotionAnimationService, MotionMagneticDirective, MotionOneDirective, MotionPanDirective, PanInfo } from 'ngx-motion';
import { ProPageDirective, prefersReducedMotion } from '../../shared/pro-page';
import { ProNumberTickerComponent } from '../../components/number-ticker.component';
import { ProAvatarComponent, ProButtonComponent, ProThemeToggleComponent } from '../../ui';
import { BoardDetailsComponent } from './board-details.component';
import { BoardSidebarComponent } from './board-sidebar.component';
import { COLUMNS, ColumnId, LABELS, LabelKey, PEOPLE, START, TASKS, Task } from './board-data';

type Board = Record<ColumnId, string[]>;
interface Lift { id: string; left: number; top: number; w: number; h: number; from: { col: ColumnId; index: number }; }

const FLIP = { type: 'spring', stiffness: 520, damping: 42 };
const LAND = { type: 'spring', stiffness: 520, damping: 38 };
const EDGE = 64;

/**
 * "Board": a team task board (a fictional tool, Lanes). Pick up a card and it
 * lifts out of the list, follows the pointer and tilts with your speed; the
 * other cards glide aside to show where it will land, across columns too, and
 * on release it flies into its slot. Esc puts it back. Near the edges the
 * board scrolls. Keyboard: Alt + arrows move the focused card, Enter opens it.
 * Also: label filters, add a card, column counts with a WIP limit, and a
 * details drawer with a checklist.
 */
@Component({
  selector: 'pro-board-template',
  imports: [
    NgTemplateOutlet, MotionMagneticDirective, MotionOneDirective, MotionPanDirective, ProPageDirective, ProNumberTickerComponent,
    ProAvatarComponent, ProButtonComponent, ProThemeToggleComponent, BoardDetailsComponent, BoardSidebarComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    :host { display: block; }
    .page { height: 100vh; display: grid; grid-template-columns: 232px minmax(0, 1fr); overflow: hidden; }
    .page[data-pro-theme='dark'] { --pro-accent: #60a5fa; --pro-accent-fg: #0b1220; --pro-accent-ink: #93c5fd; --pro-bg: #0b0c0f; --pro-surface: #131419;
      --pro-surface-2: #1b1d24; --pro-border: #23252d; --pro-border-strong: #33363f; }
    .page[data-pro-theme='light'] { --pro-accent: #2563eb; --pro-accent-fg: #ffffff; --pro-accent-ink: #1d4ed8; --pro-bg: #f6f7f9; --pro-surface: #eceef2;
      --pro-surface-2: #ffffff; }

    board-sidebar { min-height: 0; }
    .main { display: flex; flex-direction: column; min-width: 0; min-height: 0; }
    .top { display: flex; align-items: flex-end; gap: 24px; padding: 22px 28px 0; flex-wrap: wrap; }
    .crumbs { font-size: 13px; color: var(--pro-subtle); }
    h1 { margin-top: 4px; font-size: 26px; font-weight: 650; letter-spacing: -0.03em; }
    .meter { display: flex; align-items: center; gap: 12px; margin-left: auto; font-size: 13px; color: var(--pro-muted); }
    .meter .track { width: 140px; height: 6px; border-radius: 6px; background: var(--pro-surface-2); overflow: hidden; }
    .meter .track span { display: block; height: 100%; border-radius: 6px; background: var(--pro-accent); transition: width .6s cubic-bezier(.22, 1, .36, 1); }
    .people { display: flex; }
    .people pro-avatar { margin-left: -8px; box-shadow: 0 0 0 2px var(--pro-bg); color: #fff; }
    .people pro-avatar:first-child { margin-left: 0; }
    .actions { display: flex; align-items: center; gap: 8px; }

    .toolbar { display: flex; align-items: center; gap: 8px; padding: 18px 28px 14px; flex-wrap: wrap; }
    .chip { display: inline-flex; align-items: center; gap: 8px; height: 32px; padding: 0 12px; border-radius: 999px; border: 1px solid var(--pro-border);
      background: transparent; color: var(--pro-muted); font-size: 13px; cursor: pointer; transition: background .2s, color .2s, border-color .2s; }
    .chip:hover { color: var(--pro-fg); }
    .chip[aria-pressed='true'] { background: var(--pro-fg); color: var(--pro-bg); border-color: var(--pro-fg); }
    .chip i { width: 8px; height: 8px; border-radius: 50%; }
    .hint { margin-left: auto; font-size: 12px; color: var(--pro-subtle); }
    .hint kbd { font: inherit; padding: 1px 5px; border: 1px solid var(--pro-border-strong); border-radius: 4px; }

    /* Board */
    .board { flex: 1; min-height: 0; overflow: auto; display: flex; align-items: flex-start; gap: 14px; padding: 2px 28px 40px; scroll-padding: 0 28px; }
    .col { flex: 0 0 284px; display: flex; flex-direction: column; border-radius: 16px; background: var(--pro-surface); padding: 10px; }
    .col-head { display: flex; align-items: center; gap: 8px; padding: 4px 6px 10px; font-size: 14px; font-weight: 600; }
    .col-head i { width: 8px; height: 8px; border-radius: 50%; }
    .tally { font-size: 12px; font-weight: 500; color: var(--pro-subtle); padding: 1px 8px; border-radius: 999px; background: var(--pro-surface-2); }
    .tally.over { color: var(--pro-danger); animation: board-shake .45s; }
    @keyframes board-shake { 20%, 60% { translate: -3px 0; } 40%, 80% { translate: 3px 0; } }
    .limit { margin-left: auto; font-size: 11px; font-weight: 500; color: var(--pro-subtle); }
    .cards { position: relative; display: flex; flex-direction: column; gap: 8px; min-height: 56px; }

    .card { position: relative; display: block; box-sizing: border-box; padding: 12px 12px 10px; border-radius: 12px; background: var(--pro-surface-2);
      border: 1px solid var(--pro-border); cursor: grab; user-select: none; -webkit-user-select: none; outline: none;
      transition: opacity .25s, border-color .2s, box-shadow .2s; }
    .card:hover { border-color: var(--pro-border-strong); }
    .card:focus-visible { box-shadow: 0 0 0 2px var(--pro-accent); }
    .card.dim { opacity: .28; }
    .card.ghost { background: transparent; border: 1.5px dashed color-mix(in srgb, var(--pro-accent) 70%, transparent); box-shadow: none; }
    .card.ghost > * { visibility: hidden; }
    .label { display: inline-flex; align-items: center; gap: 6px; font-size: 11px; font-weight: 600; color: var(--pro-muted); }
    .label i { width: 8px; height: 8px; border-radius: 50%; }
    .card h3 { margin-top: 8px; font-size: 14px; line-height: 1.4; font-weight: 500; letter-spacing: -0.005em; }
    .is-done h3 { color: var(--pro-muted); }
    .meta { margin-top: 12px; display: flex; align-items: center; gap: 10px; font-size: 12px; color: var(--pro-subtle); }
    .meta pro-avatar { margin-left: auto; color: #fff; }
    .tick { position: absolute; top: 10px; right: 10px; width: 18px; height: 18px; border-radius: 50%; display: grid; place-items: center;
      background: var(--pro-success); color: #06281a; font-size: 11px; font-weight: 700; }
    .grip { position: absolute; top: 4px; right: 4px; width: 40px; height: 40px; display: grid; place-items: center; color: var(--pro-subtle); font-size: 18px;
      touch-action: none; }
    .is-done .grip { right: 30px; }

    .add { margin-top: 8px; display: flex; align-items: center; gap: 6px; width: 100%; height: 34px; padding: 0 8px; border: 0; border-radius: 8px;
      background: transparent; color: var(--pro-subtle); font-size: 13px; cursor: pointer; transition: background .2s, color .2s; }
    .add:hover { background: var(--pro-surface-2); color: var(--pro-fg); }
    .new { margin-top: 8px; }
    .new textarea { width: 100%; box-sizing: border-box; min-height: 64px; resize: none; padding: 10px 12px; border-radius: 12px; border: 1px solid var(--pro-accent);
      background: var(--pro-surface-2); color: var(--pro-fg); font: inherit; font-size: 14px; outline: none; }
    .new p { margin-top: 6px; font-size: 11px; color: var(--pro-subtle); }

    /* The lifted card */
    .lift { position: fixed; z-index: 1500; pointer-events: none; }
    .lift .card { height: 100%; cursor: grabbing; border-color: var(--pro-border-strong);
      box-shadow: 0 28px 50px -14px rgba(0, 0, 0, .55), 0 0 0 1px color-mix(in srgb, var(--pro-accent) 40%, transparent); }

    @media (max-width: 900px) {
      .page { grid-template-columns: 1fr; }
      board-sidebar { display: none; }
      .top, .toolbar { padding-left: 16px; padding-right: 16px; }
      .meter { margin-left: 0; width: 100%; }
      .hint { display: none; }
      .board { padding: 2px 16px 32px; scroll-snap-type: x proximity; scroll-padding: 0 16px; }
      .board.lifting { scroll-snap-type: none; }
      .col { flex-basis: min(82vw, 300px); scroll-snap-align: start; }
    }
  `],
  template: `
    <div class="page" proPage="dark">
      <board-sidebar />

      <div class="main">
        <header class="top">
          <div>
            <p class="crumbs">Product / Sprints</p>
            <h1>Sprint 14</h1>
          </div>
          <div class="meter">
            <div class="track" role="progressbar" aria-label="Sprint progress" [attr.aria-valuenow]="progress()"><span [style.width.%]="progress()"></span></div>
            <pro-number-ticker [value]="progress()" suffix="% done" [duration]="0.6" />
          </div>
          <div class="people" aria-label="Team">
            @for (p of people; track p.name) { <pro-avatar [name]="p.name" [color]="p.color" [size]="30" /> }
          </div>
          <div class="actions">
            <pro-theme-toggle />
            <a proButton="primary" size="sm" href="#" [motionMagnetic]="0.2">Share</a>
          </div>
        </header>

        <div class="toolbar" role="group" aria-label="Filter by label">
          <button type="button" class="chip" [attr.aria-pressed]="!filter()" (click)="filter.set(null)">All</button>
          @for (l of labelKeys; track l) {
            <button type="button" class="chip" [attr.aria-pressed]="filter() === l" (click)="filter.set(filter() === l ? null : l)">
              <i [style.background]="labels[l].color"></i>{{ labels[l].name }}
            </button>
          }
          <p class="hint">Drag cards · <kbd>Alt</kbd> + arrows to move · <kbd>Enter</kbd> to open</p>
        </div>

        <div class="board" #boardEl [class.lifting]="lift()">
          @for (c of columns; track c.id) {
            <section class="col" [attr.aria-label]="c.title">
              <header class="col-head">
                <i [style.background]="c.tone"></i>{{ c.title }}
                <span class="tally" [class.over]="over(c.id)"><pro-number-ticker [value]="board()[c.id].length" [duration]="0.4" /></span>
                @if (c.limit) { <span class="limit">limit {{ c.limit }}</span> }
              </header>
              <div class="cards" [attr.data-col]="c.id">
                @for (id of board()[c.id]; track id) {
                  @let t = tasks()[id];
                  <article #card class="card" tabindex="0" [attr.data-id]="id" [class.ghost]="lift()?.id === id" [class.dim]="dimmed(t)"
                    [class.is-done]="c.id === 'done'" [attr.aria-label]="t.title + ', ' + labels[t.label].name + ', ' + c.title"
                    motionPan [panDisabled]="coarse()" (panStart)="pickUp(id, $event, card)" (click)="open(id)" (keydown)="onKey($event, id)">
                    <ng-container *ngTemplateOutlet="body; context: { $implicit: t, done: c.id === 'done' }" />
                    @if (coarse()) {
                      <span class="grip" aria-hidden="true" motionPan (panStart)="pickUp(id, $event, card)">⠿</span>
                    }
                  </article>
                }
              </div>
              @if (adding() === c.id) {
                <div class="new" motionone [initial]="{ opacity: 0, y: -6 }" [animate]="{ opacity: 1, y: 0 }" [transition]="{ duration: 0.2 }">
                  <textarea #draft placeholder="What needs doing?" aria-label="New card title" (keydown.enter)="add(c.id, draft, $event)"
                    (keydown.escape)="adding.set(null); $event.stopPropagation()" (blur)="!draft.value.trim() && adding.set(null)"></textarea>
                  <p>Enter to add · Esc to cancel</p>
                </div>
              } @else {
                <button type="button" class="add" (click)="startAdd(c.id)">＋ Add a card</button>
              }
            </section>
          }
        </div>
      </div>

      @if (lift(); as l) {
        <div class="lift" #liftEl aria-hidden="true" [style.left.px]="l.left" [style.top.px]="l.top" [style.width.px]="l.w" [style.height.px]="l.h">
          <div class="card" [class.is-done]="colOf(l.id) === 'done'">
            <ng-container *ngTemplateOutlet="body; context: { $implicit: tasks()[l.id], done: colOf(l.id) === 'done' }" />
          </div>
        </div>
      }
      <p class="pro-sr" aria-live="polite">{{ said() }}</p>

      <board-details [(open)]="drawer" [task]="openTask()" [column]="openId() ? colOf(openId()!) : null"
        (move)="moveTo(openId()!, $event)" (toggle)="toggle(openId()!, $event)" />
    </div>

    <ng-template #body let-t let-done="done">
      <span class="label"><i [style.background]="label(t).color"></i>{{ label(t).name }}</span>
      @if (done) {
        <span class="tick" aria-hidden="true" motionone [initial]="{ scale: 0 }" [animate]="{ scale: 1 }" [transition]="{ type: 'spring', stiffness: 600, damping: 18 }">✓</span>
      }
      <h3>{{ t.title }}</h3>
      <div class="meta">
        @if (t.due) { <span>◷ {{ t.due }}</span> }
        @if (t.checklist?.length) { <span>☑ {{ doneCount(t) }}/{{ t.checklist.length }}</span> }
        @if (t.comments) { <span>💬 {{ t.comments }}</span> }
        <pro-avatar [name]="person(t.who).name" [color]="person(t.who).color" [size]="22" />
      </div>
    </ng-template>
  `,
})
export class BoardTemplateComponent {
  readonly columns = COLUMNS;
  readonly labels = LABELS;
  readonly labelKeys = Object.keys(LABELS) as LabelKey[];
  readonly people = Object.values(PEOPLE);

  readonly board = signal<Board>(structuredClone(START));
  readonly tasks = signal<Record<string, Task>>(Object.fromEntries(TASKS.map(t => [t.id, structuredClone(t)])));
  readonly filter = signal<LabelKey | null>(null);
  readonly lift = signal<Lift | null>(null);
  readonly adding = signal<ColumnId | null>(null);
  readonly drawer = signal(false);
  readonly openId = signal<string | null>(null);
  readonly said = signal('');
  readonly coarse = signal(false);

  readonly openTask = computed(() => { const id = this.openId(); return id ? this.tasks()[id] : null; });
  readonly progress = computed(() => {
    const b = this.board();
    const total = COLUMNS.reduce((n, c) => n + b[c.id].length, 0);
    return total ? Math.round((b.done.length / total) * 100) : 0;
  });

  private readonly motion = inject(MotionAnimationService);
  private readonly zone = inject(NgZone);
  private readonly injector = inject(Injector);
  private readonly boardEl = viewChild.required<ElementRef<HTMLElement>>('boardEl');
  private readonly liftEl = viewChild<ElementRef<HTMLElement>>('liftEl');
  private readonly reduced = prefersReducedMotion();
  private nextId = 100;

  /* Drag state (outside Angular: it changes every frame) */
  private down = { x: 0, y: 0 };
  private pointer = { x: 0, y: 0 };
  private offset = { x: 0, y: 0 };
  private vx = 0;
  private tilt = 0;
  private lastMove = { x: 0, t: 0 };
  private raf = 0;
  private pending = false;
  private stopListening: (() => void) | null = null;

  constructor() {
    afterNextRender(() => this.coarse.set(window.matchMedia('(pointer: coarse)').matches));
    inject(DestroyRef).onDestroy(() => { if (this.stopListening) { this.stopListening(); cancelAnimationFrame(this.raf); } });
  }

  person(key: string) { return PEOPLE[key]; }
  label(t: Task) { return LABELS[t.label]; }
  dimmed(t: Task) { const f = this.filter(); return !!f && t.label !== f; }
  doneCount(t: Task) { return t.checklist?.filter(c => c.done).length ?? 0; }
  over(col: ColumnId) { const limit = COLUMNS.find(c => c.id === col)?.limit; return !!limit && this.board()[col].length > limit; }
  colOf(id: string): ColumnId | null {
    const b = this.board();
    return COLUMNS.find(c => b[c.id].includes(id))?.id ?? null;
  }

  /* ---------- Drag ---------- */

  pickUp(id: string, e: PanInfo, card: HTMLElement) {
    if (this.lift()) return;
    const col = this.colOf(id);
    if (!col) return;
    const r = card.getBoundingClientRect();
    this.down = { x: e.point.x - e.offset.x, y: e.point.y - e.offset.y };
    this.pointer = { ...e.point };
    this.offset = { x: e.offset.x, y: e.offset.y };
    this.vx = 0; this.tilt = 0;
    this.lastMove = { x: e.point.x, t: performance.now() };
    this.lift.set({ id, left: r.left, top: r.top, w: r.width, h: r.height, from: { col, index: this.board()[col].indexOf(id) } });
    afterNextRender(() => {
      const el = this.liftEl()?.nativeElement;
      if (el) this.motion.animate(el, { x: this.offset.x, y: this.offset.y, scale: [1, 1.04] }, { duration: 0.15 });
      this.zone.runOutsideAngular(() => this.listen());
    }, { injector: this.injector });
  }

  private listen() {
    const move = (e: PointerEvent) => {
      const now = performance.now();
      const dt = Math.max(1, now - this.lastMove.t) / 1000;
      this.vx = this.vx * 0.6 + ((e.clientX - this.lastMove.x) / dt) * 0.4;
      this.lastMove = { x: e.clientX, t: now };
      this.pointer = { x: e.clientX, y: e.clientY };
      this.offset = { x: e.clientX - this.down.x, y: e.clientY - this.down.y };
      this.hitTest();
    };
    const up = () => this.drop();
    // Esc puts the card back; caught first so page-level shortcuts don't see it
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); this.cancel(); } };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
    window.addEventListener('keydown', esc, true);
    this.stopListening = () => {
      window.removeEventListener('keydown', esc, true);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
      this.stopListening = null;
    };
    const frame = () => {
      const el = this.liftEl()?.nativeElement;
      if (!el || !this.stopListening) return;
      // Tilt toward the direction of travel, easing back when the pointer slows
      this.vx *= 0.9;
      this.tilt += (Math.max(-10, Math.min(10, this.vx / 90)) - this.tilt) * 0.25;
      this.motion.animate(el, { x: this.offset.x, y: this.offset.y, rotate: this.reduced ? 0 : this.tilt }, { duration: 0 });
      this.autoScroll();
      this.raf = requestAnimationFrame(frame);
    };
    this.raf = requestAnimationFrame(frame);
  }

  /** Scroll the board when the pointer is near its edges. */
  private autoScroll() {
    const box = this.boardEl().nativeElement, r = box.getBoundingClientRect(), { x, y } = this.pointer;
    const dx = x < r.left + EDGE ? -1 : x > r.right - EDGE ? 1 : 0;
    const dy = y < r.top + EDGE / 2 ? -1 : y > r.bottom - EDGE ? 1 : 0;
    if (!dx && !dy) return;
    const before = { l: box.scrollLeft, t: box.scrollTop };
    box.scrollBy(dx * 14, dy * 12);
    if (box.scrollLeft !== before.l || box.scrollTop !== before.t) this.hitTest();
  }

  /** Which column and slot the pointer is over; move the card there if that changed. */
  private hitTest() {
    const l = this.lift();
    if (!l || this.pending) return;
    const lists = [...this.boardEl().nativeElement.querySelectorAll<HTMLElement>('.cards')];
    const { x, y } = this.pointer;
    let best = lists[0], dist = Infinity;
    for (const list of lists) {
      const r = (list.parentElement as HTMLElement).getBoundingClientRect();
      const d = x < r.left ? r.left - x : x > r.right ? x - r.right : 0;
      if (d < dist) { dist = d; best = list; }
    }
    const col = best.dataset['col'] as ColumnId;
    const top = best.getBoundingClientRect().top;
    let index = 0;
    for (const id of this.board()[col]) {
      if (id === l.id) continue;
      const el = best.querySelector<HTMLElement>(`[data-id="${id}"]`);
      if (!el) continue;
      if (y > top + el.offsetTop + el.offsetHeight / 2) index++; else break;
    }
    const cur = this.colOf(l.id)!;
    // Its index among the other cards equals its index in the list
    const curIndex = this.board()[cur].indexOf(l.id);
    if (cur !== col || curIndex !== index) this.place(l.id, col, index);
  }

  /** Move a card to a column and index, gliding every card from where it was. */
  private place(id: string, col: ColumnId, index: number, then?: () => void) {
    const before = new Map<string, DOMRect>();
    this.boardEl().nativeElement.querySelectorAll<HTMLElement>('[data-id]').forEach(el => before.set(el.dataset['id']!, el.getBoundingClientRect()));
    this.pending = true;
    // Registered before the change, which renders synchronously when set from outside the zone
    afterNextRender(() => {
      this.pending = false;
      this.boardEl().nativeElement.querySelectorAll<HTMLElement>('[data-id]').forEach(el => {
        const was = before.get(el.dataset['id']!);
        if (!was || this.reduced) return;
        const r = el.getBoundingClientRect(), m = new DOMMatrix(getComputedStyle(el).transform);
        const dx = was.left - (r.left - m.m41), dy = was.top - (r.top - m.m42);
        if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return;
        el.style.transform = `translate(${dx}px, ${dy}px)`;
        this.zone.runOutsideAngular(() => this.motion.animate(el, { x: [dx, 0], y: [dy, 0] }, FLIP));
      });
      then?.();
    }, { injector: this.injector });
    this.zone.run(() => this.board.update(b => {
      const next = { ...b } as Board;
      for (const c of COLUMNS) next[c.id] = b[c.id].filter(i => i !== id);
      next[col] = [...next[col]];
      next[col].splice(Math.max(0, Math.min(index, next[col].length)), 0, id);
      return next;
    }));
  }

  /** Release: fly into the slot, then put the card down. */
  private async drop() {
    this.stopListening?.();
    cancelAnimationFrame(this.raf);
    const l = this.lift(), el = this.liftEl()?.nativeElement;
    if (!l) return;
    const slot = this.boardEl().nativeElement.querySelector<HTMLElement>(`[data-id="${l.id}"]`);
    if (el && slot) {
      const r = slot.getBoundingClientRect(), m = new DOMMatrix(getComputedStyle(slot).transform);
      const to = { x: r.left - m.m41 - l.left, y: r.top - m.m42 - l.top };
      await this.motion.animate(el, { ...to, rotate: 0, scale: 1 }, this.reduced ? { duration: 0 } : LAND);
    }
    const col = this.colOf(l.id)!;
    this.zone.run(() => {
      this.lift.set(null);
      const moved = col !== l.from.col || this.board()[col].indexOf(l.id) !== l.from.index;
      if (moved) this.said.set(`Moved “${this.tasks()[l.id].title}” to ${this.title(col)}, position ${this.board()[col].indexOf(l.id) + 1} of ${this.board()[col].length}.`);
    });
  }

  /** Esc while dragging: back where it came from. */
  private cancel() {
    const l = this.lift();
    if (!l) return;
    this.stopListening?.();
    cancelAnimationFrame(this.raf);
    this.place(l.id, l.from.col, l.from.index, () => this.drop());
  }

  /* ---------- Keyboard, details, adding ---------- */

  onKey(e: KeyboardEvent, id: string) {
    if (e.target !== e.currentTarget) return;
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); this.open(id); return; }
    if (!e.altKey) return;
    const col = this.colOf(id)!, i = this.board()[col].indexOf(id), ci = COLUMNS.findIndex(c => c.id === col);
    let to: { col: ColumnId; index: number } | null = null;
    if (e.key === 'ArrowUp' && i > 0) to = { col, index: i - 1 };
    if (e.key === 'ArrowDown' && i < this.board()[col].length - 1) to = { col, index: i + 1 };
    if (e.key === 'ArrowLeft' && ci > 0) to = { col: COLUMNS[ci - 1].id, index: Math.min(i, this.board()[COLUMNS[ci - 1].id].length) };
    if (e.key === 'ArrowRight' && ci < COLUMNS.length - 1) to = { col: COLUMNS[ci + 1].id, index: Math.min(i, this.board()[COLUMNS[ci + 1].id].length) };
    if (!e.key.startsWith('Arrow')) return;
    e.preventDefault();
    if (!to) return;
    const target = to;
    this.place(id, target.col, target.index, () => {
      const card = this.boardEl().nativeElement.querySelector<HTMLElement>(`[data-id="${id}"]`);
      card?.focus();
      card?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      this.said.set(`Moved to ${this.title(target.col)}, position ${target.index + 1} of ${this.board()[target.col].length}.`);
    });
  }

  open(id: string) {
    this.openId.set(id);
    this.drawer.set(true);
  }

  moveTo(id: string, col: ColumnId) {
    if (this.colOf(id) === col) return;
    this.place(id, col, this.board()[col].length);
  }

  toggle(id: string, i: number) {
    this.tasks.update(all => {
      const t = all[id];
      return { ...all, [id]: { ...t, checklist: t.checklist!.map((c, k) => (k === i ? { ...c, done: !c.done } : c)) } };
    });
  }

  startAdd(col: ColumnId) {
    this.adding.set(col);
    afterNextRender(() => this.boardEl().nativeElement.querySelector<HTMLTextAreaElement>('.new textarea')?.focus(), { injector: this.injector });
  }

  add(col: ColumnId, draft: HTMLTextAreaElement, e: Event) {
    e.preventDefault();
    const title = draft.value.trim();
    if (!title) return;
    const id = 'n' + this.nextId++;
    this.tasks.update(all => ({ ...all, [id]: { id, title, label: this.filter() ?? 'eng', who: 'ari' } }));
    this.board.update(b => ({ ...b, [col]: [...b[col], id] }));
    draft.value = '';
    this.said.set(`Added “${title}” to ${this.title(col)}.`);
    afterNextRender(() => {
      const el = this.boardEl().nativeElement.querySelector<HTMLElement>(`[data-id="${id}"]`);
      if (el && !this.reduced) this.motion.animate(el, { opacity: [0, 1], y: [-8, 0], scale: [0.96, 1] }, { type: 'spring', stiffness: 420, damping: 30 });
    }, { injector: this.injector });
  }

  private title(col: ColumnId) { return COLUMNS.find(c => c.id === col)!.title; }
}
