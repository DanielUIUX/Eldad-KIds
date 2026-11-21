// Shop Kids (Figma: buildShop2): cărțile pentru copii din Eldad Shop, citite live de pe eldadshop.ro.
// Comanda, plata și livrarea se fac pe site: butoanele cu săgeată deschid produsul acolo.
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import * as WebBrowser from "expo-web-browser";
import { ArrowUpRight, BookOpen, Lock, ShoppingCart } from "lucide-react-native";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

import { NoInternet } from "@/components/offline";
import { Button, Chip, Skeleton, TopBar } from "@/components/ui";
import { ELDADSHOP_URL, ShopProduct, useKidsProducts } from "@/data/shop";
import { colors, spacing, typography } from "@/theme";

type Filter = "Toate" | "Reduceri" | "Povești" | "Biografii";
const FILTERS: Filter[] = ["Toate", "Reduceri", "Povești", "Biografii"];

const isBio = (p: ShopProduct) => /biografi/i.test(p.name);

/** „Heidi – Johanna Spyri” → titlu „Heidi”, autor „Johanna Spyri”. */
function split(name: string) {
  const [title, ...rest] = name.split(/\s+[–-]\s+/);
  const author = rest
    .join(" – ")
    .replace(/\(seria biografii\)/i, "")
    .trim();
  return { title: title.trim(), author: author || "Carte pentru copii" };
}

/** Reducerea în procente, ex. „-17%”. */
function discount(p: ShopProduct) {
  if (!p.regularPrice) return undefined;
  const now = parseFloat(p.price.replace(",", "."));
  const old = parseFloat(p.regularPrice.replace(",", "."));
  return old > 0 ? `-${Math.round((1 - now / old) * 100)}%` : undefined;
}

const open = (url: string) => WebBrowser.openBrowserAsync(url);

export default function ShopScreen() {
  // Spațiu jos pentru butoanele telefonului (înapoi, acasă), ca ultimul element să nu stea sub ele.
  const insets = useSafeAreaInsets();
  const { status, products } = useKidsProducts(24);
  const [filter, setFilter] = useState<Filter>("Toate");

  const featured = products.find((p) => p.regularPrice && p.inStock) ?? products[0];
  const visible = products.filter(
    (p) =>
      p !== featured &&
      (filter === "Toate" ||
        (filter === "Reduceri" && !!p.regularPrice) ||
        (filter === "Biografii" && isBio(p)) ||
        (filter === "Povești" && !isBio(p))),
  );

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <TopBar
        title="Shop Kids"
        right={
          <Pressable
            onPress={() => open(ELDADSHOP_URL)}
            accessibilityRole="link"
            accessibilityLabel="Coșul, pe eldadshop.ro. Se deschide în afara aplicației"
            style={styles.cart}
          >
            <ShoppingCart size={22} color={colors.pink} />
          </Pressable>
        }
      />
      <ScrollView contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 28 }]}>
        <LinearGradient
          colors={[colors.pink, colors.pinkText]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.intro}
        >
          <View style={styles.introDeco} />
          <View style={{ flex: 1, gap: 4 }}>
            <Text style={styles.introTitle}>Cărți pentru copii</Text>
            <Text style={[typography.body, { fontSize: 13, lineHeight: 18, color: "rgba(255,255,255,0.92)" }]}>
              Selecție din Eldad Shop. Comanda și livrarea se fac pe eldadshop.ro.
            </Text>
          </View>
          <View style={styles.introIcon}>
            <BookOpen size={28} color={colors.pink} />
          </View>
        </LinearGradient>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.bleed}
          contentContainerStyle={styles.chips}
        >
          {FILTERS.map((f) => (
            <Chip key={f} label={f} active={f === filter} onPress={() => setFilter(f)} />
          ))}
        </ScrollView>

        {/* Cât se încarcă: scheletul recomandării și al grilei, în locul cărților. */}
        {status === "loading" && (
          <View style={{ gap: 18 }} accessibilityLabel="Încărcăm cărțile">
            <View style={styles.featured}>
              <Skeleton width={110} height={150} radius={16} />
              <View style={{ flex: 1, gap: 10, paddingTop: 4 }}>
                <Skeleton width={96} height={20} radius={10} />
                <Skeleton width="90%" height={22} radius={8} />
                <Skeleton width="60%" height={14} radius={7} />
                <View style={{ flex: 1 }} />
                <Skeleton width={80} height={18} radius={8} />
              </View>
            </View>
            <View style={styles.grid}>
              {[0, 1, 2, 3].map((i) => (
                <View key={i} style={styles.card}>
                  <View style={{ aspectRatio: 149 / 180 }}>
                    <Skeleton height="100%" radius={16} />
                  </View>
                  <Skeleton width="85%" height={13} radius={7} />
                  <Skeleton width="50%" height={13} radius={7} />
                </View>
              ))}
            </View>
          </View>
        )}

        {status === "offline" && <NoInternet what="Magazinul are" />}

        {status === "error" && (
          <View style={styles.error}>
            <Text style={[typography.cardTitle, { color: colors.ink }]}>Nu am putut încărca produsele.</Text>
            <Text style={[typography.body, { color: colors.muted }]}>
              Verifică internetul sau vezi cărțile direct în magazin.
            </Text>
            <Button label="Deschide eldadshop.ro" onPress={() => open(ELDADSHOP_URL)} />
          </View>
        )}

        {status === "ready" && featured && filter === "Toate" && <Featured p={featured} />}

        {status === "ready" && (
          <>
            <View style={styles.sectionRow}>
              <Text style={[typography.h2, { color: colors.ink }]}>
                {filter === "Toate" ? "Mai multe cărți" : filter}
              </Text>
              <Text style={[typography.label, { color: colors.muted }]}>{visible.length}</Text>
            </View>
            <View style={styles.grid}>
              {visible.map((p) => (
                <ProductCard key={p.id} p={p} />
              ))}
            </View>
            {visible.length === 0 && (
              <Text style={[typography.body, { color: colors.muted, textAlign: "center" }]}>
                Nu sunt cărți în categoria asta acum.
              </Text>
            )}
          </>
        )}

        <View style={styles.note}>
          <Lock size={16} color={colors.muted} />
          <Text style={[typography.caption, { color: colors.muted, flex: 1 }]}>
            Butoanele cu săgeată deschid produsul pe eldadshop.ro. Plata și livrarea se fac acolo.
          </Text>
        </View>
        <Button label="Vezi tot magazinul" variant="secondary" onPress={() => open(ELDADSHOP_URL)} />
      </ScrollView>
    </SafeAreaView>
  );
}

function Featured({ p }: { p: ShopProduct }) {
  const { title, author } = split(p.name);
  const off = discount(p);
  return (
    <Pressable
      onPress={() => open(p.url)}
      accessibilityRole="link"
      accessibilityLabel={`Recomandat: ${title}, ${p.price}. Se deschide pe eldadshop.ro`}
      style={({ pressed }) => [styles.featured, pressed && styles.pressed]}
    >
      <View style={styles.featuredCover}>
        {p.image ? <Image transition={250} source={p.image} style={StyleSheet.absoluteFill} contentFit="cover" /> : null}
      </View>
      <View style={{ flex: 1, gap: 6 }}>
        <View style={styles.recTag}>
          <Text style={[typography.buttonSmall, { fontSize: 11, lineHeight: 14, color: colors.pinkText }]}>
            RECOMANDAT{off ? ` · ${off}` : ""}
          </Text>
        </View>
        <Text style={[typography.h1, { fontSize: 22, lineHeight: 25, color: colors.ink }]} numberOfLines={3}>
          {title}
        </Text>
        <Text style={[typography.caption, { color: colors.muted }]} numberOfLines={1}>
          {author}
        </Text>
        <View style={styles.priceRow}>
          <Text style={[typography.h1, { fontSize: 20, lineHeight: 24, color: colors.pinkText }]}>{p.price}</Text>
          {p.regularPrice ? <Text style={styles.old}>{p.regularPrice}</Text> : null}
        </View>
        <View style={styles.see}>
          <Text style={[typography.buttonSmall, { fontSize: 13, color: colors.white }]}>Vezi în Shop</Text>
          <ArrowUpRight size={14} color={colors.white} />
        </View>
      </View>
    </Pressable>
  );
}

function ProductCard({ p }: { p: ShopProduct }) {
  const { title, author } = split(p.name);
  const off = discount(p);
  return (
    <Pressable
      onPress={() => open(p.url)}
      accessibilityRole="link"
      accessibilityLabel={`${title}, ${p.price}${p.inStock ? "" : ", stoc epuizat"}. Se deschide pe eldadshop.ro`}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={[styles.cover, !p.inStock && { opacity: 0.55 }]}>
        {p.image ? (
          <Image source={p.image} style={StyleSheet.absoluteFill} contentFit="cover" transition={250} />
        ) : null}
      </View>
      {(off || !p.inStock) && (
        <View style={[styles.badge, { backgroundColor: p.inStock ? colors.pink : colors.ink }]}>
          <Text style={[typography.buttonSmall, { fontSize: 11, lineHeight: 14, color: colors.white }]}>
            {p.inStock ? off : "Stoc epuizat"}
          </Text>
        </View>
      )}
      <Text style={[typography.buttonSmall, { fontSize: 14, lineHeight: 18, color: colors.ink }]} numberOfLines={2}>
        {title}
      </Text>
      <Text style={[typography.caption, { color: colors.muted }]} numberOfLines={1}>
        {author}
      </Text>
      <View style={styles.cardBottom}>
        <View>
          <Text
            style={[typography.h1, { fontSize: 18, lineHeight: 22, color: p.inStock ? colors.pinkText : colors.muted }]}
          >
            {p.price}
          </Text>
          {p.regularPrice ? <Text style={styles.old}>{p.regularPrice}</Text> : null}
        </View>
        <View style={[styles.add, { backgroundColor: p.inStock ? colors.pink : colors.soft }]}>
          <ArrowUpRight size={16} color={p.inStock ? colors.white : colors.muted} />
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.warm },
  content: { paddingHorizontal: spacing.xl, paddingTop: spacing.sm, paddingBottom: spacing["2xl"], gap: 18 },
  pressed: { transform: [{ scale: 0.97 }] },
  cart: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.paper,
    borderWidth: 1.5,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  intro: { flexDirection: "row", alignItems: "center", gap: 14, padding: 18, borderRadius: 26, overflow: "hidden" },
  introDeco: {
    position: "absolute",
    width: 160,
    height: 160,
    borderRadius: 80,
    right: -40,
    top: -50,
    backgroundColor: colors.white,
    opacity: 0.12,
  },
  introTitle: { ...typography.h1, fontSize: 24, lineHeight: 26, color: colors.white },
  introIcon: {
    width: 56,
    height: 56,
    borderRadius: 18,
    backgroundColor: colors.paper,
    alignItems: "center",
    justifyContent: "center",
  },
  bleed: { marginHorizontal: -spacing.xl },
  chips: { gap: spacing.sm, paddingHorizontal: spacing.xl, paddingVertical: 5 },
  center: { alignItems: "center", gap: 8, paddingVertical: 30 },
  error: { gap: 10, padding: 16, borderRadius: 22, backgroundColor: colors.paper },
  featured: { flexDirection: "row", gap: 14, padding: 12, borderRadius: 24, backgroundColor: colors.paper },
  featuredCover: { width: 110, height: 150, borderRadius: 16, overflow: "hidden", backgroundColor: colors.pinkSoft },
  recTag: {
    alignSelf: "flex-start",
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
    backgroundColor: colors.pinkSoft,
  },
  priceRow: { flexDirection: "row", alignItems: "baseline", gap: 8 },
  old: { ...typography.caption, color: colors.muted, textDecorationLine: "line-through" },
  see: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    alignSelf: "flex-start",
    borderRadius: 18,
    paddingHorizontal: 14,
    minHeight: 36,
    backgroundColor: colors.pink,
  },
  sectionRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", rowGap: 14 },
  card: { width: "48.3%", gap: 6, padding: 10, borderRadius: 22, backgroundColor: colors.paper },
  cover: { aspectRatio: 149 / 180, borderRadius: 16, overflow: "hidden", backgroundColor: colors.pinkSoft },
  badge: { position: "absolute", top: 18, left: 18, borderRadius: 8, paddingHorizontal: 7, paddingVertical: 3 },
  cardBottom: { flexDirection: "row", alignItems: "flex-end", justifyContent: "space-between" },
  add: { width: 38, height: 38, borderRadius: 19, alignItems: "center", justifyContent: "center" },
  note: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    padding: 12,
    borderRadius: 16,
    backgroundColor: colors.soft,
  },
});
