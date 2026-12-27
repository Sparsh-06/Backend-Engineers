"use client";

import Link from "next/link";
import { useEffect } from "react";
import { rememberLesson, setDone, useProgress } from "@/lib/progress";
import CheckMark from "@/modules/components/common/check-mark";
import { trackEvent } from "@/modules/components/common/analytics-beacon";

type Stop = { slug: string; title: string };
type Props = { slug: string; title: string; previous?: Stop; next?: Stop };

/** The end of a lesson: tick it off, then go to the next one. */
export default function LessonEnd({ slug, title, previous, next }: Props) {
  const done = useProgress().done.includes(slug);

  useEffect(() => rememberLesson(slug, title), [slug, title]);

  function toggle() {
    if (!done) trackEvent("lesson_done", { slug });
    setDone(slug, !done);
  }

  return (
    <div className="mt-16">
      <button
        type="button"
        aria-pressed={done}
        onClick={toggle}
        className={`flex cursor-pointer items-center gap-3 rounded-none border border-black py-2 pl-2 pr-5 text-sm font-semibold transition ${
          done ? "bg-[#d9ff63]" : "hover:bg-white"
        }`}
      >
        <span className={`grid h-7 w-7 place-items-center rounded-full border border-black ${done ? "bg-black text-[#d9ff63]" : ""}`}>
          {done && <CheckMark />}
        </span>
        {done ? "Done" : "Mark as done"}
      </button>
      {next && (
        <Link
          href={`/topics/${next.slug}`}
          onClick={() => !done && setDone(slug, true)}
          className="group mt-5 flex items-center justify-between gap-6 rounded-4xl bg-black p-7 text-[#EEE9E3] sm:p-9"
        >
          <span>
            <span className="block text-sm text-white/60">Next lesson</span>
            <span className="mt-2 block text-2xl font-semibold leading-tight tracking-[-.03em] sm:text-3xl">{next.title}</span>
          </span>
          <span aria-hidden="true" className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#ff4d00] text-xl text-black transition group-hover:translate-x-1">
            →
          </span>
        </Link>
      )}
      {previous && (
        <p className="mt-5 text-sm text-black/60">
          Previous:{" "}
          <Link href={`/topics/${previous.slug}`} className="font-semibold text-black underline decoration-black/25 underline-offset-4 hover:decoration-black">
            {previous.title}
          </Link>
        </p>
      )}
    </div>
  );
}
