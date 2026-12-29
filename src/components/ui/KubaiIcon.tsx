import type { ComponentProps } from "react";
import { KUBAI_ICON_PATHS } from "./kubai-icons.generated";

export type KubaiIconName = keyof typeof KUBAI_ICON_PATHS;

/** A Kubai line icon as an SVG element. Add a name in scripts/generate-kubai-icons.mjs. */
export function KubaiIcon({ name, ...props }: { name: KubaiIconName } & Omit<ComponentProps<"svg">, "name" | "children">) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      aria-hidden={props["aria-label"] ? undefined : true}
      {...props}
      dangerouslySetInnerHTML={{ __html: KUBAI_ICON_PATHS[name] }}
    />
  );
}
