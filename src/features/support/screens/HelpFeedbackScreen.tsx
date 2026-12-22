import React, { useEffect, useState } from 'react';
import {
  Alert,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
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
  InfoCircleIcon,
  ScreenBackground,
} from '../../../components/common';
import { ANIMATION_DURATION } from '../../../constants';
import { useResponsive } from '../../../hooks';
import { useTheme } from '../../../theme';

export interface HelpFeedbackScreenProps {
  initialFeedback?: string;
  onBack?: () => void;
  onReportProblem?: () => void;
  onSendFeedback?: (feedback: string) => void;
}

export function HelpFeedbackScreen({
  initialFeedback = 'I’d like an easier way to return to a previous voice conversation.',
  onBack,
  onReportProblem,
  onSendFeedback,
}: HelpFeedbackScreenProps): React.JSX.Element {
  const { colors, typography } = useTheme();
  const { insets, ms, vs } = useResponsive();
  const [feedback, setFeedback] = useState(initialFeedback);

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
  const trimmed = feedback.trim();

  const handleBack = () => {
    Keyboard.dismiss();
    if (onBack) {
      onBack();
    }
  };

  const handleReportProblem = () => {
    Keyboard.dismiss();
    if (onReportProblem) {
      onReportProblem();
      return;
    }
    Alert.alert('Deep Vision AI', 'Report a problem will open here.');
  };

  const handleSend = () => {
    if (!trimmed) {
      return;
    }
    Keyboard.dismiss();
    if (onSendFeedback) {
      onSendFeedback(trimmed);
      return;
    }
    Alert.alert('Thank you', 'Your feedback has been submitted.', [
      { text: 'OK', onPress: handleBack },
    ]);
  };

  return (
    <ScreenBackground glowCenterY={0.35} glowOpacity={0.14}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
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
              testID="feedback-back-btn"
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
              Help and feedback
            </Text>
          </View>

          <ScrollView
            style={styles.scroll}
            contentContainerStyle={[
              styles.scrollContent,
              { paddingTop: vs(22), paddingBottom: vs(16) },
            ]}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}>
            <Text style={[typography.eyebrow, { color: colors.text.accent }]}>
              SUPPORT
            </Text>

            <Text
              style={[
                typography.brandTitle,
                { color: colors.text.heading, marginTop: vs(8) },
              ]}>
              How can we help?
            </Text>

            <Text
              style={[
                typography.bodyMedium,
                { color: colors.text.secondary, marginTop: vs(8) },
              ]}>
              Send feedback or report a problem with the app.
            </Text>

            <View style={{ marginTop: vs(20) }}>
              <SurfaceCard style={{ borderColor: colors.tokens.cardBorderAlt }}>
                <Text
                  style={[styles.cardEyebrow, { color: colors.text.accent }]}>
                  FEEDBACK
                </Text>
                <TextInput
                  value={feedback}
                  onChangeText={setFeedback}
                  placeholder="Share your feedback..."
                  placeholderTextColor={colors.text.muted}
                  multiline
                  returnKeyType="done"
                  submitBehavior="blurAndSubmit"
                  onSubmitEditing={() => Keyboard.dismiss()}
                  style={[styles.feedbackInput, { color: colors.text.primary }]}
                  testID="feedback-input"
                />
              </SurfaceCard>
            </View>

            <View style={{ marginTop: vs(14) }}>
              <OptionRowCard
                icon={
                  <InfoCircleIcon size={20} color={colors.accent.primary} />
                }
                title="Report a problem"
                onPress={handleReportProblem}
                testID="feedback-report-problem-btn"
              />
            </View>
          </ScrollView>

          <View style={styles.footer}>
            <AppButton
              label="Send feedback"
              variant="primary"
              disabled={!trimmed}
              onPress={handleSend}
              testID="feedback-send-btn"
            />
          </View>
        </Animated.View>
      </KeyboardAvoidingView>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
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
  cardEyebrow: {
    fontSize: 11,
    lineHeight: 15,
    fontWeight: '600',
    letterSpacing: 1.8,
  },
  feedbackInput: {
    marginTop: 8,
    fontSize: 15,
    lineHeight: 22,
    fontWeight: '400',
    minHeight: 56,
    paddingVertical: 0,
    textAlignVertical: 'top',
  },
  footer: {
    width: '100%',
  },
});
