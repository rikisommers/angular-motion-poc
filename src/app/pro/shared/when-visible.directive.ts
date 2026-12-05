import { Directive, Input, OnDestroy, OnInit, PLATFORM_ID, TemplateRef, ViewContainerRef, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

/**
 * Renders its template once the placeholder comes near the viewport, so a long
 * gallery doesn't build every live preview up front and each one's entrance
 * plays when you reach it.
 *
 *   <div *proWhenVisible="'520px'">...</div>   (min-height of the placeholder)
 */
@Directive({ selector: '[proWhenVisible]' })
export class ProWhenVisibleDirective implements OnInit, OnDestroy {
  private readonly tpl = inject(TemplateRef);
  private readonly vcr = inject(ViewContainerRef);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private io?: IntersectionObserver;
  private placeholder?: HTMLElement;

  /** Placeholder height until rendered. */
  @Input() proWhenVisible = '';

  ngOnInit() {
    if (!this.isBrowser || typeof IntersectionObserver === 'undefined') return;
    const anchor = this.vcr.element.nativeElement as Comment;
    this.placeholder = document.createElement('div');
    this.placeholder.style.minHeight = this.proWhenVisible || '240px';
    anchor.parentNode?.insertBefore(this.placeholder, anchor);
    this.io = new IntersectionObserver(entries => {
      if (!entries.some(e => e.isIntersecting)) return;
      this.io?.disconnect();
      this.placeholder?.remove();
      this.vcr.createEmbeddedView(this.tpl).detectChanges();
    }, { rootMargin: '200px 0px' });
    this.io.observe(this.placeholder);
  }

  ngOnDestroy() {
    this.io?.disconnect();
    this.placeholder?.remove();
  }
}
