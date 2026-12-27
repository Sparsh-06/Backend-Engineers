"use client";

import Link from "next/link";
import { useState } from "react";
import type { Path } from "@/data/curriculum";
import { useProgress } from "@/lib/progress";

/**
 * The whole curriculum as a metro map: one line per path, one stop per lesson.
 * Pointing at a stop previews it. Phones get the same paths as a plain list,
 * because fourteen dots across a phone are too small to tap.
 */
export default function CurriculumMap({ paths }: { paths: Path[] }) {
  const [active, setActive] = useState({ path: 0, lesson: 0 });
  const { done } = useProgress();
  const columns = Math.max(...paths.map((path) => path.lessons.length));
  const path = paths[active.path];
  const lesson = path.lessons[active.lesson];

  return (
    <>
      <ul className="lg:hidden">
        {paths.map((row) => (
          <li key={row.slug} className="border-t border-white/15 last:border-b">
            <Link href={`/topics#${row.slug}`} className="flex items-center justify-between gap-4 py-4">
              <span className={`text-lg font-semibold tracking-tight ${row.liveCount > 0 ? "" : "text-white/55"}`}>{row.name}</span>
              <span className="shrink-0 text-sm text-white/60">
                {row.liveCount > 0 ? `${row.liveCount} lessons` : "Being written"}
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="hidden grid-cols-[minmax(0,1fr)_300px] gap-14 lg:grid">
        <div>
          {paths.map((row, pathIndex) => (
            <div key={row.slug} className="grid grid-cols-[165px_1fr] items-center gap-4 py-1.5">
              <Link
                href={`/topics#${row.slug}`}
                className={`text-[15px] font-semibold tracking-tight transition hover:text-[#ff8051] ${
                  row.liveCount > 0 ? "" : "text-white/55"
                }`}
              >
                {row.name}
              </Link>
              <div className="relative">
                <span
                  aria-hidden="true"
                  className={`absolute top-1/2 border-t ${row.liveCount > 0 ? "border-white/40" : "border-dashed border-white/30"}`}
                  style={{ left: `${50 / columns}%`, width: `${((row.lessons.length - 1) / columns) * 100}%` }}
                />
                <ol className="relative grid" style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>
                  {row.lessons.map((stop, lessonIndex) => {
                    const on = active.path === pathIndex && active.lesson === lessonIndex;
                    const show = () => setActive({ path: pathIndex, lesson: lessonIndex });
                    const read = done.includes(stop.slug);
                    const dot = (
                      <span
                        className={`block h-3.5 w-3.5 rounded-full border-2 transition ${on ? "scale-150" : ""} ${
                          !stop.live
                            ? on
                              ? "border-[#ff8051] bg-black"
                              : "border-white/45 bg-black"
                            : on
                              ? "border-[#ff4d00] bg-[#ff4d00]"
                              : read
                                ? "border-[#d9ff63] bg-[#d9ff63]"
                                : "border-[#EEE9E3] bg-[#EEE9E3]"
                        }`}
                      />
                    );
                    const hit = "grid h-10 w-full place-items-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-[#ff8051]";
                    return (
                      <li key={stop.slug}>
                        {stop.live ? (
                          <Link href={`/topics/${stop.slug}`} prefetch={false} aria-label={stop.title} onMouseEnter={show} onFocus={show} className={hit}>
                            {dot}
                          </Link>
                        ) : (
                          <span onMouseEnter={show} className={hit}>
                            <span className="sr-only">{stop.title} (being written)</span>
                            {dot}
                          </span>
                        )}
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>
          ))}
          <div className="mt-5 flex gap-6 text-sm text-white/60">
            <span className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#EEE9E3]" /> Ready to read
            </span>
            <span className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#d9ff63]" /> You finished it
            </span>
            {paths.some((row) => row.liveCount < row.lessons.length) && (
              <span className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full border-2 border-white/45" /> Being written
              </span>
            )}
          </div>
        </div>

        <div className="flex min-h-80 flex-col self-stretch rounded-4xl bg-[#EEE9E3] p-7 text-black">
          <p className="text-sm text-black/55">
            {path.name}, {active.lesson + 1} of {path.lessons.length}
          </p>
          <p className="mt-4 text-2xl font-semibold leading-[1.1] tracking-[-.035em]">{lesson.short}</p>
          <p className="mt-3 text-[15px] leading-relaxed text-black/65">{lesson.description}</p>
          <div className="mt-auto pt-6">
            {lesson.live ? (
              <Link
                href={`/topics/${lesson.slug}`}
                className="inline-flex rounded-none bg-black px-5 py-3 text-sm font-semibold text-[#EEE9E3] transition hover:bg-[#ff4d00] hover:text-black"
              >
                Read this lesson <span className="ml-2">→</span>
              </Link>
            ) : (
              <p className="text-sm font-semibold text-black/55">Being written</p>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
