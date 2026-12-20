/**
 * Phase 5 — Quality Assurance Tests
 */

import React from 'react';
import * as ReactNative from 'react-native';
import { Platform } from 'react-native';
import ReactTestRenderer from 'react-test-renderer';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import {
  TextChatScreen,
  VoiceDictationScreen,
} from '../src/features/chat';
import { HistoryScreen, RenameChatScreen } from '../src/features/history';
import { HomeScreen } from '../src/features/home';
import { WelcomeScreen } from '../src/features/onboarding';
import { SettingsScreen } from '../src/features/settings';
import { PremiumScreen } from '../src/features/subscriptions';
import { HelpFeedbackScreen } from '../src/features/support';
import {
  VoiceConversationScreen,
  VoiceUnavailableScreen,
} from '../src/features/voice';
import { ROUTE_NAMES } from '../src/navigation';
import { INITIAL_CONVERSATIONS } from '../src/services/mock';
import { ThemeProvider } from '../src/theme';

const CUSTOM_INSETS = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 47, left: 0, right: 0, bottom: 34 },
};

function wrapWithProviders(node: React.ReactElement): React.ReactElement {
  return (
    <SafeAreaProvider initialMetrics={CUSTOM_INSETS}>
      <ThemeProvider>{node}</ThemeProvider>
    </SafeAreaProvider>
  );
}

describe('Phase 5 Flow 1 — Android & iOS platform layouts', () => {
  const originalOS = Platform.OS;

  afterEach(() => {
    Object.defineProperty(Platform, 'OS', {
      configurable: true,
      value: originalOS,
    });
  });

  test.each(['ios', 'android'] as const)(
    'Keyboard-aware screens render cleanly on %s with safe-area insets',
    async os => {
      Object.defineProperty(Platform, 'OS', {
        configurable: true,
        value: os,
      });

      let chatTree: ReactTestRenderer.ReactTestRenderer | undefined;
      let renameTree: ReactTestRenderer.ReactTestRenderer | undefined;
      let feedbackTree: ReactTestRenderer.ReactTestRenderer | undefined;

      await ReactTestRenderer.act(() => {
        chatTree = ReactTestRenderer.create(
          wrapWithProviders(<TextChatScreen />),
        );
        renameTree = ReactTestRenderer.create(
          wrapWithProviders(<RenameChatScreen />),
        );
        feedbackTree = ReactTestRenderer.create(
          wrapWithProviders(<HelpFeedbackScreen />),
        );
      });

      expect(chatTree?.toJSON()).toBeTruthy();
      expect(renameTree?.toJSON()).toBeTruthy();
      expect(feedbackTree?.toJSON()).toBeTruthy();

      await ReactTestRenderer.act(() => {
        chatTree?.unmount();
        renameTree?.unmount();
        feedbackTree?.unmount();
      });
    },
  );
});

describe('Phase 5 Flow 2 — Different screen sizes & aspect ratios', () => {
  test.each([
    { label: 'Compact (320x568)', width: 320, height: 568 },
    { label: 'Baseline (390x844)', width: 390, height: 844 },
    { label: 'Large (430x932)', width: 430, height: 932 },
  ])(
    'Core and scrollable screens render cleanly at $label',
    async ({ width, height }) => {
      const dimSpy = jest
        .spyOn(ReactNative, 'useWindowDimensions')
        .mockReturnValue({ width, height, scale: 2, fontScale: 1 });

      const trees: Array<ReactTestRenderer.ReactTestRenderer | undefined> = [];
      const screens = [
        <WelcomeScreen key="welcome" />,
        <HomeScreen key="home" />,
        <TextChatScreen
          key="chat"
          initialMessages={INITIAL_CONVERSATIONS[0].messages}
        />,
        <HistoryScreen key="history" conversations={INITIAL_CONVERSATIONS} />,
        <PremiumScreen key="premium" />,
        <SettingsScreen key="settings" />,
      ];

      await ReactTestRenderer.act(() => {
        for (const screen of screens) {
          trees.push(ReactTestRenderer.create(wrapWithProviders(screen)));
        }
      });

      for (const tree of trees) {
        expect(tree?.toJSON()).toBeTruthy();
      }

      await ReactTestRenderer.act(() => {
        for (const tree of trees) {
          tree?.unmount();
        }
      });

      dimSpy.mockRestore();
    },
  );
});

describe('Phase 5 Flow 3 — Navigation consistency', () => {
  test('All 28 route names in ROUTE_NAMES are unique and non-empty', () => {
    const values = Object.values(ROUTE_NAMES);
    expect(values).toHaveLength(28);
    expect(new Set(values).size).toBe(28);
    for (const name of values) {
      expect(name.length).toBeGreaterThan(0);
    }
  });
});

describe('Phase 5 Flow 4 — Interactive components', () => {
  test('TextChatScreen sends a message via ChatComposer and renders simulated AI reply', async () => {
    let tree: ReactTestRenderer.ReactTestRenderer | undefined;

    await ReactTestRenderer.act(() => {
      tree = ReactTestRenderer.create(
        wrapWithProviders(<TextChatScreen selectedModel="GPT-4o" />),
      );
    });

    await ReactTestRenderer.act(() => {
      tree?.root
        .findByProps({ testID: 'chat-composer-input' })
        .props.onChangeText('Build a React Native bottom sheet');
    });

    await ReactTestRenderer.act(() => {
      tree?.root.findByProps({ testID: 'composer-send-btn' }).props.onPress();
    });

    expect(
      tree?.root.findAll(
        node =>
          node.children && node.children.includes('Build it as three layers'),
      ).length,
    ).toBeGreaterThan(0);

    await ReactTestRenderer.act(() => {
      tree?.root
        .findByProps({ testID: 'composer-search-btn' })
        .props.onPress();
    });

    await ReactTestRenderer.act(() => {
      tree?.unmount();
    });
  });

  test('HistoryScreen search input filters conversation list', async () => {
    let tree: ReactTestRenderer.ReactTestRenderer | undefined;

    await ReactTestRenderer.act(() => {
      tree = ReactTestRenderer.create(
        wrapWithProviders(
          <HistoryScreen conversations={INITIAL_CONVERSATIONS} />,
        ),
      );
    });

    await ReactTestRenderer.act(() => {
      tree?.root
        .findByProps({ testID: 'history-search-input' })
        .props.onChangeText('Lisbon');
    });

    expect(
      tree?.root.findAllByProps({ testID: 'history-item-conv-lisbon' }).length,
    ).toBeGreaterThan(0);
    expect(
      tree?.root.findAllByProps({ testID: 'history-item-conv-bottom-sheet' }),
    ).toHaveLength(0);

    await ReactTestRenderer.act(() => {
      tree?.unmount();
    });
  });
});

describe('Phase 5 Flow 5 — Loading, empty, and edge states', () => {
  test('HistoryScreen handles empty list and no-match search query cleanly', async () => {
    let emptyTree: ReactTestRenderer.ReactTestRenderer | undefined;
    let searchTree: ReactTestRenderer.ReactTestRenderer | undefined;

    await ReactTestRenderer.act(() => {
      emptyTree = ReactTestRenderer.create(
        wrapWithProviders(<HistoryScreen conversations={[]} />),
      );
      searchTree = ReactTestRenderer.create(
        wrapWithProviders(
          <HistoryScreen conversations={INITIAL_CONVERSATIONS} />,
        ),
      );
    });

    expect(
      emptyTree?.root.findAll(
        node => node.children && node.children.includes('No saved chats'),
      ).length,
    ).toBeGreaterThan(0);

    await ReactTestRenderer.act(() => {
      searchTree?.root
        .findByProps({ testID: 'history-search-input' })
        .props.onChangeText('nonexistent-query-xyz');
    });

    expect(
      searchTree?.root.findAllByProps({ testID: 'history-item-conv-lisbon' }),
    ).toHaveLength(0);

    await ReactTestRenderer.act(() => {
      emptyTree?.unmount();
      searchTree?.unmount();
    });
  });

  test('Loading/processing and unavailable edge states render cleanly', async () => {
    let chatEmptyTree: ReactTestRenderer.ReactTestRenderer | undefined;
    let thinkingTree: ReactTestRenderer.ReactTestRenderer | undefined;
    let convertingTree: ReactTestRenderer.ReactTestRenderer | undefined;
    let unavailableTree: ReactTestRenderer.ReactTestRenderer | undefined;

    await ReactTestRenderer.act(() => {
      chatEmptyTree = ReactTestRenderer.create(
        wrapWithProviders(<TextChatScreen />),
      );
      thinkingTree = ReactTestRenderer.create(
        wrapWithProviders(
          <VoiceConversationScreen
            initialMode="thinking"
            thinkingDurationMs={0}
          />,
        ),
      );
      convertingTree = ReactTestRenderer.create(
        wrapWithProviders(
          <VoiceDictationScreen
            initialMode="converting"
            convertingDurationMs={0}
          />,
        ),
      );
      unavailableTree = ReactTestRenderer.create(
        wrapWithProviders(<VoiceUnavailableScreen />),
      );
    });

    expect(
      chatEmptyTree?.root.findByProps({ testID: 'text-chat-suggestion-card' }),
    ).toBeTruthy();
    expect(
      thinkingTree?.root.findAll(
        node => node.children && node.children.includes('Thinking...'),
      ).length,
    ).toBeGreaterThan(0);
    expect(
      convertingTree?.root.findAll(
        node =>
          node.children && node.children.includes('Converting to text...'),
      ).length,
    ).toBeGreaterThan(0);
    expect(
      unavailableTree?.root.findAllByProps({
        testID: 'voice-unavail-retry-btn',
      }).length,
    ).toBeGreaterThan(0);

    await ReactTestRenderer.act(() => {
      chatEmptyTree?.unmount();
      thinkingTree?.unmount();
      convertingTree?.unmount();
      unavailableTree?.unmount();
    });
  });
});
