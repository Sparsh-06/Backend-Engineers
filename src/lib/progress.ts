"use client";

import { useSyncExternalStore } from "react";

/**
 * Which lessons and build steps this browser has finished, and which lesson it opened last.
 * It lives in localStorage only: no account, nothing sent anywhere.
 */
export type Progress = { done: string[]; steps: string[]; last: { slug: string; title: string } | null };

const KEY = "be_progress";
const EMPTY: Progress = { done: [], steps: [], last: null };
const strings = (value: unknown) => (Array.isArray(value) ? value.filter((x): x is string => typeof x === "string") : []);
const listeners = new Set<() => void>();
let raw: string | null = null;
let cached: Progress = EMPTY;

function read(): Progress {
  let next: string | null = null;
  try {
    next = localStorage.getItem(KEY);
  } catch {
    return EMPTY; // Storage blocked: the site works, it just forgets.
  }
  if (next === raw) return cached;
  raw = next;
  try {
    const value = JSON.parse(next ?? "null");
    cached = {
      done: strings(value?.done),
      steps: strings(value?.steps),
      last: typeof value?.last?.slug === "string" && typeof value.last.title === "string" ? value.last : null,
    };
  } catch {
    cached = EMPTY;
  }
  return cached;
}

function write(next: Progress) {
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    return;
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

export function useProgress(): Progress {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}

export function rememberLesson(slug: string, title: string) {
  write({ ...read(), last: { slug, title } });
}

export function setDone(slug: string, done: boolean) {
  const current = read();
  const others = current.done.filter((item) => item !== slug);
  write({ ...current, done: done ? [...others, slug] : others });
}

export const stepKey = (project: string, n: number) => `${project}:${n}`;

export function setStep(project: string, n: number, works: boolean) {
  const current = read();
  const key = stepKey(project, n);
  const others = current.steps.filter((item) => item !== key);
  write({ ...current, steps: works ? [...others, key] : others });
}
