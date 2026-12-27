import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/modules/components/common/navbar";
import SiteFooter, { INSTAGRAM_URL } from "@/modules/components/common/site-footer";
import BeMascot from "@/modules/components/watch/be-mascot";
import PlayBadge from "@/modules/components/watch/play-badge";
import VideoCard from "@/modules/components/watch/video-card";
import {
  clock,
  episodeLabel,
  fullTitle,
  latestVideo,
  liveVideos,
  videoSeries,
  videos,
  YOUTUBE_URL,
} from "@/data/videos";

const title = "Watch - Backend Engineering Videos, Explained Visually";
const description =
  "Short animated videos that show what is actually happening inside your backend: Node.js internals, how big tech systems work, and one-minute explainers.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "backend engineering videos",
    "node js explained visually",
    "system design videos",
    "backend animated explainer",
  ],
  alternates: { canonical: "/watch" },
  openGraph: { type: "website", title, description, url: "/watch", siteName: "Backend Engineer" },
  twitter: { card: "summary_large_image", title, description },
};

const listSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Watch",
  description,
  url: "https://www.backendengineer.in/watch",
  mainEntity: {
    "@type": "ItemList",
    itemListElement: liveVideos.map((video, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: fullTitle(video),
      url: `https://www.backendengineer.in/watch/${video.slug}`,
    })),
  },
};

export default function WatchPage() {
  return (
    <main className="min-h-screen overflow-hidden">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(listSchema) }} />
      <Navbar />

      <section className="px-5 pt-32 sm:px-8 lg:px-12 lg:pt-36">
        <div className="mx-auto grid max-w-6xl items-end gap-8 md:grid-cols-[1fr_250px] lg:gap-16">
          <div className="pb-10 md:pb-16">
            <h1 className="max-w-3xl text-balance text-5xl font-semibold leading-[.94] tracking-[-.065em] sm:text-7xl">
              Watch the invisible <em className="font-serif font-normal text-[#ff4d00]">click.</em>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-black/60">
              Most tutorials show you what to type. These show you what is actually happening
              underneath, with BE as your guide. Every one comes with a written version and the
              lesson behind it.
            </p>
            <a
              href={YOUTUBE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex rounded-full bg-black px-6 py-3 text-sm font-semibold text-[#EEE9E3] transition hover:bg-[#ff4d00]"
            >
              Subscribe on YouTube ↗
            </a>
          </div>
          <BeMascot className="mx-auto -mb-2 hidden w-full max-w-60 md:block" />
        </div>
      </section>

      {latestVideo && (
        <section className="bg-black px-5 py-12 text-[#EEE9E3] sm:px-8 lg:px-12 lg:py-16">
          <Link
            href={`/watch/${latestVideo.slug}`}
            className="group mx-auto grid max-w-6xl items-center gap-8 md:grid-cols-[1.35fr_1fr] lg:gap-14"
          >
            <span className="relative block aspect-video overflow-hidden rounded-3xl bg-[#eee9e3]">
              <Image
                src={latestVideo.thumbnail ?? latestVideo.poster}
                alt=""
                fill
                priority
                sizes="(min-width: 768px) 640px, 100vw"
                className="object-cover transition duration-500 group-hover:scale-[1.02]"
              />
              <span className="absolute inset-0 grid place-items-center">
                <PlayBadge size="lg" />
              </span>
            </span>
            <span className="block">
              <span className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#d9ff63]">
                Latest · {clock(latestVideo.duration)}
              </span>
              <span className="mt-4 block text-4xl font-semibold leading-none tracking-[-.05em] sm:text-5xl">
                {latestVideo.title}{" "}
                <em className="font-serif font-normal text-[#ff8051]">{latestVideo.accent}</em>
              </span>
              <span className="mt-5 block max-w-md text-base leading-relaxed text-white/65">
                {latestVideo.hook}
              </span>
              <span className="mt-6 block text-sm text-white/45">{episodeLabel(latestVideo)}</span>
            </span>
          </Link>
        </section>
      )}

      {videoSeries.map((series) => {
        const items = videos.filter((video) => video.series === series.slug);
        if (items.length === 0) return null;
        return (
          <section
            key={series.slug}
            id={series.slug}
            className="scroll-mt-24 border-b border-black/10 px-5 py-14 sm:px-8 lg:px-12 lg:py-20"
          >
            <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[260px_1fr] lg:gap-14">
              <div>
                <h2 className="text-3xl font-semibold leading-none tracking-[-.045em] sm:text-4xl">
                  {series.title}{" "}
                  <em className="font-serif font-normal text-[#ff4d00]">{series.accent}</em>
                </h2>
                <p className="mt-4 max-w-sm text-base leading-relaxed text-black/60">
                  {series.description}
                </p>
              </div>
              <ul className="rail-scroll -mx-5 flex snap-x scroll-px-5 gap-5 overflow-x-auto px-5 pb-4 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 sm:pb-0">
                {items.map((video) => (
                  <li key={video.slug} className="w-[68vw] max-w-70 shrink-0 snap-start sm:w-auto">
                    <VideoCard video={video} />
                  </li>
                ))}
              </ul>
            </div>
          </section>
        );
      })}

      <section className="px-5 py-14 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-6xl flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-lg text-xl font-semibold leading-snug tracking-tight">
            Is there one backend idea you use but never fully understood?{" "}
            <span className="text-black/50">Tell us, and it might be the next video.</span>
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="mailto:support@backendengineer.in?subject=Video%20idea"
              className="rounded-full bg-black px-5 py-3 text-sm font-semibold text-[#EEE9E3] transition hover:bg-[#ff4d00]"
            >
              Suggest a topic
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-black/20 px-5 py-3 text-sm font-semibold text-black/70 transition hover:border-black hover:text-black"
            >
              Instagram ↗
            </a>
          </div>
        </div>
      </section>

      <SiteFooter note="Watch: backend engineering, explained visually." />
    </main>
  );
}
