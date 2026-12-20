import type { ChatMessage } from '../../features/chat';

export interface ConversationItem {
  id: string;
  title: string;
  type: 'text' | 'voice';
  timestampLabel: string;
  groupLabel: string;
  messages: ChatMessage[];
}

export const INITIAL_CONVERSATIONS: ConversationItem[] = [
  {
    id: 'conv-bottom-sheet',
    title: 'React Native bottom sheet',
    type: 'text',
    timestampLabel: '10:24 AM',
    groupLabel: 'TODAY',
    messages: [
      {
        id: 'bs-1',
        role: 'user',
        senderLabel: 'YOU',
        body: 'Act as a React Native expert and provide a raw bottom sheet using Reanimated & Gesture Handler with smooth animations.',
      },
      {
        id: 'bs-2',
        role: 'assistant',
        senderLabel: 'GPT-4o',
        title: 'Build it as three layers',
        body: 'Use a gesture to move the sheet, a spring to settle at a snap point, and a scrim behind it for focus.',
        codeSnippet: 'const snapPoints = [0.32, 0.68];',
        footerText: 'Keep a visible close control and respect Reduce Motion.',
        showActions: true,
      },
    ],
  },
  {
    id: 'conv-lisbon',
    title: 'A relaxed weekend in Lisbon',
    type: 'voice',
    timestampLabel: '9:41 AM',
    groupLabel: 'TODAY',
    messages: [
      {
        id: 'lb-1',
        role: 'user',
        senderLabel: 'YOU',
        body: 'Help me plan a relaxed weekend in Lisbon.',
      },
      {
        id: 'lb-2',
        role: 'assistant',
        senderLabel: 'GPT-4o',
        title: 'A slow weekend in Lisbon',
        body: 'Start Saturday in Alfama with a slow walk and coffee at a miradouro. On Sunday, visit Belém and walk along the river.',
        footerText: 'Leave some time unplanned so you can stop wherever you like.',
        showActions: false,
      },
    ],
  },
];
