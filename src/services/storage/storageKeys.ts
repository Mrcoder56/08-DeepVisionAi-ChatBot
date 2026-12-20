/**
 * Namespaced AsyncStorage keys for local persistence.
 * Additional feature-specific keys will be registered as features are implemented.
 */
export const STORAGE_KEYS = {
  ONBOARDING_COMPLETED: '@deepvisionai/onboarding_completed',
  SELECTED_MODEL: '@deepvisionai/selected_model',
  CONVERSATIONS: '@deepvisionai/conversations',
  USER_PREFERENCES: '@deepvisionai/user_preferences',
} as const;

export type StorageKey = (typeof STORAGE_KEYS)[keyof typeof STORAGE_KEYS];
