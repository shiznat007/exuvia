import { Tabs } from "expo-router";

export default function Layout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: "#1a1a1a",
          borderTopColor: "#2a2a2a",
          paddingBottom: 8,
          paddingTop: 8,
          height: 60,
        },
        tabBarActiveTintColor: "#ffffff",
        tabBarInactiveTintColor: "#888888",
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "500",
        },
      }}
    >
      <Tabs.Screen name="(collection)" options={{ title: "Collection" }} />
      <Tabs.Screen name="(explore)" options={{ title: "Explore" }} />
      <Tabs.Screen name="(connect)" options={{ title: "Connect" }} />
    </Tabs>
  );
}
