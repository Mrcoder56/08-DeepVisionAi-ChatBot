import React, { useEffect } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { AppButton, HeaderIconButton } from '../../../components/buttons';
import { SurfaceCard } from '../../../components/cards';
import {
  BackChevronIcon,
  MenuIcon,
  ScreenBackground,
} from '../../../components/common';
import { ANIMATION_DURATION } from '../../../constants';
import { useResponsive } from '../../../hooks';
import { useTheme } from '../../../theme';

export interface VoiceRecapScreenProps {
  userPrompt?: string;
  assistantSummary?: string;
  onBack?: () => void;
  onOpenMenu?: () => void;
  onContinueInText?: () => void;
  onNewVoiceConversation?: () => void;
}

const DEFAULT_USER_PROMPT = 'Help me plan a relaxed weekend in Lisbon.';
const DEFAULT_ASSISTANT_SUMMARY =
  'Start Saturday in Alfama, pause for coffee at a miradouro, and keep Sunday open for Belém and a walk along the river.';

export function VoiceRecapScreen({
  userPrompt = DEFAULT_USER_PROMPT,
  assistantSummary = DEFAULT_ASSISTANT_SUMMARY,
  onBack,
  onOpenMenu,
  onContinueInText,
  onNewVoiceConversation,
}: VoiceRecapScreenProps): React.JSX.Element {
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

  const handleContinueInText = () => {
    if (onContinueInText) {
      onContinueInText();
      return;
    }
    Alert.alert('Deep Vision AI', 'Text chat will connect in the next step.');
  };

  const handleNewVoiceConversation = () => {
    if (onNewVoiceConversation) {
      onNewVoiceConversation();
      return;
    }
    Alert.alert('Deep Vision AI', 'Starting a new voice conversation.');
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
            testID="recap-back-btn"
          />

          <Text
            style={[
              typography.headerTitle,
              styles.headerTitle,
              { color: colors.text.primary },
            ]}>
            Voice recap
          </Text>

          <HeaderIconButton
            icon={
              <MenuIcon size={ms(19, 0.3)} color={colors.accent.primary} />
            }
            size={headerButtonSize}
            onPress={handleOpenMenu}
            accessibilityLabel="Open conversation history"
            testID="recap-menu-btn"
          />
        </View>

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={[
            styles.scrollContent,
            { paddingTop: vs(22), paddingBottom: vs(16) },
          ]}
          showsVerticalScrollIndicator={false}>
          {/* Section Title Block */}
          <Text style={[typography.eyebrow, { color: colors.text.accent }]}>
            SESSION ENDED
          </Text>

          <Text
            style={[
              typography.brandTitle,
              {
                color: colors.text.primary,
                marginTop: vs(8),
              },
            ]}>
            Voice recap
          </Text>

          <Text
            style={[
              typography.bodyMedium,
              {
                color: colors.text.secondary,
                marginTop: vs(8),
              },
            ]}>
            See what you asked and pick up where you left off.
          </Text>

          {/* Recap Cards */}
          <View style={[styles.cardsStack, { marginTop: vs(22), rowGap: vs(14) }]}>
            <SurfaceCard>
              <Text
                style={[
                  typography.eyebrow,
                  styles.cardEyebrow,
                  { color: colors.text.accent },
                ]}>
                YOU
              </Text>
              <Text
                style={[
                  styles.userPromptText,
                  { color: colors.text.primary },
                ]}>
                {userPrompt}
              </Text>
            </SurfaceCard>

            <SurfaceCard>
              <Text
                style={[
                  typography.eyebrow,
                  styles.cardEyebrow,
                  { color: colors.text.accent },
                ]}>
                DEEP VISION AI
              </Text>
              <Text style={[styles.assistantText, { color: colors.text.primary }]}>
                {assistantSummary}
              </Text>
            </SurfaceCard>
          </View>
        </ScrollView>

        {/* Bottom Action Stack */}
        <View style={[styles.actionsContainer, { rowGap: vs(12) }]}>
          <AppButton
            label="Continue in text"
            variant="primary"
            onPress={handleContinueInText}
            testID="recap-continue-text-btn"
          />
          <AppButton
            label="New voice conversation"
            variant="secondary"
            onPress={handleNewVoiceConversation}
            testID="recap-new-voice-btn"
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
  scroll: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  cardsStack: {
    width: '100%',
  },
  cardEyebrow: {
    fontSize: 11,
    letterSpacing: 1.8,
  },
  userPromptText: {
    marginTop: 8,
    fontSize: 15.5,
    lineHeight: 22,
    fontWeight: '500',
  },
  assistantText: {
    marginTop: 8,
    fontSize: 15,
    lineHeight: 22,
    fontWeight: '400',
    opacity: 0.9,
  },
  actionsContainer: {
    width: '100%',
  },
});
