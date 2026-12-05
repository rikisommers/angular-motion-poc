import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRouteSnapshot, RouterStateSnapshot, TitleStrategy } from '@angular/router';

/** Public URL of the deployed demo (GitHub Pages). */
export const SITE_URL = 'https://rikisommers.github.io/angular-motion-poc';
const SITE_NAME = 'ngx-motion';
const DEFAULT_TITLE = 'ngx-motion: Framer Motion-style animations for Angular';
const DEFAULT_DESCRIPTION =
  'ngx-motion is an Angular animation library with a Framer Motion-style API: declarative initial/animate/exit states, springs, gestures, stagger, scroll-triggered and exit animations. Built on Motion.';

/**
 * Sets the title, description, canonical URL, robots and social tags for each
 * route from its `title` and `data.description` / `data.noindex`. Runs during
 * pre-rendering too, so every static page ships its own metadata.
 */
@Injectable({ providedIn: 'root' })
export class SeoTitleStrategy extends TitleStrategy {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  override updateTitle(snapshot: RouterStateSnapshot): void {
    // Deepest route wins; child routes inherit description / noindex from their parents
    const data: Record<string, any> = {};
    for (let r: ActivatedRouteSnapshot | null = snapshot.root; r; r = r.firstChild) Object.assign(data, r.data);

    const pageTitle = this.buildTitle(snapshot);
    const title = pageTitle ? `${pageTitle} · ${SITE_NAME} for Angular` : DEFAULT_TITLE;
    const description: string = data['description'] ?? DEFAULT_DESCRIPTION;
    const path = snapshot.url.split(/[?#]/)[0].replace(/\/$/, '');
    const url = `${SITE_URL}${path}`;

    this.title.setTitle(title);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ name: 'robots', content: data['noindex'] ? 'noindex, follow' : 'index, follow' });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({ name: 'twitter:title', content: title });
    this.meta.updateTag({ name: 'twitter:description', content: description });

    let canonical = this.document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = this.document.createElement('link');
      canonical.rel = 'canonical';
      this.document.head.appendChild(canonical);
    }
    canonical.href = url;
  }
}
