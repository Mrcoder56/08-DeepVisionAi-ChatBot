import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import {
  EyeLogo,
  ScreenBackground,
  VoiceVisualizerOrb,
} from '../../../components/common';
import { ANIMATION_DURATION, APP_CONFIG } from '../../../constants';
import { useResponsive } from '../../../hooks';
import { useTheme } from '../../../theme';

export interface LaunchScreenProps {
  /** Optional callback triggered when initialization finishes (used once Welcome is wired). */
  onReady?: () => void;
  /** Optional delay before triggering onReady (ms). */
  readyDelayMs?: number;
}

export function LaunchScreen({
  onReady,
  readyDelayMs = 2400,
}: LaunchScreenProps): React.JSX.Element {
  const { colors, typography } = useTheme();
  const { insets, ms, vs } = useResponsive();

  const contentOpacity = useSharedValue(0);
  const statusOpacity = useSharedValue(1);

  useEffect(() => {
    contentOpacity.value = withTiming(1, {
      duration: ANIMATION_DURATION.gentle,
      easing: Easing.out(Easing.cubic),
    });

    statusOpacity.value = withRepeat(
      withSequence(
        withTiming(0.62, {
          duration: 1400,
          easing: Easing.inOut(Easing.sin),
        }),
        withTiming(1, {
          duration: 1400,
          easing: Easing.inOut(Easing.sin),
        }),
      ),
      -1,
      false,
    );
  }, [contentOpacity, statusOpacity]);

  useEffect(() => {
    if (!onReady) {
      return;
    }
    const timer = setTimeout(onReady, readyDelayMs);
    return () => clearTimeout(timer);
  }, [onReady, readyDelayMs]);

  const contentAnimatedStyle = useAnimatedStyle(() => ({
    opacity: contentOpacity.value,
  }));

  const statusAnimatedStyle = useAnimatedStyle(() => ({
    opacity: statusOpacity.value,
  }));

  const orbSize = ms(272, 0.75);
  const eyeWidth = ms(88, 0.5);

  return (
    <ScreenBackground glowCenterY={0.4} glowOpacity={0.2}>
      <Animated.View
        style={[
          styles.safeContainer,
          {
            paddingTop: insets.top,
            paddingBottom: insets.bottom,
          },
          contentAnimatedStyle,
        ]}>
        {/* Proportional top spacer matching Page 1 (~200px from top on 390x844) */}
        <View style={styles.topSpacer} />

        {/* Central Launch Composition */}
        <View style={styles.centerBlock}>
          <VoiceVisualizerOrb
            size={orbSize}
            variant="cyan"
            animated
            activityLevel="subtle"
          />

          <View style={{ marginTop: vs(30) }}>
            <EyeLogo size={eyeWidth} state="idle" animated />
          </View>

          <Text
            style={[
              typography.brandTitle,
              styles.title,
              {
                color: colors.text.heading,
                marginTop: vs(16),
              },
            ]}>
            {APP_CONFIG.name}
          </Text>

          <Text
            style={[
              typography.bodyMedium,
              styles.subtitle,
              {
                color: colors.text.secondary,
                marginTop: vs(8),
              },
            ]}>
            A voice-first assistant
          </Text>

          <Animated.Text
            style={[
              typography.eyebrow,
              styles.statusLabel,
              {
                color: colors.text.accent,
                marginTop: vs(16),
              },
              statusAnimatedStyle,
            ]}>
            GETTING READY
          </Animated.Text>
        </View>

        {/* Proportional bottom spacer matching Page 1 (~170px from bottom on 390x844) */}
        <View style={styles.bottomSpacer} />
      </Animated.View>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  topSpacer: {
    flex: 1.15,
  },
  centerBlock: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    textAlign: 'center',
  },
  subtitle: {
    textAlign: 'center',
  },
  statusLabel: {
    textAlign: 'center',
  },
  bottomSpacer: {
    flex: 1,
  },
});
