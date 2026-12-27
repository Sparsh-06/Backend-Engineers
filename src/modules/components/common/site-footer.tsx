import Link from "next/link";
import type { ReactNode } from "react";
import { YOUTUBE_URL } from "@/data/videos";
import { navItems } from "./navbar/nav-items";

export const REPO_URL = "https://github.com/Sparsh-06/Backend-Engineers";
export const INSTAGRAM_URL = "https://www.instagram.com/backendengineer.in/";

export function GitHubIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      width="15"
      height="15"
      fill="currentColor"
      aria-hidden="true"
      className="shrink-0"
    >
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
    </svg>
  );
}

export function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="15"
      height="15"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.5" y2="6.5" />
    </svg>
  );
}

// Dropdowns become columns; the menu's single links share one.
const columns = [
  ...navItems.filter((item) => "links" in item),
  { label: "More", links: navItems.flatMap((item) => ("href" in item ? [{ href: item.href, title: item.label }] : [])) },
];

type Props = {
  note: ReactNode;
  /** Extra row above the small print, such as the homepage's launch badges. */
  children?: ReactNode;
};

/**
 * The footer on every page. Its links come from the same list as the navbar.
 * Each page supplies its own `note`, because the text genuinely differs per
 * page (the case studies carry a non-affiliation notice, for example).
 */
export default function SiteFooter({ note, children }: Props) {
  return (
    <footer className="bg-[#111] px-5 pb-8 pt-14 text-white/60 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:grid-cols-[1.7fr_1fr_1fr_1fr] lg:gap-12">
          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <Link href="/" className="flex w-fit items-center gap-1.5 text-xl font-bold tracking-tight text-white">
              Backend <span className="h-1.5 w-1.5 rounded-full bg-[#ff4d00]" /> Engineer
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed">
              Backend engineering, explained visually. Free, and made by one backend engineer.
            </p>
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-white/85">
              {[
                ["YouTube", YOUTUBE_URL],
                ["Instagram", INSTAGRAM_URL],
                ["GitHub", REPO_URL],
              ].map(([label, href]) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="transition hover:text-[#ff8051]">
                  {label}
                </a>
              ))}
            </div>
          </div>
          {columns.map((column) => (
            <div key={column.label}>
              <h2 className="text-sm font-semibold text-white">{column.label}</h2>
              <ul className="mt-3">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="block py-1.5 text-sm transition hover:text-white">
                      {link.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        {children && <div className="mt-10">{children}</div>}
        <div className="mt-10 flex flex-col gap-3 border-t border-white/12 pt-6 text-xs sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} Backend Engineer. {note}</span>
          <a href="mailto:support@backendengineer.in" className="transition hover:text-white">
            support@backendengineer.in
          </a>
        </div>
      </div>
    </footer>
  );
}
