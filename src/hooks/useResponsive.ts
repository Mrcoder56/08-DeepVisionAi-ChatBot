import { useMemo } from 'react';
import { useWindowDimensions } from 'react-native';
import { useSafeAreaInsets, type EdgeInsets } from 'react-native-safe-area-context';
import {
  scaleHorizontal,
  scaleModerate,
  scaleVertical,
} from '../utils/responsive';

export interface ResponsiveMetrics {
  width: number;
  height: number;
  insets: EdgeInsets;
  isCompactWidth: boolean;
  hs: (size: number) => number;
  vs: (size: number) => number;
  ms: (size: number, factor?: number) => number;
}

export function useResponsive(): ResponsiveMetrics {
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  return useMemo(
    () => ({
      width,
      height,
      insets,
      isCompactWidth: width < 360,
      hs: (size: number) => scaleHorizontal(size, width),
      vs: (size: number) => scaleVertical(size, height),
      ms: (size: number, factor?: number) => scaleModerate(size, width, factor),
    }),
    [width, height, insets],
  );
}
