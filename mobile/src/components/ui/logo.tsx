import { Image } from "expo-image";

/**
 * Brand/Logo din Figma: logoul oficial, decupat, cu fundal transparent.
 * Doar pe fundal deschis. Raport ~2,17:1, înălțime minimă 40 px.
 */
export function Logo({ width = 102 }: { width?: number }) {
  return (
    <Image
      source={require("@/assets/images/logo.png")}
      style={{ width, height: width / 2.17 }}
      contentFit="contain"
      accessibilityLabel="Eldad Kids"
      accessible
    />
  );
}
