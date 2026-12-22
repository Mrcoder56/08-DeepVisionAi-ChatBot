import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { AppButton, HeaderIconButton } from '../../../components/buttons';
import {
  BackChevronIcon,
  CloseIcon,
  DiamondIcon,
  EyeLogo,
  IconBadge,
  ScreenBackground,
} from '../../../components/common';
import { ANIMATION_DURATION } from '../../../constants';
import { useResponsive } from '../../../hooks';
import { useTheme } from '../../../theme';

export interface SubscriptionReviewScreenProps {
  onBack?: () => void;
  onClose?: () => void;
  onDone?: () => void;
  onReviewPlans?: () => void;
}

export function SubscriptionReviewScreen({
  onBack,
  onClose,
  onDone,
  onReviewPlans,
}: SubscriptionReviewScreenProps): React.JSX.Element {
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

  const handleDone = () => {
    if (onDone) {
      onDone();
      return;
    }
    handleClose();
  };

  const handleReviewPlans = () => {
    if (onReviewPlans) {
      onReviewPlans();
      return;
    }
    handleBack();
  };

  return (
    <ScreenBackground glowCenterY={0.42} glowOpacity={0.14}>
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
              testID="sub-review-back-btn"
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
              Subscription
            </Text>
          </View>

          <HeaderIconButton
            icon={
              <CloseIcon size={ms(19, 0.3)} color={colors.accent.primary} />
            }
            size={headerButtonSize}
            onPress={handleClose}
            accessibilityLabel="Close subscription review"
            testID="sub-review-close-btn"
          />
        </View>

        <View style={styles.topSpacer} />

        {/* Centered Review Hero */}
        <View style={styles.heroBlock}>
          <IconBadge
            icon={
              <DiamondIcon size={ms(26, 0.35)} color={colors.accent.primary} />
            }
            variant="cyan"
          />

          <Text
            style={[
              typography.eyebrow,
              { color: colors.text.accent, marginTop: vs(22) },
            ]}>
            SUBSCRIPTION REVIEW
          </Text>

          <Text
            style={[
              typography.screenTitle,
              styles.headline,
              { color: colors.text.heading, marginTop: vs(12) },
            ]}>
            Review your plan
          </Text>

          <Text
            style={[
              typography.bodyMedium,
              styles.subtitle,
              { color: colors.text.secondary, marginTop: vs(14) },
            ]}>
            The App Store presents your selected plan, applicable trial, and
            renewal details before you confirm.
          </Text>
        </View>

        <View style={styles.bottomSpacer} />

        {/* Bottom Action Stack */}
        <View style={[styles.actionsContainer, { rowGap: vs(12) }]}>
          <AppButton
            label="Done"
            variant="primary"
            onPress={handleDone}
            testID="sub-review-done-btn"
          />
          <AppButton
            label="Review plans"
            variant="secondary"
            onPress={handleReviewPlans}
            testID="sub-review-plans-btn"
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
