import { Fragment, lazy, Suspense, useEffect, useRef, useState, useSyncExternalStore, type RefObject } from "react";
import type { ShortcutKey } from "@/lib/shortcut-keys";
import { splitTitleClauses, splitTitlePair } from "@/lib/title-pair";
import { cn } from "@/lib/utils";
import { moveWithScroll, pageTop } from "@/scripts/scroll-motion";
import { SettingsButton } from "@/components/extension-settings/SettingsKit";
import { ShotClock } from "./shot-clock";
import { ShortcutKeys } from "./shortcut-keys";

// Only a tap on a phone opens it, so it loads with the first one.
const loadDrawer = () => import("./shot-drawer");
const ShotDrawer = lazy(loadDrawer);

/*
 * The new tab section's opening: a heading over a wall of new tab screenshots.
 * The wall starts tilted back and lifted, flattens as it scrolls into view, and
 * its rows drift sideways in alternating directions while the page scrolls.
 *
 * Scroll never re-renders React. The server markup carries the tilt, so the
 * first paint is already the tilted wall, and prefers-reduced-motion swaps in
 * the flat resting frame from CSS alone. From then on the scroll itself moves
 * the stage and its rows (scripts/scroll-motion.ts). The rows are layers of
 * their own, so drifting moves them without a repaint.
 */

export interface HeroParallaxShot {
  title: string;
  /** Full-size render, also what a tap opens on phones. */
  thumbnail: string;
  /** Smaller copies of `thumbnail` for the cards. */
  srcSet?: string;
  /** Tiny inline image painted under the card until `thumbnail` arrives. */
  preview?: string;
  /** The page's clock, which the render leaves out: its middle, in px of the 1280 × 800 render, and its ink there. */
  clock?: { y: number; ink: string };
}

interface HeroParallaxProps {
  shots: readonly HeroParallaxShot[];
  eyebrow?: string;
  /** Keys that trigger the feature, shown as keycaps after the eyebrow. */
  eyebrowKeys?: readonly ShortcutKey[];
  title: string;
  description: string;
  headingId: string;
  /** The button at the right of the title. */
  more: { label: string; href: string };
  /** Phones: name of the tap that opens a screenshot full size, and of its close button. */
  openLabel: string;
  closeLabel: string;
}

// Scroll progress runs from the wall's top reaching 55% of the viewport (0) to
// its bottom reaching 18% (1).
const PROGRESS_START = 0.55;
const PROGRESS_END = 0.18;
// The tilt flattens over the first 18% of that range, the rows drift over the first 72%.
const TILT_SPAN = 0.18;
const DRIFT_SPAN = 0.72;
const DRIFT_PX = 820;

// The stage's classes hold the same two frames: tilted from the server, flat under reduced motion.
const TILTED = "translateY(-700px) rotateX(15deg) rotateZ(20deg)";
const FLAT = "translateY(-300px) rotateX(0deg) rotateZ(0deg)";

function useStageMotion(
  wallRef: RefObject<HTMLElement | null>,
  stageRef: RefObject<HTMLElement | null>,
) {
  useEffect(() => {
    const wall = wallRef.current;
    const stage = stageRef.current;
    if (!wall || !stage) return;

    /** The part of the scroll in which the first `share` of the progress passes. */
    const stretch = (share: number) => {
      const viewport = document.documentElement.clientHeight;
      const from = pageTop(wall) - PROGRESS_START * viewport;
      return { from, to: from + share * (wall.offsetHeight + (PROGRESS_START - PROGRESS_END) * viewport) };
    };

    const stops = [
      // Once: the wall stays flat for the rest of the page view, so scrolling back up only drifts the rows.
      moveWithScroll(stage, {
        watch: wall,
        once: true,
        plan: () => ({ ...stretch(TILT_SPAN), easing: "ease-out", keyframes: [{ transform: TILTED }, { transform: FLAT }] }),
      }),
      ...Array.from(stage.querySelectorAll<HTMLElement>("[data-drift]"), (row) =>
        moveWithScroll(row, {
          watch: wall,
          plan: () => ({
            ...stretch(DRIFT_SPAN),
            keyframes: [{ transform: "translateX(0px)" }, { transform: `translateX(${DRIFT_PX * Number(row.dataset.drift)}px)` }],
          }),
        })),
    ];
    return () => stops.forEach((stop) => stop());
  }, [wallRef, stageRef]);
}

// Below Tailwind's md breakpoint the cards are 224px wide, too small to read, so a tap opens one.
const PHONE_QUERY = "(max-width: 767px)";
const watchPhone = (onChange: () => void) => {
  const query = window.matchMedia(PHONE_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};
const readPhone = () => window.matchMedia(PHONE_QUERY).matches;
const readPhoneOnServer = () => false;

/** Each row repeats its shots this many times so its drift never runs out of cards. */
const ROW_REPEATS = 3;

interface RowPlan {
  pick: (shots: readonly HeroParallaxShot[]) => readonly HeroParallaxShot[];
  /** Laid out right to left and drifting right; the others run left to right and drift left. */
  driftsRight: boolean;
  className: string;
}

const ROW_GAP = "mb-6 md:mb-12 lg:mb-20";

const ROWS: readonly RowPlan[] = [
  { pick: (shots) => shots.slice(0, 5), driftsRight: true, className: ROW_GAP },
  { pick: (shots) => shots.slice(5, 10), driftsRight: false, className: ROW_GAP },
  { pick: (shots) => shots.slice(10, 15), driftsRight: true, className: "mb-6 md:mb-0" },
  // Phones show smaller cards, so a fourth row (a reshuffle of the same renders) fills the stage.
  { pick: (shots) => shots.filter((_, index) => index % 3 === 0), driftsRight: false, className: "md:hidden" },
];

export function HeroParallax({
  shots,
  eyebrow,
  eyebrowKeys,
  title,
  description,
  headingId,
  more,
  openLabel,
  closeLabel,
}: HeroParallaxProps) {
  const isPhone = useSyncExternalStore(watchPhone, readPhone, readPhoneOnServer);
  const [opened, setOpened] = useState<HeroParallaxShot | null>(null);
  // The picture stays while its drawer slides out.
  const shownRef = useRef<HeroParallaxShot | null>(null);
  if (opened) shownRef.current = opened;
  const wallRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  useStageMotion(wallRef, stageRef);

  const onOpen = isPhone ? setOpened : undefined;
  const pair = splitTitlePair(title);

  return (
    <div
      ref={wallRef}
      // A flat container (no preserve-3d) keeps the copy's z-index above the tilted stage.
      className="hero-parallax relative flex flex-col overflow-hidden py-24 antialiased [perspective:1000px] md:py-40"
      data-hero-parallax
    >
      <div
        className="hero-parallax__header relative -top-20 z-10 mx-auto w-[var(--home-column)] py-20 md:py-40"
        data-hero-parallax-copy
      >
        {eyebrow ? (
          <p
            className="home-eyebrow"
            data-reveal="text"
            suppressHydrationWarning
          >
            {eyebrow}
            {eyebrowKeys?.length ? <ShortcutKeys keys={eyebrowKeys} className="home-eyebrow__keys" /> : null}
          </p>
        ) : null}
        <h2
          id={headingId}
          className="hero-parallax__title home-h2"
          data-reveal="text"
          suppressHydrationWarning
        >
          {pair ? (
            <>
              <span className="home-title-lead">{pair.lead}</span>{" "}
              <span className="home-title-accent">{pair.accent}</span>
            </>
          ) : (
            <span>
              {splitTitleClauses(title).map(({ text, comma, space }) => (
                <Fragment key={text}><span className="home-title-clause">{text}{comma}</span>{space}</Fragment>
              ))}
            </span>
          )}
        </h2>
        <p
          className="hero-parallax__description"
          data-reveal="text"
          suppressHydrationWarning
        >
          {description.split("\n").map((line, index) => (
            <span key={index} className="home-copy-line">{line}</span>
          ))}
        </p>
        <div
          className="home-head-more"
          data-reveal="text"
          suppressHydrationWarning
        >
          <SettingsButton
            as="a"
            variant="primary"
            className="hero-actions-button home-new-tab"
            id={`${headingId}-more`}
            href={more.href}
            target="_blank"
            rel="noopener"
            aria-labelledby={`${headingId}-more ${headingId}`}
            data-analytics-event="open_guide"
            data-analytics-category="cta"
            data-analytics-label="home_new_tab_guide"
          >
            {more.label}
            <i className="ri-external-link-line" aria-hidden="true" />
          </SettingsButton>
        </div>
      </div>

      <div
        ref={stageRef}
        className="will-change-transform [transform:translateY(-700px)_rotateX(15deg)_rotateZ(20deg)] motion-reduce:[transform:translateY(-300px)] motion-reduce:will-change-auto"
        data-hero-parallax-stage
      >
        {ROWS.map((row, rowIndex) => (
          <ShotRow
            key={rowIndex}
            shots={row.pick(shots)}
            driftsRight={row.driftsRight}
            className={row.className}
            onOpen={onOpen}
            openLabel={openLabel}
          />
        ))}
      </div>

      {shownRef.current ? (
        <Suspense>
          <ShotDrawer
            shot={shownRef.current}
            open={opened !== null}
            onClose={() => setOpened(null)}
            title={openLabel}
            closeLabel={closeLabel}
          />
        </Suspense>
      ) : null}
    </div>
  );
}

interface ShotRowProps {
  shots: readonly HeroParallaxShot[];
  driftsRight: boolean;
  className?: string;
  onOpen?: (shot: HeroParallaxShot) => void;
  openLabel: string;
}

function ShotRow({ shots, driftsRight, className, onOpen, openLabel }: ShotRowProps) {
  // Screen readers get one pass of the row: the copy that starts on screen. Rows laid
  // out right to left start from their second copy (see --hero-parallax-row-loop-offset).
  const readCopy = driftsRight ? 1 : 0;
  return (
    <div
      className={cn(
        "hero-parallax__row flex w-max gap-6 md:gap-12 lg:gap-20 will-change-transform motion-reduce:will-change-auto",
        driftsRight
          ? "hero-parallax__row--reverse flex-row-reverse"
          : "flex-row",
        className,
      )}
      data-drift={driftsRight ? 1 : -1}
    >
      {Array.from({ length: ROW_REPEATS }, (_, copy) =>
        shots.map((shot, index) => (
          <ShotCard
            key={`${copy}-${index}-${shot.thumbnail}`}
            shot={shot}
            hidden={copy !== readCopy}
            onOpen={onOpen}
            openLabel={openLabel}
          />
        )),
      )}
    </div>
  );
}

interface ShotCardProps {
  shot: HeroParallaxShot;
  /** A repeat that only fills the drift; kept out of the accessibility tree. */
  hidden: boolean;
  onOpen?: (shot: HeroParallaxShot) => void;
  openLabel: string;
}

function ShotCard({ shot, hidden, onOpen, openLabel }: ShotCardProps) {
  // Every copy opens on a tap; only the copy screen readers get is a focusable button.
  const button = Boolean(onOpen) && !hidden;
  return (
    <article
      // The screenshots are 1280x800, so 8/5 fills the card edge to edge. Phones get a
      // tighter radius: 12px on a 224px card cut into the bookmark bar along the top.
      className={cn(
        "@container relative aspect-[8/5] w-[14rem] shrink-0 overflow-hidden rounded-[8px] bg-card bg-cover bg-center md:w-[22rem] lg:w-[30rem] md:rounded-[var(--home-radius-md,12px)]",
        // The palest wallpapers are as light as the page: a faint edge closes them, as on the paintings.
        "after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:shadow-[inset_0_0_0_1px_rgba(var(--ui-tint),min(0.08,var(--ring-max)))]",
        onOpen && "cursor-zoom-in",
      )}
      style={shot.preview ? { backgroundImage: `url("${shot.preview}")` } : undefined}
      aria-hidden={hidden || undefined}
      data-hero-parallax-card
      onPointerDown={onOpen ? () => void loadDrawer() : undefined}
      onClick={onOpen ? () => onOpen(shot) : undefined}
      role={button ? "button" : undefined}
      tabIndex={button ? 0 : undefined}
      aria-label={button ? `${openLabel}: ${shot.title}` : undefined}
      onKeyDown={button ? (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onOpen?.(shot);
        }
      } : undefined}
    >
      <img
        src={shot.thumbnail}
        srcSet={shot.srcSet}
        // A failed load would print the alt text over the preview; screen readers still get it.
        className="absolute inset-0 size-full object-contain object-center text-transparent"
        alt={shot.title}
        loading="lazy"
        decoding="async"
        sizes="(min-width: 1024px) 480px, (min-width: 768px) 352px, 224px"
      />
      {shot.clock ? <ShotClock {...shot.clock} time="09:41" /> : null}
    </article>
  );
}
