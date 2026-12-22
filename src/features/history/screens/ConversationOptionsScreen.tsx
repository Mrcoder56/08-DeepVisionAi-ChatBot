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
  EditPencilIcon,
  EyeLogo,
  ScreenBackground,
  ShareIcon,
  TrashIcon,
} from '../../../components/common';
import { ANIMATION_DURATION } from '../../../constants';
import { useResponsive } from '../../../hooks';
import { useTheme } from '../../../theme';

export interface ConversationOptionsScreenProps {
  conversationTitle?: string;
  onBack?: () => void;
  onClose?: () => void;
  onRenameChat?: () => void;
  onShareResponse?: () => void;
  onDeleteChat?: () => void;
}

export function ConversationOptionsScreen({
  conversationTitle = 'React Native bottom sheet',
  onBack,
  onClose,
  onRenameChat,
  onShareResponse,
  onDeleteChat,
}: ConversationOptionsScreenProps): React.JSX.Element {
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

  const handleRename = () => {
    if (onRenameChat) {
      onRenameChat();
      return;
    }
    Alert.alert('Deep Vision AI', 'Rename chat (Page 23) is coming next.');
  };

  const handleShare = () => {
    if (onShareResponse) {
      onShareResponse();
      return;
    }
    Alert.alert('Deep Vision AI', 'Share response will open here.');
  };

  const handleDelete = () => {
    if (onDeleteChat) {
      onDeleteChat();
      return;
    }
    Alert.alert('Deep Vision AI', 'Delete confirmation (Page 24) is coming next.');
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
              testID="conv-options-back-btn"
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
              Conversation
            </Text>
          </View>

          <HeaderIconButton
            icon={
              <CloseIcon size={ms(19, 0.3)} color={colors.accent.primary} />
            }
            size={headerButtonSize}
            onPress={handleClose}
            accessibilityLabel="Close conversation options"
            testID="conv-options-close-btn"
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
            MANAGE HISTORY
          </Text>

          <Text
            style={[
              typography.brandTitle,
              { color: colors.text.heading, marginTop: vs(8) },
            ]}>
            Conversation options
          </Text>

          <Text
            style={[
              typography.bodyMedium,
              { color: colors.text.secondary, marginTop: vs(8) },
            ]}>
            {conversationTitle}
          </Text>

          <View
            style={[styles.optionsStack, { marginTop: vs(22), rowGap: vs(12) }]}>
            <OptionRowCard
              icon={
                <EditPencilIcon size={20} color={colors.accent.primary} />
              }
              title="Rename chat"
              onPress={handleRename}
              testID="conv-options-rename-btn"
            />

            <OptionRowCard
              icon={<ShareIcon size={20} color={colors.accent.primary} />}
              title="Share response"
              onPress={handleShare}
              testID="conv-options-share-btn"
            />

            <OptionRowCard
              icon={<TrashIcon size={20} color={colors.text.danger} />}
              title="Delete chat"
              variant="danger"
              onPress={handleDelete}
              testID="conv-options-delete-btn"
            />
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <AppButton
            label="Done"
            variant="secondary"
            onPress={handleClose}
            testID="conv-options-done-btn"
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
  optionsStack: {
    width: '100%',
  },
  footer: {
    width: '100%',
  },
});
