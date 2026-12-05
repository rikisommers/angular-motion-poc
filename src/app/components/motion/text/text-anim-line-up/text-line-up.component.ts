import { MotionOneDirective } from 'ngx-motion';
import { HighlightedSegment } from '../utils/highlighted-segment/text-highlighted-segment.component';
import { Component, Input, ElementRef, ViewChild, ChangeDetectionStrategy } from '@angular/core';

import { transform } from 'motion';

@Component({
  selector: 'app-text-anim-line-up',
  standalone: true,
  imports: [MotionOneDirective, HighlightedSegment],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <div
      motionone
      [initial]="containerVariants.hidden"
      [animate]="containerVariants.visible"
      >
      <span class="inline-block relative overflow-hidden">
        @for (
          line of content.split(
          '
          '
          ); track
          line; let lineIndex = $index) {
          <div
            motionone
            [variants]="lineVariants"
            [initial]="'hidden'"
            [animate]="'visible'"
            style="overflow: hidden; position: relative;"
            class="block leading-snug"
            >
            line
            @for (segment of line.split('__'); track segment; let segmentIndex = $index) {
              @if (isImage(segment, segmentIndex)) {
                <img
                  [src]="getImageUrl(segment)"
                  [alt]="getAltText(segment)"
                  class="absolute w-[40px] h-0"
                  style="max-width: 40px; height: auto; display: inline-block;"
                  />
              } @else {
                @if (isItalic(segment)) {
                  <span>
                    {{ processItalicText(segment) }}</span
                    >
                  } @else {
                    @if (segmentIndex % 2 !== 0) {
                      <app-highlighted-segment
                        [segment]="segment"
                        [highlight]="highlight"
                      ></app-highlighted-segment>
                    }
                    @if (segmentIndex % 2 === 0) {
                      <span>{{ segment }}</span>
                    }
                  }
                }
              }
            </div>
          }
        </span>
      </div>
    `,
})
export class TextAnimLineUpComponent {
  @Input() delay!: number;
  @Input() content!: string;
  @Input() highlight: any;
  @Input() animateWhenInView = false;
  @Input() repeatWhenInView = false;
  @ViewChild('container') container!: ElementRef;

  isInView = false; // Logic to determine if in view should be implemented

  containerVariants = {
    hidden: {},
    visible: {
      transition: {
        duration: 5,
        ease: 'ease-in',
        delay: 0.6,
        staggerChildren: 0.8,
      },
    },
  };

  lineVariants = {
    hidden: {
      y: '40px',
      transform: 'translateY(40px)',
      opacity: 0,
    },
    visible: {
      y: 0,
      transform: 'translateY(0px)',
      opacity: 1,
      transition: {
        duration: 2,
        ease: [0.33, 1, 0.68, 1],
        opacity: {
          duration: 1.5,
          delay: 1,
          ease: 'easeOut',
        },
      },
    },
  };

  isImage(segment: string, segmentIndex: number): boolean {
    return !!segment.match(/!\[([^\]]*)\]\((.*?)\)/);
  }

  getImageUrl(segment: string): string {
    const imageMatch = segment.match(/!\[([^\]]*)\]\((.*?)\)/);
    if (!imageMatch) return '';
    return imageMatch[2].startsWith('//')
      ? `https:${imageMatch[2]}`
      : imageMatch[2];
  }

  getAltText(segment: string): string {
    const imageMatch = segment.match(/!\[([^\]]*)\]\((.*?)\)/);
    return imageMatch ? imageMatch[1] : '';
  }

  isItalic(segment: string): boolean {
    // Implement logic to check for italic formatting
    return false; // Placeholder
  }

  processItalicText(segment: string): string {
    // Implement logic to process italic text
    return segment; // Placeholder
  }
}
