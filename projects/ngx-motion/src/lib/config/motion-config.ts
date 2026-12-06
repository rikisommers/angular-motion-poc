import { InjectionToken, Provider } from '@angular/core';

export interface MotionConfig {
  /**
   * What to do when the user asks for reduced motion
   * (`prefers-reduced-motion: reduce`), like Framer Motion's
   * `<MotionConfig reducedMotion>`:
   * - 'user' (default): movement (position, scale, rotation, size) jumps
   *   straight to its end; fades, colours and line drawing still play.
   * - 'always': the same, whatever the user's setting.
   * - 'never': everything animates.
   */
  reducedMotion?: 'user' | 'always' | 'never';
}

export const MOTION_CONFIG = new InjectionToken<MotionConfig>('MOTION_CONFIG', { factory: () => ({}) });

/**
 * App-wide ngx-motion settings.
 *
 *   bootstrapApplication(App, { providers: [provideMotionConfig({ reducedMotion: 'never' })] });
 */
export function provideMotionConfig(config: MotionConfig): Provider {
  return { provide: MOTION_CONFIG, useValue: config };
}

/** Values that move things on screen: with reduced motion they jump to their end. */
const MOVEMENT = /^(x|y|z|scale[XYZ]?|rotate[XYZ]?|skew[XY]?|translate[XYZ]?|transform|perspective|width|height|top|left|right|bottom|inset|margin|padding)/;

export function isMovementKey(key: string): boolean {
  return MOVEMENT.test(key);
}

export function prefersReducedMotion(config: MotionConfig): boolean {
  const mode = config.reducedMotion ?? 'user';
  if (mode === 'never') return false;
  if (mode === 'always') return true;
  return typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Animation options with every movement value in `keyframes` made instant
 * (Motion takes per-value transitions keyed by value name). Other values keep
 * their transition.
 */
export function withoutMovement(keyframes: unknown, options: Record<string, unknown> | undefined): Record<string, unknown> | undefined {
  if (!keyframes || typeof keyframes !== 'object' || Array.isArray(keyframes)) return options;
  const keys = Object.keys(keyframes).filter(isMovementKey);
  if (!keys.length) return options;
  const out: Record<string, unknown> = { ...(options ?? {}) };
  for (const key of keys) out[key] = { type: 'tween', duration: 0, delay: 0, repeat: 0 };
  return out;
}
