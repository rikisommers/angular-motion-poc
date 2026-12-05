/**
 * Motion presets shared by Pro sections. Copy this file alongside any section.
 */

/** Ease-out with a long tail: fast start, soft landing. */
export const EASE_OUT: number[] = [0.22, 1, 0.36, 1];

/** Child entrance: rise a little and fade in. */
export const RISE_FROM = { opacity: 0, y: 16 };
export const RISE_TO = { opacity: 1, y: 0 };
export const RISE_T = { duration: 0.7, ease: EASE_OUT };

/** Parent orchestration for a list of RISE children. */
export const STAGGER = { staggerChildren: 0.08 };
export const STAGGER_FAST = { staggerChildren: 0.04 };

/** Snappy spring for hover/tap feedback. */
export const PRESS = { type: 'spring', stiffness: 420, damping: 30 };

/** Parents need a state to orchestrate from, even an empty one. */
export const NONE = {};
