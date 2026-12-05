import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AudioService {
  private clickSound: HTMLAudioElement;

  constructor() {
    // Relative path so it resolves against the base href (/angular-motion-poc/ on GitHub Pages)
    this.clickSound = new Audio('assets/sounds/click.wav');
  }

  playClick(): void {
    this.clickSound.currentTime = 0;
    this.clickSound.play().catch(error => {
      console.warn('Error playing click sound:', error);
    });
  }
} 