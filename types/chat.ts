export interface User {
  id: string;
  name: string;
  avatarColor: string;
  isOnline: boolean;
  role?: string;
}

export interface Message {
  id: string;
  chatId: string;
  senderId: string;
  text: string;
  timestamp: number;
}

export interface Chat {
  id: string;
  participantId: string;
  lastMessage?: string;
  lastMessageTime?: number;
  unreadCount: number;
}

export interface AppState {
  currentUser: User | null;
  users: User[];
  chats: Chat[];
  messages: Message[];
}
