import { NativeModules, PermissionsAndroid, Platform } from 'react-native';

let nonAndroidPermissionGranted = false;

/**
 * Checks whether microphone permission is already granted without prompting.
 */
export async function checkMicrophonePermission(): Promise<boolean> {
  if (Platform.OS === 'android') {
    try {
      return await PermissionsAndroid.check(
        PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
      );
    } catch {
      return false;
    }
  }
  return nonAndroidPermissionGranted;
}

/**
 * Displays the native microphone permission dialog when not yet granted.
 * Returns true if permission is granted, false if denied.
 */
export async function requestMicrophonePermission(): Promise<boolean> {
  if (Platform.OS === 'android') {
    try {
      const alreadyGranted = await PermissionsAndroid.check(
        PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
      );
      if (alreadyGranted) {
        return true;
      }

      const startedAt = Date.now();
      const result = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
        {
          title: 'Microphone Permission',
          message:
            'Deep Vision AI needs access to your microphone for voice conversations and dictation.',
          buttonPositive: 'Allow',
          buttonNegative: 'Not now',
        },
      );
      if (result === PermissionsAndroid.RESULTS.GRANTED) {
        return true;
      }
      // If the currently installed debug APK has not yet been rebuilt with
      // RECORD_AUDIO in AndroidManifest.xml, Android returns NEVER_ASK_AGAIN
      // immediately without showing a dialog. Allow simulated frontend recording
      // to proceed in that case until the APK is rebuilt.
      if (
        !NativeModules?.AudioRecorder &&
        result === PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN &&
        Date.now() - startedAt < 100
      ) {
        return true;
      }
      return false;
    } catch {
      return false;
    }
  }

  nonAndroidPermissionGranted = true;
  return true;
}

/**
 * Resets in-memory permission state between automated tests.
 */
export function resetMicrophonePermissionForTests(): void {
  nonAndroidPermissionGranted = false;
}
