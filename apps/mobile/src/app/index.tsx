import { listedProducts, money } from "@beauty-bloom/sample-data";
import { Image } from "expo-image";
import { Link } from "expo-router";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { FullVersionCard } from "@/components/full-version-card";
import { pictureOf } from "@/lib/pictures";
import { colors } from "@/lib/theme";

export default function ShopScreen() {
  return (
    <FlatList
      data={listedProducts}
      keyExtractor={(product) => product._id}
      numColumns={2}
      columnWrapperStyle={styles.row}
      contentContainerStyle={styles.content}
      contentInsetAdjustmentBehavior="automatic"
      ListFooterComponent={<FullVersionCard />}
      renderItem={({ item: product }) => (
        <Link href={{ pathname: "/product/[slug]", params: { slug: product.slug } }} asChild>
          <Pressable style={styles.card}>
            <Image source={pictureOf(product.slug)} contentFit="contain" style={styles.image} />
            <Text style={styles.brand}>{product.brand.name}</Text>
            <Text style={styles.name} numberOfLines={2}>
              {product.name}
            </Text>
            <View style={styles.priceRow}>
              <Text style={styles.price}>{money(product.price)}</Text>
              {product.compareAtPrice > 0 && (
                <Text style={styles.former}>{money(product.compareAtPrice)}</Text>
              )}
            </View>
          </Pressable>
        </Link>
      )}
    />
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, gap: 12 },
  row: { gap: 12 },
  card: {
    flex: 1,
    backgroundColor: colors.surface,
    borderColor: colors.line,
    borderRadius: 18,
    borderWidth: 1,
    gap: 4,
    padding: 12,
  },
  image: { width: "100%", aspectRatio: 1, borderRadius: 12, backgroundColor: colors.plate },
  brand: { color: colors.caption, fontSize: 12, fontWeight: "600", marginTop: 6 },
  name: { color: colors.ink, fontSize: 15, fontWeight: "600", minHeight: 38 },
  priceRow: { flexDirection: "row", alignItems: "baseline", gap: 6 },
  price: { color: colors.accent, fontSize: 17, fontWeight: "700" },
  former: { color: colors.ink3, fontSize: 13, textDecorationLine: "line-through" },
});
