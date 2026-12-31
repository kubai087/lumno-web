/*
 * Ordered dithering for the homepage's paintings (DitherShader.tsx).
 *
 * The painting is drawn at one pixel per dither cell, then every channel is
 * snapped to a few levels after a nudge that depends on the pixel's place in a
 * 4×4 Bayer pattern. The colours stay the painting's own; only the gradients
 * turn into the regular grain. CSS scales the small canvas back up with
 * `image-rendering: pixelated`.
 *
 * A channel's output depends only on its value and its Bayer cell, so the
 * whole treatment is one 16 × 256 lookup table built once per setting.
 *
 * Night paintings and those on cards are snapped by their light instead (`byLight`):
 * three channels stepping apart from each other would scatter coloured specks over
 * a sky that isn't near white.
 */

/** The 4×4 Bayer index matrix, row by row. */
const BAYER_4X4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
// At full grain the Bayer cells nudge a channel from -24 to +21 before it is snapped.
const NUDGE_PER_CELL = 3;
const NUDGE_CENTER = 8;
// Pixels this transparent are left empty rather than given a solid colour.
const MIN_ALPHA = 10;

export interface DitherTone {
  /** Added to every channel, as a share of full scale (0.01 is +2.55). */
  brightness: number;
  /** Stretches channels away from mid-grey (1 leaves them as they are). */
  contrast: number;
  /** How strongly the Bayer pattern shows, from 0 (flat bands) to 1. */
  grain: number;
  /** Steps each channel is snapped to: fewer is coarser. */
  levels?: number;
  /** Snap a pixel's light and let its channels follow, instead of each channel by itself. */
  byLight?: boolean;
}

/**
 * A night painting's grain. Its light is snapped to a few steps and its colour kept,
 * so the dots are lighter and darker shades of the painting's own blue.
 */
export interface NightTone {
  /** Steps the light is snapped to: fewer is coarser. */
  levels: number;
  /** Below 1, more of the steps lie in the dark, where a night painting has nearly all its light. */
  curve: number;
}

/** CSS pixels per dither cell. Dots read smaller in the dark, so a night painting's are larger. */
export const DAY_CELL = 2;
export const NIGHT_CELL = 3;

/** The hero painting and the closing panel. */
export const NIGHT_TONE: NightTone = { levels: 10, curve: 0.6 };

/** The paintings on cards, finer like their day counterparts. */
export const NIGHT_CARD_TONE: NightTone = { levels: 12, curve: 0.6 };

/**
 * For the paintings on cards: the hero painting's steps and grain. Brightness and
 * contrast stay neutral, so the picture keeps its own colours and its pale skies
 * don't burn out.
 */
export const DAY_TONE: DitherTone = { brightness: 0, contrast: 1, grain: 0.78, byLight: true };

export interface DitherTable {
  table: Uint8ClampedArray;
  /** The table is read by a cell's light, and all its channels follow. Otherwise by each channel. */
  byLight: boolean;
}

/** Output channel for every (Bayer cell, input channel) pair, at `cell * 256 + value`. */
export function buildDitherTable({ brightness, contrast, grain, levels = 8, byLight = false }: DitherTone): DitherTable {
  const table = new Uint8ClampedArray(16 * 256);
  const levelStep = 255 / (levels - 1);
  for (let cell = 0; cell < 16; cell += 1) {
    const nudge = (cell * NUDGE_PER_CELL - NUDGE_CENTER * NUDGE_PER_CELL) * grain;
    for (let value = 0; value < 256; value += 1) {
      const toned = Math.min(255, Math.max(0, (value - 128) * contrast + 128 + brightness * 255));
      const nudged = Math.min(255, Math.max(0, toned + nudge));
      // The clamped array rounds the snapped level to a whole channel value.
      table[cell * 256 + value] = Math.round(nudged / levelStep) * levelStep;
    }
  }
  return { table, byLight };
}

/** Output light for every (Bayer cell, input light) pair. The Bayer pattern spreads over one whole step. */
export function buildNightTable({ levels, curve }: NightTone): DitherTable {
  const table = new Uint8ClampedArray(16 * 256);
  for (let cell = 0; cell < 16; cell += 1) {
    const nudge = (cell + 0.5) / 16 - 0.5;
    for (let value = 0; value < 256; value += 1) {
      const step = Math.round((value / 255) ** curve * (levels - 1) + nudge);
      table[cell * 256 + value] = (Math.min(levels - 1, Math.max(0, step)) / (levels - 1)) ** (1 / curve) * 255;
    }
  }
  return { table, byLight: true };
}

/** The part of a painting to keep when its box crops it, as in `object-position`: 0 to 1 on each axis. */
export interface PaintingFocus {
  x: number;
  y: number;
}

const CENTER: PaintingFocus = { x: 0.5, y: 0.5 };

/** Where to draw a `sourceWidth × sourceHeight` image so it covers a `width × height` box. */
function coverBox(sourceWidth: number, sourceHeight: number, width: number, height: number, focus: PaintingFocus) {
  const scale = Math.max(width / sourceWidth, height / sourceHeight);
  const drawWidth = Math.ceil(sourceWidth * scale);
  const drawHeight = Math.ceil(sourceHeight * scale);
  return {
    x: Math.floor((width - drawWidth) * focus.x),
    y: Math.floor((height - drawHeight) * focus.y),
    width: drawWidth,
    height: drawHeight,
  };
}

type DitherContext = CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D;

/** Draws `source` over the whole of `context` and returns its dithered pixels, one per cell. */
export function ditherPixels(
  context: DitherContext,
  source: CanvasImageSource,
  sourceWidth: number,
  sourceHeight: number,
  columns: number,
  rows: number,
  { table, byLight }: DitherTable,
  focus: PaintingFocus = CENTER,
) {
  const box = coverBox(sourceWidth, sourceHeight, columns, rows, focus);
  context.drawImage(source, box.x, box.y, box.width, box.height);

  const frame = context.getImageData(0, 0, columns, rows);
  const pixels = frame.data;
  for (let y = 0; y < rows; y += 1) {
    const patternRow = (y & 3) * 4;
    let index = y * columns * 4;
    for (let x = 0; x < columns; x += 1, index += 4) {
      if (pixels[index + 3] < MIN_ALPHA) {
        pixels.fill(0, index, index + 4);
        continue;
      }
      const offset = BAYER_4X4[patternRow + (x & 3)] * 256;
      if (byLight) {
        const light = Math.max(1, Math.round(0.299 * pixels[index] + 0.587 * pixels[index + 1] + 0.114 * pixels[index + 2]));
        const scale = table[offset + light] / light;
        pixels[index] *= scale;
        pixels[index + 1] *= scale;
        pixels[index + 2] *= scale;
        pixels[index + 3] = 255;
        continue;
      }
      pixels[index] = table[offset + pixels[index]];
      pixels[index + 1] = table[offset + pixels[index + 1]];
      pixels[index + 2] = table[offset + pixels[index + 2]];
      pixels[index + 3] = 255;
    }
  }
  return frame;
}

/**
 * Cells across and down a `width × height` box. They stay a fixed size, so a wider box gets
 * more of them rather than bigger ones and the grain never "breathes" while the box resizes.
 */
export function ditherGrid(width: number, height: number, cellSize: number) {
  const cell = Math.max(1, Math.floor(cellSize));
  return { columns: Math.max(1, Math.ceil(width / cell)), rows: Math.max(1, Math.ceil(height / cell)) };
}

/**
 * Paints `image` into `canvas` dithered for a `width × height` CSS box, one
 * canvas pixel per `cellSize` CSS pixels. Returns false when there is nothing to paint yet.
 */
export function paintDitheredImage(
  canvas: HTMLCanvasElement,
  image: HTMLImageElement | ImageBitmap,
  width: number,
  height: number,
  cellSize: number,
  table: DitherTable,
  focus: PaintingFocus = CENTER,
) {
  const isBitmap = !("naturalWidth" in image);
  const [imageWidth, imageHeight] = isBitmap ? [image.width, image.height] : [image.naturalWidth, image.naturalHeight];
  if (width < 1 || height < 1 || imageWidth < 1 || imageHeight < 1) return false;
  const { columns, rows } = ditherGrid(width, height, cellSize);
  canvas.width = columns;
  canvas.height = rows;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) return false;
  // Pictures are scaled smoothly as they are; a bitmap would have pixels skipped.
  if (isBitmap) context.imageSmoothingQuality = "medium";
  const frame = ditherPixels(context, image, imageWidth, imageHeight, columns, rows, table, focus);
  context.putImageData(frame, 0, 0);
  return true;
}

// Shares of the whole change: how far the last row trails the first, and how long one cell takes.
const TURN_TRAIL = 0.45;
const TURN_CELL = 0.3;

/** A picture coming up over another one, dot by dot. The two needn't share a grid. */
export interface PaintingTurn {
  /** The coming picture; turnPixels sets how much of each cell shows. */
  frame: ImageData;
  /** The rows on show, first and last: the change runs over these. */
  from: number;
  to: number;
  /** Runs from the bottom row to the top one. */
  upward: boolean;
}

/**
 * Shows `turn.frame` as far as the change is at `progress` (0 to 1): each cell fades
 * in when its place in the Bayer pattern is reached, row after row.
 */
export function turnPixels({ frame, from, to, upward }: PaintingTurn, progress: number) {
  const { width, height, data } = frame;
  const span = Math.max(1, to - from);
  for (let y = 0; y < height; y += 1) {
    const place = Math.min(1, Math.max(0, (y - from) / span));
    const start = (upward ? 1 - place : place) * TURN_TRAIL;
    const patternRow = (y & 3) * 4;
    let alpha = y * width * 4 + 3;
    for (let x = 0; x < width; x += 1, alpha += 4) {
      const at = start + (BAYER_4X4[patternRow + (x & 3)] / 15) * (1 - TURN_TRAIL - TURN_CELL);
      data[alpha] = Math.min(1, Math.max(0, (progress - at) / TURN_CELL)) * 255;
    }
  }
}
