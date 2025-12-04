import AsyncStorage from "@react-native-async-storage/async-storage";
import { User, Chat, Message, AppState } from "@/types/chat";

const STORAGE_KEYS = {
  CURRENT_USER: "@teamchat:currentUser",
  USERS: "@teamchat:users",
  CHATS: "@teamchat:chats",
  MESSAGES: "@teamchat:messages",
};

const AVATAR_COLORS = [
  "#FF6B6B",
  "#4ECDC4",
  "#45B7D1",
  "#96CEB4",
  "#FFEAA7",
  "#DDA0DD",
  "#98D8C8",
  "#F7DC6F",
  "#BB8FCE",
  "#85C1E9",
];

const DEFAULT_TEAM_MEMBERS: User[] = [
  { id: "1", name: "Alex Johnson", avatarColor: AVATAR_COLORS[0], isOnline: true, role: "Product Manager" },
  { id: "2", name: "Sarah Chen", avatarColor: AVATAR_COLORS[1], isOnline: true, role: "Designer" },
  { id: "3", name: "Mike Williams", avatarColor: AVATAR_COLORS[2], isOnline: false, role: "Developer" },
  { id: "4", name: "Emily Brown", avatarColor: AVATAR_COLORS[3], isOnline: true, role: "Marketing" },
  { id: "5", name: "David Kim", avatarColor: AVATAR_COLORS[4], isOnline: false, role: "Developer" },
  { id: "6", name: "Lisa Park", avatarColor: AVATAR_COLORS[5], isOnline: true, role: "Designer" },
];

export async function initializeStorage(): Promise<void> {
  try {
    const existingUsers = await AsyncStorage.getItem(STORAGE_KEYS.USERS);
    if (!existingUsers) {
      await AsyncStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(DEFAULT_TEAM_MEMBERS));
    }

    const existingCurrentUser = await AsyncStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    if (!existingCurrentUser) {
      const currentUser: User = {
        id: "current",
        name: "You",
        avatarColor: AVATAR_COLORS[6],
        isOnline: true,
        role: "Team Member",
      };
      await AsyncStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(currentUser));
    }
  } catch (error) {
    console.error("Failed to initialize storage:", error);
  }
}

export async function getCurrentUser(): Promise<User | null> {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error("Failed to get current user:", error);
    return null;
  }
}

export async function updateCurrentUser(user: Partial<User>): Promise<User | null> {
  try {
    const currentUser = await getCurrentUser();
    if (!currentUser) return null;
    
    const updatedUser = { ...currentUser, ...user };
    await AsyncStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(updatedUser));
    return updatedUser;
  } catch (error) {
    console.error("Failed to update current user:", error);
    return null;
  }
}

export async function getTeamMembers(): Promise<User[]> {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEYS.USERS);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error("Failed to get team members:", error);
    return [];
  }
}

export async function getChats(): Promise<Chat[]> {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEYS.CHATS);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error("Failed to get chats:", error);
    return [];
  }
}

export async function saveChat(chat: Chat): Promise<void> {
  try {
    const chats = await getChats();
    const existingIndex = chats.findIndex((c) => c.id === chat.id);
    
    if (existingIndex >= 0) {
      chats[existingIndex] = chat;
    } else {
      chats.unshift(chat);
    }
    
    await AsyncStorage.setItem(STORAGE_KEYS.CHATS, JSON.stringify(chats));
  } catch (error) {
    console.error("Failed to save chat:", error);
  }
}

export async function getMessages(chatId: string): Promise<Message[]> {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEYS.MESSAGES);
    const allMessages: Message[] = data ? JSON.parse(data) : [];
    return allMessages.filter((m) => m.chatId === chatId).sort((a, b) => a.timestamp - b.timestamp);
  } catch (error) {
    console.error("Failed to get messages:", error);
    return [];
  }
}

export async function saveMessage(message: Message): Promise<void> {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEYS.MESSAGES);
    const messages: Message[] = data ? JSON.parse(data) : [];
    messages.push(message);
    await AsyncStorage.setItem(STORAGE_KEYS.MESSAGES, JSON.stringify(messages));
  } catch (error) {
    console.error("Failed to save message:", error);
  }
}

export async function createOrGetChat(participantId: string): Promise<Chat> {
  const chats = await getChats();
  let chat = chats.find((c) => c.participantId === participantId);
  
  if (!chat) {
    chat = {
      id: `chat_${Date.now()}`,
      participantId,
      unreadCount: 0,
    };
    await saveChat(chat);
  }
  
  return chat;
}

export async function updateChatLastMessage(
  chatId: string,
  lastMessage: string,
  lastMessageTime: number
): Promise<void> {
  const chats = await getChats();
  const chatIndex = chats.findIndex((c) => c.id === chatId);
  
  if (chatIndex >= 0) {
    chats[chatIndex].lastMessage = lastMessage;
    chats[chatIndex].lastMessageTime = lastMessageTime;
    await AsyncStorage.setItem(STORAGE_KEYS.CHATS, JSON.stringify(chats));
  }
}

export async function clearAllData(): Promise<void> {
  try {
    await AsyncStorage.multiRemove([
      STORAGE_KEYS.CURRENT_USER,
      STORAGE_KEYS.CHATS,
      STORAGE_KEYS.MESSAGES,
    ]);
  } catch (error) {
    console.error("Failed to clear data:", error);
  }
}

export function generateMessageId(): string {
  return `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}
