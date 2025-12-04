import React, { useState, useEffect, useRef, useCallback } from "react";
import { StyleSheet, View, FlatList, KeyboardAvoidingView, Platform } from "react-native";
import { useFocusEffect, useRoute, RouteProp } from "@react-navigation/native";
import { MessageBubble } from "@/components/MessageBubble";
import { MessageInput } from "@/components/MessageInput";
import { EmptyState } from "@/components/EmptyState";
import { ThemedView } from "@/components/ThemedView";
import { useTheme } from "@/hooks/useTheme";
import { useAuth } from "@/context/AuthContext";
import { Spacing } from "@/constants/theme";
import {
  getMessages,
  saveMessage,
  updateChatLastMessage,
  generateMessageId,
  getTeamMembers,
} from "@/storage/chatStorage";
import { Message, User } from "@/types/chat";
import type { ChatsStackParamList } from "@/navigation/ChatsStackNavigator";

type ChatDetailRouteProp = RouteProp<ChatsStackParamList, "ChatDetail">;

export default function ChatDetailScreen() {
  const { theme } = useTheme();
  const route = useRoute<ChatDetailRouteProp>();
  const { chatId, participantId } = route.params;
  const { user } = useAuth();
  const [messages, setMessages] = useState<Message[]>([]);
  const [participant, setParticipant] = useState<User | null>(null);
  const flatListRef = useRef<FlatList>(null);

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [chatId, participantId])
  );

  const loadData = async () => {
    try {
      const [loadedMessages, teamMembers] = await Promise.all([
        getMessages(chatId),
        getTeamMembers(),
      ]);
      setMessages(loadedMessages);
      const foundParticipant = teamMembers.find((m) => m.id === participantId);
      if (foundParticipant) {
        setParticipant(foundParticipant);
      }
    } catch (error) {
      console.error("Failed to load messages:", error);
    }
  };

  const handleSend = async (text: string) => {
    if (!user) return;

    const newMessage: Message = {
      id: generateMessageId(),
      chatId,
      senderId: user.id,
      text,
      timestamp: Date.now(),
    };

    try {
      await saveMessage(newMessage);
      await updateChatLastMessage(chatId, text, newMessage.timestamp);
      setMessages((prev) => [...prev, newMessage]);

      setTimeout(() => {
        flatListRef.current?.scrollToEnd({ animated: true });
      }, 100);

      if (participant) {
        setTimeout(async () => {
          const responses = [
            "Got it, thanks!",
            "Sure, I'll look into it.",
            "Great idea!",
            "Let me check and get back to you.",
            "Sounds good to me!",
            "I'll work on that.",
            "Thanks for letting me know.",
            "Perfect, I understand.",
          ];
          const responseText = responses[Math.floor(Math.random() * responses.length)];
          
          const autoReply: Message = {
            id: generateMessageId(),
            chatId,
            senderId: participantId,
            text: responseText,
            timestamp: Date.now(),
          };

          await saveMessage(autoReply);
          await updateChatLastMessage(chatId, responseText, autoReply.timestamp);
          setMessages((prev) => [...prev, autoReply]);

          setTimeout(() => {
            flatListRef.current?.scrollToEnd({ animated: true });
          }, 100);
        }, 1000 + Math.random() * 2000);
      }
    } catch (error) {
      console.error("Failed to send message:", error);
    }
  };

  const renderMessage = ({ item, index }: { item: Message; index: number }) => {
    const isSent = item.senderId === user?.id;
    const showAvatar =
      !isSent &&
      (index === 0 || messages[index - 1]?.senderId !== item.senderId);

    return (
      <MessageBubble
        message={item}
        isSent={isSent}
        sender={participant || undefined}
        showAvatar={showAvatar}
      />
    );
  };

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <EmptyState
        icon="message-circle"
        title="No messages yet"
        message={`Say hello to ${participant?.name || "your teammate"}!`}
      />
    </View>
  );

  return (
    <ThemedView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.keyboardAvoid}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 0}
      >
        <FlatList
          ref={flatListRef}
          data={messages}
          renderItem={renderMessage}
          keyExtractor={(item) => item.id}
          style={[styles.messageList, { backgroundColor: theme.backgroundRoot }]}
          contentContainerStyle={[
            styles.messageListContent,
            messages.length === 0 && styles.emptyListContent,
          ]}
          ListEmptyComponent={renderEmpty}
          onContentSizeChange={() => {
            if (messages.length > 0) {
              flatListRef.current?.scrollToEnd({ animated: false });
            }
          }}
        />
        <MessageInput onSend={handleSend} />
      </KeyboardAvoidingView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardAvoid: {
    flex: 1,
  },
  messageList: {
    flex: 1,
  },
  messageListContent: {
    paddingVertical: Spacing.md,
  },
  emptyListContent: {
    flex: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
