import Link from "next/link";
import type { ReactNode } from "react";
import { isActivePath, phases, type NavIconName, type NavItem } from "./nav-data";

export const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff4d00]";

const iconPaths: Record<NavIconName, ReactNode> = {
  build: <path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14" />,
  interview: <path d="M4 5h16v11H11l-4 4v-4H4zM8 9h8M8 12h5" />,
  canvas: <path d="M3 4h7v6H3zM14 14h7v6h-7zM6.5 10v7H14" />,
  deepdive: <path d="m12 3 9 5-9 5-9-5zM3 12.5l9 5 9-5M3 17l9 5 9-5" />,
  architecture: <path d="M4 21V4h10v17M14 9h6v12M2 21h20M8 8h2M8 12h2M8 16h2" />,
  concepts: <path d="M12 6c-2-1.500-5-2-9-2v14c4 0 7 .5 9 2 2-1.500 5-2 9-2V4c-4 0-7 .5-9 2zM12 6v14" />,
  cloud: <path d="M7 19a5 5 0 0 1-.6-9.960 6 6 0 0 1 11.500 1.500A4.300 4.300 0 0 1 17.500 19z" />,
  notes: <path d="M5 3h10l4 4v14H5zM15 3v4h4M9 12h6M9 16h6" />,
};

function NavIcon({ name }: { name: NavIconName }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {iconPaths[name]}
    </svg>
  );
}

export function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 12 12"
      width="10"
      height="10"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`transition-transform duration-200 motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
    >
      <path d="M2 4l4 4 4-4" />
    </svg>
  );
}

export function NewBadge() {
  return (
    <span className="rounded-full bg-[#d9ff63] px-2 py-0.5 text-xs font-bold leading-4 text-black">
      New
    </span>
  );
}

function SoonLabel() {
  return <span className="text-sm font-medium text-black/65">Soon</span>;
}

type ListProps = { pathname: string; onNavigate: () => void };

export function ItemList({ items, pathname, onNavigate }: ListProps & { items: NavItem[] }) {
  return (
    <ul className="grid gap-1">
      {items.map((item) => {
        const active = isActivePath(pathname, item.href);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={`group flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-black/5 active:bg-black/10 ${focusRing} ${
                active ? "bg-black/5" : ""
              }`}
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-black/5 text-black/70 transition-colors group-hover:bg-black group-hover:text-white">
                <NavIcon name={item.icon} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-2 text-base font-semibold text-black">
                  {item.title}
                  {item.soon && <SoonLabel />}
                </span>
                <span className="block text-sm leading-5 text-black/70">{item.desc}</span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function PhaseList({ pathname, onNavigate, className }: ListProps & { className?: string }) {
  // next/link doesn't reliably scroll for same-page hash changes, so on
  // /topics itself the phases are plain anchors.
  const PhaseLink = pathname === "/topics" ? "a" : Link;

  return (
    <ol className={className}>
      {phases.map((phase) => {
        const number = (
          <span
            className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg text-sm font-bold tabular-nums ${
              phase.lessons > 0
                ? "bg-black/5 text-black transition-colors group-hover:bg-[#ff4d00]"
                : "border border-dashed border-black/20 text-black/60"
            }`}
          >
            {phase.number}
          </span>
        );

        return (
          <li key={phase.slug}>
            {phase.lessons > 0 ? (
              <PhaseLink
                href={`/topics#${phase.slug}`}
                onClick={onNavigate}
                className={`group flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-black/5 active:bg-black/10 ${focusRing}`}
              >
                {number}
                <span>
                  <span className="block text-base font-semibold text-black">{phase.title}</span>
                  <span className="block text-sm leading-5 text-black/70">
                    {phase.lessons} lessons
                  </span>
                </span>
              </PhaseLink>
            ) : (
              <div className="flex items-center gap-3 p-2">
                {number}
                <span className="text-black/65">
                  <span className="block text-base font-medium">{phase.title}</span>
                  <span className="block text-sm leading-5">Coming soon</span>
                </span>
              </div>
            )}
          </li>
        );
      })}
    </ol>
  );
}
