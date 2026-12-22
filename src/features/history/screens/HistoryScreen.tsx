import React, { useEffect, useMemo, useState } from 'react';
import {
  Alert,
  Keyboard,
  Pressable,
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
import { OptionRowCard } from '../../../components/cards';
import {
  BackChevronIcon,
  ChatBubbleIcon,
  EyeLogo,
  IconBadge,
  MicrophoneIcon,
  MoreDotsIcon,
  ScreenBackground,
  SearchIcon,
  SettingsIcon,
} from '../../../components/common';
import { ANIMATION_DURATION } from '../../../constants';
import { useResponsive } from '../../../hooks';
import {
  INITIAL_CONVERSATIONS,
  type ConversationItem,
} from '../../../services/mock';
import { useTheme } from '../../../theme';

export interface HistoryScreenProps {
  conversations?: ConversationItem[];
  onBack?: () => void;
  onOpenSettings?: () => void;
  onOpenConversation?: (conversation: ConversationItem) => void;
  onOpenOptions?: (conversation: ConversationItem) => void;
  onNewConversation?: () => void;
}

export function HistoryScreen({
  conversations = INITIAL_CONVERSATIONS,
  onBack,
  onOpenSettings,
  onOpenConversation,
  onOpenOptions,
  onNewConversation,
}: HistoryScreenProps): React.JSX.Element {
  const { colors, dimensions, radii, typography } = useTheme();
  const { insets, ms, vs } = useResponsive();
  const [query, setQuery] = useState('');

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

  const isEmptyHistory = conversations.length === 0;

  const filteredConversations = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) {
      return conversations;
    }
    return conversations.filter(item =>
      item.title.toLowerCase().includes(trimmed),
    );
  }, [conversations, query]);

  const headerButtonSize = ms(42, 0.35);

  const handleBack = () => {
    if (onBack) {
      onBack();
    }
  };

  const handleOpenSettings = () => {
    if (onOpenSettings) {
      onOpenSettings();
      return;
    }
    Alert.alert('Deep Vision AI', 'Settings (Page 31) will connect soon.');
  };

  const handleOpenConversation = (item: ConversationItem) => {
    if (onOpenConversation) {
      onOpenConversation(item);
      return;
    }
    Alert.alert('Deep Vision AI', `Opening "${item.title}".`);
  };

  const handleOpenOptions = (item: ConversationItem) => {
    if (onOpenOptions) {
      onOpenOptions(item);
      return;
    }
    Alert.alert(
      'Deep Vision AI',
      `Conversation options (Page 22) for "${item.title}" will connect next.`,
    );
  };

  const handleNewConversation = () => {
    if (onNewConversation) {
      onNewConversation();
      return;
    }
    Alert.alert('Deep Vision AI', 'Starting a new conversation.');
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
              testID="history-back-btn"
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
              History
            </Text>
          </View>

          <HeaderIconButton
            icon={
              <SettingsIcon size={ms(20, 0.3)} color={colors.accent.primary} />
            }
            size={headerButtonSize}
            onPress={handleOpenSettings}
            accessibilityLabel="Open settings"
            testID="history-settings-btn"
          />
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
            YOUR CONVERSATIONS
          </Text>

          <Text
            style={[
              typography.brandTitle,
              { color: colors.text.heading, marginTop: vs(8) },
            ]}>
            Chat history
          </Text>

          <Text
            style={[
              typography.bodyMedium,
              { color: colors.text.secondary, marginTop: vs(8) },
            ]}>
            {isEmptyHistory
              ? 'Your saved conversations will show up here.'
              : 'Reopen a conversation or start a new one.'}
          </Text>

          {isEmptyHistory ? (
            <View style={styles.emptyState}>
              <IconBadge
                icon={
                  <ChatBubbleIcon
                    size={ms(26, 0.35)}
                    color={colors.accent.primary}
                  />
                }
                variant="cyan"
              />
              <Text
                style={[
                  styles.emptyTitle,
                  { color: colors.text.primary, marginTop: vs(18) },
                ]}>
                No saved chats
              </Text>
            </View>
          ) : (
            <>
              {/* Search Input */}
              <View
                style={[
                  styles.searchBar,
                  {
                    marginTop: vs(18),
                    borderRadius: radii.md,
                    backgroundColor: colors.surface.primary,
                    borderColor: colors.border.subtle,
                  },
                ]}>
                <SearchIcon size={18} color={colors.accent.primary} />
                <TextInput
                  value={query}
                  onChangeText={setQuery}
                  placeholder="Search chats"
                  placeholderTextColor={colors.text.muted}
                  returnKeyType="search"
                  submitBehavior="blurAndSubmit"
                  onSubmitEditing={() => Keyboard.dismiss()}
                  style={[styles.searchInput, { color: colors.text.primary }]}
                  testID="history-search-input"
                />
              </View>

              {/* Group Header */}
              <Text
                style={[
                  typography.eyebrow,
                  {
                    color: colors.text.accent,
                    marginTop: vs(22),
                    marginBottom: vs(12),
                  },
                ]}>
                TODAY
              </Text>

              {/* Conversation List */}
              <View style={[styles.listStack, { rowGap: vs(12) }]}>
                {filteredConversations.map((item, index) => {
                  const subtitle = `${
                    item.type === 'text' ? 'Text chat' : 'Voice conversation'
                  } · ${item.timestampLabel}`;
                  const icon =
                    item.type === 'text' ? (
                      <ChatBubbleIcon size={20} color={colors.accent.primary} />
                    ) : (
                      <MicrophoneIcon size={20} color={colors.accent.primary} />
                    );

                  const showOptionsButton = index === 0 && item.type === 'text';

                  return (
                    <View key={item.id} style={styles.rowWrapper}>
                      <View style={styles.rowCardFlex}>
                        <OptionRowCard
                          icon={icon}
                          title={item.title}
                          subtitle={subtitle}
                          onPress={() => handleOpenConversation(item)}
                          testID={`history-item-${item.id}`}
                        />
                      </View>

                      {showOptionsButton ? (
                        <Pressable
                          accessibilityRole="button"
                          accessibilityLabel={`Options for ${item.title}`}
                          hitSlop={dimensions.hitSlop}
                          onPress={() => handleOpenOptions(item)}
                          style={[
                            styles.optionsButton,
                            {
                              borderRadius: radii.md,
                              backgroundColor: colors.surface.primary,
                              borderColor: colors.border.subtle,
                            },
                          ]}
                          testID={`history-options-${item.id}`}>
                          <MoreDotsIcon
                            size={18}
                            color={colors.accent.primary}
                          />
                        </Pressable>
                      ) : null}
                    </View>
                  );
                })}
              </View>
            </>
          )}
        </ScrollView>

        <View style={styles.footer}>
          <AppButton
            label="New conversation"
            variant="primary"
            onPress={handleNewConversation}
            testID="history-new-chat-btn"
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
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 24,
  },
  emptyTitle: {
    fontSize: 22,
    lineHeight: 28,
    fontWeight: '700',
    letterSpacing: -0.3,
    textAlign: 'center',
  },
  searchBar: {
    height: 48,
    borderWidth: 1,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 15,
    lineHeight: 20,
    paddingVertical: 0,
  },
  listStack: {
    width: '100%',
  },
  rowWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rowCardFlex: {
    flex: 1,
  },
  optionsButton: {
    width: 48,
    height: 48,
    borderWidth: 1,
    marginLeft: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footer: {
    width: '100%',
  },
});
