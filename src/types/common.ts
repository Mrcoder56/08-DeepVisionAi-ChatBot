export type Nullable<T> = T | null;

export type Maybe<T> = T | null | undefined;

export type VoiceAssistantState =
  | 'idle'
  | 'listening'
  | 'thinking'
  | 'speaking'
  | 'muted';
