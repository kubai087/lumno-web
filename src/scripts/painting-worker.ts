/*
 * Draws the homepage's dithered paintings off the main thread (Painting.astro):
 * decoding and scaling a wallpaper there would hold up the scroll that brings it in.
 */
import { DAY_TONE, NIGHT_CARD_TONE, buildDitherTable, buildNightTable, ditherPixels, type PaintingFocus } from "../lib/ordered-dither";

export interface PaintingRequest {
  id: number;
  src: string;
  columns: number;
  rows: number;
  night: boolean;
  focus: PaintingFocus;
}

export interface PaintingReply {
  id: number;
  /** Missing when the picture could not be drawn here; the page then draws it itself. */
  frame?: ImageData;
}

const dayTable = buildDitherTable(DAY_TONE);
const nightTable = buildNightTable(NIGHT_CARD_TONE);

async function draw({ src, columns, rows, night, focus }: PaintingRequest) {
  // The page has just loaded the picture, so this reads it from the browser's cache.
  const response = await fetch(src);
  if (!response.ok) return undefined;
  const picture = await createImageBitmap(await response.blob());
  const context = new OffscreenCanvas(columns, rows).getContext("2d", { willReadFrequently: true });
  // The page scales pictures smoothly; the worker's default skips pixels and roughens fine brushwork.
  if (context) context.imageSmoothingQuality = "medium";
  const frame = context
    ? ditherPixels(context, picture, picture.width, picture.height, columns, rows, night ? nightTable : dayTable, focus)
    : undefined;
  picture.close();
  return frame;
}

self.addEventListener("message", async ({ data }: MessageEvent<PaintingRequest>) => {
  const frame = await draw(data).catch(() => undefined);
  const reply: PaintingReply = { id: data.id, frame };
  self.postMessage(reply, { transfer: frame ? [frame.data.buffer] : [] });
});
