import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { colors } from "@/lib/theme";

export default function RootLayout() {
  return (
    <>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerTintColor: colors.accent,
          headerTitleStyle: { color: colors.ink },
          headerShadowVisible: false,
          headerStyle: { backgroundColor: colors.page },
          contentStyle: { backgroundColor: colors.page },
          headerBackTitle: "Shop",
        }}
      >
        <Stack.Screen name="index" options={{ title: "Beauty Bloom" }} />
        <Stack.Screen name="product/[slug]" options={{ title: "" }} />
      </Stack>
    </>
  );
}
