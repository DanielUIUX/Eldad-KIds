"use client";

/**
 * Homepage carousels stay browser-native.
 * Keep this component inert so no touch/pointer logic can regress
 * vertical page scrolling on mobile.
 */
export function MobileCarouselController() {
  return null;
}
