import Image from "next/image";
import Link from "next/link";
import { FIRST_LESSON_HREF } from "@/modules/components/common/navbar/nav-data";
import { visibleTopicGroups } from "@/data/topics";

type Props = {
  /** Path to a cut-out portrait with a transparent background. */
  photo?: { src: string; width: number; height: number; alt: string };
};

const firstLesson = visibleTopicGroups[0].topics[0];
const lessonCount = visibleTopicGroups.reduce(
  (total, group) => total + group.topics.length,
  0,
);

/**
 * Hero visual: a portrait standing in an orange disc, with a slowly turning
 * dashed ring and two cards built from real site data. The portrait's lower
 * edge is clipped to the disc while the head is free to rise above it.
 */
export default function HeroPortrait({ photo }: Props) {
  return (
    <div className="relative mx-auto w-full max-w-[25rem] px-6 pb-8 pt-4 sm:max-w-[29rem] sm:pb-0 sm:pt-16 lg:max-w-none">
      <div className="relative aspect-square">
        <svg
          viewBox="0 0 200 200"
          fill="none"
          aria-hidden="true"
          className="absolute -inset-[6%] size-[112%] max-w-none animate-[spin_90s_linear_infinite] text-[#ff4d00] motion-reduce:animate-none"
        >
          <circle
            cx="100"
            cy="100"
            r="98"
            stroke="currentColor"
            strokeWidth="2"
            pathLength="360"
            strokeDasharray="5 5"
          />
        </svg>
        <div className="absolute inset-0 rounded-full bg-[#ff4d00]" />

        <div className="absolute inset-x-0 bottom-0 h-[116%] overflow-hidden rounded-b-[50%_43.1%]">
          {photo ? (
            <Image
              src={photo.src}
              width={photo.width}
              height={photo.height}
              alt={photo.alt}
              sizes="(min-width: 1024px) 460px, 400px"
              loading="eager"
              fetchPriority="high"
              // Paint with the disc; async decoding can leave it empty at first.
              decoding="sync"
              // Offset to put the head, not the image, on the disc's centre line.
              className="absolute bottom-0 left-[3.6%] h-full w-auto max-w-none"
            />
          ) : (
            <svg viewBox="0 0 200 224" aria-hidden="true" className="h-full w-full text-black">
              <circle cx="100" cy="66" r="36" fill="currentColor" />
              <path d="M24 224c0-62 30-104 76-104s76 42 76 104Z" fill="currentColor" />
            </svg>
          )}
        </div>

        <div className="absolute -right-7 top-[20%] rounded-xl bg-white px-4 py-3 sm:top-[35%] sm:px-5 sm:py-3.5 shadow-[0_8px_24px_rgb(0_0_0/0.12)] sm:-right-6">
          <p className="text-2xl font-semibold leading-none text-black">{lessonCount}</p>
          <p className="mt-1.5 text-sm font-medium text-black/70">free lessons</p>
        </div>

        <div className="absolute -bottom-[14%] -left-7 w-52 sm:bottom-[8%] rounded-xl bg-white p-4 shadow-[0_8px_24px_rgb(0_0_0/0.12)] sm:-left-6">
          <p className="text-sm font-medium text-black/65">Lesson one</p>
          <p className="mt-0.5 text-base font-semibold leading-snug text-black">
            {firstLesson.title}
          </p>
          <Link
            href={FIRST_LESSON_HREF}
            className="mt-3 inline-flex h-9 items-center rounded-lg bg-black px-4 text-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
          >
            Read it
          </Link>
        </div>
      </div>
    </div>
  );
}
