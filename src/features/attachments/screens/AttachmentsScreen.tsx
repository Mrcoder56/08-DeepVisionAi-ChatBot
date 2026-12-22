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
  CameraIcon,
  CloseIcon,
  EyeLogo,
  FileIcon,
  GalleryIcon,
  ScreenBackground,
} from '../../../components/common';
import { ANIMATION_DURATION } from '../../../constants';
import { useResponsive } from '../../../hooks';
import { useTheme } from '../../../theme';

export type AttachmentSource = 'gallery' | 'camera' | 'files';

export interface AttachmentsScreenProps {
  onBack?: () => void;
  onClose?: () => void;
  onSelectSource?: (source: AttachmentSource) => void;
}

export function AttachmentsScreen({
  onBack,
  onClose,
  onSelectSource,
}: AttachmentsScreenProps): React.JSX.Element {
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

  const handleSelect = (source: AttachmentSource) => {
    if (onSelectSource) {
      onSelectSource(source);
      return;
    }
    const labels: Record<AttachmentSource, string> = {
      gallery: 'Gallery (Bottom sheet sketch.jpg)',
      camera: 'Camera (Whiteboard capture.jpg)',
      files: 'Files (Bottom sheet notes.pdf)',
    };
    Alert.alert(
      'Deep Vision AI',
      `Selected ${labels[source]}. Attachment preview in composer connects in Screen 13.`,
    );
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
              testID="attachments-back-btn"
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
              Attachments
            </Text>
          </View>

          <HeaderIconButton
            icon={
              <CloseIcon size={ms(19, 0.3)} color={colors.accent.primary} />
            }
            size={headerButtonSize}
            onPress={handleClose}
            accessibilityLabel="Close attachments"
            testID="attachments-close-btn"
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
            ADD CONTEXT
          </Text>

          <Text
            style={[
              typography.brandTitle,
              { color: colors.text.heading, marginTop: vs(8) },
            ]}>
            Add to your chat
          </Text>

          <Text
            style={[
              typography.bodyMedium,
              { color: colors.text.secondary, marginTop: vs(8) },
            ]}>
            Choose where to get your attachment.
          </Text>

          <View style={[styles.optionsStack, { marginTop: vs(22), rowGap: vs(12) }]}>
            <OptionRowCard
              icon={<GalleryIcon size={22} color={colors.accent.primary} />}
              title="Gallery"
              subtitle="Choose a photo from your library"
              onPress={() => handleSelect('gallery')}
              testID="attachments-gallery-btn"
            />

            <OptionRowCard
              icon={<CameraIcon size={22} color={colors.accent.primary} />}
              title="Camera"
              subtitle="Take a photo to add to your message"
              onPress={() => handleSelect('camera')}
              testID="attachments-camera-btn"
            />

            <OptionRowCard
              icon={<FileIcon size={22} color={colors.accent.primary} />}
              title="Attach files"
              subtitle="Add a document from Files"
              onPress={() => handleSelect('files')}
              testID="attachments-files-btn"
            />
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <AppButton
            label="Back to chat"
            variant="secondary"
            onPress={handleClose}
            testID="attachments-back-to-chat-btn"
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
