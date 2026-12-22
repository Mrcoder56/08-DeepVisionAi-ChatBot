import React, { useEffect } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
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
  ScreenBackground,
  TrashIcon,
} from '../../../components/common';
import { ANIMATION_DURATION } from '../../../constants';
import { useResponsive } from '../../../hooks';
import { useTheme } from '../../../theme';

export interface PrivacyDataScreenProps {
  onBack?: () => void;
  onDeleteAllChats?: () => void;
  onDeleteAccount?: () => void;
  onBackToSettings?: () => void;
}

export function PrivacyDataScreen({
  onBack,
  onDeleteAllChats,
  onDeleteAccount,
  onBackToSettings,
}: PrivacyDataScreenProps): React.JSX.Element {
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

  const handleBackToSettings = () => {
    if (onBackToSettings) {
      onBackToSettings();
      return;
    }
    handleBack();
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
            testID="privacy-back-btn"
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
            Privacy and data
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
            PRIVACY
          </Text>

          <Text
            style={[
              typography.brandTitle,
              { color: colors.text.heading, marginTop: vs(8) },
            ]}>
            Your data
          </Text>

          <Text
            style={[
              typography.bodyMedium,
              { color: colors.text.secondary, marginTop: vs(8) },
            ]}>
            Manage the information associated with your chats.
          </Text>

          <View style={{ marginTop: vs(20) }}>
            <SurfaceCard>
              <Text style={[styles.cardTitle, { color: colors.text.primary }]}>
                Chat history
              </Text>
              <Text
                style={[styles.cardBody, { color: colors.text.secondary }]}>
                Sign in to save chats. If you use the app as a guest, chats
                aren’t saved when you exit.
              </Text>
            </SurfaceCard>
          </View>

          <View
            style={[styles.dangerStack, { marginTop: vs(14), rowGap: vs(12) }]}>
            <OptionRowCard
              icon={<TrashIcon size={20} color={colors.text.danger} />}
              title="Delete all chats"
              variant="danger"
              onPress={() => {
                if (onDeleteAllChats) {
                  onDeleteAllChats();
                }
              }}
              testID="privacy-delete-chats-btn"
            />

            <OptionRowCard
              icon={<TrashIcon size={20} color={colors.text.danger} />}
              title="Delete account"
              variant="danger"
              onPress={() => {
                if (onDeleteAccount) {
                  onDeleteAccount();
                }
              }}
              testID="privacy-delete-account-btn"
            />
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <AppButton
            label="Back to settings"
            variant="secondary"
            onPress={handleBackToSettings}
            testID="privacy-back-settings-btn"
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
  cardTitle: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '700',
  },
  cardBody: {
    marginTop: 8,
    fontSize: 14.5,
    lineHeight: 21,
    fontWeight: '400',
  },
  dangerStack: {
    width: '100%',
  },
  footer: {
    width: '100%',
  },
});
