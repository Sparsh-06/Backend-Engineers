import Image from "next/image";
import Link from "next/link";
import Navbar from "@/modules/components/common/navbar";
import SiteFooter, { REPO_URL } from "@/modules/components/common/site-footer";
import ShelfCover from "@/modules/components/shelf/shelf-cover";
import ShelfActions from "@/modules/components/shelf/shelf-actions";
import { catalogNumber, downloadName, releaseTag, type ShelfItem } from "@/data/shelf";

type RelatedLesson = { slug: string; title: string };

type Props = {
  item: ShelfItem & { file: string; cover: string };
  /** Live lessons per chapter number, already filtered to published ones. */
  lessonsByChapter: Record<string, RelatedLesson[]>;
};

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

export default function ShelfDetail({ item, lessonsByChapter }: Props) {
  const chapterCount = item.parts.reduce((sum, part) => sum + part.chapters.length, 0);
  const number = catalogNumber(item);
  const latest = item.changelog[0];
  const erratumUrl = `${REPO_URL}/issues/new?title=${encodeURIComponent(
    `[Shelf ${number} v${item.version}] `,
  )}&body=${encodeURIComponent("Page:\n\nWhat's wrong:\n\nWhat it should say:\n")}`;
  const releasesUrl = `${REPO_URL}/releases?q=${encodeURIComponent(releaseTag(item).replace(/-v.*$/, ""))}&expanded=true`;

  return (
    <main className="min-h-screen overflow-hidden">
      <Navbar />

      {/* ─── Hero ─────────────────────────────────────────────── */}
      <section className="px-5 pb-16 pt-32 sm:px-8 sm:pt-36 lg:px-12">
        <div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-[1fr_340px] lg:gap-20">
          <div>
            <nav aria-label="Breadcrumb" className="font-mono text-[11px] uppercase tracking-[0.16em] text-black/45">
              <Link href="/shelf" className="hover:text-black">
                The Shelf
              </Link>
              <span className="px-2">/</span>
              <span className="text-[#ff4d00]">{number}</span>
              <span className="px-2">·</span>
              <span>{item.kind}</span>
            </nav>
            <h1 className="mt-6 text-balance text-5xl font-semibold leading-[.95] tracking-[-.06em] sm:text-6xl lg:text-7xl">
              {item.title}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-black/65">{item.tagline}</p>
            <p className="mt-4 text-sm text-black/50">{item.uses.join(" · ")}</p>

            <div className="mt-8">
              <ShelfActions
                slug={item.slug}
                file={item.file}
                downloadName={downloadName(item)}
                fileSize={item.fileSize}
                placement="shelf-page"
              />
              <p className="mt-4 text-xs text-black/45">
                v{item.version} · updated {formatDate(latest?.date ?? item.updatedAt)} · free, no
                sign-up · share it unmodified, with credit (
                <a href="/shelf/LICENSE.txt" target="_blank" rel="noopener" className="underline decoration-black/25 underline-offset-2 hover:text-black">
                  CC BY-NC-ND 4.0
                </a>
                )
              </p>
            </div>

            <dl className="mt-10 grid max-w-xl grid-cols-4 border-t border-black/15 pt-6">
              {item.stats.map((stat) => (
                <div key={stat.label} className="flex flex-col-reverse">
                  <dt className="mt-1 text-xs text-black/50">{stat.label}</dt>
                  <dd className="text-3xl font-semibold tracking-tight sm:text-4xl">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mx-auto w-60 sm:w-72 md:w-full">
            <ShelfCover
              src={item.cover}
              title={item.title}
              sizes="(min-width: 768px) 340px, 288px"
              priority
              className="md:rotate-[3deg]"
            />
          </div>
        </div>
      </section>

      {/* ─── Why / who ────────────────────────────────────────── */}
      <section className="border-t border-black/10 px-5 py-16 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 lg:gap-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-black/45">
              Why this exists
            </p>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-black/70">
              {item.intro.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            {item.authorNote && (
              <figure className="mt-8 border-l-2 border-[#ff4d00] pl-5">
                <blockquote className="font-serif text-xl italic leading-snug text-black/85">
                  &ldquo;{item.authorNote.text}&rdquo;
                </blockquote>
                <figcaption className="mt-3 text-xs font-semibold uppercase tracking-[0.14em] text-black/45">
                  {item.authorNote.signature}
                </figcaption>
              </figure>
            )}
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-black/45">
              It&rsquo;s for you if
            </p>
            <ul className="mt-5 border-t border-black/15">
              {item.audience.map((line, index) => (
                <li key={line} className="flex gap-4 border-b border-black/15 py-5">
                  <span className="font-mono text-[11px] text-[#ff4d00]">0{index + 1}</span>
                  <span className="text-base leading-snug text-black/80">{line}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-2">
              {item.topics.map((topic) => (
                <span
                  key={topic}
                  className="rounded-full border border-black/12 bg-white/50 px-3 py-1 text-[11px] font-semibold text-black/60"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Sample pages ─────────────────────────────────────── */}
      {item.previews.length > 0 && (
        <section className="bg-black px-5 py-16 text-white sm:px-8 lg:px-12">
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#d9ff63]">
                  Look inside
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-[-.04em] sm:text-4xl">
                  A few pages, before you download.
                </h2>
              </div>
              <p className="text-sm text-white/50">Scroll sideways →</p>
            </div>
          </div>
          <div className="mx-auto mt-10 max-w-6xl">
            <ul className="rail-scroll rail-scroll-dark -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-6 sm:-mx-8 sm:px-8 lg:mx-0 lg:px-0">
              {item.previews.map((preview) => (
                <li key={preview.src} className="w-64 shrink-0 snap-start sm:w-72">
                  <a
                    href={preview.src}
                    target="_blank"
                    rel="noopener"
                    className="group block overflow-hidden rounded-lg bg-white ring-1 ring-white/10 transition hover:-translate-y-1"
                  >
                    <Image
                      src={preview.src}
                      alt={`Page ${preview.page}: ${preview.caption}`}
                      width={909}
                      height={1287}
                      sizes="288px"
                      className="block h-auto w-full"
                    />
                  </a>
                  <p className="mt-3 text-sm leading-snug text-white/70">
                    <span className="font-mono text-[11px] text-white/40">p.{preview.page} · </span>
                    {preview.caption}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* ─── Contents ─────────────────────────────────────────── */}
      <section id="contents" className="scroll-mt-28 px-5 py-16 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-6 md:grid-cols-[1fr_2fr] md:gap-16">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-black/45">
                What&rsquo;s inside
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-.04em] sm:text-4xl">
                {chapterCount} chapters, in the order you need them.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-black/55">
                Where a chapter has an interactive lesson on this site, it&rsquo;s linked right
                under it. Read the chapter for the big picture, then open the lesson to play with
                the idea.
              </p>
            </div>

            <div>
              {item.parts.map((part) => (
                <div key={part.label} className="mb-10 last:mb-0">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-black/45">
                    {part.label}
                  </p>
                  <ol className="mt-3 border-t border-black/15">
                    {part.chapters.map((chapter) => {
                      const lessons = lessonsByChapter[chapter.number] ?? [];
                      return (
                        <li key={chapter.number} className="border-b border-black/15 py-5">
                          <div className="flex items-baseline gap-4">
                            <span className="w-6 shrink-0 font-mono text-xs font-semibold text-[#ff4d00]">
                              {chapter.number}
                            </span>
                            <h3 className="text-lg font-semibold tracking-tight">{chapter.title}</h3>
                            <span className="ml-auto shrink-0 font-mono text-[11px] text-black/40">
                              p.{chapter.page}
                            </span>
                          </div>
                          <p className="mt-2 pl-10 text-sm leading-relaxed text-black/55">
                            {chapter.sections.join(" · ")}
                          </p>
                          {lessons.length > 0 && (
                            <div className="mt-3 flex flex-wrap items-center gap-2 pl-10">
                              <span className="text-[11px] font-semibold uppercase tracking-wider text-black/40">
                                Try it live
                              </span>
                              {lessons.map((lesson) => (
                                <Link
                                  key={lesson.slug}
                                  href={`/topics/${lesson.slug}`}
                                  className="rounded-full border border-black/12 bg-white/60 px-2.5 py-1 text-[11px] font-semibold text-black/70 transition hover:border-black hover:text-black"
                                >
                                  {lesson.title}
                                </Link>
                              ))}
                            </div>
                          )}
                        </li>
                      );
                    })}
                  </ol>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Versions & errata ────────────────────────────────── */}
      <section id="versions" className="scroll-mt-28 border-t border-black/10 px-5 py-16 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1fr_2fr] md:gap-16">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-black/45">
              Versions & errata
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-.04em]">It gets better with every edition.</h2>
            <p className="mt-4 text-sm leading-relaxed text-black/55">
              Spotted a mistake or something that could be clearer? Tell me on GitHub and it goes
              into the next version, with credit.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={erratumUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-black px-4 py-2 text-xs font-semibold text-[#EEE9E3] transition hover:bg-[#ff4d00]"
              >
                Report a mistake ↗
              </a>
              <a
                href={releasesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-black/20 px-4 py-2 text-xs font-semibold text-black/70 transition hover:border-black hover:text-black"
              >
                All versions ↗
              </a>
            </div>
          </div>
          <ol className="border-t border-black/15">
            {item.changelog.map((change) => (
              <li key={change.version} className="flex gap-6 border-b border-black/15 py-5">
                <span className="w-14 shrink-0 font-mono text-sm font-semibold">v{change.version}</span>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-black/40">
                    {formatDate(change.date)}
                  </p>
                  <ul className="mt-1.5 space-y-1 text-sm leading-relaxed text-black/70">
                    {change.notes.map((note) => (
                      <li key={note}>{note}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ─── Closing CTA ──────────────────────────────────────── */}
      <section className="px-5 pb-20 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 rounded-4xl bg-[#d9ff63] p-8 sm:p-12 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="max-w-lg text-3xl font-semibold leading-[1.05] tracking-[-.04em] sm:text-4xl">
              Put it on your shelf.
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-black/65">
              If it helps you, pass it on to one friend who&rsquo;s learning backend too.
            </p>
          </div>
          <ShelfActions
            slug={item.slug}
            file={item.file}
            downloadName={downloadName(item)}
            fileSize={item.fileSize}
            placement="shelf-page-footer"
            compact
          />
        </div>
      </section>

      <SiteFooter note="The Shelf: references worth keeping, from Backend Engineer." />
    </main>
  );
}
