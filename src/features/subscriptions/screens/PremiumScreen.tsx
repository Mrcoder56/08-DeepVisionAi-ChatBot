import React, { useEffect, useState } from 'react';
import {
  Alert,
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
import { AppButton, HeaderIconButton } from '../../../components/buttons';
import { OptionRowCard, SurfaceCard } from '../../../components/cards';
import {
  BackChevronIcon,
  CheckIcon,
  CloseIcon,
  DiamondIcon,
  EyeLogo,
  ScreenBackground,
} from '../../../components/common';
import { ANIMATION_DURATION, APP_CONFIG } from '../../../constants';
import { useResponsive } from '../../../hooks';
import { useTheme } from '../../../theme';

export type PremiumPlanId = 'yearly' | 'monthly';

const PREMIUM_BENEFITS = [
  'Unlimited messages',
  'Answers from GPT-4',
  'Image generation',
  'Ask PDF & Web',
] as const;

export interface PremiumScreenProps {
  initialPlan?: PremiumPlanId;
  onBack?: () => void;
  onClose?: () => void;
  onContinuePlan?: (plan: PremiumPlanId) => void;
}

export function PremiumScreen({
  initialPlan = 'yearly',
  onBack,
  onClose,
  onContinuePlan,
}: PremiumScreenProps): React.JSX.Element {
  const { colors, dimensions, typography } = useTheme();
  const { insets, ms, vs } = useResponsive();
  const [selectedPlan, setSelectedPlan] = useState<PremiumPlanId>(initialPlan);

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
  const eyeWidth = ms(86, 0.5);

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

  const handleContinue = () => {
    if (onContinuePlan) {
      onContinuePlan(selectedPlan);
      return;
    }
    Alert.alert(
      'Deep Vision AI',
      'Subscription review (Page 30) will connect next.',
    );
  };

  return (
    <ScreenBackground glowCenterY={0.28} glowOpacity={0.16}>
      <Animated.View
        style={[
          styles.safeContainer,
          {
            paddingTop: Math.max(insets.top, 12) + vs(4),
            paddingBottom: Math.max(insets.bottom, 12) + vs(10),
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
              testID="premium-back-btn"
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
              {APP_CONFIG.name}
            </Text>
          </View>

          <HeaderIconButton
            icon={
              <CloseIcon size={ms(19, 0.3)} color={colors.accent.primary} />
            }
            size={headerButtonSize}
            onPress={handleClose}
            accessibilityLabel="Close premium"
            testID="premium-close-btn"
          />
        </View>

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={[
            styles.scrollContent,
            { paddingTop: vs(12), paddingBottom: vs(14) },
          ]}
          showsVerticalScrollIndicator={false}>
          <View style={styles.heroBlock}>
            <EyeLogo size={eyeWidth} state="idle" animated />

            <Text
              style={[
                typography.eyebrow,
                { color: colors.text.accent, marginTop: vs(10) },
              ]}>
              DEEP VISION AI PREMIUM
            </Text>

            <Text
              style={[
                typography.brandTitle,
                styles.headline,
                { color: colors.text.primary, marginTop: vs(6) },
              ]}>
              Get Pro access
            </Text>

            <Text
              style={[
                typography.bodyMedium,
                styles.subtitle,
                { color: colors.text.secondary, marginTop: vs(6) },
              ]}>
              More room for every conversation.
            </Text>
          </View>

          {/* Benefits Card */}
          <View style={{ marginTop: vs(16) }}>
            <SurfaceCard
              style={{
                rowGap: vs(10),
                borderColor: colors.tokens.cardBorderAlt,
              }}>
              {PREMIUM_BENEFITS.map(benefit => (
                <View key={benefit} style={styles.benefitRow}>
                  <CheckIcon size={16} color={colors.accent.primary} />
                  <Text
                    style={[
                      styles.benefitText,
                      { color: colors.text.primary },
                    ]}>
                    {benefit}
                  </Text>
                </View>
              ))}
            </SurfaceCard>
          </View>

          {/* Plan Options */}
          <View style={[styles.plansStack, { marginTop: vs(14), rowGap: vs(12) }]}>
            <OptionRowCard
              icon={<DiamondIcon size={20} color={colors.accent.primary} />}
              title="Yearly  ·  $100 per year"
              subtitle="3-day free trial shown in current offer"
              variant={selectedPlan === 'yearly' ? 'selected' : 'default'}
              selectedBackgroundColor={colors.tokens.planSelectedBg}
              selectedBorderColor={colors.tokens.planSelectedBorder}
              rightElement={
                selectedPlan === 'yearly' ? (
                  <CheckIcon size={18} color={colors.accent.primary} />
                ) : undefined
              }
              onPress={() => setSelectedPlan('yearly')}
              testID="premium-plan-yearly"
            />

            <OptionRowCard
              icon={<DiamondIcon size={20} color={colors.accent.primary} />}
              title="Monthly  ·  $19 per month"
              variant={selectedPlan === 'monthly' ? 'selected' : 'default'}
              selectedBackgroundColor={colors.tokens.planSelectedBg}
              selectedBorderColor={colors.tokens.planSelectedBorder}
              rightElement={
                selectedPlan === 'monthly' ? (
                  <CheckIcon size={18} color={colors.accent.primary} />
                ) : undefined
              }
              onPress={() => setSelectedPlan('monthly')}
              testID="premium-plan-monthly"
            />
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <AppButton
            label={
              selectedPlan === 'yearly'
                ? 'Continue with yearly'
                : 'Continue with monthly'
            }
            variant="primary"
            onPress={handleContinue}
            testID="premium-continue-btn"
          />

          <View style={[styles.legalRow, { marginTop: vs(14) }]}>
            <Pressable
              hitSlop={dimensions.hitSlop}
              onPress={() =>
                Alert.alert('Restore', 'No previous purchases found.')
              }>
              <Text style={[styles.legalLink, { color: colors.text.secondary }]}>
                Restore
              </Text>
            </Pressable>
            <Pressable
              hitSlop={dimensions.hitSlop}
              onPress={() =>
                Alert.alert('Terms', 'Terms of Use will open here.')
              }>
              <Text style={[styles.legalLink, { color: colors.text.secondary }]}>
                Terms
              </Text>
            </Pressable>
            <Pressable
              hitSlop={dimensions.hitSlop}
              onPress={() =>
                Alert.alert('Privacy', 'Privacy Policy will open here.')
              }>
              <Text style={[styles.legalLink, { color: colors.text.secondary }]}>
                Privacy
              </Text>
            </Pressable>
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
  heroBlock: {
    alignItems: 'center',
  },
  headline: {
    textAlign: 'center',
  },
  subtitle: {
    textAlign: 'center',
  },
  benefitRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  benefitText: {
    marginLeft: 12,
    fontSize: 15,
    lineHeight: 20,
    fontWeight: '500',
  },
  plansStack: {
    width: '100%',
  },
  footer: {
    width: '100%',
  },
  legalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    columnGap: 24,
  },
  legalLink: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '500',
  },
});
