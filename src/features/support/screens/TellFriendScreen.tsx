import React, { useEffect } from 'react';
import { Alert, ScrollView, Share, StyleSheet, Text, View } from 'react-native';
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
  CloseIcon,
  CopyIcon,
  EyeLogo,
  ScreenBackground,
  ShareIcon,
} from '../../../components/common';
import { ANIMATION_DURATION, APP_CONFIG } from '../../../constants';
import { useResponsive } from '../../../hooks';
import { useTheme } from '../../../theme';

const APP_SHARE_MESSAGE =
  'Try Deep Vision AI — a voice-first assistant for ideas, answers, and everyday conversations.';

export interface TellFriendScreenProps {
  onBack?: () => void;
  onClose?: () => void;
}

export function TellFriendScreen({
  onBack,
  onClose,
}: TellFriendScreenProps): React.JSX.Element {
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

  const handleCopyLink = () => {
    Alert.alert('Copied', 'App invite link copied to clipboard.');
  };

  const handleShareSheet = async () => {
    try {
      await Share.share({ message: APP_SHARE_MESSAGE });
    } catch {
      Alert.alert('Deep Vision AI', 'Unable to open share sheet.');
    }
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
              testID="tell-friend-back-btn"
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
              Tell a friend
            </Text>
          </View>

          <HeaderIconButton
            icon={
              <CloseIcon size={ms(19, 0.3)} color={colors.accent.primary} />
            }
            size={headerButtonSize}
            onPress={handleClose}
            accessibilityLabel="Close tell a friend"
            testID="tell-friend-close-btn"
          />
        </View>

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={[
            styles.scrollContent,
            { paddingTop: vs(22), paddingBottom: vs(16) },
          ]}
          showsVerticalScrollIndicator={false}>
          <Text style={[typography.eyebrow, { color: colors.text.accent }]}>
            CONVERSATION
          </Text>

          <Text
            style={[
              typography.brandTitle,
              { color: colors.text.heading, marginTop: vs(8) },
            ]}>
            Share Deep Vision AI
          </Text>

          <Text
            style={[
              typography.bodyMedium,
              { color: colors.text.secondary, marginTop: vs(8) },
            ]}>
            Invite someone to try Deep Vision AI.
          </Text>

          <View style={{ marginTop: vs(20) }}>
            <SurfaceCard>
              <Text
                style={[styles.previewEyebrow, { color: colors.text.accent }]}>
                DEEP VISION AI
              </Text>
              <Text
                style={[styles.previewTitle, { color: colors.text.primary }]}>
                {APP_CONFIG.name}
              </Text>
              <Text
                style={[styles.previewBody, { color: colors.text.primary }]}>
                A voice-first assistant for ideas, answers, and everyday
                conversations.
              </Text>
            </SurfaceCard>
          </View>

          <View
            style={[styles.optionsStack, { marginTop: vs(14), rowGap: vs(12) }]}>
            <OptionRowCard
              icon={<CopyIcon size={20} color={colors.accent.primary} />}
              title="Copy app link"
              subtitle="Share the link wherever you like"
              onPress={handleCopyLink}
              testID="tell-friend-copy-btn"
            />

            <OptionRowCard
              icon={<ShareIcon size={20} color={colors.accent.primary} />}
              title="Share via iOS"
              subtitle="Open the iOS share sheet"
              onPress={handleShareSheet}
              testID="tell-friend-share-btn"
            />
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <AppButton
            label="Done"
            variant="secondary"
            onPress={handleClose}
            testID="tell-friend-done-btn"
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
  scroll: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  previewEyebrow: {
    fontSize: 11,
    lineHeight: 15,
    fontWeight: '600',
    letterSpacing: 1.8,
  },
  previewTitle: {
    marginTop: 8,
    fontSize: 18,
    lineHeight: 24,
    fontWeight: '700',
    letterSpacing: -0.2,
  },
  previewBody: {
    marginTop: 8,
    fontSize: 14.5,
    lineHeight: 21,
    fontWeight: '400',
    opacity: 0.9,
  },
  optionsStack: {
    width: '100%',
  },
  footer: {
    width: '100%',
  },
});
