import React, { useId } from 'react';
import { StyleSheet, View, type ViewStyle } from 'react-native';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import { useTheme } from '../../theme';

export interface ScreenBackgroundProps {
  children: React.ReactNode;
  style?: ViewStyle;
  /** Retained for caller compatibility; background uses the exact 3-stop gradient. */
  glowCenterY?: number;
  /** Retained for caller compatibility. */
  glowColor?: string;
  /** Retained for caller compatibility. */
  glowOpacity?: number;
}

export function ScreenBackground({
  children,
  style,
}: ScreenBackgroundProps): React.JSX.Element {
  const { colors } = useTheme();
  const uid = useId().replace(/:/g, '');
  const bgGradientId = `bgGrad_${uid}`;

  return (
    <View style={[styles.container, style]}>
      <Svg
        style={StyleSheet.absoluteFill}
        width="100%"
        height="100%"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        pointerEvents="none">
        <Defs>
          <LinearGradient id={bgGradientId} x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0%" stopColor={colors.background.gradientTop} />
            <Stop offset="45%" stopColor={colors.background.gradientMid} />
            <Stop offset="100%" stopColor={colors.background.gradientBottom} />
          </LinearGradient>
        </Defs>
        <Rect
          x="0"
          y="0"
          width="100"
          height="100"
          fill={`url(#${bgGradientId})`}
        />
      </Svg>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
