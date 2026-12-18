import { Component, Input, ViewChild, ElementRef, AfterViewInit, OnChanges, SimpleChanges, ChangeDetectionStrategy } from '@angular/core';

import * as shiki from 'shiki';
import type { Highlighter } from 'shiki';
import {ButtonComponent} from '../../base/button/button.component';
import { ToastService } from '../../../services/toast.service';

/** One highlighter for the whole app: each one loads its own themes and grammars. */
let sharedHighlighter: Promise<Highlighter> | null = null;
export function getHighlighter(): Promise<Highlighter> {
  sharedHighlighter ??= shiki.createHighlighter({
    themes: ['aurora-x'],
    langs: ['typescript', 'javascript', 'html', 'css', 'tsx', 'jsx', 'json', 'bash', 'shell', 'scss', 'markdown'],
  });
  return sharedHighlighter;
}

@Component({
  selector: 'block-code',
  imports: [ButtonComponent],
  standalone: true,
  templateUrl: './block-code.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './block-code.component.scss'
})
export class BlockCodeComponent implements AfterViewInit, OnChanges {
  @ViewChild('codeElement', { static: false }) codeElement!: ElementRef<HTMLElement>;

  @Input() code?: string;
  @Input() language: string = 'html';

  private highlighter: Highlighter | null = null;
  private highlighterPromise: Promise<Highlighter> | null = null;
  private isHighlighted = false;

  constructor(private toastService: ToastService) {}

  ngAfterViewInit(): void {
    this.initHighlighter();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['code'] || changes['language']) {
      this.isHighlighted = false;
      if (this.codeElement) {
        setTimeout(() => this.highlightCode(), 0);
      }
    }
  }

  private async initHighlighter(): Promise<void> {
    if (!this.highlighterPromise) {
      this.highlighterPromise = getHighlighter().then((hl: Highlighter) => {
        this.highlighter = hl;
        return hl;
      });
    }

    await this.highlighterPromise;
    await this.highlightCode();
  }

  private async highlightCode(): Promise<void> {
    if (this.isHighlighted || !this.codeElement?.nativeElement) {
      return;
    }

    const codeEl = this.codeElement.nativeElement;
    let textContent = this.code;

    // If no code prop, get from ng-content
    if (!textContent) {
      textContent = codeEl.textContent?.trim();
    }

    if (!textContent) {
      return;
    }

    try {
      if (!this.highlighter && this.highlighterPromise) {
        await this.highlighterPromise;
      }

      if (this.highlighter) {
        const langMap: { [key: string]: string } = {
          'typescript': 'ts',
          'javascript': 'js',
          'html': 'html',
          'css': 'css',
          'tsx': 'tsx',
          'jsx': 'jsx',
          'json': 'json',
          'bash': 'bash',
          'shell': 'shell'
        };

        const shikiLang = langMap[this.language] || 'ts';
        const html = this.highlighter.codeToHtml(textContent, {
          lang: shikiLang,
          theme: 'aurora-x'
        });

        codeEl.innerHTML = html;
        this.isHighlighted = true;
      }
    } catch (error) {
      console.error('Shiki highlighting error:', error);
      codeEl.textContent = textContent;
    }
  }

  get displayCode(): string {
    return this.code || '';
  }

  async copyToClipboard(): Promise<void> {
    const codeToCopy = this.displayCode;
    
    if (!codeToCopy) {
      this.toastService.error('No code to copy');
      return;
    }

    try {
      await navigator.clipboard.writeText(codeToCopy);
      this.toastService.success('Code copied to clipboard');
    } catch (err) {
      // Fallback for older browsers
      try {
        const textArea = document.createElement('textarea');
        textArea.value = codeToCopy;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        textArea.style.top = '-999999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        const successful = document.execCommand('copy');
        document.body.removeChild(textArea);
        
        if (successful) {
          this.toastService.success('Code copied to clipboard');
        } else {
          this.toastService.error('Failed to copy code');
        }
      } catch (fallbackErr) {
        this.toastService.error('Failed to copy code');
      }
    }
  }
}
