import React, { useState } from "react";
import { StyleSheet, View, TextInput, Pressable, Platform } from "react-native";
import { Feather } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  WithSpringConfig,
} from "react-native-reanimated";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";

interface MessageInputProps {
  onSend: (text: string) => void;
}

const springConfig: WithSpringConfig = {
  damping: 15,
  mass: 0.3,
  stiffness: 150,
  overshootClamping: true,
  energyThreshold: 0.001,
};

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function MessageInput({ onSend }: MessageInputProps) {
  const { theme, isDark } = useTheme();
  const insets = useSafeAreaInsets();
  const [message, setMessage] = useState("");
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    if (message.trim()) {
      scale.value = withSpring(0.9, springConfig);
    }
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, springConfig);
  };

  const handleSend = () => {
    if (message.trim()) {
      onSend(message.trim());
      setMessage("");
    }
  };

  const canSend = message.trim().length > 0;

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.backgroundRoot,
          paddingBottom: insets.bottom + Spacing.sm,
          borderTopColor: theme.border,
        },
      ]}
    >
      <View style={[styles.inputContainer, { backgroundColor: theme.backgroundDefault }]}>
        <TextInput
          style={[styles.input, { color: theme.text }]}
          value={message}
          onChangeText={setMessage}
          placeholder="Type a message..."
          placeholderTextColor={theme.textSecondary}
          multiline
          maxLength={1000}
          returnKeyType="default"
        />
      </View>
      <AnimatedPressable
        onPress={handleSend}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={!canSend}
        style={[
          styles.sendButton,
          {
            backgroundColor: canSend ? theme.link : theme.backgroundDefault,
          },
          animatedStyle,
        ]}
      >
        <Feather
          name="send"
          size={20}
          color={canSend ? "#FFFFFF" : theme.textSecondary}
        />
      </AnimatedPressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "flex-end",
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.sm,
    gap: Spacing.sm,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  inputContainer: {
    flex: 1,
    borderRadius: BorderRadius.lg,
    paddingHorizontal: Spacing.md,
    paddingVertical: Platform.OS === "ios" ? Spacing.md : Spacing.sm,
    maxHeight: 120,
  },
  input: {
    fontSize: 16,
    minHeight: 24,
    maxHeight: 96,
  },
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
});
