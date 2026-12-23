import { NativeModules } from 'react-native';

interface NativeAudioRecorderModule {
  startRecording(): Promise<string>;
  stopRecording(): Promise<{ filePath: string | null; durationMs: number }>;
  isRecording(): Promise<boolean>;
  getAmplitude(): Promise<number>;
}

export interface RecordingStartResult {
  started: boolean;
  filePath: string | null;
  nativeBacked: boolean;
}

export interface RecordingStopResult {
  filePath: string | null;
  durationMs: number;
}

let activeRecording = false;
let recordingStartedAt = 0;

function getNativeModule(): NativeAudioRecorderModule | null {
  const mod = NativeModules?.AudioRecorder as
    | NativeAudioRecorderModule
    | undefined;
  if (
    mod &&
    typeof mod.startRecording === 'function' &&
    typeof mod.stopRecording === 'function'
  ) {
    return mod;
  }
  return null;
}

/**
 * Cross-platform microphone recorder backed by the native Android MediaRecorder
 * module (AudioRecorderModule.kt), with safe fallback when running in Jest or
 * environments without the native module linked.
 */
export const audioRecorderService = {
  isNativeAvailable(): boolean {
    return getNativeModule() !== null;
  },

  isRecording(): boolean {
    return activeRecording;
  },

  async startRecording(): Promise<RecordingStartResult> {
    const nativeModule = getNativeModule();
    if (nativeModule) {
      const filePath = await nativeModule.startRecording();
      activeRecording = true;
      recordingStartedAt = Date.now();
      return {
        started: true,
        filePath,
        nativeBacked: true,
      };
    }

    // Fallback for Jest / non-native JS test environments
    activeRecording = true;
    recordingStartedAt = Date.now();
    return {
      started: true,
      filePath: null,
      nativeBacked: false,
    };
  },

  async stopRecording(): Promise<RecordingStopResult> {
    const nativeModule = getNativeModule();
    if (nativeModule) {
      try {
        const result = await nativeModule.stopRecording();
        activeRecording = false;
        recordingStartedAt = 0;
        return {
          filePath: result?.filePath ?? null,
          durationMs: result?.durationMs ?? 0,
        };
      } catch {
        activeRecording = false;
        recordingStartedAt = 0;
        return { filePath: null, durationMs: 0 };
      }
    }

    const durationMs = activeRecording
      ? Math.max(0, Date.now() - recordingStartedAt)
      : 0;
    activeRecording = false;
    recordingStartedAt = 0;
    return { filePath: null, durationMs };
  },

  async getAmplitude(): Promise<number> {
    const nativeModule = getNativeModule();
    if (nativeModule && activeRecording) {
      try {
        return await nativeModule.getAmplitude();
      } catch {
        return 0;
      }
    }
    return 0;
  },

  resetForTests(): void {
    activeRecording = false;
    recordingStartedAt = 0;
  },
};
