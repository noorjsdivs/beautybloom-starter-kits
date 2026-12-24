import type { ImageSource } from "expo-image";

/** Metro needs each bundled picture named in full. */
const pictures: Record<string, ImageSource> = {
  "rosehip-face-oil": require("../../assets/products/rosehip-face-oil.webp"),
  "calendula-repair-balm": require("../../assets/products/calendula-repair-balm.webp"),
  "neroli-face-mist": require("../../assets/products/neroli-face-mist.webp"),
  "lavender-oat-body-butter": require("../../assets/products/lavender-oat-body-butter.webp"),
  "sea-buckthorn-night-elixir": require("../../assets/products/sea-buckthorn-night-elixir.webp"),
};

export const pictureOf = (slug: string): ImageSource | undefined => pictures[slug];
