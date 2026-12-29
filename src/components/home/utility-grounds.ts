import type { HomeUtilityId } from "../../lib/home-content";
import { wallpaper } from "./newtab/scene-data";
import type { Picture } from "./Painting.astro";

const MEADOW = "/assets/settings-bg-light-monet-newtab.webp";

/** Behind each utility's scene: the picture, and the part of it to keep across and, on a card wider than the picture, down. */
export const UTILITY_GROUND: Record<HomeUtilityId, Picture> = {
  tabSwitcher: { src: wallpaper("pointillist-lakeside-white"), x: 0 },
  pinned: { src: MEADOW, x: 0.12 },
  // The hill climbs the left edge: keep it below the copy at every card shape.
  arc: { src: wallpaper("white-linocut-topographic"), x: 0.45, y: 0.3 },
  clip: { src: wallpaper("monet-coastal-white"), x: 1 },
  linkPreview: { src: wallpaper("impressionist-orchard-white"), x: 0 },
  autoPip: { src: wallpaper("monet-field-white"), x: 0 },
  progress: { src: MEADOW, x: 1 },
};
