import React, { useState, useEffect } from "react";
import { StyleSheet, View, TextInput } from "react-native";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";
import { ScreenFlatList } from "@/components/ScreenFlatList";
import { TeamMemberCard } from "@/components/TeamMemberCard";
import { EmptyState } from "@/components/EmptyState";
import { ThemedView } from "@/components/ThemedView";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";
import { getTeamMembers, createOrGetChat } from "@/storage/chatStorage";
import { User } from "@/types/chat";
import type { ChatsStackParamList } from "@/navigation/ChatsStackNavigator";

type NewChatScreenNavigationProp = NativeStackNavigationProp<ChatsStackParamList, "NewChat">;

export default function NewChatScreen() {
  const { theme, isDark } = useTheme();
  const navigation = useNavigation<NewChatScreenNavigationProp>();
  const [teamMembers, setTeamMembers] = useState<User[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadTeamMembers();
  }, []);

  const loadTeamMembers = async () => {
    try {
      const members = await getTeamMembers();
      setTeamMembers(members);
    } catch (error) {
      console.error("Failed to load team members:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredMembers = teamMembers.filter((member) =>
    member.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelectMember = async (member: User) => {
    try {
      const chat = await createOrGetChat(member.id);
      navigation.replace("ChatDetail", {
        chatId: chat.id,
        participantId: member.id,
        participantName: member.name,
      });
    } catch (error) {
      console.error("Failed to create chat:", error);
    }
  };

  const renderItem = ({ item }: { item: User }) => (
    <View style={styles.cardContainer}>
      <TeamMemberCard user={item} onPress={() => handleSelectMember(item)} />
    </View>
  );

  const renderHeader = () => (
    <View style={styles.searchContainer}>
      <View style={[styles.searchInputContainer, { backgroundColor: theme.backgroundDefault }]}>
        <Feather name="search" size={20} color={theme.textSecondary} />
        <TextInput
          style={[styles.searchInput, { color: theme.text }]}
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Search team members..."
          placeholderTextColor={theme.textSecondary}
          autoCapitalize="none"
          autoCorrect={false}
        />
      </View>
    </View>
  );

  const renderEmpty = () => {
    if (isLoading) return null;
    return (
      <EmptyState
        icon="users"
        title={searchQuery ? "No results found" : "No team members"}
        message={searchQuery ? "Try a different search term" : "Team members will appear here"}
      />
    );
  };

  return (
    <ThemedView style={styles.container}>
      <ScreenFlatList
        data={filteredMembers}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={renderEmpty}
        contentContainerStyle={filteredMembers.length === 0 ? styles.emptyContainer : undefined}
        stickyHeaderIndices={[0]}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  searchContainer: {
    paddingBottom: Spacing.md,
  },
  searchInputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: BorderRadius.sm,
    paddingHorizontal: Spacing.md,
    height: 44,
    gap: Spacing.sm,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    height: "100%",
  },
  cardContainer: {
    marginBottom: Spacing.sm,
  },
  emptyContainer: {
    flex: 1,
  },
});
