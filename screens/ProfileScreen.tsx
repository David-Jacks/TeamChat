import React, { useState } from "react";
import { StyleSheet, View, TextInput, Switch, Alert } from "react-native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useNavigation } from "@react-navigation/native";
import { ScreenScrollView } from "@/components/ScreenScrollView";
import { Avatar } from "@/components/Avatar";
import { ThemedText } from "@/components/ThemedText";
import { Button } from "@/components/Button";
import Spacer from "@/components/Spacer";
import { useTheme } from "@/hooks/useTheme";
import { useAuth } from "@/context/AuthContext";
import { Spacing, BorderRadius } from "@/constants/theme";
import type { ProfileStackParamList } from "@/navigation/ProfileStackNavigator";

type ProfileScreenNavigationProp = NativeStackNavigationProp<ProfileStackParamList, "Profile">;

export default function ProfileScreen() {
  const { theme, isDark } = useTheme();
  const navigation = useNavigation<ProfileScreenNavigationProp>();
  const { user, updateProfile, logout } = useAuth();
  const [displayName, setDisplayName] = useState(user?.name || "");
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const handleSaveProfile = async () => {
    if (!displayName.trim()) return;
    
    setIsSaving(true);
    try {
      await updateProfile({ name: displayName.trim() });
    } catch (error) {
      console.error("Failed to save profile:", error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleLogout = () => {
    Alert.alert(
      "Log Out",
      "Are you sure you want to log out?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Log Out",
          style: "destructive",
          onPress: async () => {
            try {
              await logout();
            } catch (error) {
              console.error("Failed to logout:", error);
            }
          },
        },
      ]
    );
  };

  const inputStyle = [
    styles.input,
    {
      backgroundColor: theme.backgroundDefault,
      color: theme.text,
    },
  ];

  return (
    <ScreenScrollView>
      <View style={styles.avatarSection}>
        <Avatar
          name={user?.name || "You"}
          color={user?.avatarColor || "#007AFF"}
          size="large"
        />
        <ThemedText type="h3" style={styles.userName}>
          {user?.name || "You"}
        </ThemedText>
        <ThemedText type="small" style={{ color: theme.textSecondary }}>
          {user?.role || "Team Member"}
        </ThemedText>
      </View>

      <Spacer height={Spacing["3xl"]} />

      <View style={styles.section}>
        <ThemedText type="h4" style={styles.sectionTitle}>
          Account
        </ThemedText>
        <View style={styles.fieldContainer}>
          <ThemedText type="small" style={styles.label}>
            Display Name
          </ThemedText>
          <TextInput
            style={inputStyle}
            value={displayName}
            onChangeText={setDisplayName}
            placeholder="Enter your name"
            placeholderTextColor={theme.textSecondary}
            autoCapitalize="words"
            returnKeyType="done"
            onSubmitEditing={handleSaveProfile}
          />
        </View>
        <Spacer height={Spacing.md} />
        <Button onPress={handleSaveProfile} disabled={isSaving || !displayName.trim()}>
          {isSaving ? "Saving..." : "Save Changes"}
        </Button>
      </View>

      <Spacer height={Spacing["3xl"]} />

      <View style={styles.section}>
        <ThemedText type="h4" style={styles.sectionTitle}>
          Preferences
        </ThemedText>
        <View style={[styles.settingRow, { backgroundColor: theme.backgroundDefault }]}>
          <ThemedText type="body">Notifications</ThemedText>
          <Switch
            value={notificationsEnabled}
            onValueChange={setNotificationsEnabled}
            trackColor={{ false: theme.backgroundSecondary, true: theme.link }}
            thumbColor="#FFFFFF"
          />
        </View>
      </View>

      <Spacer height={Spacing["3xl"]} />

      <View style={styles.section}>
        <ThemedText type="h4" style={styles.sectionTitle}>
          More
        </ThemedText>
        <Button
          onPress={() => navigation.navigate("Settings")}
          style={{ backgroundColor: theme.backgroundDefault }}
        >
          <ThemedText type="body">Settings</ThemedText>
        </Button>
        <Spacer height={Spacing.md} />
        <Button
          onPress={handleLogout}
          style={{ backgroundColor: theme.destructive }}
        >
          Log Out
        </Button>
      </View>

      <Spacer height={Spacing["2xl"]} />
    </ScreenScrollView>
  );
}

const styles = StyleSheet.create({
  avatarSection: {
    alignItems: "center",
    paddingTop: Spacing.xl,
  },
  userName: {
    marginTop: Spacing.lg,
    marginBottom: Spacing.xs,
  },
  section: {
    gap: Spacing.md,
  },
  sectionTitle: {
    marginBottom: Spacing.sm,
  },
  fieldContainer: {
    gap: Spacing.sm,
  },
  label: {
    fontWeight: "600",
    marginLeft: Spacing.xs,
  },
  input: {
    height: Spacing.inputHeight,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.lg,
    fontSize: 17,
  },
  settingRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: Spacing.lg,
    borderRadius: BorderRadius.sm,
  },
});
