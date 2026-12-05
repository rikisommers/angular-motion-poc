import { Component, ChangeDetectionStrategy } from '@angular/core';
import { TileComponent } from '../../components/base/tile/tile/tile.component';
import { ButtonComponent } from '../../components/base/button/button.component';
import { TextAnimLineUpComponent } from '../../components/motion/text/text-anim-line-up/text-line-up.component';

@Component({
  selector: 'app-features',
  imports: [TileComponent, ButtonComponent, TextAnimLineUpComponent],
  templateUrl: './features.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './features.component.scss'
})
export class FeaturesComponent {

}
