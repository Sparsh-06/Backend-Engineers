import Link from "next/link";
import { catalogNumber, downloadName, featuredShelfItem, findChapterForTopic } from "@/data/shelf";
import ShelfCover from "./shelf-cover";
import ShelfActions from "./shelf-actions";

/**
 * Compact card for the end of a lesson. When the handbook has a chapter on
 * the lesson's topic it says which one, so it reads as "keep going here"
 * rather than an ad.
 */
export function LessonShelfCard({ topicSlug }: { topicSlug: string }) {
  const item = featuredShelfItem;
  if (!item?.cover) return null;
  const chapter = findChapterForTopic(item, topicSlug);

  return (
    <aside className="mt-10 flex gap-5 overflow-hidden rounded-2xl border border-black/12 bg-[#f7f3ee] p-5 sm:gap-7 sm:p-6">
      <Link href={`/shelf/${item.slug}`} className="hidden w-24 shrink-0 sm:block" tabIndex={-1}>
        <ShelfCover src={item.cover} title={item.title} sizes="96px" />
      </Link>
      <div className="min-w-0">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#ff4d00]">
          From the Shelf · {catalogNumber(item)}
        </p>
        <p className="mt-2 text-base font-semibold tracking-tight text-black">
          {chapter
            ? `Chapter ${chapter.number} of ${item.title} covers this, and everything around it.`
            : `${item.title}: the whole map, in one ${item.kind.toLowerCase()}.`}
        </p>
        <p className="mt-1.5 text-sm leading-relaxed text-black/60">
          {chapter
            ? `"${chapter.title}" starts on page ${chapter.page}. Keep it open next to the lessons, or print it.`
            : item.description}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
          <ShelfActions
            slug={item.slug}
            file={item.file}
            downloadName={downloadName(item)}
            fileSize={item.fileSize}
            placement="lesson"
            compact
          />
          <Link
            href={`/shelf/${item.slug}`}
            className="text-xs font-semibold underline decoration-black/25 underline-offset-4 hover:decoration-black"
          >
            See what&rsquo;s inside
          </Link>
        </div>
      </div>
    </aside>
  );
}

/**
 * Full-width band for the homepage and section index pages.
 */
export function ShelfBanner({ placement }: { placement: string }) {
  const item = featuredShelfItem;
  if (!item?.cover) return null;

  return (
    <section className="px-5 py-16 sm:px-8 lg:px-12">
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 overflow-hidden rounded-4xl bg-black px-7 py-10 text-white sm:px-12 sm:py-14 md:grid-cols-[1fr_280px] lg:gap-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#ff4d00]/20 blur-3xl"
        />
        <div className="relative">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#d9ff63]">
            New on the Shelf · {catalogNumber(item)} · {item.kind}
          </p>
          <h2 className="mt-5 max-w-xl text-balance text-4xl font-semibold leading-[1.02] tracking-[-.05em] sm:text-5xl">
            The whole backend, <em className="font-serif font-normal text-[#ff8051]">in one book.</em>
          </h2>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-white/65">
            {item.title} is {item.pages} illustrated pages, from how a packet finds a server
            to designing systems for millions of users. Read it once front to back, then keep
            it open next to your editor.
          </p>
          <dl className="mt-7 flex flex-wrap gap-x-8 gap-y-3">
            {item.stats.map((stat) => (
              <div key={stat.label} className="flex flex-row-reverse items-baseline justify-end gap-1.5">
                <dt className="text-xs text-white/50">{stat.label}</dt>
                <dd className="text-2xl font-semibold tracking-tight">{stat.value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <ShelfActions
              slug={item.slug}
              file={item.file}
              downloadName={downloadName(item)}
              fileSize={item.fileSize}
              placement={placement}
              dark
              compact
            />
            <Link
              href={`/shelf/${item.slug}`}
              className="text-sm font-semibold text-white/70 underline decoration-white/25 underline-offset-4 transition hover:text-white"
            >
              See what&rsquo;s inside →
            </Link>
          </div>
          <p className="mt-4 text-xs text-white/40">Free, no sign-up. v{item.version}.</p>
        </div>
        <Link
          href={`/shelf/${item.slug}`}
          className="relative mx-auto block w-52 rotate-[4deg] transition duration-300 hover:rotate-0 md:w-full"
          aria-label={`See what's inside ${item.title}`}
        >
          <ShelfCover src={item.cover} title={item.title} sizes="280px" />
        </Link>
      </div>
    </section>
  );
}
