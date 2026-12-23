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
  MicrophoneIcon,
  ScreenBackground,
} from '../../../components/common';
import { ANIMATION_DURATION } from '../../../constants';
import { useResponsive } from '../../../hooks';
import { useTheme } from '../../../theme';
import { requestMicrophonePermission } from '../../../utils';

export interface MicrophoneAccessScreenProps {
  onBack?: () => void;
  onOpenMenu?: () => void;
  onAllowMicrophone?: () => void;
  onNotNow?: () => void;
}

export function MicrophoneAccessScreen({
  onBack,
  onOpenMenu,
  onAllowMicrophone,
  onNotNow,
}: MicrophoneAccessScreenProps): React.JSX.Element {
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

  const handleNotNow = () => {
    if (onNotNow) {
      onNotNow();
      return;
    }
    if (onBack) {
      onBack();
    }
  };

  const handleAllowMicrophone = async () => {
    await requestMicrophonePermission();
    if (onAllowMicrophone) {
      onAllowMicrophone();
      return;
    }
    Alert.alert(
      'Deep Vision AI',
      'Voice conversation screen will open next.',
    );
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
            testID="mic-access-back-btn"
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
            testID="mic-access-menu-btn"
          />
        </View>

        {/* Upper spacer matching Page 4 vertical balance */}
        <View style={styles.topSpacer} />

        {/* Centered Microphone Permission Hero */}
        <View style={styles.heroBlock}>
          <IconBadge
            icon={
              <MicrophoneIcon
                size={ms(26, 0.35)}
                color={colors.accent.primary}
              />
            }
            variant="cyan"
          />

          <Text
            style={[
              typography.eyebrow,
              { color: colors.text.accent, marginTop: vs(22) },
            ]}>
            VOICE SETUP
          </Text>

          <Text
            style={[
              typography.heroTitle,
              styles.headline,
              {
                color: colors.text.heading,
                marginTop: vs(12),
              },
            ]}>
            {'Enable the\nmicrophone'}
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
            Deep Vision AI needs microphone access to hear you during a voice
            conversation.
          </Text>
        </View>

        {/* Lower spacer */}
        <View style={styles.bottomSpacer} />

        {/* Bottom Action Stack */}
        <View style={[styles.actionsContainer, { rowGap: vs(12) }]}>
          <AppButton
            label="Allow microphone"
            variant="primary"
            onPress={handleAllowMicrophone}
            testID="mic-access-allow-btn"
          />
          <AppButton
            label="Not now"
            variant="secondary"
            onPress={handleNotNow}
            testID="mic-access-not-now-btn"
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
