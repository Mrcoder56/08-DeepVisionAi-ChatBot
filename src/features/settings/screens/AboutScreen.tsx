import React, { useEffect } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { AppButton, HeaderIconButton } from '../../../components/buttons';
import { OptionRowCard, SurfaceCard } from '../../../components/cards';
import {
  BackChevronIcon,
  EyeLogo,
  LockIcon,
  ScreenBackground,
} from '../../../components/common';
import { ANIMATION_DURATION, APP_CONFIG } from '../../../constants';
import { useResponsive } from '../../../hooks';
import { useTheme } from '../../../theme';

export interface AboutScreenProps {
  onBack?: () => void;
  onOpenPrivacyData?: () => void;
}

export function AboutScreen({
  onBack,
  onOpenPrivacyData,
}: AboutScreenProps): React.JSX.Element {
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
  const eyeWidth = ms(98, 0.5);

  const handleBack = () => {
    if (onBack) {
      onBack();
    }
  };

  const handlePrivacy = () => {
    if (onOpenPrivacyData) {
      onOpenPrivacyData();
      return;
    }
    Alert.alert('Deep Vision AI', 'Privacy and data (Page 37) is coming next.');
  };

  return (
    <ScreenBackground glowCenterY={0.35} glowOpacity={0.14}>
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
            testID="about-back-btn"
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
            About
          </Text>
        </View>

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={[
            styles.scrollContent,
            { paddingTop: vs(22), paddingBottom: vs(16) },
          ]}
          showsVerticalScrollIndicator={false}>
          <Text style={[typography.eyebrow, { color: colors.text.accent }]}>
            ABOUT
          </Text>

          <Text
            style={[
              typography.brandTitle,
              { color: colors.text.heading, marginTop: vs(8) },
            ]}>
            {APP_CONFIG.name}
          </Text>

          <Text
            style={[
              typography.bodyMedium,
              { color: colors.text.secondary, marginTop: vs(8) },
            ]}>
            A voice-first assistant for ideas, answers, and everyday
            conversations.
          </Text>

          <View style={{ marginTop: vs(20) }}>
            <SurfaceCard style={styles.brandCard}>
              <EyeLogo size={eyeWidth} state="idle" animated />
              <Text
                style={[
                  styles.tagline,
                  { color: colors.text.primary, marginTop: vs(14) },
                ]}>
                {'Voice when it’s easier. Text when it’s\nclearer.'}
              </Text>
            </SurfaceCard>
          </View>

          <View style={{ marginTop: vs(14) }}>
            <OptionRowCard
              icon={<LockIcon size={20} color={colors.accent.primary} />}
              title="Privacy and data"
              onPress={handlePrivacy}
              testID="about-privacy-btn"
            />
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <AppButton
            label="Back to settings"
            variant="secondary"
            onPress={handleBack}
            testID="about-back-settings-btn"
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
    minHeight: 48,
  },
  headerLogo: {
    marginLeft: 12,
  },
  headerTitle: {
    marginLeft: 10,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  brandCard: {
    alignItems: 'center',
    paddingVertical: 26,
  },
  tagline: {
    fontSize: 15,
    lineHeight: 22,
    fontWeight: '600',
    textAlign: 'center',
  },
  footer: {
    width: '100%',
  },
});
