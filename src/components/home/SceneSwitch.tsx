import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

export type SceneDirection = "forward" | "backward";

const ENTER = { duration: 280, easing: "cubic-bezier(0.22, 1, 0.36, 1)", from: 24 };
const LEAVE = { duration: 140, easing: "cubic-bezier(0.4, 0, 1, 1)", to: -20 };

interface StageProps {
  children: ReactNode;
  direction: SceneDirection;
  /** The way the next scene comes from, once this one is on its way out. */
  leaving: SceneDirection | null;
  onGone: () => void;
  reducedMotion: boolean;
  sceneId: string;
}

const slide = (distance: number, direction: SceneDirection) =>
  `translateX(${direction === "forward" ? distance : -distance}px)`;

function Stage({ children, direction, leaving, onGone, reducedMotion, sceneId }: StageProps) {
  const stageRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    stage.style.removeProperty("opacity");
    if (reducedMotion) return;
    const enter = stage.animate(
      [{ opacity: 0, transform: slide(ENTER.from, direction) }, { opacity: 1, transform: "none" }],
      ENTER,
    );
    return () => enter.cancel();
    // Once, as the scene mounts.
  }, []);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage || !leaving) return;
    const leave = stage.animate(
      [{ opacity: 1, transform: "none" }, { opacity: 0, transform: slide(LEAVE.to, leaving) }],
      { ...LEAVE, fill: "forwards" },
    );
    // A timer rather than the animation's end, which never comes while the demo is off screen.
    const timer = window.setTimeout(onGone, LEAVE.duration);
    return () => {
      window.clearTimeout(timer);
      leave.cancel();
    };
  }, [leaving]);

  return (
    <div
      className="hero-safari-stage"
      data-scene-direction={direction}
      data-scene-id={sceneId}
      ref={stageRef}
      // Out of sight in the server's HTML; the scene enters when the demo takes over.
      style={{ opacity: 0 }}
    >
      {children}
    </div>
  );
}

interface SceneSwitchProps {
  children: ReactNode;
  direction: SceneDirection;
  reducedMotion: boolean;
  sceneId: string;
  /** A new key is a new scene: the one on show slides out, as it last was, then the new one slides in. */
  sceneKey: string;
}

export function SceneSwitch({ children, direction, reducedMotion, sceneId, sceneKey }: SceneSwitchProps) {
  const [shownKey, setShownKey] = useState(sceneKey);
  const current = { children, direction, sceneId };
  const shownRef = useRef(current);
  const isLeaving = shownKey !== sceneKey && !reducedMotion;

  useLayoutEffect(() => {
    if (isLeaving) return;
    shownRef.current = current;
    if (shownKey !== sceneKey) setShownKey(sceneKey);
  });

  const scene = isLeaving ? shownRef.current : current;
  return (
    <Stage
      direction={scene.direction}
      key={isLeaving ? shownKey : sceneKey}
      leaving={isLeaving ? direction : null}
      onGone={() => setShownKey(sceneKey)}
      reducedMotion={reducedMotion}
      sceneId={scene.sceneId}
    >
      {scene.children}
    </Stage>
  );
}
