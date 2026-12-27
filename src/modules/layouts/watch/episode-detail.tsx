import Link from "next/link";
import type { ReactNode } from "react";
import Navbar from "@/modules/components/common/navbar";
import SiteFooter from "@/modules/components/common/site-footer";
import EpisodePlayer from "@/modules/components/watch/episode-player";
import VideoCard from "@/modules/components/watch/video-card";
import { episodeLabel, YOUTUBE_URL, type LiveVideo, type Video } from "@/data/videos";

export type EpisodeLink = { kind: string; href: string; title: string; description: string };

type Props = {
  video: LiveVideo;
  /** The short written version. */
  content: ReactNode | null;
  /** Lessons, projects and case studies on the same idea. */
  pages: EpisodeLink[];
  upNext: Video[];
};

export default function EpisodeDetail({ video, content, pages, upNext }: Props) {
  return (
    <main className="overflow-hidden">
      <Navbar />

      <section className="px-5 pb-14 pt-28 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-black/50">
            <Link href="/watch" className="text-[#ff4d00] hover:underline">
              Watch
            </Link>
            <span>·</span>
            <Link href={`/watch#${video.series}`} className="hover:text-black">
              {episodeLabel(video)}
            </Link>
          </div>
          <h1 className="mt-5 text-balance text-4xl font-semibold leading-[.96] tracking-[-.06em] sm:text-6xl">
            {video.title} <em className="font-serif font-normal text-[#ff4d00]">{video.accent}</em>
          </h1>
          <p className="mb-9 mt-4 max-w-2xl text-lg leading-relaxed text-black/60">{video.hook}</p>

          <EpisodePlayer video={video} />
        </div>
      </section>

      <section className="border-t border-black/10 px-5 py-14 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[minmax(0,680px)_1fr] lg:gap-16">
          {content && (
            <article className="article-copy min-w-0">
              <p className="text-sm text-black/50">Rather read? Here is the short version.</p>
              <div className="prose-article">{content}</div>
            </article>
          )}

          <aside className="grid content-start gap-4 lg:sticky lg:top-28 lg:self-start">
            {pages.map((page, index) => (
              <Link
                key={page.href}
                href={page.href}
                className={`group rounded-3xl p-6 transition hover:-translate-y-0.5 ${
                  index === 0 ? "bg-[#d9ff63]" : "border border-black/15 bg-white/50 hover:bg-white"
                }`}
              >
                <p className="text-xs font-semibold text-black/60">
                  {index === 0 ? "Go deeper" : "Also on this"} · {page.kind}
                </p>
                <p className="mt-3 text-xl font-semibold leading-tight tracking-tight">{page.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-black/65">{page.description}</p>
                <p className="mt-4 text-sm font-semibold">
                  Open it{" "}
                  <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                </p>
              </Link>
            ))}
            <a
              href={YOUTUBE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-3xl border border-black/15 p-6 transition hover:border-black"
            >
              <p className="text-base font-semibold tracking-tight">Don&rsquo;t miss the next one ↗</p>
              <p className="mt-1.5 text-sm leading-relaxed text-black/60">
                Subscribe to Backend Engineer on YouTube.
              </p>
            </a>
          </aside>
        </div>
      </section>

      {upNext.length > 0 && (
        <section className="border-t border-black/10 px-5 py-14 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-3xl font-semibold tracking-[-.045em]">Up next</h2>
            <ul className="rail-scroll -mx-5 mt-7 flex snap-x scroll-px-5 gap-5 overflow-x-auto px-5 pb-4 sm:mx-0 sm:grid sm:grid-cols-4 sm:overflow-visible sm:px-0 sm:pb-0">
              {upNext.map((item) => (
                <li key={item.slug} className="w-[68vw] max-w-70 shrink-0 snap-start sm:w-auto">
                  <VideoCard video={item} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <SiteFooter note="Watch: backend engineering, explained visually." />
    </main>
  );
}
