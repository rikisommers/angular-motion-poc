import { Directive, Input, TemplateRef, ViewContainerRef, inject } from '@angular/core';

/**
 * Re-creates its content whenever the key changes, so enter animations inside
 * play again. Usage: <ng-container *keyed="someKey()">...</ng-container>
 */
@Directive({ selector: '[keyed]' })
export class KeyedDirective {
  private readonly vcr = inject(ViewContainerRef);
  private readonly tpl = inject(TemplateRef);
  private key: unknown = {};

  @Input() set keyed(key: unknown) {
    if (key === this.key) return;
    this.key = key;
    this.vcr.clear();
    this.vcr.createEmbeddedView(this.tpl);
  }
}
