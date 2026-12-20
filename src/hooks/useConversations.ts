import { useEffect, useState } from 'react';
import {
  mockConversationRepository,
  type ConversationItem,
} from '../services/mock';

/**
 * Reactive hook backed by ConversationRepository (currently mock, Firebase-ready).
 */
export function useConversations(): {
  conversations: ConversationItem[];
  renameConversation: (id: string, newTitle: string) => Promise<void>;
  deleteConversation: (id: string) => Promise<void>;
  deleteAllConversations: () => Promise<void>;
} {
  const [conversations, setConversations] = useState<ConversationItem[]>(() =>
    mockConversationRepository.getSnapshot(),
  );

  useEffect(() => {
    const unsubscribe = mockConversationRepository.subscribe(() => {
      setConversations([...mockConversationRepository.getSnapshot()]);
    });
    return unsubscribe;
  }, []);

  return {
    conversations,
    renameConversation: (id, newTitle) =>
      mockConversationRepository.renameConversation(id, newTitle),
    deleteConversation: id =>
      mockConversationRepository.deleteConversation(id),
    deleteAllConversations: () =>
      mockConversationRepository.deleteAllConversations(),
  };
}
