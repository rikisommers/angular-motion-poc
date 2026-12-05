import { Component, ChangeDetectionStrategy } from '@angular/core';
import { MotionOneDirective } from 'ngx-motion';
import { AnimatedPage } from './route-transition';

const SPRING = { type: 'spring', stiffness: 380, damping: 30 };

@Component({
  selector: 'app-routing-overview',
  imports: [MotionOneDirective],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <section motionone class="page flex flex-col gap-16 origin-top" data-page="overview"
      [initial]="enterFrom" [animate]="{ opacity: 1, scale: 1, y: 0 }"
      [delayChildren]="transition.mode() === 'page' ? 0.25 : 0"
      [transition]="{ duration: 0.6, ease: [0.33, 1, 0.68, 1], staggerChildren: 0.06 }">
      <h3 motionone class="text-lg font-semibold text-[#f5f5f7]"
        [initial]="{ opacity: 0, y: 12 }" [animate]="{ opacity: 1, y: 0 }" [transition]="spring">Overview</h3>
      <div motionone class="grid grid-cols-3 gap-12" [transition]="{ staggerChildren: 0.07 }">
        @for (s of stats; track s.label) {
          <div motionone class="flex flex-col gap-4 p-16 rounded-xl border border-white/10 bg-white/[0.04]"
            [initial]="{ opacity: 0, y: 24, scale: 0.95 }" [animate]="{ opacity: 1, y: 0, scale: 1 }" [transition]="spring">
            <span class="text-xs text-gray-400">{{ s.label }}</span>
            <span class="text-2xl font-semibold text-[#f5f5f7]">{{ s.value }}</span>
            <span class="text-xs" [style.color]="s.up ? '#34d399' : '#f87171'">{{ s.delta }}</span>
          </div>
        }
      </div>
      <div motionone class="flex gap-6 items-end p-16 h-[120px] rounded-xl border border-white/10 bg-white/[0.03]" [transition]="{ staggerChildren: 0.03 }">
        @for (h of bars; track $index) {
          <div motionone class="flex-1 rounded-t-sm origin-bottom bg-sky-400/80" [style.height.%]="h"
            [initial]="{ scaleY: 0 }" [animate]="{ scaleY: 1 }" [transition]="spring"></div>
        }
      </div>
    </section>
  `
})
export class RoutingOverviewPage extends AnimatedPage {
  readonly spring = SPRING;
  readonly stats = [
    { label: 'Visitors', value: '24.8k', delta: '+12.4%', up: true },
    { label: 'Conversion', value: '3.9%', delta: '+0.6%', up: true },
    { label: 'Bounce rate', value: '41%', delta: '-2.1%', up: false },
  ];
  readonly bars = [40, 55, 35, 70, 60, 85, 50, 75, 90, 65, 80, 100];
}

@Component({
  selector: 'app-routing-activity',
  imports: [MotionOneDirective],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <section motionone class="page flex flex-col gap-16 origin-top" data-page="activity"
      [initial]="enterFrom" [animate]="{ opacity: 1, scale: 1, y: 0 }"
      [delayChildren]="transition.mode() === 'page' ? 0.25 : 0"
      [transition]="{ duration: 0.6, ease: [0.33, 1, 0.68, 1], staggerChildren: 0.06 }">
      <h3 motionone class="text-lg font-semibold text-[#f5f5f7]"
        [initial]="{ opacity: 0, y: 12 }" [animate]="{ opacity: 1, y: 0 }" [transition]="spring">Activity</h3>
      <ul motionone class="flex flex-col gap-8" [transition]="{ staggerChildren: 0.06 }">
        @for (item of items; track item.who) {
          <li motionone class="flex gap-12 items-center p-12 rounded-xl border border-white/10 bg-white/[0.04]"
            [initial]="{ opacity: 0, x: 32 }" [animate]="{ opacity: 1, x: 0 }" [transition]="spring">
            <span class="flex justify-center items-center w-[32px] h-[32px] text-xs font-semibold rounded-full text-[#07070d]"
              [style.background]="item.color">{{ item.who[0] }}</span>
            <span class="flex-1 text-sm text-gray-300"><strong class="text-[#f5f5f7]">{{ item.who }}</strong> {{ item.what }}</span>
            <span class="text-xs text-gray-500">{{ item.when }}</span>
          </li>
        }
      </ul>
    </section>
  `
})
export class RoutingActivityPage extends AnimatedPage {
  readonly spring = SPRING;
  readonly items = [
    { who: 'Ava', what: 'deployed v2.0 to production', when: '2m', color: '#a78bfa' },
    { who: 'Noah', what: 'merged "Fix stagger inside *motionIf"', when: '18m', color: '#38bdf8' },
    { who: 'Mia', what: 'commented on the showcase', when: '1h', color: '#f472b6' },
    { who: 'Leo', what: 'opened an issue about springs', when: '3h', color: '#34d399' },
    { who: 'Zoe', what: 'starred the repository', when: '5h', color: '#fbbf24' },
  ];
}

@Component({
  selector: 'app-routing-settings',
  imports: [MotionOneDirective],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <section motionone class="page flex flex-col gap-16 origin-top" data-page="settings"
      [initial]="enterFrom" [animate]="{ opacity: 1, scale: 1, y: 0 }"
      [delayChildren]="transition.mode() === 'page' ? 0.25 : 0"
      [transition]="{ duration: 0.6, ease: [0.33, 1, 0.68, 1], staggerChildren: 0.06 }">
      <h3 motionone class="text-lg font-semibold text-[#f5f5f7]"
        [initial]="{ opacity: 0, y: 12 }" [animate]="{ opacity: 1, y: 0 }" [transition]="spring">Settings</h3>
      <div motionone class="flex flex-col gap-8" [transition]="{ staggerChildren: 0.06 }">
        @for (s of settings; track s.label; let i = $index) {
          <button motionone type="button" (click)="s.on = !s.on"
            class="flex justify-between items-center p-12 text-left rounded-xl border cursor-pointer border-white/10 bg-white/[0.04]"
            [attr.aria-pressed]="s.on"
            [initial]="{ opacity: 0, y: 16 }" [animate]="{ opacity: 1, y: 0 }" [whileTap]="{ scale: 0.98 }" [transition]="spring">
            <span class="flex flex-col gap-2">
              <span class="text-sm text-[#f5f5f7]">{{ s.label }}</span>
              <span class="text-xs text-gray-500">{{ s.hint }}</span>
            </span>
            <span class="flex items-center p-[3px] w-[40px] h-[22px] rounded-full transition-colors"
              [style.background]="s.on ? '#a78bfa' : 'rgba(255,255,255,0.15)'">
              <span motionone class="block w-[16px] h-[16px] bg-[#fff] rounded-full"
                [initial]="{ x: s.on ? 18 : 0 }" [animate]="{ x: s.on ? 18 : 0 }" [transition]="{ type: 'spring', stiffness: 600, damping: 32 }"></span>
            </span>
          </button>
        }
      </div>
    </section>
  `
})
export class RoutingSettingsPage extends AnimatedPage {
  readonly spring = SPRING;
  readonly settings = [
    { label: 'Reduce motion', hint: 'Shorten animations across the app', on: false },
    { label: 'Weekly summary', hint: 'Email a digest every Monday', on: true },
    { label: 'Beta features', hint: 'Try things before they ship', on: false },
  ];
}
