import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { ChatAttachment } from '../../components/inputs';
import type { ChatMessage } from '../../features/chat';
import type {
  FreeMessagesMode,
  PremiumPlanId,
} from '../../features/subscriptions';
import { ROUTE_NAMES } from '../routes/routeNames';

export type RootStackParamList = {
  [ROUTE_NAMES.LAUNCH]: undefined;
  [ROUTE_NAMES.WELCOME]: undefined;
  [ROUTE_NAMES.HOME]: undefined;
  [ROUTE_NAMES.MICROPHONE_ACCESS]: undefined;
  [ROUTE_NAMES.VOICE_CONVERSATION]: undefined;
  [ROUTE_NAMES.VOICE_RECAP]: undefined;
  [ROUTE_NAMES.VOICE_UNAVAILABLE]: undefined;
  [ROUTE_NAMES.TEXT_CHAT]:
    | {
        attachment?: ChatAttachment | null;
        draft?: string;
        isDictatedDraft?: boolean;
        selectedModel?: string;
        chatTitle?: string;
        initialMessages?: ChatMessage[];
      }
    | undefined;
  [ROUTE_NAMES.ATTACHMENTS]: undefined;
  [ROUTE_NAMES.MODEL_SELECTOR]:
    | {
        currentModel?: string;
      }
    | undefined;
  [ROUTE_NAMES.VOICE_DICTATION]: undefined;
  [ROUTE_NAMES.SHARE_RESPONSE]:
    | {
        title?: string;
        body: string;
      }
    | undefined;
  [ROUTE_NAMES.REPORT_RESPONSE]: undefined;
  [ROUTE_NAMES.HISTORY]: undefined;
  [ROUTE_NAMES.CONVERSATION_OPTIONS]: {
    conversationId: string;
    conversationTitle: string;
  };
  [ROUTE_NAMES.RENAME_CHAT]: {
    conversationId: string;
    currentTitle: string;
  };
  [ROUTE_NAMES.DELETE_CHAT_CONFIRM]: {
    conversationId: string;
  };
  [ROUTE_NAMES.FREE_MESSAGES]:
    | {
        mode?: FreeMessagesMode;
      }
    | undefined;
  [ROUTE_NAMES.PREMIUM]:
    | {
        initialPlan?: PremiumPlanId;
      }
    | undefined;
  [ROUTE_NAMES.SUBSCRIPTION_REVIEW]: undefined;
  [ROUTE_NAMES.SETTINGS]: undefined;
  [ROUTE_NAMES.SIGN_IN]: undefined;
  [ROUTE_NAMES.DELETE_ALL_CHATS_CONFIRM]: undefined;
  [ROUTE_NAMES.DELETE_ACCOUNT_CONFIRM]: undefined;
  [ROUTE_NAMES.ABOUT]: undefined;
  [ROUTE_NAMES.PRIVACY_DATA]: undefined;
  [ROUTE_NAMES.HELP_FEEDBACK]: undefined;
  [ROUTE_NAMES.TELL_FRIEND]: undefined;
};

export type RootStackScreenProps<T extends keyof RootStackParamList> =
  NativeStackScreenProps<RootStackParamList, T>;
