"use client";

import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerTitle,
} from "@/components/ui/drawer";
import { useMediaQuery } from "@/hooks/use-media-query";
import { ReactNode } from "react";

export default function CodeViewerLayout({
  children,
  isShowing,
  onClose,
}: {
  children: ReactNode;
  isShowing: boolean;
  onClose: () => void;
}) {
  const isMobile = useMediaQuery("(max-width: 1023px)");

  return (
    <>
      {isMobile ? (
        <Drawer
          open={isShowing}
          onOpenChange={(open) => {
            if (!open) onClose();
          }}
        >
          <DrawerContent>
            <div className="sr-only">
              <DrawerTitle>Your app</DrawerTitle>
              <DrawerDescription>
                Live preview, code and version history
              </DrawerDescription>
            </div>

            <div className="flex h-[90vh] flex-col overflow-y-scroll bg-sheet">
              {children}
            </div>
          </DrawerContent>
        </Drawer>
      ) : (
        <div
          className={`${isShowing ? "w-[70%]" : "w-0"} hidden h-full overflow-hidden py-5 pr-5 transition-[width] lg:block`}
        >
          {/* The drafting table: a pinned sheet holding the live preview. */}
          <div className="bp-crop ml-3 h-full">
            <div className="flex h-full flex-col border-2 border-line/70 bg-sheet shadow-[6px_6px_0_rgb(var(--line)/0.14)]">
              {children}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
