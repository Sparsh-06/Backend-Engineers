import Link from "next/link";
import { NavArt } from "./block-art";
import { isActivePath, phases, type NavItem } from "./nav-data";

export const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff4d00]";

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

export function SoonLabel() {
  return <span className="text-sm font-medium text-black/65">Soon</span>;
}

type ListProps = { pathname: string; onNavigate: () => void };

/** Illustrated cards for the desktop menus. */
export function ItemTiles({
  items,
  pathname,
  onNavigate,
  className,
}: ListProps & { items: NavItem[]; className: string }) {
  return (
    <ul className={`grid gap-2 ${className}`}>
      {items.map((item) => {
        const active = isActivePath(pathname, item.href);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={`group block h-full rounded-xl p-2 pb-4 transition-colors duration-300 hover:bg-[#f6f3ef] ${focusRing} ${
                active ? "bg-[#f6f3ef]" : ""
              }`}
            >
              <span className="block overflow-hidden rounded-lg bg-background px-4 py-5">
                <NavArt
                  name={item.art}
                  className="mx-auto h-28 w-full transition-transform duration-300 ease-out group-hover:-translate-y-1.5 motion-reduce:transition-none"
                />
              </span>
              <span className="mt-4 block px-2 text-lg font-semibold leading-6 text-black">
                {item.title}
              </span>
              <span className="mt-1 block text-pretty px-2 text-[15px] leading-5 text-black/70">
                {item.desc}
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/** Compact rows for the mobile menu. */
export function ItemList({ items, pathname, onNavigate }: ListProps & { items: NavItem[] }) {
  return (
    <ul className="grid gap-1">
      {items.map((item) => (
        <li key={item.href}>
          <Link
            href={item.href}
            onClick={onNavigate}
            aria-current={isActivePath(pathname, item.href) ? "page" : undefined}
            className={`flex items-center gap-4 rounded-xl p-2 transition-colors active:bg-black/5 ${focusRing}`}
          >
            <NavArt name={item.art} className="h-12 w-16 shrink-0" />
            <span className="min-w-0 flex-1">
              <span className="flex items-center gap-2 text-base font-semibold text-black">
                {item.title}
                {item.soon && <SoonLabel />}
              </span>
              <span className="block text-sm leading-5 text-black/70">{item.desc}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Published phases as links, planned ones as a single line underneath. */
export function PhaseList({
  pathname,
  onNavigate,
  onPreview,
}: ListProps & { onPreview?: (slug: string | null) => void }) {
  // next/link doesn't reliably scroll for same-page hash changes, so on
  // /topics itself the phases are plain anchors.
  const PhaseLink = pathname === "/topics" ? "a" : Link;
  const planned = phases.filter((phase) => phase.lessons === 0);

  return (
    <>
      <ol onPointerLeave={() => onPreview?.(null)}>
        {phases
          .filter((phase) => phase.lessons > 0)
          .map((phase) => (
            <li key={phase.slug}>
              <PhaseLink
                href={`/topics#${phase.slug}`}
                onClick={onNavigate}
                onPointerEnter={() => onPreview?.(phase.slug)}
                onFocus={() => onPreview?.(phase.slug)}
                onBlur={() => onPreview?.(null)}
                className={`flex h-13 items-center justify-between gap-4 rounded-lg px-3 transition-colors duration-300 hover:bg-[#f6f3ef] active:bg-black/5 ${focusRing}`}
              >
                <span className="text-lg font-semibold text-black">{phase.title}</span>
                <span className="text-[15px] tabular-nums text-black/70">
                  {phase.lessons} lessons
                </span>
              </PhaseLink>
            </li>
          ))}
      </ol>
      {planned.length > 0 && (
        <p className="mt-3 text-pretty px-3 text-[15px] leading-6 text-black/70">
          <span className="font-semibold text-black">Coming next: </span>
          {planned.map((phase) => phase.title).join(", ")}
        </p>
      )}
    </>
  );
}
