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
} as const;

export type RouteName = (typeof ROUTE_NAMES)[keyof typeof ROUTE_NAMES];
