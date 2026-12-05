import {Component, Input, ChangeDetectionStrategy} from '@angular/core';
import {RouterModule} from '@angular/router';
import { MotionOneDirective } from 'ngx-motion';
import {PostImage} from '../block-tile-monks/block-tile-monks.component';


@Component({
  selector: 'app-tile',
  standalone:true,
  imports: [RouterModule, MotionOneDirective],
  templateUrl: './tile.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './tile.component.scss'
})
export class TileComponent {

  @Input() title?: string;
  @Input() subtitle?: string;
  @Input() tags?: string[];
  @Input() image?: string;
  @Input() aspect?: 'square' | 'video';
  @Input() route?: string;


}
