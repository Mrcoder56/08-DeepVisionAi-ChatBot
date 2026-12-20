/**
 * Figma base artboard dimensions (390x844 iPhone viewport matching references)
 * and shared layout constants.
 */
export const DESIGN_GUIDELINE = {
  width: 390,
  height: 844,
} as const;

export const HIT_SLOP_DEFAULT = {
  top: 8,
  bottom: 8,
  left: 8,
  right: 8,
} as const;

export const dimensions = {
  designGuideline: DESIGN_GUIDELINE,
  hitSlop: HIT_SLOP_DEFAULT,
  screenHorizontalPadding: 24,
  buttonHeight: 54,
  headerHeight: 52,
} as const;

export type DimensionTokens = typeof dimensions;
