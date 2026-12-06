/*
 * Public API Surface of ngx-motion
 */

// Motion One specific exports
export * from './lib/directives/motion-one.directive';
export * from './lib/directives/motion-if.directive';
export * from './lib/directives/motion-presence.directive';
export * from './lib/directives/motion-key.directive';
export type { PresenceMode } from './lib/utils/presence.utils';
export * from './lib/directives/motion-scroll.directive';
export * from './lib/directives/motion-pointer.directives';
export * from './lib/directives/motion-drag.directive';
export * from './lib/directives/motion-pan.directive';
export * from './lib/directives/motion-reorder.directives';
export * from './lib/directives/motion-layout.directive';
export * from './lib/directives/motion-style.directive';
export * from './lib/values/motion-signals';
export * from './lib/animate/inject-animate';
export * from './lib/config/motion-config';
export * from './lib/services/motion-one.service';
export * from './lib/services/motion-animation.service';

// Export interfaces and types
export type {
  TransitionOptions,
  VariantWithTransition,
  TimelineStep
} from './lib/types/motion-animation.types';

export type {
  MotionElement
} from './lib/services/motion-one.service';