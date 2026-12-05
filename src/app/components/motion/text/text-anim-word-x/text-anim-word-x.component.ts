import { Component, Input, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { HighlightedSegment } from '../utils/highlighted-segment/text-highlighted-segment.component';
import { motion } from 'framer-motion';
import { processItalicText, isItalic } from '../utils/text-formatting.util';

import { MotionOneDirective } from 'ngx-motion';
import { spring } from 'motion';
@Component({
  selector: 'app-text-anim-word-x',
  standalone: true,
  imports: [HighlightedSegment, MotionOneDirective],
  template: `
    <div
      motionone
      [initial]="containerVariants.hidden"
      [animate]="containerVariants.visible"
      >
      <span class="grid gap-4 relative">
        @for (
          line of (content || '').split(
          '
          '
          ); track
          line; let lineIndex = $index) {
          <div class="flex items-center gap-2 leading-snug"
            >
            @for (segment of line.split('__'); track segment; let segmentIndex = $index) {
              @if (isImage(segment)) {
                <img
                  motionone
                  [variants]="segmentVariants"
                  [initial]="'hidden'"
                  [animate]="'visible'"
                  [src]="getImageUrl(segment)"
                  [alt]="getImageAlt(segment)"
                  class="inline h-[1em]"
                  />
              } @else {
                @if (segmentIndex % 2 === 0) {
                  @if (isItalic(segment)) {
                    <span
                      motionone
                      class="italic"
                      [innerHTML]="processItalic(segment)"
                      [variants]="segmentVariants"
                      [initial]="'hidden'"
                      [animate]="'visible'"
                    ></span>
                  } @else {
                    <span
                      motionone
                      [variants]="segmentVariants"
                      [initial]="'hidden'"
                      [animate]="'visible'"
                    >{{ segment }}</span>
                  }
                } @else {
                  <span
                    motionone
                    [variants]="segmentVariants"
                    [initial]="'hidden'"
                    [animate]="'visible'"
                    >
                    <app-highlighted-segment
                      [segment]="segment"
                      [highlight]="highlight"
                    ></app-highlighted-segment>
                  </span>
                }
              }
            }
          </div>
        }
      </span>
    </div>
    `,
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./text-anim-word-x.component.scss'],
})
export class TextAnimWordXComponent implements OnInit {
  @Input() delay: number = 0; // Base delay
  @Input() content: string = ''; // Provide default empty string
  @Input() highlight?: string; // Ensure this is defined
  @Input() type: string = 'text';

  containerVariants = {
    hidden: {},
    visible: {
      transition: {
        duration: 0.6,
        delay:0.3,
        staggerChildren: 0.4,
      },

    },
  };


  segmentVariants = {
    hidden: { 
      opacity: 0, 
      x: 30, 
    },
    visible: {
      opacity: 1,
      x:0,
      transition: {
        delay: 0.3,
        duration: 0.6,
        ease: {
          type: 'spring' as const,
          stiffness: 100,
          damping: 10
        }
      }
    }
  };

  // TextAnimFigma = ({ 
  //   delay = 0, // Base delay
  //   content, 
  //   highlight,
  //   type = "text"
  // }) => {
    
    // segmentVariants = {
    //   hidden: { opacity: 0, x: 10 },
    //   visible: (i) => ({
    //     opacity: 1,
    //     x: 0,
    //     transition: { delay: delay + i * 0.1, duration: 0.3, ease: "easeOut" },
    //   }),
    // };

  constructor() {}

  ngOnInit(): void {
    console.log('Highlight in TextAnimWordX:', this.highlight); // Debugging line
  }

  isImage(segment: string): boolean {
    return /!\[([^\]]*)\]\((.*?)\)/.test(segment);
  }

  getImageUrl(segment: string): string {
    const imageMatch = segment.match(/!\[([^\]]*)\]\((.*?)\)/);
    return imageMatch
      ? imageMatch[2].startsWith('//')
        ? `https:${imageMatch[2]}`
        : imageMatch[2]
      : '';
  }

  getImageAlt(segment: string): string {
    const imageMatch = segment.match(/!\[([^\]]*)\]\((.*?)\)/);
    return imageMatch ? imageMatch[1] : '';
  }

  isItalic(segment: string): boolean {
    const { hasItalic } = processItalicText(segment);
    return hasItalic;
  }

  processItalic(segment: string): string {
    const { processed } = processItalicText(segment);
    return processed;
  }
}
