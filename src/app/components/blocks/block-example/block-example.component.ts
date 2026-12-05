import { Component, HostListener, inject, Input, TemplateRef, ViewChild, AfterViewChecked, ElementRef, ChangeDetectorRef, OnInit, OnChanges, SimpleChanges, ContentChild, AfterContentInit, ChangeDetectionStrategy } from '@angular/core';

import { Router, RouterLink } from '@angular/router';
import { ButtonComponent } from '../../base/button/button.component';
import { DialogComponent } from '../../base/dialog/dialog.component';
import { BlockCodeComponent } from '../block-code/block-code.component';
import { neighbours } from '../../../examples/examples.registry';

@Component({
  selector: 'block-example',
  imports: [RouterLink, ButtonComponent, DialogComponent, BlockCodeComponent],
  standalone:true,
  templateUrl: './block-example.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './block-example.component.scss'
})
export class BlockExampleComponent implements OnInit {
  @ViewChild('exampleDialog') exampleDialog?: DialogComponent;

  @Input() title?: string;
  @Input() description?: string;
  @Input() codeString?: string;
  @Input() language: string = 'html';
  @Input() layout: 'inline' | 'dialog' = 'dialog';
  @Input() content?: TemplateRef<any>;
  @Input() onRetrigger?: () => void;
  @Input() showBreadcrumbs: boolean = false;
  @Input() exampleTitle?: string;
  private readonly router = inject(Router);

  /** Prev/next follow the order of the examples grid (see examples.registry.ts). */
  get prevExample() { return neighbours(this.router.url).prev; }
  get nextExample() { return neighbours(this.router.url).next; }

  ngOnInit(): void {
  }

  /**
   * Esc on an example page goes back to the examples grid. An open source
   * dialog handles Esc itself first (and marks the event handled), and Esc
   * inside a form field is left alone.
   */
  @HostListener('document:keydown.escape', ['$event'])
  onEscape(event: Event): void {
    if (!this.showBreadcrumbs || event.defaultPrevented) return;
    if (this.exampleDialog?.isOpen) {
      event.preventDefault();
      this.exampleDialog.closeDialog();
      return;
    }
    const target = event.target as HTMLElement | null;
    if (target?.closest('input, textarea, select, [contenteditable="true"]')) return;
    event.preventDefault();
    this.router.navigateByUrl('/examples');
  }

  async toggleDialog(): Promise<void> {
    // The dialog only exists when there is code to show
    if (!this.exampleDialog) return;
    if (this.exampleDialog.isOpen) {
      await this.exampleDialog.closeDialog();
    } else {
      await this.exampleDialog.openDialog();
    }
  }
}
