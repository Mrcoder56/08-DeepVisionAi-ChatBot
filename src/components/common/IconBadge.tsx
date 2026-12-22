import React from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { useResponsive } from '../../hooks';
import { useTheme } from '../../theme';

export type IconBadgeVariant = 'cyan' | 'danger';

export interface IconBadgeProps {
  icon: React.ReactNode;
  variant?: IconBadgeVariant;
  size?: number;
  style?: StyleProp<ViewStyle>;
}

/**
 * Centered rounded-square feature icon badge (68x68dp, 20dp radius) used on
 * Microphone Access, Voice Unavailable, Empty History, Free Messages,
 * Subscription Review, and Confirm Deletion screens.
 */
export function IconBadge({
  icon,
  variant = 'cyan',
  size,
  style,
}: IconBadgeProps): React.JSX.Element {
  const { colors } = useTheme();
  const { ms } = useResponsive();
  const resolvedSize = size ?? ms(68, 0.45);
  const borderRadius = Math.round(resolvedSize * 0.295);

  const backgroundColor =
    variant === 'danger'
      ? colors.tokens.dangerIconTileBg
      : colors.tokens.iconTileBg;
  const borderColor =
    variant === 'danger'
      ? colors.tokens.dangerRowBorder
      : colors.tokens.cardBorder;

  return (
    <View
      style={[
        styles.badge,
        {
          width: resolvedSize,
          height: resolvedSize,
          borderRadius,
          backgroundColor,
          borderColor,
        },
        style,
      ]}>
      {icon}
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
});
