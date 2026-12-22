import React, { useEffect } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { AppButton, HeaderIconButton } from '../../../components/buttons';
import { OptionRowCard } from '../../../components/cards';
import {
  BackChevronIcon,
  CloseIcon,
  EyeLogo,
  FlagIcon,
  ScreenBackground,
} from '../../../components/common';
import { ANIMATION_DURATION } from '../../../constants';
import { useResponsive } from '../../../hooks';
import { useTheme } from '../../../theme';

export interface ReportReason {
  id: string;
  title: string;
  subtitle: string;
}

export const REPORT_REASONS: readonly ReportReason[] = [
  {
    id: 'incorrect',
    title: 'Incorrect or misleading',
    subtitle: 'Factually wrong or potentially deceptive',
  },
  {
    id: 'safety',
    title: 'Safety concern',
    subtitle: 'Harmful or inappropriate content',
  },
  {
    id: 'technical',
    title: 'Technical issue',
    subtitle: 'Broken, incomplete, or unreadable response',
  },
  {
    id: 'other',
    title: 'Something else',
    subtitle: 'A different reason',
  },
] as const;

export interface ReportResponseScreenProps {
  onBack?: () => void;
  onClose?: () => void;
  onSelectReason?: (reason: ReportReason) => void;
}

export function ReportResponseScreen({
  onBack,
  onClose,
  onSelectReason,
}: ReportResponseScreenProps): React.JSX.Element {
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

  const handleClose = () => {
    if (onClose) {
      onClose();
      return;
    }
    if (onBack) {
      onBack();
    }
  };

  const handleSelectReason = (reason: ReportReason) => {
    if (onSelectReason) {
      onSelectReason(reason);
      return;
    }
    Alert.alert(
      'Feedback submitted',
      `Thank you for reporting "${reason.title}".`,
      [{ text: 'OK', onPress: handleClose }],
    );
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
              testID="report-back-btn"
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
              Report response
            </Text>
          </View>

          <HeaderIconButton
            icon={
              <CloseIcon size={ms(19, 0.3)} color={colors.accent.primary} />
            }
            size={headerButtonSize}
            onPress={handleClose}
            accessibilityLabel="Close report response"
            testID="report-close-btn"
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
            FEEDBACK
          </Text>

          <Text
            style={[
              typography.brandTitle,
              { color: colors.text.heading, marginTop: vs(8) },
            ]}>
            {'Why are you\nreporting this?'}
          </Text>

          <Text
            style={[
              typography.bodyMedium,
              { color: colors.text.secondary, marginTop: vs(8) },
            ]}>
            Choose the reason that best fits the response.
          </Text>

          <View
            style={[styles.reasonsStack, { marginTop: vs(22), rowGap: vs(12) }]}>
            {REPORT_REASONS.map(reason => (
              <OptionRowCard
                key={reason.id}
                icon={<FlagIcon size={20} color={colors.accent.primary} />}
                title={reason.title}
                subtitle={reason.subtitle}
                onPress={() => handleSelectReason(reason)}
                testID={`report-reason-${reason.id}`}
              />
            ))}
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <AppButton
            label="Cancel"
            variant="secondary"
            onPress={handleClose}
            testID="report-cancel-btn"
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
  reasonsStack: {
    width: '100%',
  },
  footer: {
    width: '100%',
  },
});
