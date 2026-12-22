import React from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { ANIMATION_DURATION } from '../../constants';
import { useResponsive } from '../../hooks';
import { useTheme } from '../../theme';

export type AppButtonVariant = 'primary' | 'secondary' | 'danger' | 'light';

export interface AppButtonProps {
  label: string;
  onPress: () => void;
  variant?: AppButtonVariant;
  leftIcon?: React.ReactNode;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  labelStyle?: StyleProp<TextStyle>;
  testID?: string;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

/**
 * Reusable full-width pill-rounded action button matching the Deep Vision AI
 * Figma design system (54-56dp height, 16dp radius, subtle press feedback).
 */
export function AppButton({
  label,
  onPress,
  variant = 'primary',
  leftIcon,
  disabled = false,
  style,
  labelStyle,
  testID,
}: AppButtonProps): React.JSX.Element {
  const { colors, typography, radii } = useTheme();
  const { vs } = useResponsive();
  const pressed = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: disabled ? 0.5 : pressed.value ? 0.86 : 1,
    transform: [{ scale: pressed.value ? 0.988 : 1 }],
  }));

  const variantContainerStyle: ViewStyle =
    variant === 'primary'
      ? {
          backgroundColor: colors.tokens.primaryBg,
          borderWidth: 0,
        }
      : variant === 'danger'
        ? {
            backgroundColor: colors.tokens.dangerButtonBg,
            borderWidth: 1,
            borderColor: colors.tokens.dangerRowBorder,
          }
        : variant === 'light'
          ? {
              backgroundColor: colors.tokens.googleBg,
              borderWidth: 0,
            }
          : {
              backgroundColor: colors.tokens.secondaryBg,
              borderWidth: 1,
              borderColor: colors.tokens.secondaryBorder,
            };

  const variantLabelColor =
    variant === 'primary'
      ? colors.tokens.primaryText
      : variant === 'light'
        ? colors.tokens.googleText
        : variant === 'danger'
          ? colors.tokens.dangerText
          : colors.tokens.secondaryText;

  return (
    <AnimatedPressable
      testID={testID}
      disabled={disabled}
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
          height: Math.max(52, vs(55)),
          borderRadius: radii.lg,
        },
        variantContainerStyle,
        animatedStyle,
        style,
      ]}>
      {leftIcon ? <View style={styles.iconWrapper}>{leftIcon}</View> : null}
      <Text
        style={[
          typography.buttonLabel,
          { color: variantLabelColor },
          labelStyle,
        ]}>
        {label}
      </Text>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  iconWrapper: {
    marginRight: 10,
  },
});
