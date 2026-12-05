import { Component, ChangeDetectionStrategy } from '@angular/core';
import { MotionOneDirective } from 'ngx-motion';
import { cubicBezier, spring } from 'motion';
@Component({
  selector: 'app-logo',
  imports: [MotionOneDirective],
  templateUrl: './logo.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './logo.component.scss'
})
export class LogoComponent {

}
