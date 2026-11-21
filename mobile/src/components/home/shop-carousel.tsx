// „Din Eldad Shop” (Figma: hShop). Produsele vin live din eldadshop.ro.
import { Image } from "expo-image";
import { router } from "expo-router";
import { BookOpen } from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { openExternal } from "@/utils/external";
import { Carousel } from "@/components/home/carousel";
import { SectionHeader } from "@/components/home/section-header";
import { Button, Skeleton } from "@/components/ui";
import { ELDADSHOP_URL, shortProductName, useKidsProducts } from "@/data/shop";
import { colors, spacing, typography } from "@/theme";

export function ShopCarousel() {
  const { status, products } = useKidsProducts(8);

  return (
    <View style={styles.wrap}>
      <SectionHeader title="Din Eldad Shop" link="Vezi tot" onLink={() => router.push("/shop")} />

      {status === "offline" ? (
        <View style={styles.error}>
          <Text style={[typography.body, { color: colors.ink }]}>Cărțile din magazin apar când revii online.</Text>
        </View>
      ) : status === "error" ? (
        // Cazul limită din specificație: magazinul nu răspunde.
        <View style={styles.error}>
          <Text style={[typography.body, { color: colors.ink }]}>Nu am putut încărca produsele.</Text>
          <Button
            label="Deschide eldadshop.ro"
            variant="secondary"
            onPress={() => openExternal(ELDADSHOP_URL)}
          />
        </View>
      ) : (
        <Carousel itemWidth={144}>
          {status === "loading"
            ? [0, 1, 2].map((i) => (
                <View key={i} style={styles.card}>
                  <Skeleton height={150} radius={14} />
                  <Skeleton width="85%" height={13} radius={7} />
                  <Skeleton width="55%" height={13} radius={7} />
                </View>
              ))
            : products.map((p) => (
                <Pressable
                  key={p.id}
                  onPress={() => openExternal(p.url)}
                  accessibilityRole="link"
                  accessibilityLabel={`${p.name}, ${p.price}. Se deschide pe eldadshop.ro`}
                  style={({ pressed }) => [styles.card, pressed && { transform: [{ scale: 0.97 }] }]}
                >
                  <View style={styles.cover}>
                    {p.image ? (
                      <Image source={p.image} style={StyleSheet.absoluteFill} contentFit="cover" transition={250} />
                    ) : (
                      <BookOpen size={32} color={colors.pink} />
                    )}
                  </View>
                  <Text style={styles.name} numberOfLines={2}>
                    {shortProductName(p.name)}
                  </Text>
                  <View style={styles.price}>
                    <Text style={styles.priceNow}>{p.price}</Text>
                    {p.regularPrice ? <Text style={styles.priceOld}>{p.regularPrice}</Text> : null}
                  </View>
                </Pressable>
              ))}
        </Carousel>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: spacing.md },
  card: { width: 144, backgroundColor: colors.paper, borderRadius: 20, padding: 10, gap: 6 },
  cover: {
    height: 150,
    borderRadius: 14,
    overflow: "hidden",
    backgroundColor: colors.pinkSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  name: { ...typography.buttonSmall, fontSize: 13, lineHeight: 17, color: colors.ink },
  price: { flexDirection: "row", alignItems: "center", gap: 6, flexWrap: "wrap" },
  priceNow: { ...typography.buttonSmall, fontSize: 14, color: colors.pinkText },
  priceOld: { ...typography.caption, fontFamily: typography.label.fontFamily, color: colors.muted, textDecorationLine: "line-through" },
  error: { gap: spacing.md, backgroundColor: colors.paper, borderRadius: 20, padding: spacing.lg },
});
