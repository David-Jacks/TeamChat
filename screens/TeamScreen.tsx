import React, { useState, useCallback } from "react";
import { StyleSheet, View, SectionList, SectionListData } from "react-native";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import type { CompositeNavigationProp } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { BottomTabNavigationProp } from "@react-navigation/bottom-tabs";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { TeamMemberCard } from "@/components/TeamMemberCard";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { useTheme } from "@/hooks/useTheme";
import { Spacing } from "@/constants/theme";
import { getTeamMembers, createOrGetChat } from "@/storage/chatStorage";
import { User } from "@/types/chat";
import type { TeamStackParamList } from "@/navigation/TeamStackNavigator";
import type { MainTabParamList } from "@/navigation/MainTabNavigator";
import type { ChatsStackParamList } from "@/navigation/ChatsStackNavigator";

type TeamScreenNavigationProp = CompositeNavigationProp<
  NativeStackNavigationProp<TeamStackParamList, "Team">,
  CompositeNavigationProp<
    BottomTabNavigationProp<MainTabParamList>,
    NativeStackNavigationProp<ChatsStackParamList>
  >
>;

interface Section {
  title: string;
  data: User[];
}

export default function TeamScreen() {
  const { theme } = useTheme();
  const navigation = useNavigation<TeamScreenNavigationProp>();
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const [sections, setSections] = useState<Section[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      loadTeamMembers();
    }, [])
  );

  const loadTeamMembers = async () => {
    try {
      const members = await getTeamMembers();
      const onlineMembers = members.filter((m) => m.isOnline);
      const offlineMembers = members.filter((m) => !m.isOnline);

      const newSections: Section[] = [];
      if (onlineMembers.length > 0) {
        newSections.push({ title: "Online", data: onlineMembers });
      }
      if (offlineMembers.length > 0) {
        newSections.push({ title: "Offline", data: offlineMembers });
      }
      setSections(newSections);
    } catch (error) {
      console.error("Failed to load team members:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleMemberPress = async (member: User) => {
    try {
      const chat = await createOrGetChat(member.id);
      navigation.navigate("ChatsTab", {
        screen: "ChatDetail",
        params: {
          chatId: chat.id,
          participantId: member.id,
          participantName: member.name,
        },
      } as any);
    } catch (error) {
      console.error("Failed to navigate to chat:", error);
    }
  };

  const renderItem = ({ item }: { item: User }) => (
    <View style={styles.cardContainer}>
      <TeamMemberCard user={item} onPress={() => handleMemberPress(item)} />
    </View>
  );

  const renderSectionHeader = ({ section }: { section: SectionListData<User, Section> }) => (
    <View style={[styles.sectionHeader, { backgroundColor: theme.backgroundRoot }]}>
      <ThemedText type="small" style={[styles.sectionTitle, { color: theme.textSecondary }]}>
        {section.title}
      </ThemedText>
    </View>
  );

  return (
    <ThemedView style={styles.container}>
      <SectionList
        sections={sections}
        renderItem={renderItem}
        renderSectionHeader={renderSectionHeader}
        keyExtractor={(item) => item.id}
        style={[styles.list, { backgroundColor: theme.backgroundRoot }]}
        contentContainerStyle={[
          styles.listContent,
          {
            paddingTop: headerHeight + Spacing.xl,
            paddingBottom: tabBarHeight + Spacing.xl,
          },
        ]}
        scrollIndicatorInsets={{ bottom: insets.bottom + 16 }}
        stickySectionHeadersEnabled={false}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: Spacing.xl,
  },
  sectionHeader: {
    paddingVertical: Spacing.sm,
    paddingTop: Spacing.lg,
  },
  sectionTitle: {
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  cardContainer: {
    marginBottom: Spacing.sm,
  },
});
