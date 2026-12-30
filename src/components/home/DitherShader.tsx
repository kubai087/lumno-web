import { useEffect, useRef } from "react";
import { DAY_CELL, NIGHT_CELL, NIGHT_TONE, buildDitherTable, buildNightTable, paintDitheredImage, turnPixels } from "@/lib/ordered-dither";
import { THEME_EVENT, THEME_SOON_EVENT, isDarkTheme } from "@/lib/theme";
import { cn } from "@/lib/utils";

/*
 * A painting shown through an ordered dither (the treatment is in
 * lib/ordered-dither.ts). The canvas repaints when the image arrives and,
 * debounced, when the box changes size. The container keeps the plain painting
 * as its CSS background, and the canvas fades in over it once data-dither-ready
 * is set (hero-safari-demo.css). When that fade ends, data-dither-settled drops
 * the background nobody can see any more. In the dark theme it shows `nightSrc`;
 * the plain painting behind it changes in the same stylesheet. When the theme
 * changes in view, the other painting comes up over this one in its own grain:
 * night comes down from the sky, day comes up from the meadow.
 */

interface DitherShaderProps {
  src: string;
  nightSrc: string;
  className?: string;
  brightness?: number;
  contrast?: number;
  /** How strongly the Bayer pattern shows, from 0 to 1. */
  grain?: number;
}

const RESIZE_DEBOUNCE_MS = 90;
const TURN_MS = 700;

interface Size {
  width: number;
  height: number;
}

/** Decoded off the main thread, where a painting this size would hold up the hero's entrance. */
async function loadPainting(src: string): Promise<ImageBitmap | HTMLImageElement> {
  try {
    const response = await fetch(src);
    if (response.ok) return await createImageBitmap(await response.blob());
  } catch {
    // An ordinary image loads where these can't.
  }
  const image = new Image();
  image.src = src;
  await image.decode();
  return image;
}

const sameSize = (a: Size | null, b: Size | null) =>
  Boolean(a && b && a.width === b.width && a.height === b.height);

export function DitherShader({
  src,
  nightSrc,
  className,
  brightness = 0.01,
  contrast = 1.08,
  grain = 0.78,
}: DitherShaderProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return;

    const dayTable = buildDitherTable({ brightness, contrast, grain });
    const nightTable = buildNightTable(NIGHT_TONE);
    let table = dayTable;
    let cell = DAY_CELL;
    let picture: ImageBitmap | HTMLImageElement | null = null;
    let loadId = 0;
    let loading = false;
    // Decoded it takes many megabytes, so it is only kept until it is on the canvas.
    const dropPicture = () => {
      if (picture && "close" in picture) picture.close();
      picture = null;
    };
    const load = (show: () => void) => {
      const id = ++loadId;
      const dark = isDarkTheme();
      dropPicture();
      loading = true;
      loadPainting(dark ? nightSrc : src).then(
        (loaded) => {
          if (disposed || id !== loadId) {
            if ("close" in loaded) loaded.close();
            return;
          }
          loading = false;
          picture = loaded;
          table = dark ? nightTable : dayTable;
          cell = dark ? NIGHT_CELL : DAY_CELL;
          show();
        },
        () => {
          if (id === loadId) loading = false;
        },
      );
    };
    let size: Size = { width: 0, height: 0 };
    let disposed = false;
    let paintFrame = 0;
    let debounceTimer = 0;
    let releaseFrame = 0;
    let turning: { cover: HTMLCanvasElement; back: boolean; frame: number } | null = null;
    const endTurn = () => {
      if (!turning) return;
      window.cancelAnimationFrame(turning.frame);
      turning.cover.remove();
      turning = null;
    };

    const paint = () => {
      paintFrame = 0;
      if (disposed) return;
      if (!picture) {
        if (!loading) load(() => requestPaint(0));
        return;
      }
      if (!paintDitheredImage(canvas, picture, size.width, size.height, cell, table)) return;
      host.dataset.ditherReady = "true";
      dropPicture();
      endTurn();
    };

    // One paint at a time: a pending frame wins, an immediate request cancels a debounce.
    const requestPaint = (delay: number) => {
      if (disposed || paintFrame) return;
      if (delay === 0) {
        window.clearTimeout(debounceTimer);
        debounceTimer = 0;
        paintFrame = window.requestAnimationFrame(paint);
        return;
      }
      if (debounceTimer) return;
      debounceTimer = window.setTimeout(() => {
        debounceTimer = 0;
        paintFrame = window.requestAnimationFrame(paint);
      }, delay);
    };

    // The homepage intro shrinks the hero from full screen to its resting size. The
    // canvas painted during the intro carries on through that handoff, scaled by CSS,
    // instead of repainting with a visibly different grain at the moment it settles.
    let introSize: Size | null = null;
    const keepsIntroPaint = (next: Size) => {
      const intro = host.closest(".hero-safari-demo")?.getAttribute("data-home-intro");
      if (intro === "pending" || intro === "revealing") {
        introSize = next;
        return false;
      }
      if (intro === "complete" && introSize) {
        const keep = sameSize(size, introSize);
        introSize = null;
        return keep;
      }
      return false;
    };
    // That allowance only covers the handoff: if the intro ends without a resize, drop it
    // a couple of frames later so a real resize afterwards (a rotated phone) still repaints.
    const onIntroComplete = () => {
      releaseFrame = window.requestAnimationFrame(() => {
        releaseFrame = window.requestAnimationFrame(() => {
          introSize = null;
        });
      });
    };

    const resizeObserver = new ResizeObserver(([entry]) => {
      const next = { width: Math.floor(entry.contentRect.width), height: Math.floor(entry.contentRect.height) };
      if (next.width < 1 || next.height < 1 || keepsIntroPaint(next) || sameSize(size, next)) return;
      const first = !size.width;
      size = next;
      requestPaint(first ? 0 : RESIZE_DEBOUNCE_MS);
    });

    const onCanvasFadeEnd = (event: TransitionEvent) => {
      if (event.propertyName === "opacity") host.dataset.ditherSettled = "true";
    };

    canvas.addEventListener("transitionend", onCanvasFadeEnd);
    document.addEventListener("lumno:home-intro-complete", onIntroComplete);
    // The painting that has just loaded comes up over the one on the canvas, on a cover of its own.
    const turn = () => {
      if (disposed || !picture) return;
      const view = (host.closest(".home-media") ?? host).getBoundingClientRect();
      const box = canvas.getBoundingClientRect();
      const top = Math.max(0, view.top);
      const bottom = Math.min(window.innerHeight, view.bottom);
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const cover = document.createElement("canvas");
      if (
        !host.dataset.ditherReady || bottom <= top || document.hidden || still
        || !paintDitheredImage(cover, picture, box.width, box.height, cell, table)
      ) {
        requestPaint(0);
        return;
      }

      dropPicture();
      const context = cover.getContext("2d", { willReadFrequently: true })!;
      const { width, height } = cover;
      const rowAt = (y: number) => ((y - box.top) / box.height) * height;
      const change = {
        frame: context.getImageData(0, 0, width, height),
        from: rowAt(top),
        to: rowAt(bottom),
        upward: !isDarkTheme(),
      };
      context.clearRect(0, 0, width, height);
      cover.className = "hero-safari-dither__cover";
      host.append(cover);

      let progress = 0;
      let last = 0;
      const current = { cover, back: false, frame: 0 };
      const step = (now: number) => {
        if (last) progress += ((now - last) / TURN_MS) * (current.back ? -1 : 1);
        last = now;
        if (progress >= 1) {
          canvas.width = width;
          canvas.height = height;
          turnPixels(change, 1);
          canvas.getContext("2d", { willReadFrequently: true })?.putImageData(change.frame, 0, 0);
          endTurn();
          return;
        }
        if (progress < 0) {
          endTurn();
          return;
        }
        turnPixels(change, progress);
        context.putImageData(change.frame, 0, 0);
        current.frame = window.requestAnimationFrame(step);
      };
      turning = current;
      current.frame = window.requestAnimationFrame(step);
    };

    load(() => requestPaint(0));

    let shownDark = isDarkTheme();
    const onTheme = () => {
      if (isDarkTheme() === shownDark) return;
      shownDark = !shownDark;
      if (turning) {
        // Changed again on the way: the cover turns round, to or from the painting under it.
        turning.back = !turning.back;
      } else load(turn);
    };
    const onThemeSoon = () => {
      new Image().src = isDarkTheme() ? src : nightSrc;
    };
    document.addEventListener(THEME_EVENT, onTheme);
    document.addEventListener(THEME_SOON_EVENT, onThemeSoon);
    resizeObserver.observe(host);

    return () => {
      disposed = true;
      canvas.removeEventListener("transitionend", onCanvasFadeEnd);
      document.removeEventListener("lumno:home-intro-complete", onIntroComplete);
      document.removeEventListener(THEME_EVENT, onTheme);
      document.removeEventListener(THEME_SOON_EVENT, onThemeSoon);
      resizeObserver.disconnect();
      window.clearTimeout(debounceTimer);
      window.cancelAnimationFrame(paintFrame);
      window.cancelAnimationFrame(releaseFrame);
      endTurn();
      dropPicture();
    };
  }, [src, nightSrc, brightness, contrast, grain]);

  return (
    <div ref={hostRef} className={cn("hero-safari-dither", className)} aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
}
