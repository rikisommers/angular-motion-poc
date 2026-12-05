import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class AudioService {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private clickSound?: HTMLAudioElement;

  playClick(): void {
    // Audio only exists in the browser (pages are pre-rendered on the server)
    if (!this.isBrowser) return;
    // Relative path so it resolves against the base href (/angular-motion-poc/ on GitHub Pages)
    this.clickSound ??= new Audio('assets/sounds/click.wav');
    this.clickSound.currentTime = 0;
    this.clickSound.play().catch(error => {
      console.warn('Error playing click sound:', error);
    });
  }
}
