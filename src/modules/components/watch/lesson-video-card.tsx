"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { trackEvent } from "@/modules/components/common/analytics-beacon";
import { clock, fullTitle, spokenLength, type LiveVideo } from "@/data/videos";
import PlayBadge from "./play-badge";
import YouTubeFrame from "./youtube-frame";

type Props = {
  video: LiveVideo;
  /** Which kind of page it sits on, for analytics. */
  placement: string;
  className?: string;
};

/**
 * "Watch it in 6 minutes" card near the top of a lesson. Compact until you
 * press play, then the player opens in place so you never lose the lesson.
 */
export default function LessonVideoCard({ video, placement, className = "mt-8" }: Props) {
  const [playing, setPlaying] = useState(false);
  const vertical = video.format === "vertical";

  function play() {
    trackEvent("video_play", { slug: video.slug, cut: "full", start: 0, placement });
    setPlaying(true);
  }

  if (playing) {
    return (
      <div className={className}>
        <div
          className={`relative mx-auto overflow-hidden rounded-2xl border border-black/15 bg-black ${
            vertical ? "aspect-9/16 w-full max-w-80" : "aspect-video w-full"
          }`}
        >
          <YouTubeFrame id={video.youtube.id} title={fullTitle(video)} />
        </div>
        <p className="mt-3 text-center text-xs text-black/50">
          <Link href={`/watch/${video.slug}`} className="underline underline-offset-4 hover:text-black">
            Open the episode page
          </Link>
        </p>
      </div>
    );
  }

  return (
    <aside
      className={`group relative flex items-center gap-5 rounded-2xl border border-black/12 bg-[#f7f3ee] p-4 transition hover:border-black/30 sm:gap-6 ${className}`}
    >
      <div
        className={`relative shrink-0 overflow-hidden rounded-xl border border-black/10 ${
          vertical ? "aspect-9/14 w-24" : "aspect-video w-32 sm:w-56"
        }`}
      >
        <Image
          src={vertical ? video.poster : (video.thumbnail ?? video.poster)}
          alt=""
          fill
          sizes="224px"
          className="object-cover"
        />
        <span className="absolute inset-0 grid place-items-center">
          <PlayBadge size="sm" />
        </span>
      </div>
      <div className="min-w-0">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#ff4d00]">
          Watch it in {spokenLength(video.duration)}
        </p>
        <button
          type="button"
          onClick={play}
          className="mt-1.5 cursor-pointer text-left text-base font-semibold leading-snug tracking-tight text-black after:absolute after:inset-0 after:rounded-2xl sm:text-lg"
        >
          <span className="sr-only">Play video, {clock(video.duration)}: </span>
          {fullTitle(video)}
        </button>
        <p className="mt-1 hidden text-sm leading-relaxed text-black/60 sm:block">{video.hook}</p>
      </div>
    </aside>
  );
}
