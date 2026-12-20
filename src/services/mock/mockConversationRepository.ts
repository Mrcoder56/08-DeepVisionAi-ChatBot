import type { ChatMessage } from '../../features/chat';
import type { ConversationRepository } from '../contracts';
import { INITIAL_CONVERSATIONS, type ConversationItem } from './conversations';

let conversationsStore: ConversationItem[] = INITIAL_CONVERSATIONS.map(item => ({
  ...item,
  messages: [...item.messages],
}));

const listeners = new Set<() => void>();

function notifyListeners(): void {
  listeners.forEach(listener => listener());
}

/**
 * In-memory mock implementation of ConversationRepository.
 * Ready to be swapped for Cloud Firestore without modifying UI components.
 */
export const mockConversationRepository: ConversationRepository & {
  subscribe(listener: () => void): () => void;
  getSnapshot(): ConversationItem[];
  resetMockData(): void;
} = {
  subscribe(listener: () => void): () => void {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },

  getSnapshot(): ConversationItem[] {
    return conversationsStore;
  },

  resetMockData(): void {
    conversationsStore = INITIAL_CONVERSATIONS.map(item => ({
      ...item,
      messages: [...item.messages],
    }));
    notifyListeners();
  },

  async listConversations(): Promise<ConversationItem[]> {
    return conversationsStore;
  },

  async getMessages(conversationId: string): Promise<ChatMessage[]> {
    return (
      conversationsStore.find(c => c.id === conversationId)?.messages ?? []
    );
  },

  async createConversation(
    title: string,
    type: 'text' | 'voice',
    initialMessages: ChatMessage[] = [],
  ): Promise<ConversationItem> {
    const item: ConversationItem = {
      id: `conv-${Date.now()}`,
      title,
      type,
      timestampLabel: 'Just now',
      groupLabel: 'TODAY',
      messages: initialMessages,
    };
    conversationsStore = [item, ...conversationsStore];
    notifyListeners();
    return item;
  },

  async renameConversation(
    conversationId: string,
    newTitle: string,
  ): Promise<void> {
    const trimmed = newTitle.trim();
    if (!trimmed) {
      return;
    }
    conversationsStore = conversationsStore.map(item =>
      item.id === conversationId ? { ...item, title: trimmed } : item,
    );
    notifyListeners();
  },

  async deleteConversation(conversationId: string): Promise<void> {
    conversationsStore = conversationsStore.filter(
      item => item.id !== conversationId,
    );
    notifyListeners();
  },

  async deleteAllConversations(): Promise<void> {
    conversationsStore = [];
    notifyListeners();
  },
};
