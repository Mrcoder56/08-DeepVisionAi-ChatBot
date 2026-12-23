/**
 * Phase 4 — Animation and Polish Validation Tests
 */

import React from 'react';
import * as ReactNative from 'react-native';
import ReactTestRenderer from 'react-test-renderer';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import {
  DictationWaveformCard,
  EyeLogo,
  VoiceVisualizerOrb,
} from '../src/components/common';
import { VoiceDictationScreen } from '../src/features/chat';
import { HomeScreen } from '../src/features/home';
import { VoiceConversationScreen } from '../src/features/voice';
import { audioRecorderService } from '../src/services/audio';
import { ThemeProvider } from '../src/theme';
import type { VoiceAssistantState } from '../src/types';
import { resetMicrophonePermissionForTests } from '../src/utils';
import {
  scaleHorizontal,
  scaleModerate,
  scaleVertical,
} from '../src/utils/responsive';

function wrapWithProviders(node: React.ReactElement): React.ReactElement {
  return (
    <SafeAreaProvider>
      <ThemeProvider>{node}</ThemeProvider>
    </SafeAreaProvider>
  );
}

describe('Phase 4 — Animation and Polish', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    resetMicrophonePermissionForTests();
    audioRecorderService.resetForTests();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  test('EyeLogo transitions smoothly across idle, listening, thinking, speaking, and static states', async () => {
    const states: VoiceAssistantState[] = [
      'idle',
      'listening',
      'thinking',
      'speaking',
    ];
    let tree: ReactTestRenderer.ReactTestRenderer | undefined;

    await ReactTestRenderer.act(() => {
      tree = ReactTestRenderer.create(
        wrapWithProviders(<EyeLogo size="md" state="idle" animated />),
      );
    });

    for (const nextState of states) {
      await ReactTestRenderer.act(() => {
        tree?.update(
          wrapWithProviders(<EyeLogo size="md" state={nextState} animated />),
        );
      });
      expect(tree?.toJSON()).toBeTruthy();
    }

    await ReactTestRenderer.act(() => {
      tree?.update(
        wrapWithProviders(<EyeLogo size="md" state="idle" animated={false} />),
      );
    });
    expect(tree?.toJSON()).toBeTruthy();

    await ReactTestRenderer.act(() => {
      tree?.unmount();
    });
  });

  test('VoiceVisualizerOrb transitions cleanly across cyan, thinking, and muted variants', async () => {
    let tree: ReactTestRenderer.ReactTestRenderer | undefined;

    await ReactTestRenderer.act(() => {
      tree = ReactTestRenderer.create(
        wrapWithProviders(
          <VoiceVisualizerOrb
            size={272}
            variant="cyan"
            activityLevel="subtle"
            animated
          />,
        ),
      );
    });

    await ReactTestRenderer.act(() => {
      tree?.update(
        wrapWithProviders(
          <VoiceVisualizerOrb
            size={272}
            variant="cyan"
            activityLevel="active"
            animated
          />,
        ),
      );
    });

    await ReactTestRenderer.act(() => {
      tree?.update(
        wrapWithProviders(
          <VoiceVisualizerOrb
            size={272}
            variant="thinking"
            activityLevel="active"
            animated
          />,
        ),
      );
    });

    await ReactTestRenderer.act(() => {
      tree?.update(
        wrapWithProviders(
          <VoiceVisualizerOrb
            size={272}
            variant="muted"
            activityLevel="muted"
            animated
          />,
        ),
      );
    });

    expect(tree?.toJSON()).toBeTruthy();

    await ReactTestRenderer.act(() => {
      tree?.unmount();
    });
  });

  test('DictationWaveformCard transitions between recording, converting, and paused states', async () => {
    let tree: ReactTestRenderer.ReactTestRenderer | undefined;

    await ReactTestRenderer.act(() => {
      tree = ReactTestRenderer.create(
        wrapWithProviders(
          <DictationWaveformCard variant="recording" animated />,
        ),
      );
    });

    await ReactTestRenderer.act(() => {
      tree?.update(
        wrapWithProviders(
          <DictationWaveformCard variant="converting" animated />,
        ),
      );
    });

    await ReactTestRenderer.act(() => {
      tree?.update(
        wrapWithProviders(
          <DictationWaveformCard variant="converting" animated={false} />,
        ),
      );
    });

    expect(tree?.toJSON()).toBeTruthy();

    await ReactTestRenderer.act(() => {
      tree?.unmount();
    });
  });

  test('VoiceConversationScreen cycles listening -> thinking -> speaking -> muted -> unmuted', async () => {
    let tree: ReactTestRenderer.ReactTestRenderer | undefined;

    await ReactTestRenderer.act(() => {
      tree = ReactTestRenderer.create(
        wrapWithProviders(<VoiceConversationScreen thinkingDurationMs={1200} />),
      );
    });

    // Start Recording -> Listening -> Thinking
    await ReactTestRenderer.act(async () => {
      await tree?.root
        .findByProps({ testID: 'voice-start-recording-btn' })
        .props.onPress();
    });

    await ReactTestRenderer.act(async () => {
      await tree?.root
        .findAllByProps({ testID: 'voice-done-speaking-btn' })[0]
        .props.onPress();
    });
    expect(audioRecorderService.isRecording()).toBe(false);
    expect(
      tree?.root.findAll(
        node => node.children && node.children.includes('Thinking...'),
      ).length,
    ).toBeGreaterThan(0);

    // Thinking -> Speaking (after simulated delay)
    await ReactTestRenderer.act(() => {
      jest.advanceTimersByTime(1250);
    });
    expect(
      tree?.root.findAll(
        node => node.children && node.children.includes('AI IS SPEAKING'),
      ).length,
    ).toBeGreaterThan(0);

    // Speaking -> Muted -> Unmuted
    await ReactTestRenderer.act(async () => {
      await tree?.root.findByProps({ testID: 'voice-mute-btn' }).props.onPress();
    });
    expect(
      tree?.root.findAll(
        node => node.children && node.children.includes('MICROPHONE MUTED'),
      ).length,
    ).toBeGreaterThan(0);

    await ReactTestRenderer.act(async () => {
      await tree?.root.findByProps({ testID: 'voice-mute-btn' }).props.onPress();
    });
    expect(
      tree?.root.findAll(
        node => node.children && node.children.includes('AI IS SPEAKING'),
      ).length,
    ).toBeGreaterThan(0);

    await ReactTestRenderer.act(() => {
      tree?.unmount();
    });
  });

  test('VoiceDictationScreen transitions recording -> converting -> transcript complete', async () => {
    const onConversionComplete = jest.fn();
    let tree: ReactTestRenderer.ReactTestRenderer | undefined;

    await ReactTestRenderer.act(() => {
      tree = ReactTestRenderer.create(
        wrapWithProviders(
          <VoiceDictationScreen
            convertingDurationMs={1200}
            onConversionComplete={onConversionComplete}
          />,
        ),
      );
    });

    await ReactTestRenderer.act(() => {
      tree?.root
        .findAllByProps({ testID: 'dictation-use-recording-btn' })[0]
        .props.onPress();
    });

    expect(
      tree?.root.findAll(
        node =>
          node.children && node.children.includes('Converting to text...'),
      ).length,
    ).toBeGreaterThan(0);

    await ReactTestRenderer.act(() => {
      jest.advanceTimersByTime(1250);
    });

    expect(onConversionComplete).toHaveBeenCalledWith(
      'Help me plan a relaxed weekend in Lisbon.',
    );

    await ReactTestRenderer.act(() => {
      tree?.unmount();
    });
  });

  test('Responsive scaling clamps proportions across compact and large viewports', () => {
    // Baseline 390x844 -> 1.0x
    expect(scaleHorizontal(100, 390)).toBe(100);
    expect(scaleVertical(100, 844)).toBe(100);

    // Very narrow 280px -> clamped at 0.85x
    expect(scaleHorizontal(100, 280)).toBe(85);
    // Very wide 600px -> clamped at 1.15x
    expect(scaleHorizontal(100, 600)).toBe(115);
    // Moderate scaling at 0.5 factor stays bounded
    expect(scaleModerate(100, 280, 0.5)).toBe(92.5);
  });

  test('HomeScreen and VoiceConversationScreen render cleanly on compact 320x568 viewport', async () => {
    const dimSpy = jest
      .spyOn(ReactNative, 'useWindowDimensions')
      .mockReturnValue({ width: 320, height: 568, scale: 2, fontScale: 1 });

    let homeTree: ReactTestRenderer.ReactTestRenderer | undefined;
    let voiceTree: ReactTestRenderer.ReactTestRenderer | undefined;

    await ReactTestRenderer.act(() => {
      homeTree = ReactTestRenderer.create(wrapWithProviders(<HomeScreen />));
      voiceTree = ReactTestRenderer.create(
        wrapWithProviders(<VoiceConversationScreen />),
      );
    });

    expect(homeTree?.toJSON()).toBeTruthy();
    expect(voiceTree?.toJSON()).toBeTruthy();

    await ReactTestRenderer.act(() => {
      homeTree?.unmount();
      voiceTree?.unmount();
    });
    dimSpy.mockRestore();
  });
});
