import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { ANIMATION_DURATION } from '../../constants';
import { useTheme } from '../../theme';
import { ChevronRightIcon } from '../common';

export interface OptionRowCardProps {
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
  onPress: () => void;
  rightElement?: React.ReactNode;
  variant?: 'default' | 'selected' | 'danger';
  selectedBackgroundColor?: string;
  selectedBorderColor?: string;
  testID?: string;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

/**
 * Reusable interactive option row card (icon + title + optional subtitle + chevron/check)
 * used across Attachments (Page 12), AI Models (Page 15), Share, Report, History, and Settings.
 */
export function OptionRowCard({
  icon,
  title,
  subtitle,
  onPress,
  rightElement,
  variant = 'default',
  selectedBackgroundColor,
  selectedBorderColor,
  testID,
}: OptionRowCardProps): React.JSX.Element {
  const { colors, radii } = useTheme();
  const pressed = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: pressed.value ? 0.82 : 1,
    transform: [{ scale: pressed.value ? 0.99 : 1 }],
  }));

  const backgroundColor =
    variant === 'selected'
      ? (selectedBackgroundColor ?? colors.tokens.modelSelectedBg)
      : variant === 'danger'
        ? colors.tokens.dangerRowBg
        : colors.tokens.cardBg;

  const borderColor =
    variant === 'selected'
      ? (selectedBorderColor ?? colors.tokens.modelSelectedBorder)
      : variant === 'danger'
        ? colors.tokens.dangerRowBorder
        : colors.tokens.cardBorder;

  const titleColor =
    variant === 'danger' ? colors.text.danger : colors.text.primary;

  return (
    <AnimatedPressable
      testID={testID}
      accessibilityRole="button"
      onPress={onPress}
      onPressIn={() => {
        pressed.value = withTiming(1, { duration: ANIMATION_DURATION.instant });
      }}
      onPressOut={() => {
        pressed.value = withTiming(0, { duration: ANIMATION_DURATION.fast });
      }}
      style={[
        styles.card,
        {
          borderRadius: radii.lg,
          backgroundColor,
          borderColor,
        },
        animatedStyle,
      ]}>
      <View style={styles.leftIcon}>{icon}</View>

      <View style={styles.textColumn}>
        <Text style={[styles.title, { color: titleColor }]}>{title}</Text>
        {subtitle ? (
          <Text style={[styles.subtitle, { color: colors.text.secondary }]}>
            {subtitle}
          </Text>
        ) : null}
      </View>

      <View style={styles.rightSlot}>
        {rightElement ?? (
          <ChevronRightIcon
            size={18}
            color={
              variant === 'danger' ? colors.text.danger : colors.accent.primary
            }
          />
        )}
      </View>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    borderWidth: 1,
    paddingHorizontal: 18,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  leftIcon: {
    width: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textColumn: {
    flex: 1,
    marginLeft: 14,
    marginRight: 10,
  },
  title: {
    fontSize: 16,
    lineHeight: 21,
    fontWeight: '600',
  },
  subtitle: {
    marginTop: 3,
    fontSize: 13.5,
    lineHeight: 19,
    fontWeight: '400',
  },
  rightSlot: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
