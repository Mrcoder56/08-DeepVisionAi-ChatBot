import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { ANIMATION_DURATION } from '../../constants';
import { useResponsive } from '../../hooks';
import { useTheme } from '../../theme';

export type VoiceControlVariant = 'default' | 'danger';

export interface VoiceControlButtonProps {
  icon: React.ReactNode;
  label: string;
  onPress: () => void;
  variant?: VoiceControlVariant;
  testID?: string;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

/**
 * Circular 52dp icon button with centered label below, used for Mute / Text / End
 * on Voice conversation screens (Pages 5-8).
 */
export function VoiceControlButton({
  icon,
  label,
  onPress,
  variant = 'default',
  testID,
}: VoiceControlButtonProps): React.JSX.Element {
  const { colors, dimensions } = useTheme();
  const { ms } = useResponsive();
  const pressed = useSharedValue(0);

  const circleSize = ms(52, 0.35);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: pressed.value ? 0.78 : 1,
    transform: [{ scale: pressed.value ? 0.93 : 1 }],
  }));

  const isDanger = variant === 'danger';

  return (
    <View style={styles.wrapper}>
      <AnimatedPressable
        testID={testID}
        accessibilityRole="button"
        accessibilityLabel={label}
        hitSlop={dimensions.hitSlop}
        onPress={onPress}
        onPressIn={() => {
          pressed.value = withTiming(1, { duration: ANIMATION_DURATION.instant });
        }}
        onPressOut={() => {
          pressed.value = withTiming(0, { duration: ANIMATION_DURATION.fast });
        }}
        style={[
          styles.circle,
          {
            width: circleSize,
            height: circleSize,
            borderRadius: circleSize / 2,
            backgroundColor: isDanger
              ? colors.tokens.endCallBg
              : colors.tokens.voiceControlBg,
            borderColor: isDanger
              ? colors.tokens.dangerRowBorder
              : colors.tokens.cardBorder,
          },
          animatedStyle,
        ]}>
        {icon}
      </AnimatedPressable>
      <Text style={[styles.label, { color: colors.text.primary }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    minWidth: 64,
  },
  circle: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  label: {
    marginTop: 8,
    fontSize: 12.5,
    lineHeight: 16,
    fontWeight: '500',
    textAlign: 'center',
  },
});
