import React, { useRef } from 'react';
import {
  Keyboard,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useTheme } from '../../theme';
import {
  ArrowUpIcon,
  CloseIcon,
  FileIcon,
  MicrophoneIcon,
  PlusIcon,
  SearchIcon,
} from '../common';

export interface ChatAttachment {
  name: string;
  source: 'gallery' | 'camera' | 'files';
}

export interface ChatComposerProps {
  value: string;
  onChangeText: (text: string) => void;
  onSend: () => void;
  onPressAttach: () => void;
  onPressSearch: () => void;
  onPressMic: () => void;
  attachment?: ChatAttachment | null;
  onRemoveAttachment?: () => void;
  searchActive?: boolean;
  placeholder?: string;
}

/**
 * Reusable bottom text chat composer matching Pages 11, 13, 14, 18, 39, 40, 41.
 */
export function ChatComposer({
  value,
  onChangeText,
  onSend,
  onPressAttach,
  onPressSearch,
  onPressMic,
  attachment,
  onRemoveAttachment,
  searchActive = false,
  placeholder = 'Ask anything',
}: ChatComposerProps): React.JSX.Element {
  const { colors, dimensions } = useTheme();
  const inputRef = useRef<React.ComponentRef<typeof TextInput>>(null);

  const handleSendPress = () => {
    inputRef.current?.blur();
    Keyboard.dismiss();
    onSend();
  };

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.surface.primary,
          borderColor: colors.border.subtle,
        },
      ]}>
      {attachment ? (
        <View style={styles.attachmentRow} testID="composer-attachment-row">
          <FileIcon size={17} color={colors.accent.primary} />
          <Text
            numberOfLines={1}
            style={[styles.attachmentName, { color: colors.text.primary }]}>
            {attachment.name}
          </Text>
          {onRemoveAttachment ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Remove attachment"
              hitSlop={dimensions.hitSlop}
              onPress={onRemoveAttachment}
              style={styles.removeAttachmentBtn}
              testID="composer-remove-attachment-btn">
              <CloseIcon size={15} color={colors.text.secondary} />
            </Pressable>
          ) : null}
        </View>
      ) : null}

      <TextInput
        ref={inputRef}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.text.muted}
        multiline
        returnKeyType="send"
        submitBehavior="blurAndSubmit"
        onSubmitEditing={handleSendPress}
        style={[styles.input, { color: colors.text.primary }]}
        testID="chat-composer-input"
      />

      <View style={styles.actionsRow}>
        <View style={styles.leftActions}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Add attachment"
            hitSlop={dimensions.hitSlop}
            onPress={onPressAttach}
            style={[
              styles.squareButton,
              {
                backgroundColor: colors.surface.iconBadge,
                borderColor: colors.border.subtle,
              },
            ]}
            testID="composer-attach-btn">
            <PlusIcon size={18} color={colors.accent.primary} />
          </Pressable>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Toggle web search"
            hitSlop={dimensions.hitSlop}
            onPress={onPressSearch}
            style={[
              styles.searchPill,
              {
                backgroundColor: searchActive
                  ? colors.surface.selected
                  : colors.tokens.chipBg,
                borderColor: searchActive
                  ? colors.border.selected
                  : colors.tokens.cardBorder,
              },
            ]}
            testID="composer-search-btn">
            <SearchIcon size={15} color={colors.accent.primary} />
            <Text style={[styles.searchLabel, { color: colors.text.primary }]}>
              Search
            </Text>
          </Pressable>
        </View>

        <View style={styles.rightActions}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Voice dictation"
            hitSlop={dimensions.hitSlop}
            onPress={onPressMic}
            style={[
              styles.squareButton,
              {
                backgroundColor: colors.surface.iconBadge,
                borderColor: colors.border.subtle,
              },
            ]}
            testID="composer-mic-btn">
            <MicrophoneIcon size={18} color={colors.accent.primary} />
          </Pressable>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Send message"
            hitSlop={dimensions.hitSlop}
            onPress={handleSendPress}
            style={[
              styles.sendButton,
              { backgroundColor: colors.accent.primary },
            ]}
            testID="composer-send-btn">
            <ArrowUpIcon size={18} color={colors.text.inverse} />
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    borderRadius: 20,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingTop: 12,
    paddingBottom: 12,
  },
  attachmentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    paddingHorizontal: 2,
  },
  attachmentName: {
    fontSize: 14,
    lineHeight: 18,
    fontWeight: '600',
    marginLeft: 8,
    flexShrink: 1,
  },
  removeAttachmentBtn: {
    marginLeft: 8,
    padding: 2,
  },
  input: {
    fontSize: 15.5,
    lineHeight: 21,
    minHeight: 28,
    maxHeight: 110,
    paddingTop: 0,
    paddingBottom: 0,
    paddingHorizontal: 2,
  },
  actionsRow: {
    marginTop: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  leftActions: {
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: 10,
  },
  rightActions: {
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: 10,
  },
  squareButton: {
    width: 38,
    height: 38,
    borderRadius: 11,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchPill: {
    height: 38,
    paddingHorizontal: 14,
    borderRadius: 12,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: 7,
  },
  searchLabel: {
    fontSize: 13.5,
    lineHeight: 18,
    fontWeight: '600',
  },
  sendButton: {
    width: 40,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
