import React, { useEffect, useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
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
  DictationWaveformCard,
  EyeLogo,
  ScreenBackground,
} from '../../../components/common';
import { ANIMATION_DURATION } from '../../../constants';
import { useResponsive } from '../../../hooks';
import { useTheme } from '../../../theme';

export type DictationMode = 'recording' | 'converting';

const SIMULATED_DICTATION_TEXT = 'Help me plan a relaxed weekend in Lisbon.';

export interface VoiceDictationScreenProps {
  initialMode?: DictationMode;
  /** Simulated delay (ms) before transcription completes. */
  convertingDurationMs?: number;
  onBack?: () => void;
  onClose?: () => void;
  onConversionComplete?: (transcript: string) => void;
}

export function VoiceDictationScreen({
  initialMode = 'recording',
  convertingDurationMs = 1500,
  onBack,
  onClose,
  onConversionComplete,
}: VoiceDictationScreenProps): React.JSX.Element {
  const { colors, typography } = useTheme();
  const { insets, ms, vs } = useResponsive();
  const [mode, setMode] = useState<DictationMode>(initialMode);

  const contentOpacity = useSharedValue(0);

  useEffect(() => {
    contentOpacity.value = withTiming(1, {
      duration: ANIMATION_DURATION.normal,
      easing: Easing.out(Easing.cubic),
    });
  }, [contentOpacity]);

  useEffect(() => {
    if (mode !== 'converting' || convertingDurationMs <= 0) {
      return;
    }
    const timer = setTimeout(() => {
      if (onConversionComplete) {
        onConversionComplete(SIMULATED_DICTATION_TEXT);
        return;
      }
      Alert.alert(
        'Deep Vision AI',
        `Dictated draft ready (Screen 18): "${SIMULATED_DICTATION_TEXT}"`,
      );
    }, convertingDurationMs);
    return () => clearTimeout(timer);
  }, [convertingDurationMs, mode, onConversionComplete]);

  const contentAnimatedStyle = useAnimatedStyle(() => ({
    opacity: contentOpacity.value,
  }));

  const headerButtonSize = ms(42, 0.35);
  const isConverting = mode === 'converting';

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

  const handleUseRecording = () => {
    setMode('converting');
  };

  return (
    <ScreenBackground glowCenterY={0.4} glowOpacity={0.14}>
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
              testID="dictation-back-btn"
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
              Voice dictation
            </Text>
          </View>

          <HeaderIconButton
            icon={
              <CloseIcon size={ms(19, 0.3)} color={colors.accent.primary} />
            }
            size={headerButtonSize}
            onPress={handleClose}
            accessibilityLabel="Close voice dictation"
            testID="dictation-close-btn"
          />
        </View>

        <View style={styles.topSpacer} />

        {/* Centered Hero */}
        <View style={styles.heroBlock}>
          <Text style={[typography.eyebrow, { color: colors.text.accent }]}>
            {isConverting ? 'VOICE TO TEXT' : 'RECORDING'}
          </Text>

          <View style={{ marginTop: vs(18) }}>
            <DictationWaveformCard
              variant={isConverting ? 'converting' : 'recording'}
              animated
            />
          </View>

          <Text
            style={[
              typography.screenTitle,
              styles.headline,
              {
                color: colors.text.heading,
                marginTop: vs(22),
              },
            ]}>
            {isConverting ? 'Converting to text...' : 'Speak your message'}
          </Text>

          <Text
            style={[
              typography.bodyMedium,
              styles.subtitle,
              {
                color: colors.text.secondary,
                marginTop: vs(10),
              },
            ]}>
            {isConverting
              ? 'Your draft will appear in the composer.'
              : 'We’ll turn your words into a draft you can edit.'}
          </Text>
        </View>

        <View style={styles.bottomSpacer} />

        {/* Bottom Action Stack */}
        <View style={[styles.actionsContainer, { rowGap: vs(12) }]}>
          {!isConverting ? (
            <AppButton
              label="Use recording"
              variant="primary"
              onPress={handleUseRecording}
              testID="dictation-use-recording-btn"
            />
          ) : null}
          <AppButton
            label="Cancel"
            variant="secondary"
            onPress={handleClose}
            testID="dictation-cancel-btn"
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
  topSpacer: {
    flex: 0.92,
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
    flex: 1.08,
  },
  actionsContainer: {
    width: '100%',
  },
});
