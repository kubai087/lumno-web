/** The visitor's own time where the render has its clock (scripts/live-clock.ts keeps it, so React leaves the text alone). */
export function ShotClock({ y, ink, time }: { y: number; ink: string; time: string }) {
  return (
    <time
      className="hero-parallax__clock"
      style={{ top: `${(y / 800) * 100}%`, color: ink }}
      aria-hidden="true"
      data-live-clock=""
      suppressHydrationWarning
    >
      {time}
    </time>
  );
}
