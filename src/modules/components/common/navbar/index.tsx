"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import SiteSearch, { openSearch, SearchIcon } from "@/modules/components/search/site-search";
import { isCurrent, navItems } from "./nav-items";
import NavMenu from "./nav-menu";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The open menu covers the page, so the page behind it shouldn't scroll.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4 sm:pt-4">
      <header
        className={`mx-auto w-full max-w-[74.5rem] rounded-4xl border transition-colors duration-300 ${
          open
            ? "border-black/10 bg-[#EEE9E3]"
            : scrolled
              ? "border-black/10 bg-[#EEE9E3]/92 shadow-sm backdrop-blur-xl"
              : "border-transparent"
        }`}
      >
        <div className="flex h-15 items-center justify-between gap-4 pl-5 pr-2.5">
          <Link href="/" onClick={() => setOpen(false)} className="group flex items-center gap-1.5 text-lg font-bold tracking-tight">
            <span>Backend</span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#ff4d00] transition group-hover:scale-125" />
            <span>Engineer</span>
          </Link>

          <nav aria-label="Main" className="hidden items-center md:flex">
            {navItems.map((item) =>
              "links" in item ? (
                <NavMenu key={item.label} label={item.label} links={item.links} pathname={pathname} />
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
                  className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition hover:text-black ${
                    isCurrent(pathname, item.href) ? "text-black" : "text-black/60"
                  }`}
                >
                  {item.label}
                  {isCurrent(pathname, item.href) && <span className="h-1 w-1 rounded-full bg-[#ff4d00]" aria-hidden="true" />}
                </Link>
              ),
            )}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={openSearch}
              aria-label="Search the site"
              className="flex h-10 cursor-pointer items-center gap-2.5 rounded-full border border-black/15 bg-white/45 px-3 text-sm text-black/60 transition hover:border-black/40 hover:text-black lg:pl-4 lg:pr-3"
            >
              <SearchIcon />
              <span className="hidden lg:inline">Search</span>
              <kbd className="hidden rounded-md border border-black/15 px-1.5 font-sans text-xs lg:inline">/</kbd>
            </button>
            <button
              type="button"
              onClick={() => setOpen(!open)}
              className="grid h-10 w-10 cursor-pointer place-items-center rounded-full bg-black text-[#EEE9E3] md:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              <svg viewBox="0 0 16 16" width="16" height="16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                <path d={open ? "M3.5 3.5l9 9M12.5 3.5l-9 9" : "M2 5.5h12M2 10.5h12"} />
              </svg>
            </button>
          </div>
        </div>

        {open && (
          <nav
            id="mobile-menu"
            aria-label="Main"
            className="max-h-[calc(100dvh-5.5rem)] overflow-y-auto border-t border-black/10 px-5 pb-6 pt-2 md:hidden"
          >
            {navItems.map((item) => (
              <div key={item.label} className="border-b border-black/10 py-4 last:border-0 last:pb-0">
                {"links" in item && <p className="mb-1 text-sm text-black/50">{item.label}</p>}
                {("links" in item ? item.links : [{ href: item.href, title: item.label }]).map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    aria-current={isCurrent(pathname, link.href) ? "page" : undefined}
                    className={`block py-2 text-xl font-semibold tracking-tight ${
                      isCurrent(pathname, link.href) ? "text-[#d94100]" : ""
                    }`}
                  >
                    {link.title}
                  </Link>
                ))}
              </div>
            ))}
          </nav>
        )}
      </header>
      <SiteSearch />
    </div>
  );
}
