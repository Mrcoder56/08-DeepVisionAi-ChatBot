import { PixelRatio } from 'react-native';
import { DESIGN_GUIDELINE } from '../theme/dimensions';

const MIN_SCALE = 0.85;
const MAX_SCALE = 1.15;

const clamp = (value: number, min: number, max: number): number =>
  Math.min(Math.max(value, min), max);

/**
 * Scales a horizontal measurement proportionally against the Figma baseline width
 * while clamping extremes so UI components never stretch or distort.
 */
export function scaleHorizontal(
  size: number,
  screenWidth: number,
  baseWidth: number = DESIGN_GUIDELINE.width,
): number {
  const ratio = clamp(screenWidth / baseWidth, MIN_SCALE, MAX_SCALE);
  return PixelRatio.roundToNearestPixel(size * ratio);
}

/**
 * Scales a vertical measurement proportionally against the Figma baseline height
 * while clamping extremes to preserve original proportions.
 */
export function scaleVertical(
  size: number,
  screenHeight: number,
  baseHeight: number = DESIGN_GUIDELINE.height,
): number {
  const ratio = clamp(screenHeight / baseHeight, MIN_SCALE, MAX_SCALE);
  return PixelRatio.roundToNearestPixel(size * ratio);
}

/**
 * Moderately scales padding, icon sizes, or typography without distorting layout.
 */
export function scaleModerate(
  size: number,
  screenWidth: number,
  factor: number = 0.5,
  baseWidth: number = DESIGN_GUIDELINE.width,
): number {
  const scaled = scaleHorizontal(size, screenWidth, baseWidth);
  return PixelRatio.roundToNearestPixel(size + (scaled - size) * factor);
}
