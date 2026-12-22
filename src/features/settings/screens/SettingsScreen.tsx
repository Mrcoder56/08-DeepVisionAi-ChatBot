import React, { useEffect } from 'react';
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
import { HeaderIconButton } from '../../../components/buttons';
import { OptionRowCard } from '../../../components/cards';
import {
  BackChevronIcon,
  DiamondIcon,
  EyeLogo,
  FeedbackIcon,
  InfoCircleIcon,
  LockIcon,
  LogOutIcon,
  ScreenBackground,
  ShareIcon,
  TrashIcon,
  UserIcon,
} from '../../../components/common';
import { ANIMATION_DURATION } from '../../../constants';
import { useResponsive } from '../../../hooks';
import { useTheme } from '../../../theme';

export interface SettingsScreenProps {
  userName?: string;
  isGuest?: boolean;
  onBack?: () => void;
  onSignIn?: () => void;
  onOpenSubscription?: () => void;
  onOpenPrivacy?: () => void;
  onOpenAbout?: () => void;
  onTellFriend?: () => void;
  onOpenFeedback?: () => void;
  onDeleteAllChats?: () => void;
  onDeleteAccount?: () => void;
  onLogOut?: () => void;
}

export function SettingsScreen({
  userName = 'Mr. Jerry',
  isGuest = false,
  onBack,
  onSignIn,
  onOpenSubscription,
  onOpenPrivacy,
  onOpenAbout,
  onTellFriend,
  onOpenFeedback,
  onDeleteAllChats,
  onDeleteAccount,
  onLogOut,
}: SettingsScreenProps): React.JSX.Element {
  const { colors, radii, typography } = useTheme();
  const { insets, ms, vs } = useResponsive();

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

  const handleBack = () => {
    if (onBack) {
      onBack();
    }
  };

  const handleSignIn = () => {
    if (onSignIn) {
      onSignIn();
      return;
    }
    Alert.alert('Deep Vision AI', 'Sign in (Page 33) will connect soon.');
  };

  const handleSubscription = () => {
    if (onOpenSubscription) {
      onOpenSubscription();
      return;
    }
    Alert.alert('Deep Vision AI', 'Subscription plans will open here.');
  };

  const handlePrivacy = () => {
    if (onOpenPrivacy) {
      onOpenPrivacy();
      return;
    }
    Alert.alert('Deep Vision AI', 'Privacy & data (Page 37) will connect soon.');
  };

  const handleAbout = () => {
    if (onOpenAbout) {
      onOpenAbout();
      return;
    }
    Alert.alert('Deep Vision AI', 'About Deep Vision AI (Page 36) will connect soon.');
  };

  const handleTellFriend = () => {
    if (onTellFriend) {
      onTellFriend();
      return;
    }
    Alert.alert('Deep Vision AI', 'Tell a friend (Page 44) will connect soon.');
  };

  const handleFeedback = () => {
    if (onOpenFeedback) {
      onOpenFeedback();
      return;
    }
    Alert.alert('Deep Vision AI', 'Help & feedback (Page 38) will connect soon.');
  };

  const handleDeleteAllChats = () => {
    if (onDeleteAllChats) {
      onDeleteAllChats();
      return;
    }
    Alert.alert('Deep Vision AI', 'Delete all chats (Page 34) will connect soon.');
  };

  const handleDeleteAccount = () => {
    if (onDeleteAccount) {
      onDeleteAccount();
      return;
    }
    Alert.alert('Deep Vision AI', 'Delete account (Page 35) will connect soon.');
  };

  const handleLogOut = () => {
    if (onLogOut) {
      onLogOut();
      return;
    }
    Alert.alert('Deep Vision AI', 'Signed out.');
  };

  return (
    <ScreenBackground glowCenterY={0.3} glowOpacity={0.12}>
      <Animated.View
        style={[
          styles.safeContainer,
          {
            paddingTop: Math.max(insets.top, 12) + vs(4),
            paddingBottom: Math.max(insets.bottom, 12),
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
            testID="settings-back-btn"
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
            Settings
          </Text>
        </View>

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={[
            styles.scrollContent,
            { paddingTop: vs(16), paddingBottom: vs(18) },
          ]}
          showsVerticalScrollIndicator={false}>
          <Text style={[typography.eyebrow, { color: colors.text.accent }]}>
            PREFERENCES
          </Text>

          <Text
            style={[
              typography.brandTitle,
              { color: colors.text.heading, marginTop: vs(6) },
            ]}>
            Settings
          </Text>

          {/* Profile Card */}
          <View
            style={[
              styles.profileCard,
              {
                marginTop: vs(14),
                borderRadius: radii.lg,
                backgroundColor: colors.tokens.userCardBg,
                borderColor: colors.tokens.cardBorder,
              },
            ]}>
            <View style={styles.profileLeft}>
              {isGuest ? (
                <View style={styles.guestAvatarCircle}>
                  <UserIcon size={20} color={colors.accent.primary} />
                </View>
              ) : (
                <View
                  style={[
                    styles.userAvatarCircle,
                    {
                      backgroundColor: colors.tokens.avatarPurpleBg,
                      borderColor: colors.tokens.avatarPurpleBorder,
                    },
                  ]}>
                  <Text
                    style={[
                      styles.userAvatarInitials,
                      { color: colors.text.primary },
                    ]}>
                    {userName.slice(0, 1).toUpperCase()}
                  </Text>
                </View>
              )}
              <Text
                style={[styles.profileName, { color: colors.text.primary }]}>
                {isGuest ? 'Guest' : userName}
              </Text>
            </View>

            {isGuest ? (
              <Pressable onPress={handleSignIn} testID="settings-guest-signin">
                <Text style={[styles.signInLink, { color: colors.text.accent }]}>
                  Sign in
                </Text>
              </Pressable>
            ) : null}
          </View>

          {/* Option Rows */}
          <View style={[styles.rowsStack, { marginTop: vs(10), rowGap: vs(10) }]}>
            <OptionRowCard
              icon={<DiamondIcon size={19} color={colors.accent.primary} />}
              title={isGuest ? 'Explore Premium' : 'Subscription'}
              onPress={handleSubscription}
              testID="settings-subscription-btn"
            />

            <OptionRowCard
              icon={<LockIcon size={19} color={colors.accent.primary} />}
              title="Privacy policy"
              onPress={handlePrivacy}
              testID="settings-privacy-btn"
            />

            <OptionRowCard
              icon={<InfoCircleIcon size={19} color={colors.accent.primary} />}
              title="About Deep Vision AI"
              onPress={handleAbout}
              testID="settings-about-btn"
            />

            <OptionRowCard
              icon={<ShareIcon size={19} color={colors.accent.primary} />}
              title="Tell a friend"
              onPress={handleTellFriend}
              testID="settings-tell-friend-btn"
            />

            <OptionRowCard
              icon={<FeedbackIcon size={19} color={colors.accent.primary} />}
              title="Feedback & report a problem"
              onPress={handleFeedback}
              testID="settings-feedback-btn"
            />

            <OptionRowCard
              icon={<TrashIcon size={19} color={colors.text.danger} />}
              title="Delete all chats"
              variant="danger"
              onPress={handleDeleteAllChats}
              testID="settings-delete-chats-btn"
            />

            {isGuest ? (
              <OptionRowCard
                icon={<UserIcon size={19} color={colors.accent.primary} />}
                title="Sign in with Google"
                onPress={handleSignIn}
                testID="settings-google-signin-btn"
              />
            ) : (
              <>
                <OptionRowCard
                  icon={<TrashIcon size={19} color={colors.text.danger} />}
                  title="Delete account"
                  variant="danger"
                  onPress={handleDeleteAccount}
                  testID="settings-delete-account-btn"
                />

                <OptionRowCard
                  icon={<LogOutIcon size={19} color={colors.accent.primary} />}
                  title="Log out"
                  onPress={handleLogOut}
                  testID="settings-logout-btn"
                />
              </>
            )}
          </View>
        </ScrollView>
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
  profileCard: {
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 13,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  profileLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  userAvatarCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  userAvatarInitials: {
    fontSize: 16,
    fontWeight: '700',
  },
  guestAvatarCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileName: {
    marginLeft: 12,
    fontSize: 16.5,
    lineHeight: 22,
    fontWeight: '600',
  },
  signInLink: {
    fontSize: 14.5,
    lineHeight: 20,
    fontWeight: '600',
  },
  rowsStack: {
    width: '100%',
  },
});
