import React from 'react';
import { Pressable, StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { ANIMATION_DURATION } from '../../constants';
import { useTheme } from '../../theme';

export interface HeaderIconButtonProps {
  icon: React.ReactNode;
  onPress: () => void;
  accessibilityLabel: string;
  size?: number;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

/**
 * Rounded-square translucent glass icon button used in top headers
 * across Home, Voice, Text Chat, History, and Settings screens.
 */
export function HeaderIconButton({
  icon,
  onPress,
  accessibilityLabel,
  size = 42,
  style,
  testID,
}: HeaderIconButtonProps): React.JSX.Element {
  const { colors, dimensions } = useTheme();
  const pressed = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: pressed.value ? 0.78 : 1,
    transform: [{ scale: pressed.value ? 0.94 : 1 }],
  }));

  return (
    <AnimatedPressable
      testID={testID}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      hitSlop={dimensions.hitSlop}
      onPress={onPress}
      onPressIn={() => {
        pressed.value = withTiming(1, { duration: ANIMATION_DURATION.instant });
      }}
      onPressOut={() => {
        pressed.value = withTiming(0, { duration: ANIMATION_DURATION.fast });
      }}
      style={[
        styles.button,
        {
          width: size,
          height: size,
          borderRadius: Math.round(size * 0.31),
          backgroundColor: colors.surface.iconButton,
          borderColor: colors.border.subtle,
        },
        animatedStyle,
        style,
      ]}>
      {icon}
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
});
