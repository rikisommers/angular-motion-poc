/**
 * Line drawing for SVG shapes (Framer Motion's `pathLength`, `pathOffset` and
 * `pathSpacing`), written the way Motion writes them while animating, so
 * values set here and values Motion animates line up.
 *
 * - pathLength: how much of the line is drawn, 0 to 1.
 * - pathOffset: where the drawn part starts, 0 to 1.
 * - pathSpacing: the gap after each drawn part (default 1: one draw, no repeat).
 *
 * The shape's `pathLength` attribute is set to 1, so these are fractions of
 * the shape's own length, whatever its size.
 */
export const SVG_PATH_KEYS = new Set(['pathLength', 'pathOffset', 'pathSpacing']);

export function isSvgPathKey(key: string): boolean {
  return SVG_PATH_KEYS.has(key);
}

type SvgPathValues = { pathLength?: number; pathOffset?: number; pathSpacing?: number };

/** The line-drawing values an element shows now, whoever wrote them (this file or Motion). */
export function readSvgPath(el: Element): SvgPathValues {
  if (!el.hasAttribute('pathLength')) return {};
  const out: SvgPathValues = {};
  const dash = el.getAttribute('stroke-dasharray')?.trim().split(/[\s,]+/).map(parseFloat);
  if (dash && !isNaN(dash[0])) {
    out.pathLength = dash[0];
    if (dash.length > 1 && !isNaN(dash[1]) && dash[1] !== 1) out.pathSpacing = dash[1];
  }
  const offset = parseFloat(el.getAttribute('stroke-dashoffset') ?? '');
  if (!isNaN(offset) && offset !== 0) out.pathOffset = -offset;
  return out;
}

export function applySvgPath(el: Element, values: { pathLength?: unknown; pathOffset?: unknown; pathSpacing?: unknown }): void {
  if (typeof SVGElement === 'undefined' || !(el instanceof SVGElement)) return;
  const current: SvgPathValues = readSvgPath(el);
  for (const key of SVG_PATH_KEYS) {
    if (!(key in values)) continue;
    const v = (values as Record<string, unknown>)[key];
    (current as Record<string, number | undefined>)[key] = v == null || v === '' ? undefined : Number(v);
  }
  if (current.pathLength === undefined && current.pathOffset === undefined && current.pathSpacing === undefined) {
    el.removeAttribute('pathLength');
    el.removeAttribute('stroke-dasharray');
    el.removeAttribute('stroke-dashoffset');
    return;
  }
  el.setAttribute('pathLength', '1');
  el.setAttribute('stroke-dasharray', `${current.pathLength ?? 1} ${current.pathSpacing ?? 1}`);
  el.setAttribute('stroke-dashoffset', `${-(current.pathOffset ?? 0)}`);
}

/**
 * Prepares line-drawing keyframes for Motion:
 * - Each animated key starts from what the shape shows now (Motion would read
 *   the pathLength="1" attribute as the current value and jump).
 * - Motion only draws the dash when pathLength is part of the animation, so
 *   when only pathOffset or pathSpacing animate (a dash running round a
 *   circle), the current values are held, and the dash keeps its length.
 */
export function withSvgPathContext(target: unknown, keyframes: Record<string, unknown>): Record<string, unknown> {
  if (typeof SVGElement === 'undefined' || !(target instanceof SVGElement) || !keyframes || typeof keyframes !== 'object') return keyframes;
  if (!Object.keys(keyframes).some(isSvgPathKey)) return keyframes;
  const current = readSvgPath(target);
  const out = { ...keyframes };
  // Motion reads the shape's pathLength attribute (always 1) as where the line
  // is now, so a hover from 0 to 1 would jump. Start from what is drawn.
  const defaults: Required<SvgPathValues> = { pathLength: 1, pathOffset: 0, pathSpacing: 1 };
  for (const key of SVG_PATH_KEYS) {
    const v = out[key];
    if (v === undefined || Array.isArray(v)) continue;
    const k = key as keyof SvgPathValues;
    out[key] = [current[k] ?? defaults[k], v];
  }
  // Held still: from and to are the same, so Motion doesn't animate them in
  const hold = (key: keyof SvgPathValues, fallback?: number) => {
    const v = current[key] ?? fallback;
    if (!(key in out) && v !== undefined) out[key] = [v, v];
  };
  hold('pathLength', 1);
  hold('pathSpacing');
  hold('pathOffset');
  return out;
}
