import { Component, Input, OnInit, ElementRef, ViewChild, ChangeDetectionStrategy, DestroyRef, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { NavigationEnd, NavigationStart } from '@angular/router';
import { MotionOneDirective } from 'ngx-motion';
import { Router } from '@angular/router';
import { ThemeService } from '../../services/theme.service';
import { AudioService } from '../../services/audio.service';
import { RouterModule } from '@angular/router';
import { routes } from '../../app.routes';
import { Route } from '@angular/router';

interface Page {
  id: string;
  title: string;
  icon: string;
  url: string;
  slug: string;
}

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [
    RouterModule, MotionOneDirective]
})
export class NavbarComponent implements OnInit {

  @ViewChild('menuRef') menuRef!: ElementRef;
  @ViewChild('menuDragRef') menuDragRef!: ElementRef;
  @ViewChild('menuList') menuList?: ElementRef<HTMLElement>;

  /** Position of the pill behind the active link; null hides it. */
  readonly pill = signal<{ x: number; width: number } | null>(null);
  private readonly destroyRef = inject(DestroyRef);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  pages: Page[] = [];
  activePage: string = '';
  isActive = false;
  offset = 0;
  edges = {
    left: false,
    right: false,
    top: false,
    bottom: false
  };
  orientation = '';

  constructor(
    public themeService: ThemeService,
    private audioService: AudioService,
    private router: Router
  ) {}

  ngOnInit() {
    this.initializePages();
    if (!this.isBrowser) return;
    const sub = this.router.events.subscribe(e => {
      // Start gliding on click, before the next page renders (a heavy page would
      // otherwise block the first frames); settle on the active link afterwards.
      if (e instanceof NavigationStart) this.measurePill(e.url);
      if (e instanceof NavigationEnd) setTimeout(() => this.measurePill());
    });
    this.destroyRef.onDestroy(() => sub.unsubscribe());
    setTimeout(() => this.measurePill());
  }

  /**
   * Move the pill under the active link (or hide it when no link is active).
   * With a url, target the link that url will activate.
   */
  private measurePill(url?: string) {
    const list = this.menuList?.nativeElement;
    const links = Array.from(list?.querySelectorAll<HTMLElement>('.c-navbar__menuitem') ?? []);
    const path = url?.split(/[?#]/)[0];
    const active = path
      ? links.find(a => {
          const href = this.router.parseUrl(a.getAttribute('routerLink') ?? '').toString();
          return path === href || path.startsWith(href + '/');
        })
      : links.find(a => a.classList.contains('active'));
    if (!list || !active) {
      this.pill.set(null);
      return;
    }
    const listBox = list.getBoundingClientRect();
    const box = active.getBoundingClientRect();
    this.pill.set({ x: Math.round(box.left - listBox.left), width: Math.round(box.width) });
  }

  private initializePages(): void {
    this.pages = routes
      .filter((route: Route) => route.path && route.path !== '**')
      .map((route: Route) => {
        const path = route.path || '';
        return {
          id: path,
          title: path.charAt(0).toUpperCase() + path.slice(1),
          icon: this.getIconForRoute(path),
          url: `/${path}`,
          slug: path
        };
      });

    this.activePage = this.pages.length > 0 ? this.pages[0].id : '';
  }

  private getIconForRoute(path: string): string {
    const iconMap: { [key: string]: string } = {
      '': 'home',
      'work': 'briefcase',
      'blog': 'book',
      'about': 'user',
      'contact': 'mail'
    };
    return iconMap[path] || 'circle';
  }

  private hexToRgba(hex: string, alpha: number): string {
    if (!hex) return '';

    hex = hex.replace(/^#/, '');
    let r: number, g: number, b: number;

    if (hex.length === 3) {
      r = parseInt(hex[0] + hex[0], 16);
      g = parseInt(hex[1] + hex[1], 16);
      b = parseInt(hex[2] + hex[2], 16);
    } else if (hex.length === 6) {
      r = parseInt(hex.substring(0, 2), 16);
      g = parseInt(hex.substring(2, 4), 16);
      b = parseInt(hex.substring(4, 6), 16);
    } else {
      throw new Error('Invalid HEX color format');
    }

    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  getNavigationStyle(navigationStyle: string): string {
    switch (navigationStyle) {
      case 'solid':
        return this.themeService.currentTheme.data.accentPri;
      case 'transparent':
        return this.themeService.currentTheme.data.navBg;
      default:
        return 'solid';
    }
  }

  getNavigationPositionClass(navigationPosition: string): string {
    switch (navigationPosition) {
      case 'topLeft':
        return '(col-start-2 col-span-1 row-span-1 row-start-1) w-fit';
      case 'topCenter':
        return 'col-start-3 col-span-1 row-span-1 row-start-1 w-fit mx-auto';
      case 'topRight':
        return 'col-start-4 col-span-1 row-span-1 row-start-1 w-fit';
      case 'bottomLeft':
        return 'col-start-1 col-span-1 row-span-1 row-start-5 w-fit';
      case 'bottomCenter':
        return 'col-start-3 col-span-1 row-span-1 row-start-5 w-fit mx-auto';
      case 'bottomRight':
        return 'col-start-3 col-span-1 row-span-1 row-start-5 w-fit';
      case 'leftCenter':
        return 'col-start-1 col-span-1 row-span-1 row-start-3 flex flex-col w-[40px] writing-mode-sideways-rl ml-4';
      case 'rightCenter':
        return 'col-start-5 col-span-1 row-span-1 row-start-3 flex flex-col w-[40px] writing-mode-sideways-rl mr-4';
      default:
        return 'col-start-2 col-span-1 row-span-1 row-start-1';
    }
  }

  handleNavClick(pageId: string): void {
    this.audioService.playClick();
    this.activePage = pageId;
  }

  renderNavigation(theme: string): string {
    switch (theme) {
      case 'awwwards':
        return 'app-navbar-awwwards';
      case 'applause':
        return 'app-navbar-applause';
      default:
        return 'app-navbar-awwwards';
    }
  }
}
