import React, { useEffect, useRef, useState } from 'react';
import {
  Alert,
  Keyboard,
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
  CopyIcon,
  EyeLogo,
  FlagIcon,
  MenuIcon,
  ScreenBackground,
  ShareIcon,
  WaveformIcon,
} from '../../../components/common';
import {
  ChatComposer,
  type ChatAttachment,
} from '../../../components/inputs';
import { ANIMATION_DURATION } from '../../../constants';
import { useResponsive } from '../../../hooks';
import { useTheme } from '../../../theme';

const SUGGESTION_PROMPT = 'Build a React Native bottom sheet';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  senderLabel: string;
  title?: string;
  body: string;
  codeSnippet?: string;
  footerText?: string;
  showActions?: boolean;
}

export interface TextChatScreenProps {
  chatTitle?: string;
  selectedModel?: string;
  freeChatsLabel?: string;
  initialMessages?: ChatMessage[];
  incomingAttachment?: ChatAttachment | null;
  initialDraft?: string;
  isDictatedDraft?: boolean;
  onBack?: () => void;
  onOpenMenu?: () => void;
  onOpenModelSelector?: () => void;
  onPressFreeChats?: () => void;
  onSwitchToVoice?: () => void;
  onOpenAttachments?: () => void;
  onOpenDictation?: () => void;
  onShareResponse?: (message: ChatMessage) => void;
  onReportResponse?: (message: ChatMessage) => void;
  onSendMessage?: (text: string, attachment?: ChatAttachment | null) => void;
}

function createSimulatedReply(
  prompt: string,
  modelName: string,
): ChatMessage {
  const isBottomSheet = prompt.toLowerCase().includes('bottom sheet');
  if (isBottomSheet) {
    return {
      id: `assistant-${Date.now()}`,
      role: 'assistant',
      senderLabel: modelName,
      title: 'Build it as three layers',
      body: 'Use a gesture to move the sheet, a spring to settle at a snap point, and a scrim behind it for focus.',
      codeSnippet: 'const snapPoints = [0.32, 0.68];',
      footerText: 'Keep a visible close control and respect Reduce Motion.',
      showActions: true,
    };
  }

  return {
    id: `assistant-${Date.now()}`,
    role: 'assistant',
    senderLabel: modelName,
    title: 'Here is a structured approach',
    body: 'Start with a clear layout hierarchy, keep interactions predictable, and verify safe-area spacing across devices.',
    showActions: true,
  };
}

export function TextChatScreen({
  chatTitle,
  selectedModel = 'GPT-4o',
  freeChatsLabel,
  initialMessages = [],
  incomingAttachment = null,
  initialDraft = '',
  isDictatedDraft = false,
  onBack,
  onOpenMenu,
  onOpenModelSelector,
  onPressFreeChats,
  onSwitchToVoice,
  onOpenAttachments,
  onOpenDictation,
  onShareResponse,
  onReportResponse,
  onSendMessage,
}: TextChatScreenProps): React.JSX.Element {
  const { colors, typography } = useTheme();
  const { insets, ms, vs } = useResponsive();
  const [draft, setDraft] = useState(initialDraft);
  const [attachment, setAttachment] = useState<ChatAttachment | null>(
    incomingAttachment,
  );
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [dictatedReady, setDictatedReady] = useState(isDictatedDraft);
  const [searchActive, setSearchActive] = useState(false);
  const scrollRef = useRef<React.ComponentRef<typeof ScrollView>>(null);

  const contentOpacity = useSharedValue(0);

  useEffect(() => {
    if (incomingAttachment) {
      setAttachment(incomingAttachment);
    }
  }, [incomingAttachment]);

  useEffect(() => {
    if (initialDraft) {
      setDraft(initialDraft);
    }
  }, [initialDraft]);

  useEffect(() => {
    if (isDictatedDraft) {
      setDictatedReady(true);
    }
  }, [isDictatedDraft]);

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
  const hasMessages = messages.length > 0;
  const resolvedTitle =
    chatTitle ?? (hasMessages ? 'Bottom sheet chat' : 'Text chat');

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

  const handlePressFreeChats = () => {
    if (onPressFreeChats) {
      onPressFreeChats();
      return;
    }
    Alert.alert(
      'Deep Vision AI',
      'Daily allowance / subscription screen will connect soon.',
    );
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

  const handleCopyMessage = (message: ChatMessage) => {
    Alert.alert(
      'Copied',
      message.title
        ? `${message.title}\n${message.body}`
        : message.body,
    );
  };

  const handleShareMessage = (message: ChatMessage) => {
    if (onShareResponse) {
      onShareResponse(message);
      return;
    }
    Alert.alert('Deep Vision AI', 'Share response (Page 19) is coming next.');
  };

  const handleReportMessage = (message: ChatMessage) => {
    if (onReportResponse) {
      onReportResponse(message);
      return;
    }
    Alert.alert('Deep Vision AI', 'Report response (Page 20) is coming next.');
  };

  const handleSend = () => {
    const trimmed = draft.trim();
    if (!trimmed && !attachment) {
      return;
    }

    Keyboard.dismiss();

    const userText = trimmed || `Attached ${attachment?.name}`;
    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      senderLabel: 'YOU',
      body: userText,
    };
    const replyMessage = createSimulatedReply(userText, selectedModel);

    setMessages(prev => [...prev, userMessage, replyMessage]);
    setDraft('');
    setAttachment(null);
    setDictatedReady(false);

    if (onSendMessage) {
      onSendMessage(trimmed, attachment);
    }

    setTimeout(() => {
      scrollRef.current?.scrollToEnd({ animated: true });
    }, 80);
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
                numberOfLines={1}
                style={[
                  typography.headerTitle,
                  styles.headerTitle,
                  { color: colors.text.primary },
                ]}>
                {resolvedTitle}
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

          {/* Model, Allowance & Voice Mode Pill Row */}
          <View style={[styles.pillRow, { marginTop: vs(12) }]}>
            <View style={styles.pillLeftGroup}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Select AI model"
                onPress={handleOpenModelSelector}
                style={[
                  styles.modePill,
                  {
                    backgroundColor: colors.tokens.chipBg,
                    borderColor: colors.tokens.cardBorder,
                  },
                ]}
                testID="text-chat-model-pill">
                <Text
                  style={[styles.modePillText, { color: colors.text.primary }]}>
                  {selectedModel}
                </Text>
                <ChevronDownIcon size={13} color={colors.text.primary} />
              </Pressable>

              {freeChatsLabel ? (
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={freeChatsLabel}
                  onPress={handlePressFreeChats}
                  style={[
                    styles.modePill,
                    {
                      backgroundColor: colors.tokens.chipBg,
                      borderColor: colors.tokens.cardBorder,
                    },
                  ]}
                  testID="text-chat-free-chats-pill">
                  <Text
                    style={[
                      styles.modePillText,
                      { color: colors.text.primary },
                    ]}>
                    {freeChatsLabel}
                  </Text>
                </Pressable>
              ) : null}
            </View>

            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Switch to voice conversation"
              onPress={handleSwitchToVoice}
              style={[
                styles.modePill,
                {
                  backgroundColor: colors.tokens.chipBg,
                  borderColor: colors.tokens.cardBorder,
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

          {/* Conversation Feed OR Empty Hero */}
          <ScrollView
            ref={scrollRef}
            style={styles.flex}
            contentContainerStyle={
              hasMessages ? styles.messagesContent : styles.scrollContent
            }
            keyboardShouldPersistTaps="handled"
            keyboardDismissMode="on-drag"
            showsVerticalScrollIndicator={false}>
            {hasMessages ? (
              <View style={[styles.messagesList, { rowGap: vs(14) }]}>
                {messages.map(message => (
                  <SurfaceCard key={message.id}>
                    <Text
                      style={[
                        styles.senderEyebrow,
                        { color: colors.text.accent },
                      ]}>
                      {message.senderLabel}
                    </Text>

                    {message.title ? (
                      <Text
                        style={[
                          styles.replyTitle,
                          { color: colors.text.primary },
                        ]}>
                        {message.title}
                      </Text>
                    ) : null}

                    <Text
                      style={[
                        styles.messageBody,
                        message.role === 'assistant'
                          ? styles.assistantBody
                          : undefined,
                        { color: colors.text.primary },
                      ]}>
                      {message.body}
                    </Text>

                    {message.codeSnippet ? (
                      <View
                        style={[
                          styles.codeBlock,
                          {
                            backgroundColor: colors.tokens.codeBlockBg,
                            borderColor: colors.tokens.cardBorder,
                          },
                        ]}>
                        <Text
                          style={[
                            styles.codeText,
                            { color: colors.accent.primary },
                          ]}>
                          {message.codeSnippet}
                        </Text>
                      </View>
                    ) : null}

                    {message.footerText ? (
                      <Text
                        style={[
                          styles.footerBody,
                          { color: colors.text.primary },
                        ]}>
                        {message.footerText}
                      </Text>
                    ) : null}

                    {message.showActions ? (
                      <View style={styles.messageActionsRow}>
                        <Pressable
                          accessibilityRole="button"
                          accessibilityLabel="Copy response"
                          onPress={() => handleCopyMessage(message)}
                          style={[
                            styles.actionChip,
                            {
                              backgroundColor: colors.surface.iconBadge,
                              borderColor: colors.border.subtle,
                            },
                          ]}
                          testID={`msg-copy-${message.id}`}>
                          <CopyIcon size={17} color={colors.accent.primary} />
                        </Pressable>

                        <Pressable
                          accessibilityRole="button"
                          accessibilityLabel="Share response"
                          onPress={() => handleShareMessage(message)}
                          style={[
                            styles.actionChip,
                            {
                              backgroundColor: colors.surface.iconBadge,
                              borderColor: colors.border.subtle,
                            },
                          ]}
                          testID={`msg-share-${message.id}`}>
                          <ShareIcon size={17} color={colors.accent.primary} />
                        </Pressable>

                        <Pressable
                          accessibilityRole="button"
                          accessibilityLabel="Report response"
                          onPress={() => handleReportMessage(message)}
                          style={[
                            styles.actionChip,
                            {
                              backgroundColor: colors.surface.iconBadge,
                              borderColor: colors.border.subtle,
                            },
                          ]}
                          testID={`msg-flag-${message.id}`}>
                          <FlagIcon size={17} color={colors.accent.primary} />
                        </Pressable>
                      </View>
                    ) : null}
                  </SurfaceCard>
                ))}
              </View>
            ) : (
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
                    { color: colors.text.heading, marginTop: vs(10) },
                  ]}>
                  {dictatedReady && !attachment
                    ? 'Your words, ready.'
                    : 'Pick up with text.'}
                </Text>

                <Text
                  style={[
                    typography.bodyMedium,
                    styles.subtitle,
                    { color: colors.text.secondary, marginTop: vs(10) },
                  ]}>
                  {attachment
                    ? 'Your file is attached. Add a question to send it.'
                    : dictatedReady
                      ? 'Review your dictated message before sending.'
                      : 'Ask a question, search, or attach a file to give your chat more context.'}
                </Text>

                {!attachment && !dictatedReady ? (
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
                ) : null}
              </View>
            )}
          </ScrollView>

          {/* Bottom Composer */}
          <ChatComposer
            value={draft}
            onChangeText={setDraft}
            onSend={handleSend}
            onPressAttach={handleOpenAttachments}
            onPressSearch={() => setSearchActive(prev => !prev)}
            onPressMic={handleOpenDictation}
            attachment={attachment}
            onRemoveAttachment={() => setAttachment(null)}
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
    flex: 1,
    marginRight: 10,
  },
  headerLogo: {
    marginLeft: 12,
  },
  headerTitle: {
    marginLeft: 10,
    flexShrink: 1,
  },
  pillRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  pillLeftGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: 8,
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
  messagesContent: {
    paddingTop: 14,
    paddingBottom: 16,
  },
  messagesList: {
    width: '100%',
  },
  senderEyebrow: {
    fontSize: 11,
    lineHeight: 15,
    fontWeight: '600',
    letterSpacing: 1.8,
  },
  replyTitle: {
    marginTop: 10,
    fontSize: 21,
    lineHeight: 27,
    fontWeight: '700',
    letterSpacing: -0.3,
  },
  messageBody: {
    marginTop: 8,
    fontSize: 15,
    lineHeight: 22,
    fontWeight: '400',
  },
  assistantBody: {
    opacity: 0.9,
  },
  codeBlock: {
    marginTop: 12,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  codeText: {
    fontFamily: Platform.select({ ios: 'Menlo', android: 'monospace' }),
    fontSize: 13,
    lineHeight: 18,
  },
  footerBody: {
    marginTop: 12,
    fontSize: 15,
    lineHeight: 22,
    fontWeight: '400',
    opacity: 0.9,
  },
  messageActionsRow: {
    marginTop: 14,
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: 10,
  },
  actionChip: {
    width: 38,
    height: 38,
    borderRadius: 11,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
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
