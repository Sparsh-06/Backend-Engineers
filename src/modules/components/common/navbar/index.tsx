"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  GitHubIcon,
  InstagramIcon,
  INSTAGRAM_URL,
  REPO_URL,
} from "@/modules/components/common/site-footer";
import TopicsMegaMenu from "./topics-mega-menu";
import LibraryMegaMenu, { libraryItems } from "./library-mega-menu";
import { topicGroups } from "@/data/topics";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [topicsExpanded, setTopicsExpanded] = useState(false);
  const [libraryExpanded, setLibraryExpanded] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Smoothly close menu before navigating
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setOpen(false);
    
    // Match the 300ms CSS duration before changing routes
    setTimeout(() => {
      router.push(href);
    }, 300);
  };

  return (
    <div className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
      <header
        className={`w-full max-w-6xl rounded-3xl transition-all duration-300 ease-in-out ${
          scrolled || open
            ? "border border-black/10 bg-[#EEE9E3]/90 shadow-sm backdrop-blur-xl"
            : "border border-transparent bg-[#EEE9E3]/40 backdrop-blur-md"
        }`}
      >
        {/* Top Bar */}
        <div className="flex h-14 items-center justify-between px-5">
          <Link
            href="/"
            className="group flex items-center gap-1.5 text-lg font-bold tracking-tight"
          >
            <span>Backend</span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#ff4d00] transition group-hover:scale-125" />
            <span>Engineer</span>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden items-center gap-1 md:flex">
            <TopicsMegaMenu />
            <Link
              href="/build"
              className="px-3 py-1.5 text-xs font-semibold text-black/60 transition hover:text-black"
            >
              Build it
            </Link>
            <Link
              href="/interview-prep"
              className="px-3 py-1.5 text-xs font-semibold text-black/60 transition hover:text-black"
            >
              Interview prep
            </Link>
            <Link
              href="/deep-dives"
              className="px-3 py-1.5 text-xs font-semibold text-black/60 transition hover:text-black"
            >
              Deep dives
            </Link>
            <Link
              href="/shelf"
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-black/60 transition hover:text-black"
            >
              The Shelf
              <span className="rounded-full bg-[#d9ff63] px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-black">
                New
              </span>
            </Link>
            <LibraryMegaMenu />
          </nav>

          {/* Desktop right side: GitHub + CTA */}
          <div className="hidden items-center gap-3 md:flex">
            <a
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View source on GitHub"
              className="text-black/45 transition hover:text-black"
            >
              <GitHubIcon />
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Backend Engineer on Instagram"
              className="text-black/45 transition hover:text-black"
            >
              <InstagramIcon />
            </a>
            <Link
              href="/topics"
              className="rounded-full bg-black px-4 py-2 text-xs font-semibold text-[#EEE9E3] transition hover:bg-[#ff4d00]"
            >
              Explore topics <span>→</span>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setOpen(!open)}
            className="grid h-8 w-8 place-items-center rounded-full border border-black/10 md:hidden"
            aria-expanded={open}
            aria-label="Toggle navigation"
          >
            <span className="text-lg leading-none">{open ? "×" : "≡"}</span>
          </button>
        </div>

        {/* Animated Mobile Sheet Expansion */}
        <div
          className={`grid transition-all duration-300 ease-in-out md:hidden ${
            open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
            <nav className="flex flex-col gap-1 border-t border-black/10 px-5 pt-3 pb-5">
              <button
                type="button"
                onClick={() => setTopicsExpanded((v) => !v)}
                className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold text-black/80 hover:bg-black/5"
                aria-expanded={topicsExpanded}
              >
                Topics
                <svg
                  viewBox="0 0 12 12"
                  width="10"
                  height="10"
                  className={`transition-transform duration-200 ${topicsExpanded ? "rotate-180" : ""}`}
                  aria-hidden="true"
                >
                  <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <div
                className={`grid transition-all duration-200 ease-in-out ${
                  topicsExpanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="ml-2 flex flex-col gap-0.5 border-l border-black/10 pl-3 pb-1">
                    {topicGroups.map((group) => (
                      <Link
                        key={group.slug}
                        href={`/topics#${group.slug}`}
                        onClick={(e) => handleNavClick(e, `/topics#${group.slug}`)}
                        className="rounded-lg px-3 py-2 text-xs font-medium text-black/65 hover:bg-black/5 hover:text-black cursor-pointer"
                      >
                        {group.title}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              <Link
                href="/build"
                onClick={(e) => handleNavClick(e, "/build")}
                className="rounded-xl px-3 py-2.5 text-sm font-semibold text-black/80 hover:bg-black/5 cursor-pointer"
              >
                Build it
              </Link>
              <Link
                href="/interview-prep"
                onClick={(e) => handleNavClick(e, "/interview-prep")}
                className="rounded-xl px-3 py-2.5 text-sm font-semibold text-black/80 hover:bg-black/5 cursor-pointer"
              >
                Interview prep
              </Link>
              <Link
                href="/deep-dives"
                onClick={(e) => handleNavClick(e, "/deep-dives")}
                className="rounded-xl px-3 py-2.5 text-sm font-semibold text-black/80 hover:bg-black/5 cursor-pointer"
              >
                Deep dives
              </Link>
              <Link
                href="/shelf"
                onClick={(e) => handleNavClick(e, "/shelf")}
                className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-black/80 hover:bg-black/5 cursor-pointer"
              >
                The Shelf
                <span className="rounded-full bg-[#d9ff63] px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-black">
                  New
                </span>
              </Link>

              <button
                type="button"
                onClick={() => setLibraryExpanded((v) => !v)}
                className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold text-black/80 hover:bg-black/5"
                aria-expanded={libraryExpanded}
              >
                Library
                <svg
                  viewBox="0 0 12 12"
                  width="10"
                  height="10"
                  className={`transition-transform duration-200 ${libraryExpanded ? "rotate-180" : ""}`}
                  aria-hidden="true"
                >
                  <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <div
                className={`grid transition-all duration-200 ease-in-out ${
                  libraryExpanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="ml-2 flex flex-col gap-0.5 border-l border-black/10 pl-3 pb-1">
                    {libraryItems.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={(e) => handleNavClick(e, item.href)}
                        className="rounded-lg px-3 py-2 text-xs font-medium text-black/65 hover:bg-black/5 hover:text-black cursor-pointer"
                      >
                        {item.title}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              <Link
                href="/topics"
                onClick={(e) => handleNavClick(e, "/topics")}
                className="mt-2 text-center rounded-xl bg-black py-2.5 text-xs font-semibold text-[#EEE9E3] cursor-pointer"
              >
                Explore topics →
              </Link>
              <div className="mt-1 flex items-center gap-2">
                <a
                  href={REPO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-semibold text-black/55 hover:bg-black/5"
                >
                  <GitHubIcon />
                  GitHub
                </a>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-semibold text-black/55 hover:bg-black/5"
                >
                  <InstagramIcon />
                  Instagram
                </a>
              </div>
            </nav>
          </div>
        </div>
      </header>
    </div>
  );
}