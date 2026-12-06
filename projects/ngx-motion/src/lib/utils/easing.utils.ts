import { isDevMode } from '@angular/core';
import { TransitionOptions } from '../types/motion-animation.types';
import { MotionAnimationService } from '../services/motion-animation.service';

/** Easing names Motion understands. */
const MOTION_EASINGS = new Set([
  'linear', 'easeIn', 'easeOut', 'easeInOut', 'circIn', 'circOut', 'circInOut',
  'backIn', 'backOut', 'backInOut', 'anticipate',
]);

/** Common long names (as on easings.net) for Motion's easings. */
const ALIASES: Record<string, string> = {
  easeInCirc: 'circIn', easeOutCirc: 'circOut', easeInOutCirc: 'circInOut',
  easeInBack: 'backIn', easeOutBack: 'backOut', easeInOutBack: 'backInOut',
};

const warned = new Set<string>();

/**
 * Resolve an easing name, cubic bezier, function or spring config to what Motion takes.
 */
export function getEasing(
  easingString: string | number[] | ((t: number) => number) | { type: 'spring'; stiffness?: number; damping?: number } | undefined,
  motionAnimation: MotionAnimationService
): any {
  if (!easingString) return motionAnimation.easeInOut;

  // Array easing (cubic bezier)
  if (Array.isArray(easingString)) {
    return easingString;
  }

  // Spring configuration
  if (typeof easingString === 'object' && 'type' in easingString && easingString.type === 'spring') {
    return motionAnimation.spring({
      stiffness: easingString.stiffness || 100,
      damping: easingString.damping || 10
    });
  }

  // An easing function: Motion takes it as-is
  if (typeof easingString === 'function') return easingString;

  // Named easing strings
  if (typeof easingString === 'string') {
    if (easingString === 'ease-in') return motionAnimation.easeIn;
    if (easingString === 'ease-out') return motionAnimation.easeOut;
    if (easingString === 'ease-in-out' || easingString === 'ease') return motionAnimation.easeInOut;
    if (easingString === 'spring') return motionAnimation.spring();
    // Motion's own names (linear, easeOut, backOut, anticipate…) pass through
    if (MOTION_EASINGS.has(easingString)) return easingString;
    if (ALIASES[easingString]) return ALIASES[easingString];
    if (isDevMode() && !warned.has(easingString)) {
      warned.add(easingString);
      console.warn(`[ngx-motion] Unknown easing "${easingString}", using easeInOut. Use one of: ${[...MOTION_EASINGS].join(', ')}, a cubic bezier array or a function.`);
    }
  }

  return motionAnimation.easeInOut;
}

/**
 * Map Framer Motion repeatType to Motion One direction
 */
export function mapRepeatTypeToDirection(
  repeatType: TransitionOptions['repeatType'] | undefined
): 'normal' | 'reverse' | 'alternate' | undefined {
  if (!repeatType) return undefined;

  // Aliases
  if (repeatType === 'forwards' || repeatType === 'loop') return 'normal';
  if (repeatType === 'reverse') return 'reverse';
  if (repeatType === 'pingPong' || repeatType === 'mirror') return 'alternate';

  // Default
  return 'normal';
}

/**
 * Normalize repeat value (convert boolean/number to number)
 */
export function normalizeRepeatValue(repeat: number | boolean | undefined): number {
  if (repeat === undefined) return 0;
  if (repeat === true) return Infinity;
  if (typeof repeat === 'number') return repeat;
  return 0;
}

/**
 * Get repeat value from transition object or fallback
 */
export function getRepeatValue(transitionObj: TransitionOptions, fallbackRepeat: boolean): number {
  if (transitionObj.repeat !== undefined) {
    if (transitionObj.repeat === true) {
      return Infinity;
    } else if (typeof transitionObj.repeat === 'number') {
      return transitionObj.repeat;
    }
  }

  return fallbackRepeat ? Infinity : 0;
}
