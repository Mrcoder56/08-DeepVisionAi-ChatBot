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
  IconBadge,
  MenuIcon,
  MicOffIcon,
  ScreenBackground,
} from '../../../components/common';
import { ANIMATION_DURATION } from '../../../constants';
import { useResponsive } from '../../../hooks';
import { useTheme } from '../../../theme';

export interface VoiceUnavailableScreenProps {
  onBack?: () => void;
  onOpenMenu?: () => void;
  onTryVoiceAgain?: () => void;
  onContinueInText?: () => void;
}

export function VoiceUnavailableScreen({
  onBack,
  onOpenMenu,
  onTryVoiceAgain,
  onContinueInText,
}: VoiceUnavailableScreenProps): React.JSX.Element {
  const { colors, typography } = useTheme();
  const { insets, ms, vs } = useResponsive();

  const contentOpacity = useSharedValue(0);

  useEffect(() => {
    contentOpacity.value = withTiming(1, {
      duration: ANIMATION_DURATION.normal,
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

  const handleOpenMenu = () => {
    if (onOpenMenu) {
      onOpenMenu();
      return;
    }
    Alert.alert(
      'Deep Vision AI',
      'Chat history & settings will connect in the next step.',
    );
  };

  const handleTryVoiceAgain = () => {
    if (onTryVoiceAgain) {
      onTryVoiceAgain();
      return;
    }
    Alert.alert('Deep Vision AI', 'Retrying microphone access.');
  };

  const handleContinueInText = () => {
    if (onContinueInText) {
      onContinueInText();
      return;
    }
    Alert.alert('Deep Vision AI', 'Text chat will connect in the next step.');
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
            testID="voice-unavail-back-btn"
          />

          <Text
            style={[
              typography.headerTitle,
              styles.headerTitle,
              { color: colors.text.primary },
            ]}>
            Microphone access
          </Text>

          <HeaderIconButton
            icon={
              <MenuIcon size={ms(19, 0.3)} color={colors.accent.primary} />
            }
            size={headerButtonSize}
            onPress={handleOpenMenu}
            accessibilityLabel="Open conversation history"
            testID="voice-unavail-menu-btn"
          />
        </View>

        {/* Upper spacer */}
        <View style={styles.topSpacer} />

        {/* Centered Unavailable Hero */}
        <View style={styles.heroBlock}>
          <IconBadge
            icon={
              <MicOffIcon size={ms(26, 0.35)} color={colors.accent.primary} />
            }
            variant="cyan"
          />

          <Text
            style={[
              typography.eyebrow,
              { color: colors.text.accent, marginTop: vs(22) },
            ]}>
            VOICE UNAVAILABLE
          </Text>

          <Text
            style={[
              typography.heroTitle,
              styles.headline,
              {
                color: colors.text.primary,
                marginTop: vs(12),
              },
            ]}>
            {'Microphone\nis off'}
          </Text>

          <Text
            style={[
              typography.bodyMedium,
              styles.subtitle,
              {
                color: colors.text.secondary,
                marginTop: vs(14),
              },
            ]}>
            Allow microphone access in iOS Settings to use voice. You can keep
            chatting in text.
          </Text>
        </View>

        {/* Lower spacer */}
        <View style={styles.bottomSpacer} />

        {/* Bottom Action Stack */}
        <View style={[styles.actionsContainer, { rowGap: vs(12) }]}>
          <AppButton
            label="Try voice again"
            variant="primary"
            onPress={handleTryVoiceAgain}
            testID="voice-unavail-retry-btn"
          />
          <AppButton
            label="Continue in text"
            variant="secondary"
            onPress={handleContinueInText}
            testID="voice-unavail-text-btn"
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
  headerTitle: {
    textAlign: 'center',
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
