/**
 * @format
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import App from '../src/App';
import { AttachmentsScreen } from '../src/features/attachments';
import { TextChatScreen } from '../src/features/chat';
import { HomeScreen } from '../src/features/home';
import { WelcomeScreen } from '../src/features/onboarding';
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
