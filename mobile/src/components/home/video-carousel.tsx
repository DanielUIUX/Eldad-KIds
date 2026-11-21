// „Video pentru tine” (Figma: hVideos): miniaturi 240 × 135 cu buton play.
// Deocamdată videoclipul se deschide pe YouTube; playerul din aplicație vine odată cu ecranul Video.
import { Image } from "expo-image";
import { router } from "expo-router";
import * as WebBrowser from "expo-web-browser";
import { Play } from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { Carousel } from "@/components/home/carousel";
import { SectionHeader } from "@/components/home/section-header";
import { shortDate, videos, youtubeUrl } from "@/data/videos";
import { colors, spacing, typography } from "@/theme";

export function VideoCarousel() {
  return (
    <View style={styles.wrap}>
      <SectionHeader title="Video pentru tine" link="Vezi tot" onLink={() => router.navigate("/video")} />
      <Carousel itemWidth={240}>
        {videos.slice(0, 3).map((v) => (
          <Pressable
            key={v.youtubeId}
            onPress={() => WebBrowser.openBrowserAsync(youtubeUrl(v.youtubeId))}
            accessibilityRole="link"
            accessibilityLabel={`${v.title}, ${v.kind}. Se deschide pe YouTube`}
            style={({ pressed }) => [styles.card, pressed && { transform: [{ scale: 0.97 }] }]}
          >
            <View style={styles.thumb}>
              <Image source={v.thumbnail} style={StyleSheet.absoluteFill} contentFit="cover" transition={150} />
              <View style={styles.play}>
                <Play size={15} color={colors.pink} fill={colors.pink} style={{ marginLeft: 2 }} />
              </View>
            </View>
            <Text style={styles.title} numberOfLines={2}>
              {v.title}
            </Text>
            <Text style={[typography.caption, { color: colors.muted }]}>
              {v.kind} · {shortDate(v.published)}
            </Text>
          </Pressable>
        ))}
      </Carousel>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: spacing.md },
  card: { width: 240, gap: 8 },
  thumb: {
    width: 240,
    height: 135,
    borderRadius: 16,
    overflow: "hidden",
    backgroundColor: colors.violetSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  play: { width: 36, height: 36, borderRadius: 18, backgroundColor: colors.paper, alignItems: "center", justifyContent: "center" },
  title: { ...typography.buttonSmall, fontSize: 15, lineHeight: 20, color: colors.ink },
});
