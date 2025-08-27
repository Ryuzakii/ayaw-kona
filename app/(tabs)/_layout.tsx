import { Ionicons } from "@expo/vector-icons";
import { Tabs, useRouter } from "expo-router";
import { Pressable, StyleSheet } from "react-native";

export default function TabsLayout() {
  const router = useRouter();
  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        headerTitle: "SEATALK",
        headerTitleAlign: "center",
        headerTitleStyle: {
          fontFamily: "serif",
          fontWeight: "bold",
        },
        headerLeft: () => (
          <Pressable
            onPress={() => {
              router.push("/");
            }}
            style={design.arrowback}
          >
            <Ionicons size={24} name="arrow-back" />
          </Pressable>
        ),
        tabBarStyle: {
          height: 80,
        },
      }}
    >
      <Tabs.Screen
        name="translate"
        options={{
          title: "Translate",
          tabBarIcon: ({ color, size }) => {
            return (
              <Ionicons name="language-outline" color={color} size={size} />
            );
          },
        }}
      />
      <Tabs.Screen
        name="conversation"
        options={{
          title: "Conversation",
          tabBarIcon: ({ color, size }) => {
            return (
              <Ionicons
                name="chatbox-ellipses-outline"
                color={color}
                size={size}
              />
            );
          },
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: "Settings",
          tabBarIcon: ({ color, size }) => {
            return (
              <Ionicons name="settings-outline" color={color} size={size} />
            );
          },
        }}
      />
    </Tabs>
  );
}

const design = StyleSheet.create({
  arrowback: {
    marginLeft: 15,
  },
});
