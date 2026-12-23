import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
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
  CheckIcon,
  ClaudeLogoIcon,
  CloseIcon,
  EyeLogo,
  OpenAILogoIcon,
  ScreenBackground,
} from '../../../components/common';
import { ANIMATION_DURATION } from '../../../constants';
import { useResponsive } from '../../../hooks';
import { useTheme } from '../../../theme';

export type AIModelProvider = 'openai' | 'anthropic';

export interface AIModelOption {
  id: string;
  name: string;
  provider: AIModelProvider;
  tierLabel: 'Current model' | 'Premium';
}

export const AI_MODEL_OPTIONS: readonly AIModelOption[] = [
  { id: 'gpt-4o', name: 'GPT-4o', provider: 'openai', tierLabel: 'Current model' },
  { id: 'gpt-4o-mini', name: 'GPT-4o Mini', provider: 'openai', tierLabel: 'Premium' },
  { id: 'o3-mini', name: 'o3-mini', provider: 'openai', tierLabel: 'Premium' },
  { id: 'claude-3.7', name: 'Claude 3.7', provider: 'anthropic', tierLabel: 'Premium' },
] as const;

function renderProviderIcon(provider: AIModelProvider): React.JSX.Element {
  if (provider === 'anthropic') {
    return <ClaudeLogoIcon size={20} />;
  }
  return <OpenAILogoIcon size={20} />;
}

export interface ModelSelectorScreenProps {
  currentModel?: string;
  onBack?: () => void;
  onClose?: () => void;
  onConfirmModel?: (modelName: string) => void;
}

export function ModelSelectorScreen({
  currentModel = 'GPT-4o',
  onBack,
  onClose,
  onConfirmModel,
}: ModelSelectorScreenProps): React.JSX.Element {
  const { colors, typography } = useTheme();
  const { insets, ms, vs } = useResponsive();
  const [selectedName, setSelectedName] = useState(currentModel);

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

  const handleConfirm = () => {
    if (onConfirmModel) {
      onConfirmModel(selectedName);
      return;
    }
    handleClose();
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
              testID="models-back-btn"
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
              AI models
            </Text>
          </View>

          <HeaderIconButton
            icon={
              <CloseIcon size={ms(19, 0.3)} color={colors.accent.primary} />
            }
            size={headerButtonSize}
            onPress={handleClose}
            accessibilityLabel="Close AI models"
            testID="models-close-btn"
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
            AI MODELS
          </Text>

          <Text
            style={[
              typography.brandTitle,
              { color: colors.text.heading, marginTop: vs(8) },
            ]}>
            Select a model
          </Text>

          <Text
            style={[
              typography.bodyMedium,
              { color: colors.text.secondary, marginTop: vs(8) },
            ]}>
            Choose which model answers in text chat.
          </Text>

          <View
            style={[styles.modelsStack, { marginTop: vs(22), rowGap: vs(12) }]}>
            {AI_MODEL_OPTIONS.map(model => {
              const isSelected = model.name === selectedName;
              const subtitle = isSelected ? 'Current model' : 'Premium';

              return (
                <OptionRowCard
                  key={model.id}
                  icon={renderProviderIcon(model.provider)}
                  title={model.name}
                  subtitle={subtitle}
                  variant={isSelected ? 'selected' : 'default'}
                  rightElement={
                    isSelected ? (
                      <CheckIcon size={18} color={colors.accent.primary} />
                    ) : undefined
                  }
                  onPress={() => setSelectedName(model.name)}
                  testID={`model-option-${model.id}`}
                />
              );
            })}
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <AppButton
            label={`Keep ${selectedName}`}
            variant="primary"
            onPress={handleConfirm}
            testID="models-confirm-btn"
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
  modelsStack: {
    width: '100%',
  },
  footer: {
    width: '100%',
  },
});
