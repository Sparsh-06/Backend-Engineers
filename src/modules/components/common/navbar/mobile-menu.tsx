"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import {
  GitHubIcon,
  InstagramIcon,
  INSTAGRAM_URL,
  REPO_URL,
} from "@/modules/components/common/site-footer";
import { FIRST_LESSON_HREF, practiceItems, resourceItems, type MenuId } from "./nav-data";
import { Chevron, focusRing, ItemList, NewBadge, PhaseList } from "./nav-parts";

type Props = {
  open: boolean;
  pathname: string;
  onNavigate: () => void;
};

export default function MobileMenu({ open, pathname, onNavigate }: Props) {
  const [section, setSection] = useState<MenuId | null>("curriculum");

  const sections: { id: MenuId; label: string; content: ReactNode }[] = [
    {
      id: "curriculum",
      label: "Curriculum",
      content: <PhaseList pathname={pathname} onNavigate={onNavigate} />,
    },
    {
      id: "practice",
      label: "Practice",
      content: <ItemList items={practiceItems} pathname={pathname} onNavigate={onNavigate} />,
    },
    {
      id: "resources",
      label: "Resources",
      content: <ItemList items={resourceItems} pathname={pathname} onNavigate={onNavigate} />,
    },
  ];

  return (
    <div
      id="mobile-menu"
      className={`absolute inset-x-0 top-full flex h-[calc(100dvh-4.5rem)] flex-col bg-background transition-[opacity,visibility] duration-200 motion-reduce:transition-none lg:hidden ${
        open ? "visible opacity-100" : "invisible opacity-0"
      }`}
    >
      <nav aria-label="Mobile" className="flex-1 overflow-y-auto overscroll-contain px-5 py-2 sm:px-8">
        {sections.map(({ id, label, content }) => {
          const expanded = section === id;
          return (
            <div key={id} className="border-b border-black/10">
              <button
                type="button"
                aria-expanded={expanded}
                aria-controls={`mobile-${id}`}
                onClick={() => setSection(expanded ? null : id)}
                className={`flex h-14 w-full items-center justify-between rounded-lg text-left text-lg font-semibold text-black ${focusRing}`}
              >
                {label}
                <Chevron open={expanded} />
              </button>
              <div id={`mobile-${id}`} hidden={!expanded} className="-mx-2 pb-3">
                {content}
              </div>
            </div>
          );
        })}
        <Link
          href="/shelf"
          onClick={onNavigate}
          className={`flex h-14 items-center gap-2 rounded-lg text-lg font-semibold text-black ${focusRing}`}
        >
          The Shelf
          <NewBadge />
        </Link>
      </nav>

      <div className="border-t border-black/10 px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4 sm:px-8">
        <Link
          href={FIRST_LESSON_HREF}
          onClick={onNavigate}
          className={`flex h-12 items-center justify-center rounded-xl bg-black text-base font-semibold text-white transition-colors active:bg-black/80 ${focusRing}`}
        >
          Start learning free
        </Link>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {[
            { href: REPO_URL, label: "GitHub", icon: <GitHubIcon /> },
            { href: INSTAGRAM_URL, label: "Instagram", icon: <InstagramIcon /> },
          ].map(({ href, label, icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex h-11 items-center justify-center gap-2 rounded-xl text-base font-medium text-black/80 transition-colors hover:bg-black/5 hover:text-black ${focusRing}`}
            >
              {icon}
              {label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
