import type { ChatMessage } from '../../features/chat';
import type { ConversationItem } from '../mock';

export interface AuthUser {
  uid: string;
  displayName: string;
  email?: string;
  photoUrl?: string;
  isGuest: boolean;
}

/**
 * Contract for future Firebase Authentication integration.
 */
export interface AuthRepository {
  getCurrentUser(): Promise<AuthUser | null>;
  signInWithGoogle(): Promise<AuthUser>;
  continueAsGuest(): Promise<AuthUser>;
  signOut(): Promise<void>;
  deleteAccount(): Promise<void>;
}

/**
 * Contract for future Cloud Firestore conversation & message persistence.
 */
export interface ConversationRepository {
  listConversations(userId?: string): Promise<ConversationItem[]>;
  getMessages(conversationId: string): Promise<ChatMessage[]>;
  createConversation(
    title: string,
    type: 'text' | 'voice',
    initialMessages?: ChatMessage[],
  ): Promise<ConversationItem>;
  renameConversation(conversationId: string, newTitle: string): Promise<void>;
  deleteConversation(conversationId: string): Promise<void>;
  deleteAllConversations(userId?: string): Promise<void>;
}

/**
 * Contract for future Firebase Storage file/image uploads.
 */
export interface MediaStorageRepository {
  uploadAttachment(
    localUri: string,
    fileName: string,
    mimeType: string,
  ): Promise<{ downloadUrl: string; storagePath: string }>;
}

/**
 * Contract for future Cloud Firestore feedback & report submissions.
 */
export interface FeedbackRepository {
  reportResponse(reasonId: string, details?: string): Promise<void>;
  sendFeedback(message: string): Promise<void>;
}
