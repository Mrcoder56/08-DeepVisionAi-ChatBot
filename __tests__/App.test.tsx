/**
 * @format
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import App from '../src/App';
import { AttachmentsScreen } from '../src/features/attachments';
import { SignInScreen } from '../src/features/authentication';
import {
  ReportResponseScreen,
  ShareResponseScreen,
  TextChatScreen,
  VoiceDictationScreen,
} from '../src/features/chat';
import {
  ConversationOptionsScreen,
  DeleteChatConfirmScreen,
  HistoryScreen,
  RenameChatScreen,
} from '../src/features/history';
import { HomeScreen } from '../src/features/home';
import { ModelSelectorScreen } from '../src/features/models';
import { WelcomeScreen } from '../src/features/onboarding';
import {
  AboutScreen,
  DeleteAccountConfirmScreen,
  DeleteAllChatsConfirmScreen,
  PrivacyDataScreen,
  SettingsScreen,
} from '../src/features/settings';
import {
  FreeMessagesScreen,
  PremiumScreen,
  SubscriptionReviewScreen,
} from '../src/features/subscriptions';
import {
  HelpFeedbackScreen,
  TellFriendScreen,
} from '../src/features/support';
import {
  MicrophoneAccessScreen,
  VoiceConversationScreen,
  VoiceRecapScreen,
  VoiceUnavailableScreen,
} from '../src/features/voice';
import { ThemeProvider } from '../src/theme';

test('App renders Launch screen cleanly', async () => {
  jest.useFakeTimers();
  let tree: ReactTestRenderer.ReactTestRenderer | undefined;
  await ReactTestRenderer.act(() => {
    tree = ReactTestRenderer.create(<App />);
  });
  await ReactTestRenderer.act(() => {
    tree?.unmount();
  });
  jest.useRealTimers();
});

test('WelcomeScreen renders Page 2 content and actions', async () => {
  let tree: ReactTestRenderer.ReactTestRenderer | undefined;
  await ReactTestRenderer.act(() => {
    tree = ReactTestRenderer.create(
      <SafeAreaProvider>
        <ThemeProvider>
          <WelcomeScreen />
        </ThemeProvider>
      </SafeAreaProvider>,
    );
  });
  expect(tree?.toJSON()).toBeTruthy();
  await ReactTestRenderer.act(() => {
    tree?.unmount();
  });
});

test('HomeScreen renders Page 3 header, orb, and actions', async () => {
  let tree: ReactTestRenderer.ReactTestRenderer | undefined;
  await ReactTestRenderer.act(() => {
    tree = ReactTestRenderer.create(
      <SafeAreaProvider>
        <ThemeProvider>
          <HomeScreen />
        </ThemeProvider>
      </SafeAreaProvider>,
    );
  });
  expect(tree?.toJSON()).toBeTruthy();
  await ReactTestRenderer.act(() => {
    tree?.unmount();
  });
});

test('MicrophoneAccessScreen renders Page 4 permission prompt', async () => {
  let tree: ReactTestRenderer.ReactTestRenderer | undefined;
  await ReactTestRenderer.act(() => {
    tree = ReactTestRenderer.create(
      <SafeAreaProvider>
        <ThemeProvider>
          <MicrophoneAccessScreen />
        </ThemeProvider>
      </SafeAreaProvider>,
    );
  });
  expect(tree?.toJSON()).toBeTruthy();
  await ReactTestRenderer.act(() => {
    tree?.unmount();
  });
});

test('VoiceConversationScreen renders Page 5 listening state', async () => {
  let tree: ReactTestRenderer.ReactTestRenderer | undefined;
  await ReactTestRenderer.act(() => {
    tree = ReactTestRenderer.create(
      <SafeAreaProvider>
        <ThemeProvider>
          <VoiceConversationScreen />
        </ThemeProvider>
      </SafeAreaProvider>,
    );
  });
  expect(tree?.toJSON()).toBeTruthy();
  await ReactTestRenderer.act(() => {
    tree?.unmount();
  });
});

test('VoiceConversationScreen renders Page 6 thinking state', async () => {
  jest.useFakeTimers();
  let tree: ReactTestRenderer.ReactTestRenderer | undefined;
  await ReactTestRenderer.act(() => {
    tree = ReactTestRenderer.create(
      <SafeAreaProvider>
        <ThemeProvider>
          <VoiceConversationScreen initialMode="thinking" />
        </ThemeProvider>
      </SafeAreaProvider>,
    );
  });
  expect(tree?.toJSON()).toBeTruthy();
  await ReactTestRenderer.act(() => {
    tree?.unmount();
  });
  jest.useRealTimers();
});

test('VoiceConversationScreen renders Page 7 speaking state', async () => {
  let tree: ReactTestRenderer.ReactTestRenderer | undefined;
  await ReactTestRenderer.act(() => {
    tree = ReactTestRenderer.create(
      <SafeAreaProvider>
        <ThemeProvider>
          <VoiceConversationScreen initialMode="speaking" />
        </ThemeProvider>
      </SafeAreaProvider>,
    );
  });
  expect(tree?.toJSON()).toBeTruthy();
  await ReactTestRenderer.act(() => {
    tree?.unmount();
  });
});

test('VoiceConversationScreen renders Page 8 muted state', async () => {
  let tree: ReactTestRenderer.ReactTestRenderer | undefined;
  await ReactTestRenderer.act(() => {
    tree = ReactTestRenderer.create(
      <SafeAreaProvider>
        <ThemeProvider>
          <VoiceConversationScreen initialMode="muted" />
        </ThemeProvider>
      </SafeAreaProvider>,
    );
  });
  expect(tree?.toJSON()).toBeTruthy();
  await ReactTestRenderer.act(() => {
    tree?.unmount();
  });
});

test('VoiceRecapScreen renders Page 9 session recap cards and actions', async () => {
  let tree: ReactTestRenderer.ReactTestRenderer | undefined;
  await ReactTestRenderer.act(() => {
    tree = ReactTestRenderer.create(
      <SafeAreaProvider>
        <ThemeProvider>
          <VoiceRecapScreen />
        </ThemeProvider>
      </SafeAreaProvider>,
    );
  });
  expect(tree?.toJSON()).toBeTruthy();
  await ReactTestRenderer.act(() => {
    tree?.unmount();
  });
});

test('VoiceUnavailableScreen renders Page 10 microphone off state', async () => {
  let tree: ReactTestRenderer.ReactTestRenderer | undefined;
  await ReactTestRenderer.act(() => {
    tree = ReactTestRenderer.create(
      <SafeAreaProvider>
        <ThemeProvider>
          <VoiceUnavailableScreen />
        </ThemeProvider>
      </SafeAreaProvider>,
    );
  });
  expect(tree?.toJSON()).toBeTruthy();
  await ReactTestRenderer.act(() => {
    tree?.unmount();
  });
});

test('TextChatScreen renders Page 11 empty text chat state', async () => {
  let tree: ReactTestRenderer.ReactTestRenderer | undefined;
  await ReactTestRenderer.act(() => {
    tree = ReactTestRenderer.create(
      <SafeAreaProvider>
        <ThemeProvider>
          <TextChatScreen />
        </ThemeProvider>
      </SafeAreaProvider>,
    );
  });
  expect(tree?.toJSON()).toBeTruthy();
  await ReactTestRenderer.act(() => {
    tree?.unmount();
  });
});

test('AttachmentsScreen renders Page 12 attachment options', async () => {
  let tree: ReactTestRenderer.ReactTestRenderer | undefined;
  await ReactTestRenderer.act(() => {
    tree = ReactTestRenderer.create(
      <SafeAreaProvider>
        <ThemeProvider>
          <AttachmentsScreen />
        </ThemeProvider>
      </SafeAreaProvider>,
    );
  });
  expect(tree?.toJSON()).toBeTruthy();
  await ReactTestRenderer.act(() => {
    tree?.unmount();
  });
});

test('TextChatScreen renders Page 13 attached file state', async () => {
  let tree: ReactTestRenderer.ReactTestRenderer | undefined;
  await ReactTestRenderer.act(() => {
    tree = ReactTestRenderer.create(
      <SafeAreaProvider>
        <ThemeProvider>
          <TextChatScreen
            incomingAttachment={{
              name: 'Bottom sheet notes.pdf',
              source: 'files',
            }}
            initialDraft="Can you help me build this bottom sheet?"
          />
        </ThemeProvider>
      </SafeAreaProvider>,
    );
  });
  expect(tree?.toJSON()).toBeTruthy();
  await ReactTestRenderer.act(() => {
    tree?.unmount();
  });
});

test('TextChatScreen renders Page 14 active conversation with code and actions', async () => {
  let tree: ReactTestRenderer.ReactTestRenderer | undefined;
  await ReactTestRenderer.act(() => {
    tree = ReactTestRenderer.create(
      <SafeAreaProvider>
        <ThemeProvider>
          <TextChatScreen
            chatTitle="Bottom sheet chat"
            freeChatsLabel="0 free chats left"
            initialMessages={[
              {
                id: '1',
                role: 'user',
                senderLabel: 'YOU',
                body: 'Act as a React Native expert and provide a raw bottom sheet using Reanimated & Gesture Handler with smooth animations.',
              },
              {
                id: '2',
                role: 'assistant',
                senderLabel: 'GPT-4o',
                title: 'Build it as three layers',
                body: 'Use a gesture to move the sheet, a spring to settle at a snap point, and a scrim behind it for focus.',
                codeSnippet: 'const snapPoints = [0.32, 0.68];',
                footerText:
                  'Keep a visible close control and respect Reduce Motion.',
                showActions: true,
              },
            ]}
          />
        </ThemeProvider>
      </SafeAreaProvider>,
    );
  });
  expect(tree?.toJSON()).toBeTruthy();
  await ReactTestRenderer.act(() => {
    tree?.unmount();
  });
});

test('ModelSelectorScreen renders Page 15 AI model selection', async () => {
  let tree: ReactTestRenderer.ReactTestRenderer | undefined;
  await ReactTestRenderer.act(() => {
    tree = ReactTestRenderer.create(
      <SafeAreaProvider>
        <ThemeProvider>
          <ModelSelectorScreen />
        </ThemeProvider>
      </SafeAreaProvider>,
    );
  });
  expect(tree?.toJSON()).toBeTruthy();
  await ReactTestRenderer.act(() => {
    tree?.unmount();
  });
});

test('VoiceDictationScreen renders Page 16 recording state', async () => {
  let tree: ReactTestRenderer.ReactTestRenderer | undefined;
  await ReactTestRenderer.act(() => {
    tree = ReactTestRenderer.create(
      <SafeAreaProvider>
        <ThemeProvider>
          <VoiceDictationScreen />
        </ThemeProvider>
      </SafeAreaProvider>,
    );
  });
  expect(tree?.toJSON()).toBeTruthy();
  await ReactTestRenderer.act(() => {
    tree?.unmount();
  });
});

test('VoiceDictationScreen renders Page 17 converting to text state', async () => {
  jest.useFakeTimers();
  let tree: ReactTestRenderer.ReactTestRenderer | undefined;
  await ReactTestRenderer.act(() => {
    tree = ReactTestRenderer.create(
      <SafeAreaProvider>
        <ThemeProvider>
          <VoiceDictationScreen initialMode="converting" />
        </ThemeProvider>
      </SafeAreaProvider>,
    );
  });
  expect(tree?.toJSON()).toBeTruthy();
  await ReactTestRenderer.act(() => {
    tree?.unmount();
  });
  jest.useRealTimers();
});

test('TextChatScreen renders Page 18 dictated draft ready state', async () => {
  let tree: ReactTestRenderer.ReactTestRenderer | undefined;
  await ReactTestRenderer.act(() => {
    tree = ReactTestRenderer.create(
      <SafeAreaProvider>
        <ThemeProvider>
          <TextChatScreen
            initialDraft="Help me plan a relaxed weekend in Lisbon."
            isDictatedDraft
          />
        </ThemeProvider>
      </SafeAreaProvider>,
    );
  });
  expect(tree?.toJSON()).toBeTruthy();
  await ReactTestRenderer.act(() => {
    tree?.unmount();
  });
});

test('ShareResponseScreen renders Page 19 share options', async () => {
  let tree: ReactTestRenderer.ReactTestRenderer | undefined;
  await ReactTestRenderer.act(() => {
    tree = ReactTestRenderer.create(
      <SafeAreaProvider>
        <ThemeProvider>
          <ShareResponseScreen />
        </ThemeProvider>
      </SafeAreaProvider>,
    );
  });
  expect(tree?.toJSON()).toBeTruthy();
  await ReactTestRenderer.act(() => {
    tree?.unmount();
  });
});

test('ReportResponseScreen renders Page 20 report reasons', async () => {
  let tree: ReactTestRenderer.ReactTestRenderer | undefined;
  await ReactTestRenderer.act(() => {
    tree = ReactTestRenderer.create(
      <SafeAreaProvider>
        <ThemeProvider>
          <ReportResponseScreen />
        </ThemeProvider>
      </SafeAreaProvider>,
    );
  });
  expect(tree?.toJSON()).toBeTruthy();
  await ReactTestRenderer.act(() => {
    tree?.unmount();
  });
});

test('HistoryScreen renders Page 21 chat history list', async () => {
  let tree: ReactTestRenderer.ReactTestRenderer | undefined;
  await ReactTestRenderer.act(() => {
    tree = ReactTestRenderer.create(
      <SafeAreaProvider>
        <ThemeProvider>
          <HistoryScreen />
        </ThemeProvider>
      </SafeAreaProvider>,
    );
  });
  expect(tree?.toJSON()).toBeTruthy();
  await ReactTestRenderer.act(() => {
    tree?.unmount();
  });
});

test('ConversationOptionsScreen renders Page 22 options', async () => {
  let tree: ReactTestRenderer.ReactTestRenderer | undefined;
  await ReactTestRenderer.act(() => {
    tree = ReactTestRenderer.create(
      <SafeAreaProvider>
        <ThemeProvider>
          <ConversationOptionsScreen />
        </ThemeProvider>
      </SafeAreaProvider>,
    );
  });
  expect(tree?.toJSON()).toBeTruthy();
  await ReactTestRenderer.act(() => {
    tree?.unmount();
  });
});

test('RenameChatScreen renders Page 23 rename input and actions', async () => {
  let tree: ReactTestRenderer.ReactTestRenderer | undefined;
  await ReactTestRenderer.act(() => {
    tree = ReactTestRenderer.create(
      <SafeAreaProvider>
        <ThemeProvider>
          <RenameChatScreen />
        </ThemeProvider>
      </SafeAreaProvider>,
    );
  });
  expect(tree?.toJSON()).toBeTruthy();
  await ReactTestRenderer.act(() => {
    tree?.unmount();
  });
});

test('DeleteChatConfirmScreen renders Page 24 confirm deletion', async () => {
  let tree: ReactTestRenderer.ReactTestRenderer | undefined;
  await ReactTestRenderer.act(() => {
    tree = ReactTestRenderer.create(
      <SafeAreaProvider>
        <ThemeProvider>
          <DeleteChatConfirmScreen />
        </ThemeProvider>
      </SafeAreaProvider>,
    );
  });
  expect(tree?.toJSON()).toBeTruthy();
  await ReactTestRenderer.act(() => {
    tree?.unmount();
  });
});

test('HistoryScreen renders Page 25 empty history state', async () => {
  let tree: ReactTestRenderer.ReactTestRenderer | undefined;
  await ReactTestRenderer.act(() => {
    tree = ReactTestRenderer.create(
      <SafeAreaProvider>
        <ThemeProvider>
          <HistoryScreen conversations={[]} />
        </ThemeProvider>
      </SafeAreaProvider>,
    );
  });
  expect(tree?.toJSON()).toBeTruthy();
  await ReactTestRenderer.act(() => {
    tree?.unmount();
  });
});

test('FreeMessagesScreen renders Page 26 daily allowance', async () => {
  let tree: ReactTestRenderer.ReactTestRenderer | undefined;
  await ReactTestRenderer.act(() => {
    tree = ReactTestRenderer.create(
      <SafeAreaProvider>
        <ThemeProvider>
          <FreeMessagesScreen />
        </ThemeProvider>
      </SafeAreaProvider>,
    );
  });
  expect(tree?.toJSON()).toBeTruthy();
  await ReactTestRenderer.act(() => {
    tree?.unmount();
  });
});

test('FreeMessagesScreen renders Page 27 daily limit reached', async () => {
  let tree: ReactTestRenderer.ReactTestRenderer | undefined;
  await ReactTestRenderer.act(() => {
    tree = ReactTestRenderer.create(
      <SafeAreaProvider>
        <ThemeProvider>
          <FreeMessagesScreen mode="limitReached" />
        </ThemeProvider>
      </SafeAreaProvider>,
    );
  });
  expect(tree?.toJSON()).toBeTruthy();
  await ReactTestRenderer.act(() => {
    tree?.unmount();
  });
});

test('PremiumScreen renders Page 28 yearly selected state', async () => {
  let tree: ReactTestRenderer.ReactTestRenderer | undefined;
  await ReactTestRenderer.act(() => {
    tree = ReactTestRenderer.create(
      <SafeAreaProvider>
        <ThemeProvider>
          <PremiumScreen initialPlan="yearly" />
        </ThemeProvider>
      </SafeAreaProvider>,
    );
  });
  expect(tree?.toJSON()).toBeTruthy();
  await ReactTestRenderer.act(() => {
    tree?.unmount();
  });
});

test('PremiumScreen renders Page 29 monthly selected state', async () => {
  let tree: ReactTestRenderer.ReactTestRenderer | undefined;
  await ReactTestRenderer.act(() => {
    tree = ReactTestRenderer.create(
      <SafeAreaProvider>
        <ThemeProvider>
          <PremiumScreen initialPlan="monthly" />
        </ThemeProvider>
      </SafeAreaProvider>,
    );
  });
  expect(tree?.toJSON()).toBeTruthy();
  await ReactTestRenderer.act(() => {
    tree?.unmount();
  });
});

test('SubscriptionReviewScreen renders Page 30 review screen', async () => {
  let tree: ReactTestRenderer.ReactTestRenderer | undefined;
  await ReactTestRenderer.act(() => {
    tree = ReactTestRenderer.create(
      <SafeAreaProvider>
        <ThemeProvider>
          <SubscriptionReviewScreen />
        </ThemeProvider>
      </SafeAreaProvider>,
    );
  });
  expect(tree?.toJSON()).toBeTruthy();
  await ReactTestRenderer.act(() => {
    tree?.unmount();
  });
});

test('SettingsScreen renders Page 31 signed-in user settings', async () => {
  let tree: ReactTestRenderer.ReactTestRenderer | undefined;
  await ReactTestRenderer.act(() => {
    tree = ReactTestRenderer.create(
      <SafeAreaProvider>
        <ThemeProvider>
          <SettingsScreen userName="Mr. Jerry" isGuest={false} />
        </ThemeProvider>
      </SafeAreaProvider>,
    );
  });
  expect(tree?.toJSON()).toBeTruthy();
  await ReactTestRenderer.act(() => {
    tree?.unmount();
  });
});

test('SettingsScreen renders Page 32 guest user settings', async () => {
  let tree: ReactTestRenderer.ReactTestRenderer | undefined;
  await ReactTestRenderer.act(() => {
    tree = ReactTestRenderer.create(
      <SafeAreaProvider>
        <ThemeProvider>
          <SettingsScreen isGuest />
        </ThemeProvider>
      </SafeAreaProvider>,
    );
  });
  expect(tree?.toJSON()).toBeTruthy();
  await ReactTestRenderer.act(() => {
    tree?.unmount();
  });
});

test('SignInScreen renders Page 33 sign in options', async () => {
  let tree: ReactTestRenderer.ReactTestRenderer | undefined;
  await ReactTestRenderer.act(() => {
    tree = ReactTestRenderer.create(
      <SafeAreaProvider>
        <ThemeProvider>
          <SignInScreen />
        </ThemeProvider>
      </SafeAreaProvider>,
    );
  });
  expect(tree?.toJSON()).toBeTruthy();
  await ReactTestRenderer.act(() => {
    tree?.unmount();
  });
});

test('DeleteAllChatsConfirmScreen renders Page 34 confirm deletion', async () => {
  let tree: ReactTestRenderer.ReactTestRenderer | undefined;
  await ReactTestRenderer.act(() => {
    tree = ReactTestRenderer.create(
      <SafeAreaProvider>
        <ThemeProvider>
          <DeleteAllChatsConfirmScreen />
        </ThemeProvider>
      </SafeAreaProvider>,
    );
  });
  expect(tree?.toJSON()).toBeTruthy();
  await ReactTestRenderer.act(() => {
    tree?.unmount();
  });
});

test('DeleteAccountConfirmScreen renders Page 35 confirm deletion', async () => {
  let tree: ReactTestRenderer.ReactTestRenderer | undefined;
  await ReactTestRenderer.act(() => {
    tree = ReactTestRenderer.create(
      <SafeAreaProvider>
        <ThemeProvider>
          <DeleteAccountConfirmScreen />
        </ThemeProvider>
      </SafeAreaProvider>,
    );
  });
  expect(tree?.toJSON()).toBeTruthy();
  await ReactTestRenderer.act(() => {
    tree?.unmount();
  });
});

test('AboutScreen renders Page 36 brand and privacy link', async () => {
  let tree: ReactTestRenderer.ReactTestRenderer | undefined;
  await ReactTestRenderer.act(() => {
    tree = ReactTestRenderer.create(
      <SafeAreaProvider>
        <ThemeProvider>
          <AboutScreen />
        </ThemeProvider>
      </SafeAreaProvider>,
    );
  });
  expect(tree?.toJSON()).toBeTruthy();
  await ReactTestRenderer.act(() => {
    tree?.unmount();
  });
});

test('PrivacyDataScreen renders Page 37 privacy controls', async () => {
  let tree: ReactTestRenderer.ReactTestRenderer | undefined;
  await ReactTestRenderer.act(() => {
    tree = ReactTestRenderer.create(
      <SafeAreaProvider>
        <ThemeProvider>
          <PrivacyDataScreen />
        </ThemeProvider>
      </SafeAreaProvider>,
    );
  });
  expect(tree?.toJSON()).toBeTruthy();
  await ReactTestRenderer.act(() => {
    tree?.unmount();
  });
});

test('HelpFeedbackScreen renders Page 38 support feedback form', async () => {
  let tree: ReactTestRenderer.ReactTestRenderer | undefined;
  await ReactTestRenderer.act(() => {
    tree = ReactTestRenderer.create(
      <SafeAreaProvider>
        <ThemeProvider>
          <HelpFeedbackScreen />
        </ThemeProvider>
      </SafeAreaProvider>,
    );
  });
  expect(tree?.toJSON()).toBeTruthy();
  await ReactTestRenderer.act(() => {
    tree?.unmount();
  });
});

test('TextChatScreen renders Page 39 Lisbon weekend conversation', async () => {
  let tree: ReactTestRenderer.ReactTestRenderer | undefined;
  await ReactTestRenderer.act(() => {
    tree = ReactTestRenderer.create(
      <SafeAreaProvider>
        <ThemeProvider>
          <TextChatScreen
            chatTitle="Lisbon weekend"
            initialMessages={[
              {
                id: 'lb-1',
                role: 'user',
                senderLabel: 'YOU',
                body: 'Help me plan a relaxed weekend in Lisbon.',
              },
              {
                id: 'lb-2',
                role: 'assistant',
                senderLabel: 'GPT-4o',
                title: 'A slow weekend in Lisbon',
                body: 'Start Saturday in Alfama with a slow walk and coffee at a miradouro. On Sunday, visit Belém and walk along the river.',
                footerText:
                  'Leave some time unplanned so you can stop wherever you like.',
                showActions: false,
              },
            ]}
          />
        </ThemeProvider>
      </SafeAreaProvider>,
    );
  });
  expect(tree?.toJSON()).toBeTruthy();
  await ReactTestRenderer.act(() => {
    tree?.unmount();
  });
});

test('TextChatScreen renders Page 40 gallery attachment state', async () => {
  let tree: ReactTestRenderer.ReactTestRenderer | undefined;
  await ReactTestRenderer.act(() => {
    tree = ReactTestRenderer.create(
      <SafeAreaProvider>
        <ThemeProvider>
          <TextChatScreen
            incomingAttachment={{
              name: 'Bottom sheet sketch.jpg',
              source: 'gallery',
            }}
            initialDraft="Can you help me build the bottom sheet in this sketch?"
          />
        </ThemeProvider>
      </SafeAreaProvider>,
    );
  });
  expect(tree?.toJSON()).toBeTruthy();
  await ReactTestRenderer.act(() => {
    tree?.unmount();
  });
});

test('TextChatScreen renders Page 41 camera attachment state', async () => {
  let tree: ReactTestRenderer.ReactTestRenderer | undefined;
  await ReactTestRenderer.act(() => {
    tree = ReactTestRenderer.create(
      <SafeAreaProvider>
        <ThemeProvider>
          <TextChatScreen
            incomingAttachment={{
              name: 'Whiteboard capture.jpg',
              source: 'camera',
            }}
            initialDraft="Can you help me build the bottom sheet in this photo?"
          />
        </ThemeProvider>
      </SafeAreaProvider>,
    );
  });
  expect(tree?.toJSON()).toBeTruthy();
  await ReactTestRenderer.act(() => {
    tree?.unmount();
  });
});

test('HistoryScreen renders Page 42 renamed chat state', async () => {
  let tree: ReactTestRenderer.ReactTestRenderer | undefined;
  await ReactTestRenderer.act(() => {
    tree = ReactTestRenderer.create(
      <SafeAreaProvider>
        <ThemeProvider>
          <HistoryScreen
            conversations={[
              {
                id: 'conv-bottom-sheet',
                title: 'Bottom sheet implementation',
                type: 'text',
                timestampLabel: '10:24 AM',
                groupLabel: 'TODAY',
                messages: [],
              },
              {
                id: 'conv-lisbon',
                title: 'A relaxed weekend in Lisbon',
                type: 'voice',
                timestampLabel: '9:41 AM',
                groupLabel: 'TODAY',
                messages: [],
              },
            ]}
          />
        </ThemeProvider>
      </SafeAreaProvider>,
    );
  });
  expect(tree?.toJSON()).toBeTruthy();
  await ReactTestRenderer.act(() => {
    tree?.unmount();
  });
});

test('HistoryScreen renders Page 43 after single chat deletion', async () => {
  let tree: ReactTestRenderer.ReactTestRenderer | undefined;
  await ReactTestRenderer.act(() => {
    tree = ReactTestRenderer.create(
      <SafeAreaProvider>
        <ThemeProvider>
          <HistoryScreen
            conversations={[
              {
                id: 'conv-lisbon',
                title: 'A relaxed weekend in Lisbon',
                type: 'voice',
                timestampLabel: '9:41 AM',
                groupLabel: 'TODAY',
                messages: [],
              },
            ]}
          />
        </ThemeProvider>
      </SafeAreaProvider>,
    );
  });
  expect(tree?.toJSON()).toBeTruthy();
  await ReactTestRenderer.act(() => {
    tree?.unmount();
  });
});

test('TellFriendScreen renders Page 44 share app options', async () => {
  let tree: ReactTestRenderer.ReactTestRenderer | undefined;
  await ReactTestRenderer.act(() => {
    tree = ReactTestRenderer.create(
      <SafeAreaProvider>
        <ThemeProvider>
          <TellFriendScreen />
        </ThemeProvider>
      </SafeAreaProvider>,
    );
  });
  expect(tree?.toJSON()).toBeTruthy();
  await ReactTestRenderer.act(() => {
    tree?.unmount();
  });
});
