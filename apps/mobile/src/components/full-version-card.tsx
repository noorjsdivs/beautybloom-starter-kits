import { links } from "@beauty-bloom/sample-data";
import { openBrowserAsync } from "expo-web-browser";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors } from "@/lib/theme";

export function FullVersionCard() {
  return (
    <View style={styles.card}>
      <Text style={styles.text}>
        The full app adds sign-in, search, the basket, checkout and order tracking.
      </Text>
      <Pressable
        accessibilityRole="link"
        onPress={() => openBrowserAsync(links.buy)}
        style={({ pressed }) => [styles.button, pressed && { opacity: 0.8 }]}
      >
        <Text style={styles.label}>Get the source code</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.panel, borderRadius: 20, padding: 18, gap: 14 },
  text: { color: colors.onPanel, fontSize: 15, lineHeight: 22 },
  button: {
    alignSelf: "flex-start",
    backgroundColor: colors.cta,
    borderRadius: 999,
    paddingHorizontal: 18,
    paddingVertical: 12,
  },
  label: { color: colors.onCta, fontSize: 15, fontWeight: "700" },
});
