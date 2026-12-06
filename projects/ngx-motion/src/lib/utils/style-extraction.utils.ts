import { applySvgPath, isSvgPathKey } from './svg-path.utils';
import { VariantWithTransition } from '../types/motion-animation.types';
import { EXCLUDED_PROPERTIES } from '../constants/motion-defaults.constants';
import { isTransformProperty } from './transform.utils';
import { isColorProperty, normalizeColorValue } from './color.utils';

/**
 * Extract only style properties from a variant (excluding transition and metadata)
 */
export function extractStyleProperties(variant: VariantWithTransition): Record<string, any> {
  if (!variant) return {};

  const result: Record<string, any> = {};

  for (const key in variant) {
    // Skip meta keys
    if (EXCLUDED_PROPERTIES.includes(key as any)) continue;

    // Allow raw transform strings to pass through
    if (key === 'transform') {
      result['transform'] = variant[key];
      continue;
    }

    // CRITICAL FIX: Pass transform properties directly to Motion One
    // Motion One can animate rotate, scale, x, y, etc. as individual properties
    // This provides much better spring animation interruption and avoids 3D transform issues
    if (isTransformProperty(key)) {
      // Pass the value directly - Motion One will handle it
      result[key] = variant[key];
    } else {
      applyStyleProperty(result, key, variant[key]);
    }
  }

  // Don't normalize transforms - let Motion One handle them natively
  // normalizeTransformProperty(result);

  return result;
}

/**
 * Apply a regular style property to the result object
 * Handles color normalization if needed
 */
export function applyStyleProperty(
  result: Record<string, any>,
  key: string,
  value: any
): void {
  if (isColorProperty(key)) {
    result[key] = normalizeColorValue(value);
  } else {
    result[key] = value;
  }
}

/**
 * Check if a variant has any style properties to apply
 */
export function hasStyleProperties(variant: VariantWithTransition): boolean {
  if (!variant || typeof variant !== 'object') return false;

  for (const key in variant) {
    if (!EXCLUDED_PROPERTIES.includes(key as any)) {
      return true;
    }
  }

  return false;
}

/**
 * Motion's shorthand transform keys, in the order Motion composes them.
 * Element.style has no `x`/`y`/`rotate`-as-number etc., so assigning these with
 * Object.assign(el.style, ...) silently did nothing.
 */
const TRANSFORM_ORDER = [
  'transformPerspective', 'x', 'y', 'z', 'translateX', 'translateY', 'translateZ',
  'scale', 'scaleX', 'scaleY', 'rotate', 'rotateX', 'rotateY', 'rotateZ',
  'skew', 'skewX', 'skewY'
] as const;
const TRANSFORM_KEYS = new Set<string>(TRANSFORM_ORDER);

function withUnit(key: string, value: any): string {
  if (typeof value !== 'number') return String(value);
  if (key === 'transformPerspective' || key === 'x' || key === 'y' || key === 'z' || key.startsWith('translate')) {
    return `${value}px`;
  }
  if (key.startsWith('rotate') || key.startsWith('skew')) return `${value}deg`;
  return String(value); // scale
}

function transformFunction(key: string, value: any): string {
  const v = withUnit(key, value);
  switch (key) {
    case 'transformPerspective': return `perspective(${v})`;
    case 'x': return `translateX(${v})`;
    case 'y': return `translateY(${v})`;
    case 'z': return `translateZ(${v})`;
    default: return `${key}(${v})`;
  }
}

const kebab = (key: string) => key.replace(/[A-Z]/g, c => '-' + c.toLowerCase());

/** A keyframe array's first value is the resting value to show before animating. */
function firstFrame(value: any): any {
  return Array.isArray(value) ? value[0] : value;
}

/**
 * Write styles to an element synchronously, translating Motion's shorthand
 * transform keys (x, y, rotate, scale, ...) into a CSS transform string.
 */
export function applyInlineStyles(el: HTMLElement | SVGElement, styles: Record<string, any>): void {
  if (!el?.style || !styles) return;

  const transforms: string[] = [];
  let rawTransform: string | undefined;
  let path: Record<string, unknown> | undefined;
  const svgShape = typeof SVGElement !== 'undefined' && el instanceof SVGElement && !(el instanceof SVGSVGElement);

  for (const key of Object.keys(styles)) {
    const value = firstFrame(styles[key]);
    if (value === undefined || value === null) continue;
    if (key === 'transform') {
      rawTransform = String(value);
    } else if (isSvgPathKey(key)) {
      (path ??= {})[key] = value;
    } else if (!TRANSFORM_KEYS.has(key)) {
      if (svgShape && !key.startsWith('--')) {
        // Motion animates an SVG shape's styles as attributes; an inline style
        // here would outrank them and the animation would never show
        el.style.removeProperty(kebab(key));
        el.setAttribute(kebab(key), String(value));
      } else {
        (el.style as any)[key] = value;
      }
    }
  }

  if (path) applySvgPath(el, path);

  for (const key of TRANSFORM_ORDER) {
    if (key in styles) {
      const value = firstFrame(styles[key]);
      if (value !== undefined && value !== null) transforms.push(transformFunction(key, value));
    }
  }

  if (rawTransform !== undefined || transforms.length > 0) {
    el.style.transform = [rawTransform, ...transforms].filter(Boolean).join(' ');
  }
}
