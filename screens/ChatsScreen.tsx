import React, { useState, useCallback } from "react";
import { StyleSheet, View } from "react-native";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { ScreenFlatList } from "@/components/ScreenFlatList";
import { ChatPreviewCard } from "@/components/ChatPreviewCard";
import { FloatingActionButton } from "@/components/FloatingActionButton";
import { EmptyState } from "@/components/EmptyState";
import { ThemedView } from "@/components/ThemedView";
import { useTheme } from "@/hooks/useTheme";
import { Spacing } from "@/constants/theme";
import { getChats, getTeamMembers } from "@/storage/chatStorage";
import { Chat, User } from "@/types/chat";
import type { ChatsStackParamList } from "@/navigation/ChatsStackNavigator";

type ChatsScreenNavigationProp = NativeStackNavigationProp<ChatsStackParamList, "Chats">;

export default function ChatsScreen() {
  const { theme } = useTheme();
  const navigation = useNavigation<ChatsScreenNavigationProp>();
  const [chats, setChats] = useState<Chat[]>([]);
  const [teamMembers, setTeamMembers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  const loadData = async () => {
    try {
      const [loadedChats, loadedMembers] = await Promise.all([
        getChats(),
        getTeamMembers(),
      ]);
      const sortedChats = loadedChats.sort(
        (a, b) => (b.lastMessageTime || 0) - (a.lastMessageTime || 0)
      );
      setChats(sortedChats);
      setTeamMembers(loadedMembers);
    } catch (error) {
      console.error("Failed to load chats:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const getParticipant = (participantId: string): User | undefined => {
    return teamMembers.find((m) => m.id === participantId);
  };

  const handleChatPress = (chat: Chat) => {
    const participant = getParticipant(chat.participantId);
    if (participant) {
      navigation.navigate("ChatDetail", {
        chatId: chat.id,
        participantId: chat.participantId,
        participantName: participant.name,
      });
    }
  };

  const handleNewChat = () => {
    navigation.navigate("NewChat");
  };

  const renderItem = ({ item }: { item: Chat }) => {
    const participant = getParticipant(item.participantId);
    if (!participant) return null;

    return (
      <View style={styles.cardContainer}>
        <ChatPreviewCard
          chat={item}
          participant={participant}
          onPress={() => handleChatPress(item)}
        />
      </View>
    );
  };

  const renderEmpty = () => {
    if (isLoading) return null;
    return (
      <EmptyState
        icon="message-circle"
        title="No chats yet"
        message="Tap the + button to start chatting with your team"
      />
    );
  };

  return (
    <ThemedView style={styles.container}>
      <ScreenFlatList
        data={chats}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={renderEmpty}
        contentContainerStyle={chats.length === 0 ? styles.emptyContainer : undefined}
      />
      <FloatingActionButton onPress={handleNewChat} />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  cardContainer: {
    marginBottom: Spacing.sm,
  },
  emptyContainer: {
    flex: 1,
  },
});
