import type { AuthRepository, AuthUser } from '../contracts';

const SIGNED_IN_MOCK_USER: AuthUser = {
  uid: 'mock-user-jerry',
  displayName: 'Mr. Jerry',
  email: 'jerry@example.com',
  isGuest: false,
};

const GUEST_MOCK_USER: AuthUser = {
  uid: 'mock-guest',
  displayName: 'Guest',
  isGuest: true,
};

let currentUser: AuthUser = SIGNED_IN_MOCK_USER;
const listeners = new Set<() => void>();

function notifyListeners(): void {
  listeners.forEach(listener => listener());
}

/**
 * In-memory mock implementation of AuthRepository.
 * Ready to be swapped for Firebase Authentication without modifying UI components.
 */
export const mockAuthRepository: AuthRepository & {
  subscribe(listener: () => void): () => void;
  getSnapshot(): AuthUser;
} = {
  subscribe(listener: () => void): () => void {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },

  getSnapshot(): AuthUser {
    return currentUser;
  },

  async getCurrentUser(): Promise<AuthUser | null> {
    return currentUser;
  },

  async signInWithGoogle(): Promise<AuthUser> {
    currentUser = SIGNED_IN_MOCK_USER;
    notifyListeners();
    return currentUser;
  },

  async continueAsGuest(): Promise<AuthUser> {
    currentUser = GUEST_MOCK_USER;
    notifyListeners();
    return currentUser;
  },

  async signOut(): Promise<void> {
    currentUser = GUEST_MOCK_USER;
    notifyListeners();
  },

  async deleteAccount(): Promise<void> {
    currentUser = GUEST_MOCK_USER;
    notifyListeners();
  },
};
