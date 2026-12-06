import { Component, ChangeDetectionStrategy } from '@angular/core';
import { MotionFollowPointerDirective, MotionMagneticDirective, MotionTiltDirective } from 'ngx-motion';
import { BlockExampleComponent } from '../../components/blocks/block-example/block-example.component';

@Component({
  selector: 'app-pointer-example',
  imports: [BlockExampleComponent, MotionMagneticDirective, MotionTiltDirective, MotionFollowPointerDirective],
  changeDetection: ChangeDetectionStrategy.Eager,
  styles: [`
    .glare::after { content: ''; position: absolute; inset: 0; border-radius: inherit; pointer-events: none; opacity: 0; transition: opacity .3s;
      background: radial-gradient(circle at var(--motion-pointer-x, 50%) var(--motion-pointer-y, 0%), rgba(255, 255, 255, .35), transparent 55%); }
    .glare:hover::after { opacity: 1; }
  `],
  template: `
    <div class="p-8 h-screen">
      <block-example
        title="Pointer"
        description="Springs that react to the pointer: a magnetic button, a card that tilts in 3D with a glare, and a dot that follows the pointer around its box. Mouse and pen only; still with reduced motion."
        language="html"
        [showBreadcrumbs]="true"
        [exampleTitle]="'Pointer'"
        [codeString]="codeExample"
      >
        <div content class="pointer-stage relative flex flex-wrap gap-[64px] justify-center items-center w-full h-full overflow-hidden">
          <span motionFollowPointer class="follow absolute left-0 top-0 w-[40px] h-[40px] rounded-full bg-sky-300/40 pointer-events-none"></span>
          <button motionMagnetic [magneticRadius]="40" class="magnetic px-[32px] py-[16px] rounded-full bg-yellow-300 text-black font-semibold">Magnetic</button>
          <div [motionTilt]="15" class="tilt glare relative w-[220px] h-[280px] rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-end p-[24px] text-white font-semibold">
            Tilt card
          </div>
        </div>
      </block-example>
    </div>
  `,
})
export class PointerExampleComponent {
  codeExample = `<!-- Leans toward the pointer (strength 0 to 1, default 0.3) -->
<button motionMagnetic [magneticRadius]="40">Magnetic</button>

<!-- Tilts toward the pointer; sets --motion-pointer-x / -y for a glare -->
<div [motionTilt]="15" class="card glare">Tilt card</div>

<!-- Follows the pointer around its (positioned) parent -->
<div style="position: relative">
  <span motionFollowPointer class="dot"></span>
</div>

/* CSS glare */
.glare::after {
  background: radial-gradient(circle at var(--motion-pointer-x) var(--motion-pointer-y),
    rgba(255, 255, 255, .35), transparent 55%);
}`;
}
