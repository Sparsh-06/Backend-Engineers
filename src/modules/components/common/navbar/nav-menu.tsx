"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { isCurrent, type NavLink } from "./nav-items";

type Props = { label: string; links: NavLink[]; pathname: string };

/** One dropdown. Opens on hover or click, closes on Escape or when focus leaves. */
export default function NavMenu({ label, links, pathname }: Props) {
  const [open, setOpen] = useState(false);
  const closing = useRef<ReturnType<typeof setTimeout> | null>(null);
  const button = useRef<HTMLButtonElement>(null);
  const active = links.some((link) => isCurrent(pathname, link.href));

  function show() {
    if (closing.current) clearTimeout(closing.current);
    setOpen(true);
  }

  return (
    <div
      className="relative"
      onPointerEnter={(event) => event.pointerType === "mouse" && show()}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") closing.current = setTimeout(() => setOpen(false), 140);
      }}
      onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setOpen(false)}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !open) return;
        setOpen(false);
        button.current?.focus();
      }}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        // A mouse has already opened it by hovering, so a click keeps it open.
        onClick={(event) => (event.detail > 0 && open ? show() : setOpen(!open))}
        className={`flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition hover:text-black ${
          active || open ? "text-black" : "text-black/60"
        }`}
      >
        {label}
        {active && <span className="h-1 w-1 rounded-full bg-[#ff4d00]" aria-hidden="true" />}
        <svg viewBox="0 0 12 12" width="9" height="9" aria-hidden="true" className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}>
          <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <div
        className={`absolute left-1/2 top-full z-50 w-80 -translate-x-1/2 pt-3 transition duration-150 ease-out ${
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
        }`}
      >
        <ul className="rounded-3xl border border-black/12 bg-[#f7f3ee] p-2 shadow-xl shadow-black/10">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                aria-current={isCurrent(pathname, link.href) ? "page" : undefined}
                className="block rounded-2xl px-4 py-3 transition hover:bg-black/6"
              >
                <span className={`block text-[15px] font-semibold tracking-tight ${isCurrent(pathname, link.href) ? "text-[#d94100]" : ""}`}>
                  {link.title}
                </span>
                <span className="mt-0.5 block text-[13px] text-black/55">{link.desc}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
