"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import {
  GitHubIcon,
  InstagramIcon,
  INSTAGRAM_URL,
  REPO_URL,
} from "@/modules/components/common/site-footer";
import MobileMenu from "./mobile-menu";
import {
  FIRST_LESSON_HREF,
  isActivePath,
  practiceItems,
  resourceItems,
  type MenuId,
} from "./nav-data";
import NavDropdown from "./nav-dropdown";
import { focusRing, ItemList, NewBadge, PhaseList } from "./nav-parts";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<MenuId | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // While the full-screen mobile menu is up: lock the page behind it, close on
  // Escape, and close if the viewport grows into the desktop layout.
  useEffect(() => {
    if (!mobileOpen) return;
    const desktop = window.matchMedia("(min-width: 64rem)");
    const close = () => setMobileOpen(false);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    desktop.addEventListener("change", close);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.documentElement.style.overflow = previousOverflow;
      desktop.removeEventListener("change", close);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  // Only the menu that is currently open may close itself, so a late close
  // from the previous menu can't shut the one that replaced it.
  const setMenu = useCallback((id: MenuId, open: boolean) => {
    setOpenMenu((current) => (open ? id : current === id ? null : current));
  }, []);
  const setCurriculum = useCallback((open: boolean) => setMenu("curriculum", open), [setMenu]);
  const setPractice = useCallback((open: boolean) => setMenu("practice", open), [setMenu]);
  const setResources = useCallback((open: boolean) => setMenu("resources", open), [setMenu]);

  const closeMenus = () => setOpenMenu(null);
  const shelfActive = isActivePath(pathname, "/shelf");

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200 ${
        mobileOpen
          ? "border-black/10 bg-background"
          : scrolled || openMenu
            ? "border-black/10 bg-background/95 backdrop-blur-lg"
            : "border-transparent bg-background"
      }`}
    >
      <div className="px-5 sm:px-8 lg:px-12">
        <div className="mx-auto flex h-18 max-w-6xl items-center gap-4 lg:grid lg:h-22 lg:grid-cols-[1fr_auto_1fr]">
          <Link
            href="/"
            className={`group flex shrink-0 items-center justify-self-start gap-1.5 rounded-md text-xl font-bold tracking-tight ${focusRing}`}
          >
            <span>Backend</span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#ff4d00] transition-transform group-hover:scale-125" />
            <span>Engineer</span>
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            <NavDropdown
              id="menu-curriculum"
              label="Curriculum"
              active={isActivePath(pathname, "/topics")}
              open={openMenu === "curriculum"}
              onOpenChange={setCurriculum}
              panelClassName="w-[46rem]"
            >
              <div className="grid grid-cols-[1fr_13rem]">
                <PhaseList
                  pathname={pathname}
                  onNavigate={closeMenus}
                  className="grid grid-flow-col grid-cols-2 grid-rows-4 gap-x-2 gap-y-1 p-3"
                />
                <div className="flex flex-col items-start bg-black/[0.04] p-5">
                  <p className="text-lg font-semibold leading-snug text-black">New to backend?</p>
                  <p className="mt-2 text-[15px] leading-6 text-black/75">
                    Begin at phase 0 and work up. Every lesson is free, no signup.
                  </p>
                  <Link
                    href={FIRST_LESSON_HREF}
                    onClick={closeMenus}
                    className={`mt-4 rounded text-base font-semibold text-black underline decoration-[#ff4d00] decoration-2 underline-offset-4 hover:decoration-black ${focusRing}`}
                  >
                    Start lesson one
                  </Link>
                  <Link
                    href="/topics"
                    onClick={closeMenus}
                    className={`mt-auto rounded text-base font-medium text-black/75 hover:text-black ${focusRing}`}
                  >
                    Browse all topics
                  </Link>
                </div>
              </div>
            </NavDropdown>

            <NavDropdown
              id="menu-practice"
              label="Practice"
              active={practiceItems.some((item) => isActivePath(pathname, item.href))}
              open={openMenu === "practice"}
              onOpenChange={setPractice}
              panelClassName="w-80"
            >
              <div className="p-3">
                <ItemList items={practiceItems} pathname={pathname} onNavigate={closeMenus} />
              </div>
            </NavDropdown>

            <NavDropdown
              id="menu-resources"
              label="Resources"
              active={resourceItems.some((item) => isActivePath(pathname, item.href))}
              open={openMenu === "resources"}
              onOpenChange={setResources}
              panelClassName="w-88"
            >
              <div className="p-3">
                <ItemList items={resourceItems} pathname={pathname} onNavigate={closeMenus} />
              </div>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-black/[0.04] px-5 py-3.5 text-[15px] font-medium text-black/75 transition-colors hover:text-black focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#ff4d00]"
              >
                <InstagramIcon />
                Follow on Instagram
              </a>
            </NavDropdown>

            <Link
              href="/shelf"
              aria-current={shelfActive ? "page" : undefined}
              className={`flex h-10 items-center gap-2 rounded-lg px-2.5 text-lg xl:px-3 font-semibold transition-colors hover:bg-black/5 hover:text-black ${focusRing} ${
                shelfActive ? "text-black" : "text-black/80"
              }`}
            >
              The Shelf
              <NewBadge />
            </Link>
          </nav>

          <div className="ml-auto flex items-center gap-2 justify-self-end">
            <a
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`hidden h-10 items-center gap-2 rounded-lg px-2.5 text-lg xl:px-3 font-semibold text-black/80 transition-colors hover:bg-black/5 hover:text-black lg:flex ${focusRing}`}
            >
              <GitHubIcon />
              <span className="sr-only xl:not-sr-only">GitHub</span>
            </a>
            <Link
              href={FIRST_LESSON_HREF}
              className={`hidden h-10 items-center rounded-lg bg-black px-4 text-lg font-semibold text-white transition-colors hover:bg-[#ff4d00] hover:text-black active:bg-[#ff4d00]/85 sm:flex ${focusRing}`}
            >
              Start learning
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className={`-mr-2.5 grid h-11 w-11 place-items-center rounded-lg transition-colors hover:bg-black/5 lg:hidden ${focusRing}`}
            >
              <svg
                viewBox="0 0 20 20"
                width="20"
                height="20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d={mobileOpen ? "M4.500 4.500l11 11M15.500 4.500l-11 11" : "M3 6.500h14M3 13.500h14"} />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <MobileMenu open={mobileOpen} pathname={pathname} onNavigate={() => setMobileOpen(false)} />
    </header>
  );
}
