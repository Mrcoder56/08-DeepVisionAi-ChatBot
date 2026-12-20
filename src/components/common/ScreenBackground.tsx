import React, { useId } from 'react';
import { StyleSheet, View, type ViewStyle } from 'react-native';
import Svg, {
  Defs,
  LinearGradient,
  RadialGradient,
  Rect,
  Stop,
} from 'react-native-svg';
import { useTheme } from '../../theme';

export interface ScreenBackgroundProps {
  children: React.ReactNode;
  style?: ViewStyle;
  /** Optional subtle ambient radial glow vertical position (0 to 1). */
  glowCenterY?: number;
  /** Optional custom ambient glow color. */
  glowColor?: string;
  /** Opacity of the ambient radial glow (0 disables it). */
  glowOpacity?: number;
}

export function ScreenBackground({
  children,
  style,
  glowCenterY = 0.38,
  glowColor,
  glowOpacity = 0.18,
}: ScreenBackgroundProps): React.JSX.Element {
  const { colors } = useTheme();
  const uid = useId().replace(/:/g, '');
  const bgGradientId = `bgGrad_${uid}`;
  const glowGradientId = `bgGlow_${uid}`;
  const resolvedGlowColor = glowColor ?? colors.orb.ambientGlow;

  return (
    <View style={[styles.container, style]}>
      <Svg
        style={StyleSheet.absoluteFill}
        width="100%"
        height="100%"
        preserveAspectRatio="none"
        pointerEvents="none">
        <Defs>
          <LinearGradient id={bgGradientId} x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0%" stopColor={colors.background.gradientTop} />
            <Stop offset="42%" stopColor={colors.background.gradientMid} />
            <Stop offset="100%" stopColor={colors.background.gradientBottom} />
          </LinearGradient>
          {glowOpacity > 0 ? (
            <RadialGradient
              id={glowGradientId}
              cx="50%"
              cy={`${Math.round(glowCenterY * 100)}%`}
              rx="62%"
              ry="34%">
              <Stop
                offset="0%"
                stopColor={resolvedGlowColor}
                stopOpacity={glowOpacity}
              />
              <Stop
                offset="60%"
                stopColor={resolvedGlowColor}
                stopOpacity={glowOpacity * 0.25}
              />
              <Stop offset="100%" stopColor={resolvedGlowColor} stopOpacity={0} />
            </RadialGradient>
          ) : null}
        </Defs>
        <Rect x="0" y="0" width="100%" height="100%" fill={`url(#${bgGradientId})`} />
        {glowOpacity > 0 ? (
          <Rect
            x="0"
            y="0"
            width="100%"
            height="100%"
            fill={`url(#${glowGradientId})`}
          />
        ) : null}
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
