import { normalizeAnalysis, normalizeMessage } from '../app/store/normalize';
import type { ChatRoom, User } from '../shared/types';
import { demoAnalysis, demoMessages } from './pawcare';

export const demoUsers: Record<User['role'], User> = {
  developer: { id: 'demo-developer', name: 'Alex Morgan', email: '', role: 'developer' },
  client: { id: 'demo-client', name: 'Olivia Bennett', email: '', role: 'client' },
};

const messages = demoMessages.map(normalizeMessage);

export const demoRoom: ChatRoom = {
  id: 'demo-chat',
  title: 'PawCare: vet clinic booking MVP',
  participants: [demoUsers.developer, demoUsers.client],
  messages,
  createdAt: messages[0].timestamp,
  lastMessageAt: messages[messages.length - 1].timestamp,
  aiAnalysis: normalizeAnalysis(demoAnalysis),
};
