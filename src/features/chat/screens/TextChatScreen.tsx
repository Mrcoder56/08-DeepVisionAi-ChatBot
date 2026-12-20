import React, { useEffect, useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { HeaderIconButton } from '../../../components/buttons';
import { SurfaceCard } from '../../../components/cards';
import {
  BackChevronIcon,
  ChevronDownIcon,
  EyeLogo,
  MenuIcon,
  ScreenBackground,
  WaveformIcon,
} from '../../../components/common';
import { ChatComposer } from '../../../components/inputs';
import { ANIMATION_DURATION } from '../../../constants';
import { useResponsive } from '../../../hooks';
import { useTheme } from '../../../theme';

const SUGGESTION_PROMPT = 'Build a React Native bottom sheet';

export interface TextChatScreenProps {
  selectedModel?: string;
  onBack?: () => void;
  onOpenMenu?: () => void;
  onOpenModelSelector?: () => void;
  onSwitchToVoice?: () => void;
  onOpenAttachments?: () => void;
  onOpenDictation?: () => void;
  onSendMessage?: (text: string) => void;
}

export function TextChatScreen({
  selectedModel = 'GPT-4o',
  onBack,
  onOpenMenu,
  onOpenModelSelector,
  onSwitchToVoice,
  onOpenAttachments,
  onOpenDictation,
  onSendMessage,
}: TextChatScreenProps): React.JSX.Element {
  const { colors, typography } = useTheme();
  const { insets, ms, vs } = useResponsive();
  const [draft, setDraft] = useState('');
  const [searchActive, setSearchActive] = useState(false);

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
  const eyeWidth = ms(88, 0.5);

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

  const handleOpenModelSelector = () => {
    if (onOpenModelSelector) {
      onOpenModelSelector();
      return;
    }
    Alert.alert('Deep Vision AI', 'AI model selector (Page 15) is coming next.');
  };

  const handleSwitchToVoice = () => {
    if (onSwitchToVoice) {
      onSwitchToVoice();
      return;
    }
    Alert.alert('Deep Vision AI', 'Switching to voice conversation.');
  };

  const handleOpenAttachments = () => {
    if (onOpenAttachments) {
      onOpenAttachments();
      return;
    }
    Alert.alert('Deep Vision AI', 'Attachments (Page 12) is coming next.');
  };

  const handleOpenDictation = () => {
    if (onOpenDictation) {
      onOpenDictation();
      return;
    }
    Alert.alert('Deep Vision AI', 'Voice dictation (Page 16) is coming next.');
  };

  const handleSend = () => {
    const trimmed = draft.trim();
    if (!trimmed) {
      return;
    }
    if (onSendMessage) {
      onSendMessage(trimmed);
      setDraft('');
      return;
    }
    Alert.alert(
      'Deep Vision AI',
      `Active conversation view (Page 14) will display your message: "${trimmed}"`,
    );
  };

  return (
    <ScreenBackground glowCenterY={0.4} glowOpacity={0.16}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <Animated.View
          style={[
            styles.safeContainer,
            {
              paddingTop: Math.max(insets.top, 12) + vs(4),
              paddingBottom: Math.max(insets.bottom, 12) + vs(8),
            },
            contentAnimatedStyle,
          ]}>
          {/* Top Header Bar */}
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
                testID="text-chat-back-btn"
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
                Text chat
              </Text>
            </View>

            <HeaderIconButton
              icon={
                <MenuIcon size={ms(19, 0.3)} color={colors.accent.primary} />
              }
              size={headerButtonSize}
              onPress={handleOpenMenu}
              accessibilityLabel="Open conversation history"
              testID="text-chat-menu-btn"
            />
          </View>

          {/* Model & Voice Mode Pill Row */}
          <View style={[styles.pillRow, { marginTop: vs(12) }]}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Select AI model"
              onPress={handleOpenModelSelector}
              style={[
                styles.modePill,
                {
                  backgroundColor: colors.surface.primary,
                  borderColor: colors.border.subtle,
                },
              ]}
              testID="text-chat-model-pill">
              <Text
                style={[styles.modePillText, { color: colors.text.primary }]}>
                {selectedModel}
              </Text>
              <ChevronDownIcon size={13} color={colors.text.primary} />
            </Pressable>

            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Switch to voice conversation"
              onPress={handleSwitchToVoice}
              style={[
                styles.modePill,
                {
                  backgroundColor: colors.surface.primary,
                  borderColor: colors.border.subtle,
                },
              ]}
              testID="text-chat-voice-pill">
              <WaveformIcon size={16} color={colors.accent.primary} />
              <Text
                style={[styles.modePillText, { color: colors.text.primary }]}>
                Voice
              </Text>
            </Pressable>
          </View>

          {/* Centered Empty Chat Hero */}
          <ScrollView
            style={styles.flex}
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}>
            <View style={styles.heroBlock}>
              <EyeLogo size={eyeWidth} state="idle" animated />

              <Text
                style={[
                  typography.eyebrow,
                  { color: colors.text.accent, marginTop: vs(14) },
                ]}>
                TEXT CHAT
              </Text>

              <Text
                style={[
                  typography.brandTitle,
                  styles.headline,
                  { color: colors.text.primary, marginTop: vs(10) },
                ]}>
                Pick up with text.
              </Text>

              <Text
                style={[
                  typography.bodyMedium,
                  styles.subtitle,
                  { color: colors.text.secondary, marginTop: vs(10) },
                ]}>
                Ask a question, search, or attach a file to give your chat more
                context.
              </Text>

              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Use suggested prompt"
                onPress={() => setDraft(SUGGESTION_PROMPT)}
                style={[styles.suggestionPressable, { marginTop: vs(22) }]}
                testID="text-chat-suggestion-card">
                <SurfaceCard>
                  <Text
                    style={[
                      styles.suggestionLabel,
                      { color: colors.text.accent },
                    ]}>
                    Try asking
                  </Text>
                  <Text
                    style={[
                      styles.suggestionPrompt,
                      { color: colors.text.primary },
                    ]}>
                    {SUGGESTION_PROMPT}
                  </Text>
                </SurfaceCard>
              </Pressable>
            </View>
          </ScrollView>

          {/* Bottom Composer */}
          <ChatComposer
            value={draft}
            onChangeText={setDraft}
            onSend={handleSend}
            onPressAttach={handleOpenAttachments}
            onPressSearch={() => setSearchActive(prev => !prev)}
            onPressMic={handleOpenDictation}
            searchActive={searchActive}
          />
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
  pillRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  modePill: {
    height: 34,
    paddingHorizontal: 14,
    borderRadius: 9999,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: 6,
  },
  modePillText: {
    fontSize: 13.5,
    lineHeight: 18,
    fontWeight: '600',
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingVertical: 16,
  },
  heroBlock: {
    alignItems: 'center',
    width: '100%',
  },
  headline: {
    textAlign: 'center',
  },
  subtitle: {
    textAlign: 'center',
    maxWidth: 320,
  },
  suggestionPressable: {
    width: '100%',
  },
  suggestionLabel: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '600',
  },
  suggestionPrompt: {
    marginTop: 8,
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '600',
  },
});
