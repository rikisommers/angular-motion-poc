import {
  ChangeDetectionStrategy, Component, DestroyRef, ElementRef, Injector, afterNextRender, computed, inject, signal, viewChild,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { MotionAnimationService, MotionLayoutDirective, MotionMagneticDirective, MotionOneDirective, MotionPanDirective, PanInfo } from '@hilux/ngx-motion';
import { KitPageDirective, prefersReducedMotion } from '../../shared/kit-page';
import { KitNumberTickerComponent } from '../../components/number-ticker.component';
import { KitAvatarComponent, KitButtonComponent, KitThemeToggleComponent } from '../../ui';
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
  selector: 'kit-board-template',
  imports: [
    NgTemplateOutlet, MotionLayoutDirective, MotionMagneticDirective, MotionOneDirective, MotionPanDirective, KitPageDirective, KitNumberTickerComponent,
    KitAvatarComponent, KitButtonComponent, KitThemeToggleComponent, BoardDetailsComponent, BoardSidebarComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './board-template.component.scss',
  templateUrl: './board-template.component.html',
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
  protected readonly flip = FLIP;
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
      this.listen();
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

  /**
   * Move a card to a column and index. Every card glides from where it was by
   * itself: each one has a motionLayoutId, so a card that changes column (a
   * new element there) starts where the old one was.
   */
  private place(id: string, col: ColumnId, index: number, then?: () => void) {
    this.pending = true;
    // Registered before the change, so it runs after the render the change schedules
    afterNextRender(() => {
      this.pending = false;
      then?.();
    }, { injector: this.injector });
    this.board.update(b => {
      const next = { ...b } as Board;
      for (const c of COLUMNS) next[c.id] = b[c.id].filter(i => i !== id);
      next[col] = [...next[col]];
      next[col].splice(Math.max(0, Math.min(index, next[col].length)), 0, id);
      return next;
    });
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
    this.lift.set(null);
    const moved = col !== l.from.col || this.board()[col].indexOf(l.id) !== l.from.index;
    if (moved) this.said.set(`Moved “${this.tasks()[l.id].title}” to ${this.title(col)}, position ${this.board()[col].indexOf(l.id) + 1} of ${this.board()[col].length}.`);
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
