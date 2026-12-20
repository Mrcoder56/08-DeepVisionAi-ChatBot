/**
 * Centralized route name registry.
 * Routes are added incrementally during Phase 2 as each screen is implemented.
 */
export const ROUTE_NAMES = {
  LAUNCH: 'Launch',
  WELCOME: 'Welcome',
  HOME: 'Home',
  MICROPHONE_ACCESS: 'MicrophoneAccess',
  VOICE_CONVERSATION: 'VoiceConversation',
  VOICE_RECAP: 'VoiceRecap',
  VOICE_UNAVAILABLE: 'VoiceUnavailable',
  TEXT_CHAT: 'TextChat',
  ATTACHMENTS: 'Attachments',
  MODEL_SELECTOR: 'ModelSelector',
  VOICE_DICTATION: 'VoiceDictation',
  SHARE_RESPONSE: 'ShareResponse',
  REPORT_RESPONSE: 'ReportResponse',
  HISTORY: 'History',
  CONVERSATION_OPTIONS: 'ConversationOptions',
  RENAME_CHAT: 'RenameChat',
  DELETE_CHAT_CONFIRM: 'DeleteChatConfirm',
  FREE_MESSAGES: 'FreeMessages',
  PREMIUM: 'Premium',
  SUBSCRIPTION_REVIEW: 'SubscriptionReview',
  SETTINGS: 'Settings',
  SIGN_IN: 'SignIn',
  DELETE_ALL_CHATS_CONFIRM: 'DeleteAllChatsConfirm',
  DELETE_ACCOUNT_CONFIRM: 'DeleteAccountConfirm',
  ABOUT: 'About',
  PRIVACY_DATA: 'PrivacyData',
  HELP_FEEDBACK: 'HelpFeedback',
  TELL_FRIEND: 'TellFriend',
} as const;

export type RouteName = (typeof ROUTE_NAMES)[keyof typeof ROUTE_NAMES];
