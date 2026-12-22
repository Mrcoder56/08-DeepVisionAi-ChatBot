import React, { useEffect } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { AppButton } from '../../../components/buttons';
import {
  EyeLogo,
  ScreenBackground,
  WaveformIcon,
} from '../../../components/common';
import { ANIMATION_DURATION } from '../../../constants';
import { useResponsive } from '../../../hooks';
import { useTheme } from '../../../theme';

export interface WelcomeScreenProps {
  onGetStarted?: () => void;
  onSignInWithGoogle?: () => void;
}

export function WelcomeScreen({
  onGetStarted,
  onSignInWithGoogle,
}: WelcomeScreenProps): React.JSX.Element {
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

  const eyeWidth = ms(142, 0.5);

  const handleGetStarted = () => {
    if (onGetStarted) {
      onGetStarted();
      return;
    }
    Alert.alert('Deep Vision AI', 'Proceeding to Home (Screen 3) next.');
  };

  const handleSignInWithGoogle = () => {
    if (onSignInWithGoogle) {
      onSignInWithGoogle();
      return;
    }
    Alert.alert(
      'Deep Vision AI',
      'Sign in with Google will connect to the Sign In screen.',
    );
  };

  return (
    <ScreenBackground glowCenterY={0.31} glowOpacity={0.18}>
      <Animated.View
        style={[
          styles.safeContainer,
          {
            paddingTop: insets.top,
            paddingBottom: Math.max(insets.bottom, 14) + vs(12),
          },
          contentAnimatedStyle,
        ]}>
        {/* Upper breathing room matching Page 2 */}
        <View style={styles.topSpacer} />

        {/* Center hero stack */}
        <View style={styles.heroBlock}>
          <Text style={[typography.eyebrow, { color: colors.text.accent }]}>
            VOICE-FIRST AI
          </Text>

          <View style={{ marginTop: vs(26) }}>
            <EyeLogo size={eyeWidth} state="idle" animated />
          </View>

          <Text
            style={[
              typography.heroTitle,
              styles.headline,
              {
                color: colors.text.primary,
                marginTop: vs(24),
              },
            ]}>
            {'Ideas start\nwith a voice.'}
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
            Think out loud, ask anything, or keep the conversation going in
            text.
          </Text>

          <View style={[styles.featureRow, { marginTop: vs(20) }]}>
            <WaveformIcon size={ms(20, 0.4)} color={colors.accent.primary} />
            <Text style={[styles.featureText, { color: colors.text.secondary }]}>
              Voice & text, in one place
            </Text>
          </View>
        </View>

        {/* Flexible gap above bottom action stack */}
        <View style={styles.bottomSpacer} />

        {/* Bottom action buttons */}
        <View style={[styles.actionsContainer, { rowGap: vs(12) }]}>
          <AppButton
            label="Get started"
            variant="primary"
            onPress={handleGetStarted}
            testID="welcome-get-started-btn"
          />
          <AppButton
            label="Sign in with Google"
            variant="secondary"
            onPress={handleSignInWithGoogle}
            testID="welcome-google-signin-btn"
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
  topSpacer: {
    flex: 1.08,
  },
  heroBlock: {
    alignItems: 'center',
  },
  headline: {
    textAlign: 'center',
  },
  subtitle: {
    textAlign: 'center',
    maxWidth: 316,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    columnGap: 10,
  },
  featureText: {
    fontSize: 13.5,
    lineHeight: 18,
    fontWeight: '500',
  },
  bottomSpacer: {
    flex: 1.05,
  },
  actionsContainer: {
    width: '100%',
  },
});
