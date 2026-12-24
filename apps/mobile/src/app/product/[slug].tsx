import { formatGrams, money, pickPrice, productBySlug } from "@beauty-bloom/sample-data";
import { Image } from "expo-image";
import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { FullVersionCard } from "@/components/full-version-card";
import { pictureOf } from "@/lib/pictures";
import { colors } from "@/lib/theme";

export default function ProductScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const product = productBySlug(slug);
  const [grams, setGrams] = useState(product?.weightOptions[0]);

  if (!product) return <Text style={styles.body}>Product not found.</Text>;

  return (
    <ScrollView contentContainerStyle={styles.content} contentInsetAdjustmentBehavior="automatic">
      <Image
        source={pictureOf(product.slug)}
        alt={product.name}
        contentFit="contain"
        style={styles.image}
      />
      <Text style={styles.brand}>{product.brand.name}</Text>
      <Text style={styles.name}>{product.name}</Text>
      <Text style={styles.price}>{money(pickPrice(product, { weightGrams: grams }))}</Text>
      <Text style={styles.meta}>
        {product.averageRating.toFixed(1)} out of 5 ({product.numReviews}), {product.stock} in stock
      </Text>
      {product.weightOptions.length > 0 && (
        <View style={styles.options}>
          {product.weightOptions.map((option) => (
            <Pressable
              key={option}
              accessibilityRole="radio"
              accessibilityState={{ checked: option === grams }}
              onPress={() => setGrams(option)}
              style={[styles.option, option === grams && styles.picked]}
            >
              <Text style={styles.optionText}>{formatGrams(option)}</Text>
            </Pressable>
          ))}
        </View>
      )}
      <Text style={styles.body}>{product.description.split("\n")[0]}</Text>
      <FullVersionCard />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, gap: 10 },
  image: {
    width: "100%",
    aspectRatio: 1,
    backgroundColor: colors.plate,
    borderColor: colors.line,
    borderRadius: 24,
    borderWidth: 1,
  },
  brand: { color: colors.caption, fontSize: 14, fontWeight: "600", marginTop: 6 },
  name: { color: colors.ink, fontSize: 26, fontWeight: "700" },
  price: { color: colors.accent, fontSize: 26, fontWeight: "700" },
  meta: { color: colors.ink3, fontSize: 14 },
  options: { flexDirection: "row", gap: 8, marginVertical: 4 },
  option: {
    backgroundColor: colors.surface,
    borderColor: colors.line,
    borderRadius: 12,
    borderWidth: 1.5,
    paddingHorizontal: 18,
    paddingVertical: 12,
  },
  picked: { borderColor: colors.accent },
  optionText: { color: colors.ink, fontWeight: "600" },
  body: { color: colors.ink, fontSize: 16, lineHeight: 24, marginBottom: 8 },
});
