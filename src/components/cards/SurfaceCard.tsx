import React from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { useTheme } from '../../theme';

export type SurfaceCardVariant = 'default' | 'selected' | 'danger';

export interface SurfaceCardProps {
  children: React.ReactNode;
  variant?: SurfaceCardVariant;
  style?: StyleProp<ViewStyle>;
}

/**
 * Reusable rounded glass card matching the Deep Vision AI Figma design system
 * (used in Voice Recap, Chat Messages, Share/Report, History, and Settings).
 */
export function SurfaceCard({
  children,
  variant = 'default',
  style,
}: SurfaceCardProps): React.JSX.Element {
  const { colors, radii } = useTheme();

  const backgroundColor =
    variant === 'selected'
      ? colors.surface.selected
      : variant === 'danger'
        ? colors.surface.danger
        : colors.surface.primary;

  const borderColor =
    variant === 'selected'
      ? colors.border.selected
      : variant === 'danger'
        ? colors.border.danger
        : colors.border.subtle;

  return (
    <View
      style={[
        styles.card,
        {
          borderRadius: radii.lg,
          backgroundColor,
          borderColor,
        },
        style,
      ]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    borderWidth: 1,
    paddingHorizontal: 18,
    paddingVertical: 16,
  },
});
