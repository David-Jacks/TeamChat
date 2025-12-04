import React from "react";
import { StyleSheet, View } from "react-native";
import { ThemedText } from "@/components/ThemedText";
import { Avatar } from "@/components/Avatar";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius, Typography } from "@/constants/theme";
import { Message, User } from "@/types/chat";

interface MessageBubbleProps {
  message: Message;
  isSent: boolean;
  sender?: User;
  showAvatar?: boolean;
}

export function MessageBubble({
  message,
  isSent,
  sender,
  showAvatar = true,
}: MessageBubbleProps) {
  const { theme } = useTheme();

  const formatTime = (timestamp: number): string => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  return (
    <View style={[styles.container, isSent ? styles.sentContainer : styles.receivedContainer]}>
      {!isSent && showAvatar && sender ? (
        <Avatar name={sender.name} color={sender.avatarColor} size="small" />
      ) : null}
      {!isSent && !showAvatar ? <View style={styles.avatarPlaceholder} /> : null}
      <View
        style={[
          styles.bubble,
          isSent
            ? [styles.sentBubble, { backgroundColor: theme.messageSent }]
            : [styles.receivedBubble, { backgroundColor: theme.messageReceived }],
        ]}
      >
        <ThemedText
          style={[
            styles.messageText,
            { color: isSent ? "#FFFFFF" : theme.text },
          ]}
        >
          {message.text}
        </ThemedText>
        <ThemedText
          style={[
            styles.timestamp,
            { color: isSent ? "rgba(255,255,255,0.7)" : theme.textSecondary },
          ]}
        >
          {formatTime(message.timestamp)}
        </ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    marginVertical: Spacing.xs,
    paddingHorizontal: Spacing.md,
    alignItems: "flex-end",
    gap: Spacing.sm,
  },
  sentContainer: {
    justifyContent: "flex-end",
  },
  receivedContainer: {
    justifyContent: "flex-start",
  },
  avatarPlaceholder: {
    width: Spacing.avatarSmall,
  },
  bubble: {
    maxWidth: "75%",
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
  },
  sentBubble: {
    borderBottomRightRadius: Spacing.xs,
  },
  receivedBubble: {
    borderBottomLeftRadius: Spacing.xs,
  },
  messageText: {
    ...Typography.message,
  },
  timestamp: {
    fontSize: 11,
    marginTop: Spacing.xs,
    alignSelf: "flex-end",
  },
});
