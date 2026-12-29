export function addOpacityToHex(hexColor: any, opacity: any): string;
/** Keep a thin decorative rule visible on both sides without changing the surface or adequate colors. */
export function contrastLineOn(accentHex: any, surface: any, surrounding?: any): any;
/** WCAG contrast ratio between two opaque hex colours. */
export function contrastRatio(hexA: any, hexB: any): number;
export function legibleOn(accentHex: any, groundHex: any, inkHex: any): any;
/**
 * Blend two palette colours into an opaque hex value.
 *
 * Tinted surfaces (a decorative blob, a notification card) need to stay opaque —
 * they sit over arbitrary content, so an rgba wash would pick up whatever is
 * behind it. `mixHex` derives them from two primaries instead of introducing a
 * new one, which is how the palette stays at 23 colours.
 *
 * @param {string} baseHex surface to start from
 * @param {string} tintHex colour to pull towards
 * @param {number} ratio 0 = base, 1 = tint
 */
export function mixHex(baseHex: string, tintHex: string, ratio: number): string;
/**
 * The first of `inks` that reads on `fillHex` at AA, else whichever reads best.
 * Pass the preferred ink first: a solid fill takes black or white, whichever is legible.
 *
 * @param {string} fillHex opaque fill the text sits on
 * @param {readonly string[]} inks candidates, in order of preference
 */
export function readableInk(fillHex: string, inks: readonly string[]): string;
/** WCAG relative luminance of an opaque hex colour. */
export function relativeLuminance(hexColor: any): number;
