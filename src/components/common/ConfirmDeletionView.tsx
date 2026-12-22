import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { AppButton, HeaderIconButton } from '../buttons';
import { ANIMATION_DURATION } from '../../constants';
import { useResponsive } from '../../hooks';
import { useTheme } from '../../theme';
import { EyeLogo } from './EyeLogo';
import { BackChevronIcon, CloseIcon, TrashIcon } from './HeaderIcons';
import { IconBadge } from './IconBadge';
import { ScreenBackground } from './ScreenBackground';

export interface ConfirmDeletionViewProps {
  headerTitle?: string;
  eyebrow?: string;
  headline: string;
  description: string;
  confirmLabel: string;
  cancelLabel?: string;
  onBack?: () => void;
  onClose?: () => void;
  onConfirm: () => void;
  onCancel?: () => void;
  confirmTestID?: string;
  cancelTestID?: string;
}

/**
 * Reusable permanent-deletion confirmation screen matching Pages 24, 34, and 35.
 */
export function ConfirmDeletionView({
  headerTitle = 'Confirm deletion',
  eyebrow = 'PERMANENT ACTION',
  headline,
  description,
  confirmLabel,
  cancelLabel = 'Cancel',
  onBack,
  onClose,
  onConfirm,
  onCancel,
  confirmTestID = 'confirm-delete-btn',
  cancelTestID = 'cancel-delete-btn',
}: ConfirmDeletionViewProps): React.JSX.Element {
  const { colors, typography } = useTheme();
  const { insets, ms, vs } = useResponsive();

  const contentOpacity = useSharedValue(0);

  useEffect(() => {
    contentOpacity.value = withTiming(1, {
      duration: ANIMATION_DURATION.fast,
      easing: Easing.out(Easing.cubic),
    });
  }, [contentOpacity]);

  const contentAnimatedStyle = useAnimatedStyle(() => ({
    opacity: contentOpacity.value,
  }));

  const headerButtonSize = ms(42, 0.35);

  const handleBack = () => {
    if (onBack) {
      onBack();
    }
  };

  const handleClose = () => {
    if (onClose) {
      onClose();
      return;
    }
    if (onBack) {
      onBack();
    }
  };

  const handleCancel = () => {
    if (onCancel) {
      onCancel();
      return;
    }
    handleClose();
  };

  return (
    <ScreenBackground glowCenterY={0.42} glowOpacity={0.12}>
      <Animated.View
        style={[
          styles.safeContainer,
          {
            paddingTop: Math.max(insets.top, 12) + vs(4),
            paddingBottom: Math.max(insets.bottom, 14) + vs(12),
          },
          contentAnimatedStyle,
        ]}>
        {/* Top Navigation Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <HeaderIconButton
              icon={
                <BackChevronIcon
                  size={ms(20, 0.3)}
                  color={colors.accent.primary}
                />
              }
              size={headerButtonSize}
              onPress={handleBack}
              accessibilityLabel="Go back"
              testID="confirm-deletion-back-btn"
            />
            <View style={styles.headerLogo}>
              <EyeLogo size={ms(32, 0.35)} state="idle" animated={false} />
            </View>
            <Text
              style={[
                typography.headerTitle,
                styles.headerTitle,
                { color: colors.text.primary },
              ]}>
              {headerTitle}
            </Text>
          </View>

          <HeaderIconButton
            icon={
              <CloseIcon size={ms(19, 0.3)} color={colors.accent.primary} />
            }
            size={headerButtonSize}
            onPress={handleClose}
            accessibilityLabel="Close confirmation"
            testID="confirm-deletion-close-btn"
          />
        </View>

        <View style={styles.topSpacer} />

        {/* Centered Permanent Action Hero */}
        <View style={styles.heroBlock}>
          <IconBadge
            icon={
              <TrashIcon size={ms(26, 0.35)} color={colors.text.danger} />
            }
            variant="danger"
          />

          <Text
            style={[
              typography.eyebrow,
              { color: colors.text.danger, marginTop: vs(22) },
            ]}>
            {eyebrow}
          </Text>

          <Text
            style={[
              typography.heroTitle,
              styles.headline,
              { color: colors.text.heading, marginTop: vs(12) },
            ]}>
            {headline}
          </Text>

          <Text
            style={[
              typography.bodyMedium,
              styles.subtitle,
              { color: colors.text.secondary, marginTop: vs(14) },
            ]}>
            {description}
          </Text>
        </View>

        <View style={styles.bottomSpacer} />

        {/* Bottom Action Stack */}
        <View style={[styles.actionsContainer, { rowGap: vs(12) }]}>
          <AppButton
            label={confirmLabel}
            variant="danger"
            onPress={onConfirm}
            testID={confirmTestID}
          />
          <AppButton
            label={cancelLabel}
            variant="secondary"
            onPress={handleCancel}
            testID={cancelTestID}
          />
        </View>
      </Animated.View>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    paddingHorizontal: 24,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 48,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerLogo: {
    marginLeft: 12,
  },
  headerTitle: {
    marginLeft: 10,
  },
  topSpacer: {
    flex: 0.92,
  },
  heroBlock: {
    alignItems: 'center',
  },
  headline: {
    textAlign: 'center',
  },
  subtitle: {
    textAlign: 'center',
    maxWidth: 320,
  },
  bottomSpacer: {
    flex: 1.08,
  },
  actionsContainer: {
    width: '100%',
  },
});
