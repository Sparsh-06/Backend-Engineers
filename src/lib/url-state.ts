"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

/**
 * Reads ?q= and #section from the address without useSearchParams, so the full
 * list stays in the static HTML for search engines and for people without JS.
 */
const MOVED = "be:url";

function subscribe(listener: () => void) {
  const events = ["hashchange", "popstate", MOVED];
  events.forEach((name) => window.addEventListener(name, listener));
  return () => events.forEach((name) => window.removeEventListener(name, listener));
}

export function useHash(): string {
  return useSyncExternalStore(subscribe, () => window.location.hash.slice(1), () => "");
}

export function replaceUrl(query: string, hash: string) {
  const search = query.trim() ? `?q=${encodeURIComponent(query.trim())}` : "";
  const url = `${window.location.pathname}${search}${hash ? `#${hash}` : ""}`;
  window.history.replaceState(window.history.state, "", url);
  window.dispatchEvent(new Event(MOVED));
}

/** Text for a filter box, kept in the address so a search can be shared. */
export function useFilter(): [string, (text: string) => void] {
  const fromUrl = useSyncExternalStore(
    subscribe,
    () => new URLSearchParams(window.location.search).get("q") ?? "",
    () => "",
  );
  const [typed, setTyped] = useState<string | null>(null);

  // Wait for a pause in typing: browsers limit how often the address may change.
  useEffect(() => {
    if (typed === null) return;
    const timer = setTimeout(() => replaceUrl(typed, window.location.hash.slice(1)), 300);
    return () => clearTimeout(timer);
  }, [typed]);

  return [typed ?? fromUrl, setTyped];
}

export function toWords(query: string): string[] {
  return query.toLowerCase().split(/\s+/).filter(Boolean);
}
