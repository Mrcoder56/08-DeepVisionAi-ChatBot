import React, { useEffect, useState } from 'react';
import {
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
import { SurfaceCard } from '../../../components/cards';
import {
  BackChevronIcon,
  EyeLogo,
  ScreenBackground,
} from '../../../components/common';
import { ANIMATION_DURATION } from '../../../constants';
import { useResponsive } from '../../../hooks';
import { useTheme } from '../../../theme';

export interface RenameChatScreenProps {
  initialTitle?: string;
  onBack?: () => void;
  onSaveTitle?: (newTitle: string) => void;
}

export function RenameChatScreen({
  initialTitle = 'Bottom sheet implementation',
  onBack,
  onSaveTitle,
}: RenameChatScreenProps): React.JSX.Element {
  const { colors, typography } = useTheme();
  const { insets, ms, vs } = useResponsive();
  const [title, setTitle] = useState(initialTitle);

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
  const trimmedTitle = title.trim();

  const handleBack = () => {
    Keyboard.dismiss();
    if (onBack) {
      onBack();
    }
  };

  const handleSave = () => {
    if (!trimmedTitle) {
      return;
    }
    Keyboard.dismiss();
    if (onSaveTitle) {
      onSaveTitle(trimmedTitle);
      return;
    }
    handleBack();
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
          {/* Top Navigation Header (Left Back + EyeLogo + Title only, matching Page 23) */}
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
              testID="rename-chat-back-btn"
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
              Rename chat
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
              MANAGE HISTORY
            </Text>

            <Text
              style={[
                typography.brandTitle,
                { color: colors.text.heading, marginTop: vs(8) },
              ]}>
              Rename chat
            </Text>

            <Text
              style={[
                typography.bodyMedium,
                { color: colors.text.secondary, marginTop: vs(8) },
              ]}>
              Give this conversation a title that’s easy to find.
            </Text>

            <View style={{ marginTop: vs(22) }}>
              <SurfaceCard>
                <Text
                  style={[styles.inputEyebrow, { color: colors.text.accent }]}>
                  NEW TITLE
                </Text>
                <TextInput
                  value={title}
                  onChangeText={setTitle}
                  placeholder="Enter conversation title"
                  placeholderTextColor={colors.text.muted}
                  returnKeyType="done"
                  submitBehavior="blurAndSubmit"
                  onSubmitEditing={handleSave}
                  style={[styles.titleInput, { color: colors.text.primary }]}
                  testID="rename-chat-input"
                />
              </SurfaceCard>
            </View>
          </ScrollView>

          <View style={[styles.actionsContainer, { rowGap: vs(12) }]}>
            <AppButton
              label="Save title"
              variant="primary"
              disabled={!trimmedTitle}
              onPress={handleSave}
              testID="rename-chat-save-btn"
            />
            <AppButton
              label="Cancel"
              variant="secondary"
              onPress={handleBack}
              testID="rename-chat-cancel-btn"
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
  inputEyebrow: {
    fontSize: 11,
    lineHeight: 15,
    fontWeight: '600',
    letterSpacing: 1.8,
  },
  titleInput: {
    marginTop: 8,
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '500',
    paddingVertical: 0,
  },
  actionsContainer: {
    width: '100%',
  },
});
