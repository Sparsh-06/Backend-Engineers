import Link from "next/link";
import type { Lesson } from "@/data/curriculum";

type Props = { lesson: Lesson; number: number; done: boolean; upNext: boolean; last: boolean };

/** One lesson, drawn as a stop on its path's line. */
export default function LessonStop({ lesson, number, done, upNext, last }: Props) {
  return (
    <li className="relative">
      {!last && <span aria-hidden="true" className="absolute left-[27px] top-9 h-full w-px bg-black/20 sm:left-[31px]" />}
      <Link
        href={`/topics/${lesson.slug}`}
        className="group relative flex items-start gap-4 rounded-3xl p-3 transition hover:bg-white/70 sm:gap-5 sm:p-4"
      >
        <span
          className={`relative grid h-8 w-8 shrink-0 place-items-center rounded-full border text-xs font-semibold tabular-nums transition ${
            done
              ? "border-black bg-[#d9ff63]"
              : upNext
                ? "border-[#ff4d00] bg-[#ff4d00] text-black"
                : "border-black/30 bg-[#EEE9E3] group-hover:border-black group-hover:bg-black group-hover:text-[#EEE9E3]"
          }`}
        >
          {done ? (
            <svg viewBox="0 0 12 12" width="12" height="12" role="img" aria-label="Done">
              <path d="M2 6.5 4.8 9 10 3.4" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          ) : (
            number
          )}
        </span>
        <span className="min-w-0 pt-1">
          <span className="block text-lg font-semibold leading-snug tracking-tight">
            {lesson.short}
            {lesson.hasVideo && (
              <span className="ml-2.5 inline-block rounded-full border border-black/20 px-2 py-0.5 align-middle text-[11px] font-semibold leading-none tracking-normal text-black/60">
                Video
              </span>
            )}
          </span>
          <span className="mt-1 line-clamp-2 text-sm leading-relaxed text-black/60">{lesson.description}</span>
        </span>
        <span aria-hidden="true" className="ml-auto hidden pt-1.5 opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100 sm:block">
          →
        </span>
      </Link>
    </li>
  );
}
