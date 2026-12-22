import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { ANIMATION_DURATION } from '../../constants';
import { useResponsive } from '../../hooks';
import { useTheme } from '../../theme';

/**
 * 25-bar symmetric waveform silhouette matching Pages 16 and 17.
 */
const DICTATION_BARS = [
  8, 14, 10, 20, 14, 28, 18, 34, 22, 42, 26, 48, 34, 46, 26, 40, 20, 32, 16, 24,
  12, 18, 10, 14, 8,
] as const;

export type DictationWaveformVariant = 'recording' | 'converting';

export interface DictationWaveformCardProps {
  variant?: DictationWaveformVariant;
  animated?: boolean;
}

interface BarProps {
  baseHeight: number;
  width: number;
  color: string;
  index: number;
  animated: boolean;
  amplitude: number;
}

function DictationBar({
  baseHeight,
  width,
  color,
  index,
  animated,
  amplitude,
}: BarProps): React.JSX.Element {
  const scaleY = useSharedValue(1);

  useEffect(() => {
    if (!animated) {
      scaleY.value = withTiming(1, {
        duration: ANIMATION_DURATION.fast,
        easing: Easing.out(Easing.cubic),
      });
      return;
    }

    const phaseDelay = (index % 6) * 85;
    const duration = 480 + (index % 5) * 95;
    const minScale = Math.max(0.48, 1 - amplitude);
    const maxScale = 1 + amplitude;

    scaleY.value = withDelay(
      phaseDelay,
      withRepeat(
        withSequence(
          withTiming(maxScale, {
            duration,
            easing: Easing.inOut(Easing.sin),
          }),
          withTiming(minScale, {
            duration,
            easing: Easing.inOut(Easing.sin),
          }),
        ),
        -1,
        true,
      ),
    );
  }, [amplitude, animated, index, scaleY]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scaleY: scaleY.value }],
  }));

  return (
    <Animated.View
      style={[
        {
          width,
          height: baseHeight,
          borderRadius: width / 2,
          backgroundColor: color,
        },
        animatedStyle,
      ]}
    />
  );
}

/**
 * Rounded dark slate card displaying the 25-bar animated waveform
 * on Voice Dictation screens (Pages 16 & 17).
 */
export function DictationWaveformCard({
  variant = 'recording',
  animated = true,
}: DictationWaveformCardProps): React.JSX.Element {
  const { colors } = useTheme();
  const { ms } = useResponsive();

  const cardWidth = ms(268, 0.55);
  const cardHeight = ms(94, 0.45);
  const barWidth = ms(2.8, 0.3);
  const barGap = ms(4.8, 0.35);

  const isConverting = variant === 'converting';
  const barColor = isConverting
    ? colors.tokens.dictationConverting
    : colors.tokens.accent;

  return (
    <View
      style={[
        styles.card,
        {
          width: cardWidth,
          height: cardHeight,
          backgroundColor: colors.tokens.dictationWaveBg,
          borderColor: colors.tokens.cardBorder,
        },
      ]}>
      <View style={[styles.barsRow, { columnGap: barGap }]}>
        {DICTATION_BARS.map((height, index) => {
          const distFromCenter =
            Math.abs(index - (DICTATION_BARS.length - 1) / 2) /
            ((DICTATION_BARS.length - 1) / 2);
          const barOpacity = distFromCenter < 0.56 ? 1 : 0.72;

          return (
            <View key={index} style={{ opacity: barOpacity }}>
              <DictationBar
                index={index}
                baseHeight={ms(height, 0.45)}
                width={barWidth}
                color={barColor}
                animated={animated}
                amplitude={isConverting ? 0.18 : 0.32}
              />
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 24,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  barsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
