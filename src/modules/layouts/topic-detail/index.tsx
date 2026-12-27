import Image from "next/image";
import Link from "next/link";
import Navbar from "@/modules/components/common/navbar";
import SiteFooter from "@/modules/components/common/site-footer";
import InteractiveVisual from "@/modules/components/topics/interactive-visual";
import LessonEnd from "@/modules/components/learn/lesson-end";
import { LessonShelfCard } from "@/modules/components/shelf/shelf-promo";
import LessonVideoCard from "@/modules/components/watch/lesson-video-card";
import { findVideoFor } from "@/data/videos";
import type { TopicVisual } from "@/data/topics";
import type { TocEntry } from "@/lib/markdown";
import type { ReactNode } from "react";

type Stop = { slug: string; title: string };
type TopicDetailProps = {
  slug: string;
  title: string;
  description: string;
  groupTitle: string;
  groupSlug: string;
  groupTopics: Stop[];
  previous?: Stop;
  next?: Stop;
  visual?: TopicVisual;
  /** Per-topic hero diagram (a real PNG under /public), distinct from the interactive `visual`. */
  image?: string;
  /** Pre-rendered lesson body. */
  content: ReactNode;
  /** Headings extracted from the markdown, used for the right sidebar ToC. */
  markdownToc?: TocEntry[];
};


export default function TopicDetail(props: TopicDetailProps) {
  const {
    slug,
    title,
    description,
    groupTitle,
    groupSlug,
    groupTopics,
    previous,
    next,
    visual,
    image,
    content,
    markdownToc: toc = [],
  } = props;

  const video = findVideoFor("topics", slug);
  const position = groupTopics.findIndex((topic) => topic.slug === slug) + 1;

  return (
    <main>
      <Navbar />
      <section className="px-5 pb-20 pt-28 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-10 xl:grid-cols-[220px_minmax(0,680px)_190px] xl:justify-center xl:gap-14">
          {/* Left sidebar - group navigation */}
          <aside className="hidden xl:block">
            <div className="sidebar-scroll sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto border-r border-black/10 pr-5 pb-6">
              <p className="text-sm font-semibold">{groupTitle}</p>
              <nav className="mt-4 grid gap-1" aria-label="Topics in this group">
                {groupTopics.map((topic) => (
                  <Link
                    key={topic.slug}
                    href={`/topics/${topic.slug}`}
                    className={`rounded-lg px-2.5 py-2 text-[13px] leading-snug transition ${
                      topic.slug === slug
                        ? "bg-black text-[#EEE9E3]"
                        : "text-black/60 hover:bg-black/5 hover:text-black"
                    }`}
                  >
                    {topic.title}
                  </Link>
                ))}
              </nav>
            </div>
          </aside>

          {/* Main article content */}
          <article className="min-w-0 pb-4">
            <header className="border-b border-black/15 pb-9">
              <Link href={`/topics#${groupSlug}`} className="group text-sm text-black/60 hover:text-black">
                <span className="font-semibold text-black underline decoration-black/25 underline-offset-4 group-hover:decoration-black">
                  {groupTitle}
                </span>
                , lesson {position} of {groupTopics.length}
              </Link>
              <h1 className="mt-6 text-balance text-4xl font-semibold leading-[.98] tracking-[-.055em] sm:text-6xl">
                {title}
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-black/60">
                {description}
              </p>
            </header>

            {video && <LessonVideoCard video={video} placement="lesson" />}

            {image && (
              <div className="mt-8 overflow-hidden rounded-2xl border border-black/15">
                <Image
                  src={image}
                  alt={`${title} - diagram`}
                  width={1200}
                  height={630}
                  className="h-auto w-full"
                  priority
                />
              </div>
            )}

            <div className="article-copy">
              {visual && (
                <div className="mb-10">
                  <InteractiveVisual visual={visual} />
                </div>
              )}
              <section id="content" className="scroll-mt-28">
                <div className="prose-article">{content}</div>
              </section>
            </div>

            <LessonEnd slug={slug} title={title} previous={previous} next={next} />

            <LessonShelfCard topicSlug={slug} />
          </article>

          {/* Right sidebar - table of contents */}
          <aside className="hidden xl:block">
            <div className="sidebar-scroll sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto border-l border-black/10 pl-5 pb-6">
              <p className="text-sm font-semibold">On this page</p>
              <nav className="mt-4 grid gap-0.5" aria-label="Table of contents">
                {toc.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className={`py-1.5 text-[13px] leading-snug text-black/55 transition hover:text-black ${
                      item.depth === 3 ? "pl-3 text-[12px]" : "font-medium"
                    }`}
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>
          </aside>

        </div>
      </section>
      <SiteFooter note="Free to read, no sign-up." />
    </main>
  );
}
