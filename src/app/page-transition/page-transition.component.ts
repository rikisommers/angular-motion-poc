import { Component, ChangeDetectionStrategy } from '@angular/core';
import {  MotionDirective } from '../../directives/ngx-motion.directive';

@Component({
  selector: 'app-page-transition',
  imports: [MotionDirective],
  templateUrl: './page-transition.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './page-transition.component.scss'
})
export class PageTransitionComponent {

}
