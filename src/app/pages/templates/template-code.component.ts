import {
  ChangeDetectionStrategy, Component, ElementRef, PLATFORM_ID, afterNextRender, computed, effect, inject, signal, viewChild,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { KitPageDirective } from '../../kit/shared/kit-page';
import { KitButtonComponent } from '../../kit/ui';
import { TEMPLATES } from '../../kit/templates.list';
import { getHighlighter } from '../../components/blocks/block-code/block-code.component';
import { zip } from './zip';

interface SourceFile { path: string; lang: string; code: string }
interface SourceBundle { id: string; title: string; files: SourceFile[] }
interface TreeFolder { name: string; path: string; folders: TreeFolder[]; files: SourceFile[] }
interface TreeRow { folder: boolean; path: string; name: string; depth: number; open: boolean; ext: string }

/**
 * The complete source of one template: every file it needs, with its path
 * from the repo, plus SETUP.md. Copy a file, or download them all as a zip.
 * The bundle is written by scripts/template-code.mjs before each build.
 */
@Component({
  selector: 'app-template-code',
  imports: [RouterLink, KitPageDirective, KitButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './template-code.component.html',
  styleUrl: './template-code.component.scss',
})
export class TemplateCodeComponent {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly codeEl = viewChild<ElementRef<HTMLElement>>('code');

  readonly id = toSignal(inject(ActivatedRoute).paramMap.pipe(map(p => p.get('id') ?? '')), { initialValue: '' });
  readonly template = computed(() => TEMPLATES.find(t => t.id === this.id()));

  readonly bundle = signal<SourceBundle | null>(null);
  readonly error = signal(false);
  readonly selectedPath = signal('SETUP.md');
  readonly copied = signal(false);

  readonly selected = computed(() => this.bundle()?.files.find(f => f.path === this.selectedPath()) ?? this.bundle()?.files[0]);
  readonly lines = computed(() => this.bundle()?.files.reduce((n, f) => n + f.code.split('\n').length, 0) ?? 0);
  /** Folders the reader has opened or closed; the rest follow `openByDefault`. */
  private readonly toggled = signal<Record<string, boolean>>({});

  /** The files as a folder tree; one-child folder chains are joined, like src/app/kit. */
  readonly tree = computed(() => {
    const root: TreeFolder = { name: '', path: '', folders: [], files: [] };
    for (const f of this.bundle()?.files ?? []) {
      const parts = f.path.split('/');
      let dir = root;
      parts.slice(0, -1).forEach((part, i) => {
        const path = parts.slice(0, i + 1).join('/');
        let next = dir.folders.find(d => d.path === path);
        if (!next) dir.folders.push(next = { name: part, path, folders: [], files: [] });
        dir = next;
      });
      dir.files.push(f);
    }
    const join = (d: TreeFolder): TreeFolder => {
      while (d.folders.length === 1 && !d.files.length && d !== root) {
        const only = d.folders[0];
        d = { ...only, name: `${d.name}/${only.name}` };
      }
      return { ...d, folders: d.folders.map(join) };
    };
    return join(root);
  });

  /** The visible rows: folders first, then files, each sorted by name. */
  readonly rows = computed(() => {
    const rows: TreeRow[] = [];
    const toggled = this.toggled();
    const walk = (d: TreeFolder, depth: number) => {
      for (const f of [...d.folders].sort((a, b) => a.name.localeCompare(b.name))) {
        const open = toggled[f.path] ?? this.openByDefault(f.path);
        rows.push({ folder: true, path: f.path, name: f.name, depth, open, ext: '' });
        if (open) walk(f, depth + 1);
      }
      for (const f of [...d.files].sort((a, b) => a.path.localeCompare(b.path))) {
        const name = f.path.split('/').pop()!;
        rows.push({ folder: false, path: f.path, name, depth, open: false, ext: name.split('.').pop()! });
      }
    };
    walk(this.tree(), 0);
    return rows;
  });

  /** The template's own folder starts open; the shared ones start closed. */
  private openByDefault(path: string) {
    return `src/app/kit/templates/${this.id()}/`.startsWith(path + '/');
  }

  toggle(path: string) {
    const open = this.rows().find(r => r.path === path)?.open ?? false;
    this.toggled.update(t => ({ ...t, [path]: !open }));
  }

  constructor() {
    // The bundle is a static file next to the page: fetch it in the browser only
    const ready = signal(false);
    afterNextRender(() => ready.set(true));
    effect(() => { const id = this.id(); if (ready() && this.template()) this.load(id); });

    // Highlight the selected file once the plain text is on screen
    effect(() => {
      const file = this.selected(), el = this.codeEl()?.nativeElement;
      if (!file || !el || !this.isBrowser) return;
      getHighlighter().then(hl => {
        if (this.selected() !== file) return;
        const lang = file.lang === 'text' ? 'text' : file.lang;
        el.innerHTML = hl.codeToHtml(file.code, { lang, theme: 'aurora-x' });
        el.scrollTop = 0;
      }).catch(() => {});
    });
  }

  private async load(id: string) {
    this.bundle.set(null);
    this.error.set(false);
    this.selectedPath.set('SETUP.md');
    this.toggled.set({});
    try {
      const res = await fetch(new URL(`template-code/${id}.json`, document.baseURI));
      if (!res.ok) throw new Error(String(res.status));
      if (this.id() === id) this.bundle.set(await res.json());
    } catch {
      if (this.id() === id) this.error.set(true);
    }
  }

  async copy() {
    const file = this.selected();
    if (!file) return;
    await navigator.clipboard.writeText(file.code);
    this.copied.set(true);
    setTimeout(() => this.copied.set(false), 1500);
  }

  download() {
    const b = this.bundle();
    if (!b) return;
    const blob = zip(b.files.map(f => ({ path: `${b.id}-template/${f.path}`, text: f.code })));
    const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: `${b.id}-template.zip` });
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
}
