/**
 * Phase 3 — Navigation and Interaction Flow Tests
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import App from '../src/App';
import { audioRecorderService } from '../src/services/audio';
import { mockConversationRepository } from '../src/services/mock';
import { resetMicrophonePermissionForTests } from '../src/utils';

async function renderAppAndAdvanceLaunch(): Promise<ReactTestRenderer.ReactTestRenderer> {
  let tree: ReactTestRenderer.ReactTestRenderer | undefined;
  await ReactTestRenderer.act(() => {
    tree = ReactTestRenderer.create(<App />);
  });
  await ReactTestRenderer.act(() => {
    jest.advanceTimersByTime(2500);
  });
  if (!tree) {
    throw new Error('Failed to render App');
  }
  return tree;
}

describe('Flow 1 — Core screen navigation', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  test('Launch transitions to Welcome, and Get started replaces to Home', async () => {
    const tree = await renderAppAndAdvanceLaunch();

    const getStartedBtn = tree.root.findByProps({
      testID: 'welcome-get-started-btn',
    });
    await ReactTestRenderer.act(() => {
      getStartedBtn.props.onPress();
    });

    expect(
      tree.root.findByProps({ testID: 'home-menu-btn' }),
    ).toBeTruthy();

    await ReactTestRenderer.act(() => {
      tree.unmount();
    });
  });

  test('Welcome -> SignIn -> Continue with Google resets to Home', async () => {
    const tree = await renderAppAndAdvanceLaunch();

    const signInBtn = tree.root.findByProps({
      testID: 'welcome-google-signin-btn',
    });
    await ReactTestRenderer.act(() => {
      signInBtn.props.onPress();
    });

    const continueGoogleBtn = tree.root.findByProps({
      testID: 'signin-google-btn',
    });
    await ReactTestRenderer.act(async () => {
      await continueGoogleBtn.props.onPress();
    });

    expect(
      tree.root.findByProps({ testID: 'home-menu-btn' }),
    ).toBeTruthy();

    await ReactTestRenderer.act(() => {
      tree.unmount();
    });
  });
});

describe('Flow 2 — Voice and text mode transitions', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    resetMicrophonePermissionForTests();
    audioRecorderService.resetForTests();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  test('Home -> Allow microphone -> Voice Recording screen (Start Recording -> Stop Recording -> VoiceRecap)', async () => {
    const tree = await renderAppAndAdvanceLaunch();

    await ReactTestRenderer.act(() => {
      tree.root
        .findByProps({ testID: 'welcome-get-started-btn' })
        .props.onPress();
    });

    // Screen 1: Open Microphone Permission Screen
    await ReactTestRenderer.act(() => {
      tree.root
        .findByProps({ testID: 'home-start-voice-btn' })
        .props.onPress();
    });

    expect(
      tree.root.findByProps({ testID: 'mic-access-allow-btn' }),
    ).toBeTruthy();

    // Tap Allow microphone -> goes straight to Start Recording screen (NOT auto-recording)
    await ReactTestRenderer.act(async () => {
      await tree.root
        .findByProps({ testID: 'mic-access-allow-btn' })
        .props.onPress();
    });

    expect(
      tree.root.findByProps({ testID: 'voice-start-recording-btn' }),
    ).toBeTruthy();
    expect(audioRecorderService.isRecording()).toBe(false);

    // Tap Start Recording -> real recorder starts and UI enters active recording state
    await ReactTestRenderer.act(async () => {
      await tree.root
        .findByProps({ testID: 'voice-start-recording-btn' })
        .props.onPress();
    });

    expect(audioRecorderService.isRecording()).toBe(true);
    expect(
      tree.root.findAllByProps({ testID: 'voice-done-speaking-btn' }).length,
    ).toBeGreaterThan(0);

    // Tap Stop recording -> real recorder stops cleanly
    await ReactTestRenderer.act(async () => {
      await tree.root
        .findAllByProps({ testID: 'voice-done-speaking-btn' })[0]
        .props.onPress();
    });

    expect(audioRecorderService.isRecording()).toBe(false);

    await ReactTestRenderer.act(async () => {
      await tree.root.findByProps({ testID: 'voice-end-btn' }).props.onPress();
    });

    expect(
      tree.root.findByProps({ testID: 'recap-continue-text-btn' }),
    ).toBeTruthy();

    await ReactTestRenderer.act(() => {
      tree.root
        .findByProps({ testID: 'recap-continue-text-btn' })
        .props.onPress();
    });

    expect(
      tree.root.findByProps({ testID: 'text-chat-voice-pill' }),
    ).toBeTruthy();
    expect(
      tree.root.findAll(
        node => node.children && node.children.includes('Lisbon weekend'),
      ).length,
    ).toBeGreaterThan(0);

    await ReactTestRenderer.act(() => {
      tree.unmount();
    });
  });

  test('Home -> TextChat -> Switch to voice -> Allow microphone -> Start Recording screen', async () => {
    const tree = await renderAppAndAdvanceLaunch();

    await ReactTestRenderer.act(() => {
      tree.root
        .findByProps({ testID: 'welcome-get-started-btn' })
        .props.onPress();
    });

    await ReactTestRenderer.act(() => {
      tree.root
        .findByProps({ testID: 'home-switch-text-btn' })
        .props.onPress();
    });

    await ReactTestRenderer.act(() => {
      tree.root
        .findByProps({ testID: 'text-chat-voice-pill' })
        .props.onPress();
    });

    await ReactTestRenderer.act(async () => {
      await tree.root
        .findByProps({ testID: 'mic-access-allow-btn' })
        .props.onPress();
    });

    expect(
      tree.root.findByProps({ testID: 'voice-start-recording-btn' }),
    ).toBeTruthy();

    await ReactTestRenderer.act(async () => {
      await tree.root
        .findByProps({ testID: 'voice-start-recording-btn' })
        .props.onPress();
    });

    expect(audioRecorderService.isRecording()).toBe(true);
    expect(
      tree.root.findAllByProps({ testID: 'voice-done-speaking-btn' }).length,
    ).toBeGreaterThan(0);

    await ReactTestRenderer.act(async () => {
      await tree.root.findByProps({ testID: 'voice-end-btn' }).props.onPress();
    });
    expect(audioRecorderService.isRecording()).toBe(false);

    await ReactTestRenderer.act(() => {
      tree.unmount();
    });
  });
});

describe('Flow 3 — Chat history interactions', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    mockConversationRepository.resetMockData();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  test('History -> RenameChat updates title and opens with renamed title', async () => {
    const tree = await renderAppAndAdvanceLaunch();

    await ReactTestRenderer.act(() => {
      tree.root
        .findByProps({ testID: 'welcome-get-started-btn' })
        .props.onPress();
    });

    await ReactTestRenderer.act(() => {
      tree.root.findByProps({ testID: 'home-menu-btn' }).props.onPress();
    });

    await ReactTestRenderer.act(() => {
      tree.root
        .findByProps({ testID: 'history-options-conv-bottom-sheet' })
        .props.onPress();
    });

    await ReactTestRenderer.act(() => {
      tree.root
        .findByProps({ testID: 'conv-options-rename-btn' })
        .props.onPress();
    });

    await ReactTestRenderer.act(() => {
      tree.root
        .findByProps({ testID: 'rename-chat-input' })
        .props.onChangeText('Bottom sheet architecture');
    });

    await ReactTestRenderer.act(async () => {
      await tree.root
        .findByProps({ testID: 'rename-chat-save-btn' })
        .props.onPress();
    });

    expect(
      tree.root.findAll(
        node =>
          node.children &&
          node.children.includes('Bottom sheet architecture'),
      ).length,
    ).toBeGreaterThan(0);

    await ReactTestRenderer.act(() => {
      tree.root
        .findAllByProps({ testID: 'history-item-conv-bottom-sheet' })[0]
        .props.onPress();
    });

    expect(
      tree.root.findByProps({ testID: 'text-chat-voice-pill' }),
    ).toBeTruthy();
    expect(
      tree.root.findAll(
        node =>
          node.children &&
          node.children.includes('Bottom sheet architecture'),
      ).length,
    ).toBeGreaterThan(0);

    await ReactTestRenderer.act(() => {
      tree.unmount();
    });
  });

  test('History -> ConversationOptions -> DeleteChatConfirm removes item', async () => {
    const tree = await renderAppAndAdvanceLaunch();

    await ReactTestRenderer.act(() => {
      tree.root
        .findByProps({ testID: 'welcome-get-started-btn' })
        .props.onPress();
    });

    await ReactTestRenderer.act(() => {
      tree.root.findByProps({ testID: 'home-menu-btn' }).props.onPress();
    });

    await ReactTestRenderer.act(() => {
      tree.root
        .findByProps({ testID: 'history-options-conv-bottom-sheet' })
        .props.onPress();
    });

    await ReactTestRenderer.act(() => {
      tree.root
        .findByProps({ testID: 'conv-options-delete-btn' })
        .props.onPress();
    });

    await ReactTestRenderer.act(async () => {
      await tree.root
        .findByProps({ testID: 'delete-chat-confirm-btn' })
        .props.onPress();
    });

    expect(
      tree.root.findAllByProps({ testID: 'history-item-conv-bottom-sheet' }),
    ).toHaveLength(0);
    expect(
      tree.root.findAllByProps({ testID: 'history-item-conv-lisbon' }).length,
    ).toBeGreaterThan(0);

    await ReactTestRenderer.act(() => {
      tree.unmount();
    });
  });
});

describe('Flow 4 — Dialogs and modals', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    mockConversationRepository.resetMockData();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  test('TextChat -> ShareResponse and ReportResponse modals dismiss cleanly', async () => {
    const tree = await renderAppAndAdvanceLaunch();

    await ReactTestRenderer.act(() => {
      tree.root
        .findByProps({ testID: 'welcome-get-started-btn' })
        .props.onPress();
    });

    await ReactTestRenderer.act(() => {
      tree.root.findByProps({ testID: 'home-menu-btn' }).props.onPress();
    });

    await ReactTestRenderer.act(() => {
      tree.root
        .findAllByProps({ testID: 'history-item-conv-bottom-sheet' })[0]
        .props.onPress();
    });

    await ReactTestRenderer.act(() => {
      tree.root.findByProps({ testID: 'msg-share-bs-2' }).props.onPress();
    });

    expect(
      tree.root.findByProps({ testID: 'share-close-btn' }),
    ).toBeTruthy();

    await ReactTestRenderer.act(() => {
      tree.root.findByProps({ testID: 'share-close-btn' }).props.onPress();
    });

    expect(
      tree.root.findByProps({ testID: 'msg-flag-bs-2' }),
    ).toBeTruthy();

    await ReactTestRenderer.act(() => {
      tree.root.findByProps({ testID: 'msg-flag-bs-2' }).props.onPress();
    });

    expect(
      tree.root.findByProps({ testID: 'report-cancel-btn' }),
    ).toBeTruthy();

    await ReactTestRenderer.act(() => {
      tree.root.findByProps({ testID: 'report-cancel-btn' }).props.onPress();
    });

    expect(
      tree.root.findByProps({ testID: 'text-chat-voice-pill' }),
    ).toBeTruthy();

    await ReactTestRenderer.act(() => {
      tree.unmount();
    });
  });

  test('DeleteChatConfirm dialog Cancel returns to ConversationOptions without deleting', async () => {
    const tree = await renderAppAndAdvanceLaunch();

    await ReactTestRenderer.act(() => {
      tree.root
        .findByProps({ testID: 'welcome-get-started-btn' })
        .props.onPress();
    });

    await ReactTestRenderer.act(() => {
      tree.root.findByProps({ testID: 'home-menu-btn' }).props.onPress();
    });

    await ReactTestRenderer.act(() => {
      tree.root
        .findByProps({ testID: 'history-options-conv-bottom-sheet' })
        .props.onPress();
    });

    await ReactTestRenderer.act(() => {
      tree.root
        .findByProps({ testID: 'conv-options-delete-btn' })
        .props.onPress();
    });

    await ReactTestRenderer.act(() => {
      tree.root
        .findByProps({ testID: 'delete-chat-cancel-btn' })
        .props.onPress();
    });

    expect(
      tree.root.findByProps({ testID: 'conv-options-done-btn' }),
    ).toBeTruthy();
    expect(mockConversationRepository.getSnapshot()).toHaveLength(2);

    await ReactTestRenderer.act(() => {
      tree.unmount();
    });
  });
});

describe('Flow 5 — Model selection', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  test('TextChat -> ModelSelector -> select Claude 3.7 -> confirm updates TextChat model pill', async () => {
    const tree = await renderAppAndAdvanceLaunch();

    await ReactTestRenderer.act(() => {
      tree.root
        .findByProps({ testID: 'welcome-get-started-btn' })
        .props.onPress();
    });

    await ReactTestRenderer.act(() => {
      tree.root
        .findByProps({ testID: 'home-switch-text-btn' })
        .props.onPress();
    });

    await ReactTestRenderer.act(() => {
      tree.root
        .findByProps({ testID: 'text-chat-model-pill' })
        .props.onPress();
    });

    await ReactTestRenderer.act(() => {
      tree.root
        .findAllByProps({ testID: 'model-option-claude-3.7' })[0]
        .props.onPress();
    });

    await ReactTestRenderer.act(() => {
      tree.root
        .findByProps({ testID: 'models-confirm-btn' })
        .props.onPress();
    });

    expect(
      tree.root.findAll(
        node => node.children && node.children.includes('Claude 3.7'),
      ).length,
    ).toBeGreaterThan(0);

    await ReactTestRenderer.act(() => {
      tree.unmount();
    });
  });

  test('TextChat -> ModelSelector -> Close preserves existing model', async () => {
    const tree = await renderAppAndAdvanceLaunch();

    await ReactTestRenderer.act(() => {
      tree.root
        .findByProps({ testID: 'welcome-get-started-btn' })
        .props.onPress();
    });

    await ReactTestRenderer.act(() => {
      tree.root
        .findByProps({ testID: 'home-switch-text-btn' })
        .props.onPress();
    });

    await ReactTestRenderer.act(() => {
      tree.root
        .findByProps({ testID: 'text-chat-model-pill' })
        .props.onPress();
    });

    await ReactTestRenderer.act(() => {
      tree.root
        .findAllByProps({ testID: 'model-option-o3-mini' })[0]
        .props.onPress();
    });

    await ReactTestRenderer.act(() => {
      tree.root.findByProps({ testID: 'models-close-btn' }).props.onPress();
    });

    expect(
      tree.root.findAll(
        node => node.children && node.children.includes('GPT-4o'),
      ).length,
    ).toBeGreaterThan(0);

    await ReactTestRenderer.act(() => {
      tree.unmount();
    });
  });
});

describe('Flow 6 — Attachment flows', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  test.each([
    {
      btnTestID: 'attachments-files-btn',
      expectedFile: 'Bottom sheet notes.pdf',
    },
    {
      btnTestID: 'attachments-gallery-btn',
      expectedFile: 'Bottom sheet sketch.jpg',
    },
    {
      btnTestID: 'attachments-camera-btn',
      expectedFile: 'Whiteboard capture.jpg',
    },
  ])(
    'TextChat -> Attachments ($btnTestID) attaches $expectedFile and can be removed',
    async ({ btnTestID, expectedFile }) => {
      const tree = await renderAppAndAdvanceLaunch();

      await ReactTestRenderer.act(() => {
        tree.root
          .findByProps({ testID: 'welcome-get-started-btn' })
          .props.onPress();
      });

      await ReactTestRenderer.act(() => {
        tree.root
          .findByProps({ testID: 'home-switch-text-btn' })
          .props.onPress();
      });

      await ReactTestRenderer.act(() => {
        tree.root
          .findByProps({ testID: 'composer-attach-btn' })
          .props.onPress();
      });

      await ReactTestRenderer.act(() => {
        tree.root.findAllByProps({ testID: btnTestID })[0].props.onPress();
      });

      expect(
        tree.root.findByProps({ testID: 'composer-attachment-row' }),
      ).toBeTruthy();
      expect(
        tree.root.findAll(
          node => node.children && node.children.includes(expectedFile),
        ).length,
      ).toBeGreaterThan(0);

      await ReactTestRenderer.act(() => {
        tree.root
          .findByProps({ testID: 'composer-remove-attachment-btn' })
          .props.onPress();
      });

      expect(
        tree.root.findAllByProps({ testID: 'composer-attachment-row' }),
      ).toHaveLength(0);

      await ReactTestRenderer.act(() => {
        tree.unmount();
      });
    },
  );
});

describe('Flow 7 — Settings navigation', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    mockConversationRepository.resetMockData();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  test('Settings -> About -> PrivacyData -> Back to Settings, plus HelpFeedback and TellFriend', async () => {
    const tree = await renderAppAndAdvanceLaunch();

    await ReactTestRenderer.act(() => {
      tree.root
        .findByProps({ testID: 'welcome-get-started-btn' })
        .props.onPress();
    });

    await ReactTestRenderer.act(() => {
      tree.root.findByProps({ testID: 'home-menu-btn' }).props.onPress();
    });

    await ReactTestRenderer.act(() => {
      tree.root
        .findByProps({ testID: 'history-settings-btn' })
        .props.onPress();
    });

    await ReactTestRenderer.act(() => {
      tree.root
        .findAllByProps({ testID: 'settings-about-btn' })[0]
        .props.onPress();
    });

    await ReactTestRenderer.act(() => {
      tree.root
        .findAllByProps({ testID: 'about-privacy-btn' })[0]
        .props.onPress();
    });

    await ReactTestRenderer.act(() => {
      tree.root
        .findByProps({ testID: 'privacy-back-settings-btn' })
        .props.onPress();
    });

    expect(
      tree.root.findAllByProps({ testID: 'settings-feedback-btn' }).length,
    ).toBeGreaterThan(0);

    await ReactTestRenderer.act(() => {
      tree.root
        .findAllByProps({ testID: 'settings-feedback-btn' })[0]
        .props.onPress();
    });

    await ReactTestRenderer.act(() => {
      tree.root
        .findByProps({ testID: 'feedback-report-problem-btn' })
        .props.onPress();
    });

    await ReactTestRenderer.act(() => {
      tree.root.findByProps({ testID: 'report-cancel-btn' }).props.onPress();
    });

    await ReactTestRenderer.act(() => {
      tree.root.findByProps({ testID: 'feedback-back-btn' }).props.onPress();
    });

    await ReactTestRenderer.act(() => {
      tree.root
        .findAllByProps({ testID: 'settings-tell-friend-btn' })[0]
        .props.onPress();
    });

    await ReactTestRenderer.act(() => {
      tree.root.findByProps({ testID: 'tell-friend-done-btn' }).props.onPress();
    });

    expect(
      tree.root.findAllByProps({ testID: 'settings-delete-chats-btn' }).length,
    ).toBeGreaterThan(0);

    await ReactTestRenderer.act(() => {
      tree.unmount();
    });
  });

  test('Settings Log out switches to Guest view, and DeleteAllChatsConfirm clears History', async () => {
    const tree = await renderAppAndAdvanceLaunch();

    await ReactTestRenderer.act(() => {
      tree.root
        .findByProps({ testID: 'welcome-get-started-btn' })
        .props.onPress();
    });

    await ReactTestRenderer.act(() => {
      tree.root.findByProps({ testID: 'home-menu-btn' }).props.onPress();
    });

    await ReactTestRenderer.act(() => {
      tree.root
        .findByProps({ testID: 'history-settings-btn' })
        .props.onPress();
    });

    await ReactTestRenderer.act(async () => {
      await tree.root
        .findAllByProps({ testID: 'settings-logout-btn' })[0]
        .props.onPress();
    });

    expect(
      tree.root.findByProps({ testID: 'settings-google-signin-btn' }),
    ).toBeTruthy();

    await ReactTestRenderer.act(() => {
      tree.root
        .findAllByProps({ testID: 'settings-delete-chats-btn' })[0]
        .props.onPress();
    });

    await ReactTestRenderer.act(async () => {
      await tree.root
        .findByProps({ testID: 'delete-all-chats-confirm-btn' })
        .props.onPress();
    });

    expect(mockConversationRepository.getSnapshot()).toHaveLength(0);
    expect(
      tree.root.findAllByProps({ testID: 'history-item-conv-bottom-sheet' }),
    ).toHaveLength(0);

    await ReactTestRenderer.act(() => {
      tree.unmount();
    });
  });

  test('Settings DeleteAccountConfirm resets stack to Welcome', async () => {
    const tree = await renderAppAndAdvanceLaunch();

    await ReactTestRenderer.act(() => {
      tree.root
        .findByProps({ testID: 'welcome-google-signin-btn' })
        .props.onPress();
    });

    await ReactTestRenderer.act(async () => {
      await tree.root
        .findByProps({ testID: 'signin-google-btn' })
        .props.onPress();
    });

    await ReactTestRenderer.act(() => {
      tree.root.findByProps({ testID: 'home-menu-btn' }).props.onPress();
    });

    await ReactTestRenderer.act(() => {
      tree.root
        .findByProps({ testID: 'history-settings-btn' })
        .props.onPress();
    });

    await ReactTestRenderer.act(() => {
      tree.root
        .findAllByProps({ testID: 'settings-delete-account-btn' })[0]
        .props.onPress();
    });

    await ReactTestRenderer.act(async () => {
      await tree.root
        .findByProps({ testID: 'delete-account-confirm-btn' })
        .props.onPress();
    });

    expect(
      tree.root.findByProps({ testID: 'welcome-get-started-btn' }),
    ).toBeTruthy();

    await ReactTestRenderer.act(() => {
      tree.unmount();
    });
  });
});

describe('Flow 8 — Subscription flows', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  test('Home -> FreeMessages -> Premium (monthly) -> SubscriptionReview -> Review plans -> Done returns to Home', async () => {
    const tree = await renderAppAndAdvanceLaunch();

    await ReactTestRenderer.act(() => {
      tree.root
        .findByProps({ testID: 'welcome-get-started-btn' })
        .props.onPress();
    });

    await ReactTestRenderer.act(() => {
      tree.root.findByProps({ testID: 'home-sparkle-btn' }).props.onPress();
    });

    expect(
      tree.root.findByProps({ testID: 'free-msgs-continue-btn' }),
    ).toBeTruthy();

    await ReactTestRenderer.act(() => {
      tree.root
        .findByProps({ testID: 'free-msgs-premium-btn' })
        .props.onPress();
    });

    await ReactTestRenderer.act(() => {
      tree.root
        .findByProps({ testID: 'premium-plan-monthly' })
        .props.onPress();
    });

    await ReactTestRenderer.act(() => {
      tree.root
        .findByProps({ testID: 'premium-continue-btn' })
        .props.onPress();
    });

    expect(
      tree.root.findByProps({ testID: 'sub-review-done-btn' }),
    ).toBeTruthy();

    await ReactTestRenderer.act(() => {
      tree.root
        .findByProps({ testID: 'sub-review-plans-btn' })
        .props.onPress();
    });

    expect(
      tree.root.findByProps({ testID: 'premium-continue-btn' }),
    ).toBeTruthy();

    await ReactTestRenderer.act(() => {
      tree.root
        .findByProps({ testID: 'premium-continue-btn' })
        .props.onPress();
    });

    await ReactTestRenderer.act(() => {
      tree.root
        .findByProps({ testID: 'sub-review-done-btn' })
        .props.onPress();
    });

    expect(
      tree.root.findAllByProps({ testID: 'home-start-voice-btn' }).length,
    ).toBeGreaterThan(0);

    await ReactTestRenderer.act(() => {
      tree.unmount();
    });
  });

  test('Settings -> Subscription -> Premium -> Close returns to Settings', async () => {
    const tree = await renderAppAndAdvanceLaunch();

    await ReactTestRenderer.act(() => {
      tree.root
        .findByProps({ testID: 'welcome-get-started-btn' })
        .props.onPress();
    });

    await ReactTestRenderer.act(() => {
      tree.root.findByProps({ testID: 'home-menu-btn' }).props.onPress();
    });

    await ReactTestRenderer.act(() => {
      tree.root
        .findByProps({ testID: 'history-settings-btn' })
        .props.onPress();
    });

    await ReactTestRenderer.act(() => {
      tree.root
        .findAllByProps({ testID: 'settings-subscription-btn' })[0]
        .props.onPress();
    });

    expect(
      tree.root.findByProps({ testID: 'premium-continue-btn' }),
    ).toBeTruthy();

    await ReactTestRenderer.act(() => {
      tree.root.findByProps({ testID: 'premium-close-btn' }).props.onPress();
    });

    expect(
      tree.root.findAllByProps({ testID: 'settings-subscription-btn' }).length,
    ).toBeGreaterThan(0);

    await ReactTestRenderer.act(() => {
      tree.unmount();
    });
  });
});
