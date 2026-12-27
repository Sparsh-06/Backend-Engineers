"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { trackEvent } from "@/modules/components/common/analytics-beacon";

export type SearchEntry = { kind: string; title: string; href: string; words: string };

const OPEN = "be:search";

/** Opens the search box from anywhere on the page. */
export function openSearch() {
  window.dispatchEvent(new Event(OPEN));
}

const starters: SearchEntry[] = [
  { kind: "Lesson", title: "What is a server, really?", href: "/topics/what-is-a-server", words: "" },
  { kind: "Lesson", title: "Node.js event loop", href: "/topics/nodejs-event-loop", words: "" },
  { kind: "Project", title: "Build a rate limiter", href: "/build/rate-limiter", words: "" },
  { kind: "Tool", title: "What Just Happened", href: "/happened", words: "" },
];

/** Title matches beat keyword matches, and every typed word has to appear. */
function search(entries: SearchEntry[], query: string): SearchEntry[] {
  const typed = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (typed.length === 0) return starters;
  const whole = typed.join(" ");
  return entries
    .map((entry) => {
      const title = entry.title.toLowerCase();
      const all = `${title} ${entry.kind} ${entry.words}`.toLowerCase();
      if (!typed.every((word) => all.includes(word))) return null;
      const score = title.startsWith(whole)
        ? 4
        : title.includes(whole)
          ? 3
          : typed.every((word) => title.includes(word))
            ? 2
            : 1;
      return { entry, score };
    })
    .filter((hit) => hit !== null)
    .sort((a, b) => b.score - a.score)
    .slice(0, 8)
    .map((hit) => hit.entry);
}

/** One search for the whole site. Press / or Ctrl+K anywhere. */
export default function SiteSearch() {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [entries, setEntries] = useState<SearchEntry[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [query, setQuery] = useState("");
  const [picked, setPicked] = useState(0);
  const loading = useRef(false);

  useEffect(() => {
    function open() {
      if (!dialog.current || dialog.current.open) return;
      dialog.current.showModal();
      input.current?.select();
      if (loading.current) return;
      loading.current = true;
      setFailed(false);
      fetch("/search-index.json")
        .then((response) => (response.ok ? response.json() : Promise.reject(new Error("search index"))))
        .then(setEntries)
        .catch(() => {
          loading.current = false; // Try again the next time it opens.
          setFailed(true);
        });
    }
    function onKey(event: KeyboardEvent) {
      const typing =
        event.target instanceof HTMLElement &&
        (event.target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(event.target.tagName));
      const shortcut = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k";
      const slash = event.key === "/" && !typing && !event.ctrlKey && !event.metaKey && !event.altKey;
      if (!shortcut && !slash) return;
      event.preventDefault();
      open();
    }
    window.addEventListener(OPEN, open);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener(OPEN, open);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const results = search(entries ?? [], query);
  const current = Math.min(picked, Math.max(0, results.length - 1));
  const waiting = query.trim() !== "" && entries === null;

  function go(entry: SearchEntry) {
    trackEvent("search_pick", { href: entry.href, query: query.slice(0, 80) });
    dialog.current?.close();
    router.push(entry.href);
  }

  return (
    <dialog
      ref={dialog}
      aria-label="Search the site"
      onClick={(event) => event.target === dialog.current && dialog.current.close()}
      className="mx-auto mt-[12vh] w-[calc(100%-2rem)] max-w-xl overflow-hidden rounded-3xl border border-black/15 bg-[#f7f3ee] p-0 text-black shadow-2xl backdrop:bg-black/45"
    >
      <div className="flex items-center gap-3 border-b border-black/10 px-5">
        <SearchIcon />
        <input
          ref={input}
          type="text"
          role="combobox"
          aria-expanded="true"
          aria-controls="site-search-results"
          aria-activedescendant={results.length > 0 ? `site-search-${current}` : undefined}
          aria-label="Search lessons, videos and tools"
          autoComplete="off"
          spellCheck={false}
          placeholder="Search lessons, videos, tools"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setPicked(0);
          }}
          onKeyDown={(event) => {
            if (event.key === "ArrowDown" || event.key === "ArrowUp") {
              event.preventDefault();
              const step = event.key === "ArrowDown" ? 1 : -1;
              if (results.length > 0) setPicked((current + step + results.length) % results.length);
            } else if (event.key === "Enter" && results[current] && !waiting) {
              event.preventDefault();
              go(results[current]);
            }
          }}
          className="h-15 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-black/45"
        />
        <button
          type="button"
          onClick={() => dialog.current?.close()}
          className="cursor-pointer rounded-none border border-black/15 px-2 py-1 text-xs font-semibold text-black/55 hover:text-black"
        >
          Close
        </button>
      </div>
      <ul id="site-search-results" role="listbox" aria-label="Results" className="max-h-[55vh] overflow-y-auto p-2">
        {!waiting &&
          results.map((entry, index) => (
            <li
              key={entry.href}
              id={`site-search-${index}`}
              role="option"
              aria-selected={index === current}
              onMouseMove={() => index !== current && setPicked(index)}
              onClick={() => go(entry)}
              className={`flex cursor-pointer items-center justify-between gap-4 rounded-2xl px-4 py-3 ${
                index === current ? "bg-black text-[#EEE9E3]" : ""
              }`}
            >
              <span className="text-[15px] font-semibold leading-snug tracking-tight">{entry.title}</span>
              <span className={`shrink-0 text-xs ${index === current ? "text-white/60" : "text-black/50"}`}>
                {entry.kind}
              </span>
            </li>
          ))}
      </ul>
      {(waiting || results.length === 0) && (
        <p className="px-6 pb-7 pt-3 text-sm text-black/60" role="status">
          {failed
            ? "Search could not load. Check your connection and open it again."
            : waiting
              ? "Loading..."
              : `Nothing about "${query}" yet. Try a shorter word.`}
        </p>
      )}
    </dialog>
  );
}

export function SearchIcon() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true" className="shrink-0">
      <circle cx="7" cy="7" r="4.6" />
      <path d="M10.5 10.5 14 14" />
    </svg>
  );
}
