import { clockText } from "@/lib/clock-text";
import { Drawer, DrawerContent } from "./drawer";
import type { HeroParallaxShot } from "./hero-parallax";
import { ShotClock } from "./shot-clock";

interface ShotDrawerProps {
  shot: HeroParallaxShot;
  open: boolean;
  onClose: () => void;
  title: string;
  closeLabel: string;
}

/** A screenshot at full size, on phones. */
export default function ShotDrawer({ shot, open, onClose, title, closeLabel }: ShotDrawerProps) {
  return (
    <Drawer open={open} onOpenChange={(next) => !next && onClose()}>
      <DrawerContent aria-describedby={undefined} title={title} closeLabel={closeLabel} bodyClassName="site-drawer__picture">
        <div className="hero-parallax__opened">
          <img src={shot.thumbnail} alt={shot.title} width="1280" height="800" />
          {shot.clock ? <ShotClock {...shot.clock} time={clockText()} /> : null}
        </div>
      </DrawerContent>
    </Drawer>
  );
}
