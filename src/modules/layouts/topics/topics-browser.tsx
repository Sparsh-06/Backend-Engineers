"use client";

import { useEffect, useRef } from "react";
import type { Lesson, Path } from "@/data/curriculum";
import { useProgress } from "@/lib/progress";
import { replaceUrl, toWords, useFilter, useHash } from "@/lib/url-state";
import FilterBox from "@/modules/components/common/filter-box";
import LessonStop from "./lesson-stop";

function matches(lesson: Lesson, words: string[]) {
  const text = `${lesson.title} ${lesson.description} ${lesson.keywords}`.toLowerCase();
  return words.every((word) => text.includes(word));
}

export default function TopicsBrowser({ paths }: { paths: Path[] }) {
  // The open path lives in the address (/topics#data-storage), so it can be linked to.
  const hash = useHash();
  const [query, setQuery] = useFilter();
  const { done } = useProgress();
  const panels = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLElement>(null);

  const words = toWords(query);
  const searching = words.length > 0;
  const open = Math.max(0, paths.findIndex((path) => path.slug === hash));

  // On phones the paths are a sideways strip: keep the open one in view.
  useEffect(() => {
    const strip = rail.current;
    const chip = strip?.querySelector<HTMLElement>('[aria-current="true"]');
    if (strip && chip) strip.scrollTo({ left: chip.offsetLeft - strip.offsetLeft - 20 });
  }, [open]);

  function choose(slug: string) {
    setQuery("");
    replaceUrl("", slug);
    // Switching from far down a long path should land at the top of the new one.
    const top = panels.current?.getBoundingClientRect().top ?? 0;
    if (top < 0) panels.current?.scrollIntoView({ block: "start" });
  }

  const found = searching
    ? paths.reduce((sum, path) => sum + path.lessons.filter((lesson) => matches(lesson, words)).length, 0)
    : 0;

  return (
    <div className="mt-12 grid gap-x-14 lg:grid-cols-[250px_minmax(0,1fr)]">
      <div className="min-w-0 lg:sticky lg:top-28 lg:self-start">
        <FilterBox label="Filter lessons" value={query} onChange={setQuery} />
        <nav
          ref={rail}
          aria-label="Learning paths"
          className="-mx-5 mt-4 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:gap-0.5 lg:overflow-visible lg:p-0"
        >
          {paths.map((path, index) => {
            const current = !searching && index === open;
            const read = path.lessons.filter((lesson) => done.includes(lesson.slug)).length;
            return (
              <a
                key={path.slug}
                href={`#${path.slug}`}
                aria-current={current ? "true" : undefined}
                onClick={(event) => {
                  if (event.metaKey || event.ctrlKey || event.shiftKey) return;
                  event.preventDefault();
                  choose(path.slug);
                }}
                className={`flex shrink-0 items-center justify-between gap-3 whitespace-nowrap rounded-full border px-4 py-2.5 text-sm font-semibold transition lg:border-transparent ${
                  current
                    ? "border-black bg-black text-[#EEE9E3]"
                    : `border-black/15 hover:bg-black/6 ${path.liveCount > 0 ? "text-black/75" : "text-black/50"}`
                }`}
              >
                {path.name}
                <span className={`text-xs font-normal tabular-nums ${current ? "text-white/65" : "text-black/50"}`}>
                  {path.liveCount === 0 ? "soon" : read > 0 ? `${read}/${path.liveCount}` : path.liveCount}
                </span>
              </a>
            );
          })}
        </nav>
      </div>

      <div ref={panels} className="mt-10 min-w-0 scroll-mt-28 lg:mt-0">
        <p role="status" className={searching ? "mb-8 text-sm text-black/60" : "sr-only"}>
          {searching && (found > 0 ? `${found} ${found === 1 ? "lesson" : "lessons"} for "${query}"` : `Nothing for "${query}" yet. Try a shorter word.`)}
        </p>
        {paths.map((path, index) => {
          const lessons = searching ? path.lessons.filter((lesson) => matches(lesson, words)) : path.lessons;
          const live = lessons.filter((lesson) => lesson.live);
          const planned = lessons.filter((lesson) => !lesson.live);
          const next = paths[index + 1];
          const shown = searching ? lessons.length > 0 : index === open;
          // The first unread lesson is the one to open next.
          const upNext = searching ? undefined : live.find((lesson) => !done.includes(lesson.slug))?.slug;
          return (
            <section key={path.slug} id={path.slug} hidden={!shown} className={`scroll-mt-28 ${searching ? "mb-10" : ""}`}>
              <h2 className={searching ? "text-lg font-semibold tracking-tight" : "text-3xl font-semibold tracking-[-.045em] sm:text-4xl"}>
                {path.name}
              </h2>
              {!searching && <p className="mt-2 max-w-lg leading-relaxed text-black/60">{path.pitch}</p>}
              {live.length > 0 && (
                <ol className={searching ? "mt-3" : "mt-7"}>
                  {live.map((lesson, position) => (
                    <LessonStop
                      key={lesson.slug}
                      lesson={lesson}
                      number={path.lessons.indexOf(lesson) + 1}
                      done={done.includes(lesson.slug)}
                      upNext={lesson.slug === upNext}
                      last={position === live.length - 1}
                    />
                  ))}
                </ol>
              )}
              {planned.length > 0 && (
                <div className="mt-6 rounded-3xl border border-dashed border-black/25 px-6 py-5">
                  <h3 className="text-sm font-semibold">Being written</h3>
                  <ul className="mt-3 grid gap-x-8 gap-y-2 text-[15px] text-black/60 sm:grid-cols-2">
                    {planned.map((lesson) => (
                      <li key={lesson.slug} className="flex items-center gap-3">
                        <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-full border-2 border-black/30" />
                        {lesson.short}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {!searching && next && (
                <a
                  href={`#${next.slug}`}
                  onClick={(event) => {
                    event.preventDefault();
                    choose(next.slug);
                  }}
                  className="mt-8 inline-flex rounded-full bg-black px-6 py-3.5 text-sm font-semibold text-[#EEE9E3] transition hover:bg-[#ff4d00] hover:text-black"
                >
                  Next path: {next.name} <span className="ml-2">→</span>
                </a>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
