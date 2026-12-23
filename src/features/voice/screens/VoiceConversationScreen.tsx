import React, { useEffect, useRef, useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import {
  AppButton,
  HeaderIconButton,
  VoiceControlButton,
} from '../../../components/buttons';
import {
  BackChevronIcon,
  CloseIcon,
  KeyboardIcon,
  MicOffIcon,
  MicrophoneIcon,
  ScreenBackground,
  StopSquareIcon,
  VoiceVisualizerOrb,
} from '../../../components/common';
import { ANIMATION_DURATION } from '../../../constants';
import { useResponsive } from '../../../hooks';
import { audioRecorderService } from '../../../services/audio';
import { useTheme } from '../../../theme';

export type ActiveVoiceMode = 'listening' | 'thinking' | 'speaking' | 'muted';

export interface VoiceConversationScreenProps {
  initialMode?: ActiveVoiceMode;
  /** Simulated delay (ms) before Thinking transitions to AI Speaking. */
  thinkingDurationMs?: number;
  onBack?: () => void;
  onClose?: () => void;
  onSwitchToText?: () => void;
  onEndSession?: () => void;
}

export function VoiceConversationScreen({
  initialMode,
  thinkingDurationMs = 1800,
  onBack,
  onClose,
  onSwitchToText,
  onEndSession,
}: VoiceConversationScreenProps): React.JSX.Element {
  const { colors, typography } = useTheme();
  const { insets, ms, vs } = useResponsive();
  const [hasStartedRecording, setHasStartedRecording] = useState(
    initialMode !== undefined,
  );
  const [voiceMode, setVoiceMode] = useState<ActiveVoiceMode>(
    initialMode ?? 'listening',
  );
  const previousActiveModeRef = useRef<Exclude<ActiveVoiceMode, 'muted'>>(
    initialMode === 'muted' || !initialMode ? 'listening' : initialMode,
  );

  const contentOpacity = useSharedValue(0);

  useEffect(() => {
    contentOpacity.value = withTiming(1, {
      duration: ANIMATION_DURATION.normal,
      easing: Easing.out(Easing.cubic),
    });
  }, [contentOpacity]);

  useEffect(() => {
    if (voiceMode !== 'thinking' || thinkingDurationMs <= 0) {
      return;
    }
    const timer = setTimeout(() => {
      setVoiceMode('speaking');
    }, thinkingDurationMs);
    return () => clearTimeout(timer);
  }, [thinkingDurationMs, voiceMode]);

  useEffect(() => {
    return () => {
      if (audioRecorderService.isRecording()) {
        audioRecorderService.stopRecording().catch(() => {});
      }
    };
  }, []);

  const contentAnimatedStyle = useAnimatedStyle(() => ({
    opacity: contentOpacity.value,
  }));

  const headerButtonSize = ms(42, 0.35);
  const orbSize = ms(272, 0.72);
  const isThinking = voiceMode === 'thinking';
  const isSpeaking = voiceMode === 'speaking';
  const isMuted = voiceMode === 'muted';

  const stopActiveRecording = async () => {
    if (audioRecorderService.isRecording()) {
      await audioRecorderService.stopRecording();
    }
  };

  const handleBack = async () => {
    await stopActiveRecording();
    if (onBack) {
      onBack();
    }
  };

  const handleClose = async () => {
    await stopActiveRecording();
    if (onClose) {
      onClose();
      return;
    }
    if (onBack) {
      onBack();
    }
  };

  const beginRecordingSession = async (): Promise<boolean> => {
    try {
      await audioRecorderService.startRecording();
    } catch {
      // Allow UI recording state to start even if native mic is not linked/permitted yet.
    }
    return true;
  };

  const handleUnmute = async () => {
    const targetMode = previousActiveModeRef.current;
    if (targetMode === 'listening') {
      const started = await beginRecordingSession();
      if (!started) {
        return;
      }
    }
    setVoiceMode(targetMode);
  };

  const handleStartRecording = async () => {
    const started = await beginRecordingSession();
    if (!started) {
      return;
    }
    setHasStartedRecording(true);
    setVoiceMode('listening');
  };

  const handlePrimaryAction = async () => {
    if (!hasStartedRecording) {
      await handleStartRecording();
      return;
    }
    if (voiceMode === 'listening') {
      await stopActiveRecording();
      setVoiceMode('thinking');
      return;
    }
    if (voiceMode === 'muted') {
      await handleUnmute();
      return;
    }
    const started = await beginRecordingSession();
    if (started) {
      setVoiceMode('listening');
    }
  };

  const handleToggleMute = async () => {
    if (isMuted) {
      await handleUnmute();
      return;
    }
    await stopActiveRecording();
    previousActiveModeRef.current =
      voiceMode === 'thinking' ? 'listening' : voiceMode;
    setVoiceMode('muted');
  };

  const handleSwitchToText = async () => {
    await stopActiveRecording();
    if (onSwitchToText) {
      onSwitchToText();
      return;
    }
    Alert.alert('Deep Vision AI', 'Text chat will connect in the next step.');
  };

  const handleEndSession = async () => {
    await stopActiveRecording();
    if (onEndSession) {
      onEndSession();
      return;
    }
    if (onClose) {
      onClose();
      return;
    }
    if (onBack) {
      onBack();
    }
  };

  const eyebrowText = !hasStartedRecording
    ? 'MICROPHONE READY'
    : isThinking
      ? 'WORKING ON IT'
      : isSpeaking
        ? 'AI IS SPEAKING'
        : isMuted
          ? 'MICROPHONE MUTED'
          : 'RECORDING';

  const headlineText = !hasStartedRecording
    ? 'Ready to record'
    : isThinking
      ? 'Thinking...'
      : isSpeaking
        ? 'Saturday in Alfama'
        : isMuted
          ? 'You’re on mute'
          : 'Listening...';

  const subtitleText = !hasStartedRecording
    ? 'Tap Start Recording to begin speaking.'
    : isThinking
      ? 'Putting together a weekend you can take at your own pace.'
      : isSpeaking
        ? 'Start with a slow walk through the old town, then find a café with a view.'
        : isMuted
          ? 'Unmute to keep talking, or switch to text to continue.'
          : 'Go ahead. I’m listening.';

  const primaryLabel = isThinking
    ? 'Back to listening'
    : isSpeaking
      ? 'Interrupt and speak'
      : isMuted
        ? 'Unmute microphone'
        : 'Stop recording';

  const primaryTestID = isThinking
    ? 'voice-back-to-listening-btn'
    : isSpeaking
      ? 'voice-interrupt-btn'
      : isMuted
        ? 'voice-unmute-primary-btn'
        : 'voice-done-speaking-btn';

  const orbVariant = isThinking
    ? 'thinking'
    : isMuted
      ? 'muted'
      : isSpeaking
        ? 'speaking'
        : 'listening';

  return (
    <ScreenBackground
      glowCenterY={0.4}
      glowColor={
        isThinking
          ? colors.accent.thinkingGlow
          : isMuted
            ? colors.orb.mutedAmbient
            : undefined
      }
      glowOpacity={isThinking ? 0.24 : isMuted ? 0.16 : 0.22}>
      <Animated.View
        style={[
          styles.safeContainer,
          {
            paddingTop: Math.max(insets.top, 12) + vs(4),
            paddingBottom: Math.max(insets.bottom, 14) + vs(10),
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
            testID="voice-back-btn"
          />

          <Text
            style={[
              typography.headerTitle,
              styles.headerTitle,
              { color: colors.text.primary },
            ]}>
            Voice conversation
          </Text>

          <HeaderIconButton
            icon={
              <CloseIcon size={ms(19, 0.3)} color={colors.accent.primary} />
            }
            size={headerButtonSize}
            onPress={handleClose}
            accessibilityLabel="Close voice conversation"
            testID="voice-close-btn"
          />
        </View>

        {/* Upper spacer */}
        <View style={styles.topSpacer} />

        {/* Center Orb & Status */}
        <View style={styles.heroBlock}>
          <Text style={[typography.eyebrow, { color: colors.text.accent }]}>
            {eyebrowText}
          </Text>

          <View style={{ marginTop: vs(24) }}>
            <VoiceVisualizerOrb
              size={orbSize}
              variant={hasStartedRecording ? orbVariant : 'default'}
              animated={!isMuted}
              activityLevel={
                isMuted ? 'muted' : hasStartedRecording ? 'active' : 'subtle'
              }
            />
          </View>

          <Text
            style={[
              isSpeaking || isMuted
                ? typography.screenTitle
                : typography.heroTitle,
              styles.headline,
              {
                color: colors.text.heading,
                marginTop: vs(26),
              },
            ]}>
            {headlineText}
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
            {subtitleText}
          </Text>
        </View>

        {/* Lower spacer */}
        <View style={styles.bottomSpacer} />

        {/* Bottom Action & Circular Controls */}
        <View style={styles.footer}>
          {!hasStartedRecording ? (
            <View style={styles.startRecordingRow}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Start Recording"
                onPress={handleStartRecording}
                style={[
                  styles.startRecordingBtn,
                  { backgroundColor: colors.tokens.primaryBg },
                ]}
                testID="voice-start-recording-btn">
                <Text
                  style={[
                    styles.startRecordingText,
                    { color: colors.tokens.primaryText },
                  ]}>
                  Start Recording
                </Text>
              </Pressable>
            </View>
          ) : (
            <AppButton
              label={primaryLabel}
              variant={isThinking ? 'secondary' : 'primary'}
              onPress={handlePrimaryAction}
              testID={primaryTestID}
            />
          )}

          <View style={[styles.controlsRow, { marginTop: vs(20) }]}>
            <VoiceControlButton
              icon={
                isMuted ? (
                  <MicrophoneIcon
                    size={ms(21, 0.3)}
                    color={colors.accent.primary}
                  />
                ) : (
                  <MicOffIcon
                    size={ms(21, 0.3)}
                    color={colors.accent.primary}
                  />
                )
              }
              label={isMuted ? 'Unmute' : 'Mute'}
              onPress={handleToggleMute}
              testID="voice-mute-btn"
            />

            <VoiceControlButton
              icon={
                <KeyboardIcon
                  size={ms(21, 0.3)}
                  color={colors.accent.primary}
                />
              }
              label="Text"
              onPress={handleSwitchToText}
              testID="voice-text-btn"
            />

            <VoiceControlButton
              icon={
                <StopSquareIcon
                  size={ms(18, 0.3)}
                  color={colors.text.danger}
                />
              }
              label="End"
              variant="danger"
              onPress={handleEndSession}
              testID="voice-end-btn"
            />
          </View>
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
  topSpacer: {
    flex: 0.72,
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
    flex: 0.95,
  },
  footer: {
    width: '100%',
  },
  startRecordingRow: {
    alignItems: 'center',
  },
  startRecordingBtn: {
    paddingHorizontal: 22,
    paddingVertical: 10,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  startRecordingText: {
    fontSize: 14,
    lineHeight: 18,
    fontWeight: '600',
  },
  controlsRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-around',
    paddingHorizontal: 10,
  },
});
