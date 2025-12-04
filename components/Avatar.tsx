import React from "react";
import { View, StyleSheet } from "react-native";
import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";

interface AvatarProps {
  name: string;
  color: string;
  size?: "small" | "large";
  showOnlineStatus?: boolean;
  isOnline?: boolean;
}

export function Avatar({
  name,
  color,
  size = "small",
  showOnlineStatus = false,
  isOnline = false,
}: AvatarProps) {
  const { theme } = useTheme();
  const avatarSize = size === "large" ? Spacing.avatarLarge : Spacing.avatarSmall;
  const fontSize = size === "large" ? 32 : 16;
  const statusSize = size === "large" ? 16 : 12;

  const getInitials = (fullName: string): string => {
    const parts = fullName.trim().split(" ");
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
    }
    return fullName.substring(0, 2).toUpperCase();
  };

  return (
    <View
      style={[
        styles.container,
        {
          width: avatarSize,
          height: avatarSize,
          backgroundColor: color,
          borderRadius: avatarSize / 2,
        },
      ]}
    >
      <ThemedText
        style={[
          styles.initials,
          {
            fontSize,
            color: "#FFFFFF",
          },
        ]}
      >
        {getInitials(name)}
      </ThemedText>
      {showOnlineStatus ? (
        <View
          style={[
            styles.statusIndicator,
            {
              width: statusSize,
              height: statusSize,
              borderRadius: statusSize / 2,
              backgroundColor: isOnline ? theme.success : theme.textSecondary,
              borderColor: theme.backgroundRoot,
            },
          ]}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
  },
  initials: {
    fontWeight: "600",
  },
  statusIndicator: {
    position: "absolute",
    bottom: 0,
    right: 0,
    borderWidth: 2,
  },
});
