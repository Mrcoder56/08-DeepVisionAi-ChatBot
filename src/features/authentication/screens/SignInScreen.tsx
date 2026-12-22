import React, { useEffect } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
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
  EyeLogo,
  GoogleGIcon,
  ScreenBackground,
} from '../../../components/common';
import { ANIMATION_DURATION } from '../../../constants';
import { useResponsive } from '../../../hooks';
import { useTheme } from '../../../theme';

export interface SignInScreenProps {
  onBack?: () => void;
  onClose?: () => void;
  onContinueWithGoogle?: () => void;
  onContinueAsGuest?: () => void;
}

export function SignInScreen({
  onBack,
  onClose,
  onContinueWithGoogle,
  onContinueAsGuest,
}: SignInScreenProps): React.JSX.Element {
  const { colors, dimensions, typography } = useTheme();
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
  const eyeWidth = ms(112, 0.5);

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

  const handleGoogle = () => {
    if (onContinueWithGoogle) {
      onContinueWithGoogle();
      return;
    }
    Alert.alert('Deep Vision AI', 'Signed in as Mr. Jerry (mock).');
  };

  const handleGuest = () => {
    if (onContinueAsGuest) {
      onContinueAsGuest();
      return;
    }
    handleClose();
  };

  return (
    <ScreenBackground glowCenterY={0.4} glowOpacity={0.16}>
      <Animated.View
        style={[
          styles.safeContainer,
          {
            paddingTop: Math.max(insets.top, 12) + vs(4),
            paddingBottom: Math.max(insets.bottom, 12) + vs(10),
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
              testID="signin-back-btn"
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
              Sign in
            </Text>
          </View>

          <HeaderIconButton
            icon={
              <CloseIcon size={ms(19, 0.3)} color={colors.accent.primary} />
            }
            size={headerButtonSize}
            onPress={handleClose}
            accessibilityLabel="Close sign in"
            testID="signin-close-btn"
          />
        </View>

        <View style={styles.topSpacer} />

        {/* Centered Account Hero */}
        <View style={styles.heroBlock}>
          <EyeLogo size={eyeWidth} state="idle" animated />

          <Text
            style={[
              typography.eyebrow,
              { color: colors.text.accent, marginTop: vs(18) },
            ]}>
            YOUR ACCOUNT
          </Text>

          <Text
            style={[
              typography.heroTitle,
              styles.headline,
              { color: colors.text.heading, marginTop: vs(10) },
            ]}>
            Save your chats
          </Text>

          <Text
            style={[
              typography.bodyMedium,
              styles.subtitle,
              { color: colors.text.secondary, marginTop: vs(12) },
            ]}>
            Sign in with Google to keep your chat history. If you continue as a
            guest, your chats aren’t saved when you exit the app.
          </Text>
        </View>

        <View style={styles.bottomSpacer} />

        {/* Bottom Action Stack */}
        <View style={[styles.actionsContainer, { rowGap: vs(12) }]}>
          <AppButton
            label="Continue with Google"
            variant="light"
            leftIcon={<GoogleGIcon size={20} />}
            onPress={handleGoogle}
            testID="signin-google-btn"
          />
          <AppButton
            label="Continue as guest"
            variant="secondary"
            onPress={handleGuest}
            testID="signin-guest-btn"
          />

          <Pressable
            hitSlop={dimensions.hitSlop}
            onPress={() =>
              Alert.alert(
                'Legal',
                'Terms of Use and Privacy Policy will open here.',
              )
            }
            style={[styles.legalWrapper, { marginTop: vs(4) }]}>
            <Text style={[styles.legalText, { color: colors.text.secondary }]}>
              Terms of Use and Privacy Policy
            </Text>
          </Pressable>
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
    flex: 0.9,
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
    flex: 1.05,
  },
  actionsContainer: {
    width: '100%',
  },
  legalWrapper: {
    alignItems: 'center',
  },
  legalText: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '500',
    textAlign: 'center',
  },
});
