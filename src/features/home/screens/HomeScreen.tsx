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
  EyeLogo,
  MenuIcon,
  ScreenBackground,
  SparkleIcon,
  VoiceVisualizerOrb,
} from '../../../components/common';
import { ANIMATION_DURATION, APP_CONFIG } from '../../../constants';
import { useResponsive } from '../../../hooks';
import { useTheme } from '../../../theme';

export interface HomeScreenProps {
  onStartVoice?: () => void;
  onSwitchToText?: () => void;
  onOpenSparkle?: () => void;
  onOpenMenu?: () => void;
}

export function HomeScreen({
  onStartVoice,
  onSwitchToText,
  onOpenSparkle,
  onOpenMenu,
}: HomeScreenProps): React.JSX.Element {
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
  const orbSize = ms(268, 0.72);

  const handleStartVoice = () => {
    if (onStartVoice) {
      onStartVoice();
      return;
    }
    Alert.alert(
      'Deep Vision AI',
      'Voice setup / conversation will connect in the next step.',
    );
  };

  const handleSwitchToText = () => {
    if (onSwitchToText) {
      onSwitchToText();
      return;
    }
    Alert.alert('Deep Vision AI', 'Text chat will connect in the next step.');
  };

  const handleOpenSparkle = () => {
    if (onOpenSparkle) {
      onOpenSparkle();
      return;
    }
    Alert.alert(
      'Deep Vision AI',
      'Subscription & AI models will connect in the next step.',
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
    <ScreenBackground glowCenterY={0.39} glowOpacity={0.2}>
      <Animated.View
        style={[
          styles.safeContainer,
          {
            paddingTop: Math.max(insets.top, 12) + vs(4),
            paddingBottom: Math.max(insets.bottom, 14) + vs(12),
          },
          contentAnimatedStyle,
        ]}>
        {/* Top Header Bar */}
        <View style={styles.header}>
          <View style={styles.brandRow}>
            <EyeLogo size={ms(34, 0.35)} state="idle" animated={false} />
            <Text
              style={[
                typography.headerTitle,
                styles.brandTitle,
                { color: colors.text.primary },
              ]}>
              {APP_CONFIG.name}
            </Text>
          </View>

          <View style={styles.headerActions}>
            <HeaderIconButton
              icon={
                <SparkleIcon
                  size={ms(19, 0.3)}
                  color={colors.accent.primary}
                />
              }
              size={headerButtonSize}
              onPress={handleOpenSparkle}
              accessibilityLabel="Explore AI models and plans"
              testID="home-sparkle-btn"
            />
            <HeaderIconButton
              icon={
                <MenuIcon size={ms(19, 0.3)} color={colors.accent.primary} />
              }
              size={headerButtonSize}
              onPress={handleOpenMenu}
              accessibilityLabel="Open conversation history"
              testID="home-menu-btn"
            />
          </View>
        </View>

        {/* Flexible top spacer */}
        <View style={styles.topSpacer} />

        {/* Center Voice Assistant Hero */}
        <View style={styles.heroBlock}>
          <Text style={[typography.eyebrow, { color: colors.text.accent }]}>
            VOICE ASSISTANT
          </Text>

          <View style={{ marginTop: vs(22) }}>
            <VoiceVisualizerOrb
              size={orbSize}
              variant="cyan"
              animated
              activityLevel="subtle"
            />
          </View>

          <Text
            style={[
              typography.heroTitle,
              styles.headline,
              {
                color: colors.text.primary,
                marginTop: vs(26),
              },
            ]}>
            {"What's on\nyour mind?"}
          </Text>

          <Text
            style={[
              typography.bodyMedium,
              styles.subtitle,
              {
                color: colors.text.secondary,
                marginTop: vs(12),
              },
            ]}>
            Talk through an idea, get an answer, or just start with a question.
          </Text>
        </View>

        {/* Flexible bottom spacer */}
        <View style={styles.bottomSpacer} />

        {/* Bottom Action Stack */}
        <View style={[styles.actionsContainer, { rowGap: vs(12) }]}>
          <AppButton
            label="Start voice conversation"
            variant="primary"
            onPress={handleStartVoice}
            testID="home-start-voice-btn"
          />
          <AppButton
            label="Switch to text chat"
            variant="secondary"
            onPress={handleSwitchToText}
            testID="home-switch-text-btn"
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
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  brandTitle: {
    marginLeft: 10,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: 10,
  },
  topSpacer: {
    flex: 0.75,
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
    flex: 1,
  },
  actionsContainer: {
    width: '100%',
  },
});
