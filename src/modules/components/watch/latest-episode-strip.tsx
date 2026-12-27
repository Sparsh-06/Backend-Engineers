import Image from "next/image";
import Link from "next/link";
import { clock, episodeLabel, latestVideo } from "@/data/videos";
import BeMascot from "./be-mascot";
import PlayBadge from "./play-badge";

/** One slim band on the homepage pointing at the newest episode. */
export default function LatestEpisodeStrip() {
  if (!latestVideo) return null;
  const video = latestVideo;

  return (
    <section className="px-5 pb-16 pt-6 sm:px-8 lg:px-12 lg:pb-20" aria-label="Latest episode">
      <Link
        href={`/watch/${video.slug}`}
        className="group relative mx-auto flex max-w-6xl flex-col gap-5 rounded-4xl border border-black/15 bg-white/60 p-4 transition hover:bg-white sm:flex-row sm:items-center sm:gap-8 sm:p-5 lg:pr-60"
      >
        <span className="relative block aspect-video w-full shrink-0 overflow-hidden rounded-2xl border border-black/10 sm:w-60">
          <Image
            src={video.thumbnail ?? video.poster}
            alt=""
            fill
            sizes="(min-width: 640px) 240px, 100vw"
            className="object-cover"
          />
          <span className="absolute inset-0 grid place-items-center">
            <PlayBadge size="md" />
          </span>
        </span>
        <span className="block px-2 pb-2 sm:p-0">
          <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-black/50">
            <span className="text-[#ff4d00]">Latest episode</span> · {clock(video.duration)}
          </span>
          <span className="mt-2 block text-2xl font-semibold leading-tight tracking-[-.04em] sm:text-3xl">
            {video.title} <em className="font-serif font-normal text-[#ff4d00]">{video.accent}</em>
          </span>
          <span className="mt-2 block max-w-md text-sm leading-relaxed text-black/60">{video.hook}</span>
          <span className="sr-only">{episodeLabel(video)}</span>
        </span>
        <span className="absolute bottom-0 right-6 hidden h-44 overflow-hidden lg:block">
          <BeMascot crop="bust" className="h-46 w-auto" />
        </span>
      </Link>
    </section>
  );
}
