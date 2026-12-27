"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import {
  InstagramIcon,
  INSTAGRAM_URL,
} from "@/modules/components/common/site-footer";
import SiteSearch, { openSearch, SearchIcon } from "@/modules/components/search/site-search";
import TurningArrow from "@/modules/components/common/turning-arrow";
import CurriculumMenu from "./curriculum-menu";
import MobileMenu from "./mobile-menu";
import {
  FIRST_LESSON_HREF,
  isActivePath,
  practiceItems,
  resourceItems,
  type MenuId,
} from "./nav-data";
import NavDropdown from "./nav-dropdown";
import { focusRing, ItemTiles, NewBadge, SoonLabel } from "./nav-parts";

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

          <nav aria-label="Main" className="relative hidden items-center gap-1 lg:flex">
            <NavDropdown
              id="menu-curriculum"
              label="Curriculum"
              active={isActivePath(pathname, "/topics")}
              open={openMenu === "curriculum"}
              onOpenChange={setCurriculum}
            >
              <CurriculumMenu pathname={pathname} onNavigate={closeMenus} />
            </NavDropdown>

            <NavDropdown
              id="menu-practice"
              label="Practice"
              active={practiceItems.some((item) => isActivePath(pathname, item.href))}
              open={openMenu === "practice"}
              onOpenChange={setPractice}
            >
              <div className="p-3">
                <ItemTiles
                  items={practiceItems}
                  pathname={pathname}
                  onNavigate={closeMenus}
                  className="grid-cols-4"
                />
              </div>
            </NavDropdown>

            <NavDropdown
              id="menu-resources"
              label="Resources"
              active={resourceItems.some((item) => isActivePath(pathname, item.href))}
              open={openMenu === "resources"}
              onOpenChange={setResources}
            >
              <div className="p-3">
                <ItemTiles
                  items={resourceItems.filter((item) => !item.soon)}
                  pathname={pathname}
                  onNavigate={closeMenus}
                  className="grid-cols-5"
                />
              </div>
              <div className="flex items-center justify-between gap-6 border-t border-black/10 px-5 py-2">
                {resourceItems
                  .filter((item) => item.soon)
                  .map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeMenus}
                      className={`flex h-11 items-center gap-2 rounded text-base font-semibold text-black/80 transition-colors hover:text-black ${focusRing}`}
                    >
                      {item.title}
                      <SoonLabel />
                    </Link>
                  ))}
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`ml-auto flex h-11 items-center gap-2 rounded text-base font-semibold text-black/80 transition-colors hover:text-black ${focusRing}`}
                >
                  <InstagramIcon />
                  Instagram
                </a>
              </div>
            </NavDropdown>

            <Link
              href="/shelf"
              aria-current={shelfActive ? "page" : undefined}
              className={`flex h-10 items-center gap-2 rounded-none px-2.5 text-lg xl:px-3 font-semibold transition-colors hover:bg-black/5 hover:text-black ${focusRing} ${
                shelfActive ? "text-black" : "text-black/80"
              }`}
            >
              The Shelf
              <NewBadge />
            </Link>
          </nav>

          <div className="ml-auto flex items-center gap-2 justify-self-end">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                closeMenus();
                openSearch();
              }}
              aria-label="Search the site"
              className={`grid h-11 w-11 cursor-pointer place-items-center rounded-none text-black/80 transition-colors duration-300 hover:bg-black/5 hover:text-black [&_svg]:size-5 ${focusRing}`}
            >
              <SearchIcon />
            </button>
            <Link
              href={FIRST_LESSON_HREF}
              className={`group hidden h-12 items-center gap-2 whitespace-nowrap rounded-none bg-black px-6 text-base font-semibold text-white sm:flex ${focusRing}`}
            >
              Get started
              <TurningArrow />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className={`-mr-2.5 grid h-11 w-11 place-items-center rounded-none transition-colors hover:bg-black/5 lg:hidden ${focusRing}`}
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
      <SiteSearch />
    </header>
  );
}
