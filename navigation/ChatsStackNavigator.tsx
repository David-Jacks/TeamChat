import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import ChatsScreen from "@/screens/ChatsScreen";
import ChatDetailScreen from "@/screens/ChatDetailScreen";
import NewChatScreen from "@/screens/NewChatScreen";
import { HeaderTitle } from "@/components/HeaderTitle";
import { useTheme } from "@/hooks/useTheme";
import { getCommonScreenOptions } from "@/navigation/screenOptions";

export type ChatsStackParamList = {
  Chats: undefined;
  ChatDetail: { chatId: string; participantId: string; participantName: string };
  NewChat: undefined;
};

const Stack = createNativeStackNavigator<ChatsStackParamList>();

export default function ChatsStackNavigator() {
  const { theme, isDark } = useTheme();

  return (
    <Stack.Navigator
      screenOptions={{
        ...getCommonScreenOptions({ theme, isDark }),
      }}
    >
      <Stack.Screen
        name="Chats"
        component={ChatsScreen}
        options={{
          headerTitle: () => <HeaderTitle title="TeamChat" />,
        }}
      />
      <Stack.Screen
        name="ChatDetail"
        component={ChatDetailScreen}
        options={({ route }) => ({
          headerTitle: route.params.participantName,
          ...getCommonScreenOptions({ theme, isDark, transparent: false }),
        })}
      />
      <Stack.Screen
        name="NewChat"
        component={NewChatScreen}
        options={{
          presentation: "modal",
          headerTitle: "New Chat",
          ...getCommonScreenOptions({ theme, isDark, transparent: false }),
        }}
      />
    </Stack.Navigator>
  );
}
