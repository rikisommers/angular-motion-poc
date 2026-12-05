import {Component, Input, ChangeDetectionStrategy, ElementRef, OnInit, inject} from '@angular/core';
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
export class TileComponent implements OnInit {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  @Input() title?: string;
  @Input() subtitle?: string;
  @Input() tags?: string[];
  @Input() image?: string;
  @Input() aspect?: 'square' | 'video';
  @Input() route?: string;

  /**
   * Entrance, staggered by the tile's position among its sibling tiles.
   * (A grid-level staggerChildren can't be used: content projected into a tile
   * registers with the grid as well, so the grid would stagger every preview
   * element too and the last tiles would wait over a second.)
   * The delay sits on the animate state only, so hover/tap stay instant.
   */
  enter: any = { opacity: 1, y: 0 };

  ngOnInit() {
    // The tile may be wrapped (e.g. in a link): climb to the grid item first
    let item: HTMLElement = this.host.nativeElement;
    while (item.parentElement && item.parentElement.children.length === 1) item = item.parentElement;
    const index = Math.max(0, Array.from(item.parentElement?.children ?? []).indexOf(item));
    this.enter = {
      opacity: 1, y: 0,
      transition: { duration: 0.35, ease: 'easeOut', delay: Math.min(index, 12) * 0.03 },
    };
  }
}
