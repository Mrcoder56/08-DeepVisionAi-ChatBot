import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ROUTE_NAMES } from '../routes/routeNames';

export type RootStackParamList = {
  [ROUTE_NAMES.LAUNCH]: undefined;
  [ROUTE_NAMES.WELCOME]: undefined;
  [ROUTE_NAMES.HOME]: undefined;
  [ROUTE_NAMES.MICROPHONE_ACCESS]: undefined;
  [ROUTE_NAMES.VOICE_CONVERSATION]: undefined;
  [ROUTE_NAMES.VOICE_RECAP]: undefined;
  [ROUTE_NAMES.VOICE_UNAVAILABLE]: undefined;
  [ROUTE_NAMES.TEXT_CHAT]: undefined;
  [ROUTE_NAMES.ATTACHMENTS]: undefined;
};

export type RootStackScreenProps<T extends keyof RootStackParamList> =
  NativeStackScreenProps<RootStackParamList, T>;
