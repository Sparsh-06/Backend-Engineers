"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { Chevron, focusRing } from "./nav-parts";

type Props = {
  id: string;
  label: string;
  active: boolean;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: ReactNode;
};

/**
 * The panel is centred on the nearest positioned ancestor (the nav), so every
 * menu opens in the same place.
 *
 * Disclosure-style dropdown: opens on mouse hover, click, Enter or Space, and
 * closes on Escape, outside press, or when focus leaves it.
 */
export default function NavDropdown({
  id,
  label,
  active,
  open,
  onOpenChange,
  children,
}: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  // Set when hover opened the menu, so the click that naturally follows keeps
  // it open instead of instantly toggling it shut.
  const openedByHover = useRef(false);

  function cancelClose() {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = null;
  }

  useEffect(() => {
    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (rootRef.current?.contains(document.activeElement)) triggerRef.current?.focus();
      onOpenChange(false);
    }
    function onPointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) onOpenChange(false);
    }

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      // Another menu may have taken over; a stale timer must not close it.
      if (closeTimer.current) clearTimeout(closeTimer.current);
    };
  }, [open, onOpenChange]);

  return (
    <div
      ref={rootRef}
      onPointerEnter={(event) => {
        if (event.pointerType !== "mouse") return;
        cancelClose();
        if (!open) {
          openedByHover.current = true;
          onOpenChange(true);
        }
      }}
      onPointerLeave={(event) => {
        if (event.pointerType !== "mouse" || !open) return;
        cancelClose();
        closeTimer.current = setTimeout(() => onOpenChange(false), 150);
      }}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
          onOpenChange(false);
        }
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => {
          const keepOpen = open && openedByHover.current;
          openedByHover.current = false;
          onOpenChange(keepOpen || !open);
        }}
        className={`flex h-10 items-center gap-1.5 rounded-none px-2.5 text-lg font-semibold transition-colors hover:bg-black/5 hover:text-black xl:px-3 ${focusRing} ${
          open ? "bg-black/5 text-black" : active ? "text-black" : "text-black/80"
        }`}
      >
        {label}
        <Chevron open={open} />
      </button>

      {/* pt-8 bridges the gap so the pointer can travel to the panel. */}
      <div
        id={id}
        className={`absolute left-1/2 top-full w-[54rem] max-w-[calc(100vw-3rem)] -translate-x-1/2 pt-8 transition-[opacity,translate,visibility] duration-300 ease-out motion-reduce:transition-none ${
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
        }`}
      >
        <div className="overflow-hidden rounded-2xl bg-white shadow-[0_24px_64px_rgb(0_0_0/0.16)]">
          {children}
        </div>
      </div>
    </div>
  );
}
