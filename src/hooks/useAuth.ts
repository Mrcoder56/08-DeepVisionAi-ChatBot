import { useEffect, useState } from 'react';
import type { AuthUser } from '../services/contracts';
import { mockAuthRepository } from '../services/mock';

/**
 * Reactive auth hook backed by AuthRepository (currently mock, Firebase-ready).
 */
export function useAuth(): {
  user: AuthUser;
  signInWithGoogle: () => Promise<AuthUser>;
  continueAsGuest: () => Promise<AuthUser>;
  signOut: () => Promise<void>;
  deleteAccount: () => Promise<void>;
} {
  const [user, setUser] = useState<AuthUser>(() =>
    mockAuthRepository.getSnapshot(),
  );

  useEffect(() => {
    const unsubscribe = mockAuthRepository.subscribe(() => {
      setUser(mockAuthRepository.getSnapshot());
    });
    return unsubscribe;
  }, []);

  return {
    user,
    signInWithGoogle: () => mockAuthRepository.signInWithGoogle(),
    continueAsGuest: () => mockAuthRepository.continueAsGuest(),
    signOut: () => mockAuthRepository.signOut(),
    deleteAccount: () => mockAuthRepository.deleteAccount(),
  };
}
