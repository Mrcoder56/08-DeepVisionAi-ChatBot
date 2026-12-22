import React, { useEffect } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { AppButton, HeaderIconButton } from '../../../components/buttons';
import {
  BackChevronIcon,
  ClockIcon,
  CloseIcon,
  EyeLogo,
  IconBadge,
  ScreenBackground,
  SparkleIcon,
} from '../../../components/common';
import { ANIMATION_DURATION } from '../../../constants';
import { useResponsive } from '../../../hooks';
import { useTheme } from '../../../theme';

export type FreeMessagesMode = 'allowance' | 'limitReached';

export interface FreeMessagesScreenProps {
  mode?: FreeMessagesMode;
  onBack?: () => void;
  onClose?: () => void;
  onContinueFree?: () => void;
  onWatchAd?: () => void;
  onExplorePremium?: () => void;
}

export function FreeMessagesScreen({
  mode = 'allowance',
  onBack,
  onClose,
  onContinueFree,
  onWatchAd,
  onExplorePremium,
}: FreeMessagesScreenProps): React.JSX.Element {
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
  const isLimitReached = mode === 'limitReached';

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

  const handlePrimary = () => {
    if (isLimitReached) {
      if (onWatchAd) {
        onWatchAd();
        return;
      }
      Alert.alert(
        '3 extra chats unlocked',
        'Simulated reward granted for testing.',
        [{ text: 'OK', onPress: handleClose }],
      );
      return;
    }

    if (onContinueFree) {
      onContinueFree();
      return;
    }
    handleClose();
  };

  const handleExplorePremium = () => {
    if (onExplorePremium) {
      onExplorePremium();
      return;
    }
    Alert.alert(
      'Deep Vision AI',
      'Premium plans (Page 28) will connect in the next step.',
    );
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
              testID="free-msgs-back-btn"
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
              Free messages
            </Text>
          </View>

          <HeaderIconButton
            icon={
              <CloseIcon size={ms(19, 0.3)} color={colors.accent.primary} />
            }
            size={headerButtonSize}
            onPress={handleClose}
            accessibilityLabel="Close free messages"
            testID="free-msgs-close-btn"
          />
        </View>

        <View style={styles.topSpacer} />

        {/* Centered Hero */}
        <View style={styles.heroBlock}>
          <IconBadge
            icon={
              isLimitReached ? (
                <ClockIcon size={ms(26, 0.35)} color={colors.accent.primary} />
              ) : (
                <SparkleIcon
                  size={ms(26, 0.35)}
                  color={colors.accent.primary}
                />
              )
            }
            variant="cyan"
            style={{ backgroundColor: colors.tokens.iconTileBgPremium }}
          />

          <Text
            style={[
              typography.eyebrow,
              { color: colors.text.accent, marginTop: vs(22) },
            ]}>
            {isLimitReached ? 'DAILY LIMIT REACHED' : 'DAILY ALLOWANCE'}
          </Text>

          <Text
            style={[
              isLimitReached ? typography.heroTitle : typography.screenTitle,
              styles.headline,
              { color: colors.text.heading, marginTop: vs(12) },
            ]}>
            {isLimitReached ? 'Out of free\nmessages' : '10 free messages'}
          </Text>

          <Text
            style={[
              typography.bodyMedium,
              styles.subtitle,
              { color: colors.text.secondary, marginTop: vs(14) },
            ]}>
            {isLimitReached
              ? 'Watch a short ad for 3 extra chats, or upgrade for unlimited messaging.'
              : 'Open Deep Vision AI daily to get 10 free messages. Premium includes unlimited messaging.'}
          </Text>
        </View>

        <View style={styles.bottomSpacer} />

        {/* Bottom Action Stack */}
        <View style={[styles.actionsContainer, { rowGap: vs(12) }]}>
          <AppButton
            label={
              isLimitReached
                ? 'Watch ad for 3 extra chats'
                : 'Continue for free'
            }
            variant="primary"
            onPress={handlePrimary}
            testID={
              isLimitReached
                ? 'free-msgs-watch-ad-btn'
                : 'free-msgs-continue-btn'
            }
          />
          <AppButton
            label="Explore Premium"
            variant="secondary"
            onPress={handleExplorePremium}
            testID="free-msgs-premium-btn"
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
