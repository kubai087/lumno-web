import * as React from "react"
import { Dialog as DialogPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"
import { KubaiIcon } from "@/components/ui/KubaiIcon"
import { holdPage } from "../../scripts/drawer-lock"
import { attachDrawerSwipe } from "../../scripts/drawer-swipe"
import "../../styles/drawer.css"

function Drawer({
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Root>) {
  return <DialogPrimitive.Root data-slot="drawer" {...props} />
}

/** The site's drawer (styles/drawer.css): a title and a close button over a body that scrolls. */
function DrawerContent({
  className,
  bodyClassName,
  children,
  title,
  closeLabel,
  ...props
}: Omit<React.ComponentProps<typeof DialogPrimitive.Content>, "title"> & {
  bodyClassName?: string
  title: React.ReactNode
  closeLabel: string
}) {
  const closeRef = React.useRef<HTMLButtonElement>(null)
  // From the moment it mounts until its way out has played.
  const drawerRef = React.useCallback((node: HTMLDivElement | null) => {
    if (!node) return
    const release = holdPage()
    const detachSwipe = attachDrawerSwipe(node, () => closeRef.current?.click())
    return () => {
      detachSwipe()
      release()
    }
  }, [])

  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay data-slot="drawer-overlay" className="site-drawer__backdrop" />
      <DialogPrimitive.Content
        ref={drawerRef}
        data-slot="drawer-content"
        className={cn("site-drawer", className)}
        // The drawer takes focus itself, so no ring shows on its close button when it opens.
        onOpenAutoFocus={(event) => {
          event.preventDefault()
          ;(event.currentTarget as HTMLElement).focus({ preventScroll: true })
        }}
        {...props}
      >
        <div className="site-drawer__head">
          <DialogPrimitive.Title className="site-drawer__title">{title}</DialogPrimitive.Title>
          <DialogPrimitive.Close ref={closeRef} className="site-drawer__close" aria-label={closeLabel}>
            <KubaiIcon name="x" aria-hidden="true" />
          </DialogPrimitive.Close>
        </div>
        <div className={cn("site-drawer__body", bodyClassName)}>{children}</div>
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  )
}

export { Drawer, DrawerContent }
