"use client";

import Image from "next/image";
import { useState } from "react";
import { trackEvent } from "@/modules/components/common/analytics-beacon";
import { clock, fullTitle, type LiveVideo } from "@/data/videos";
import PlayBadge from "./play-badge";
import YouTubeFrame from "./youtube-frame";

type Cut = "full" | "short";

/** The big player on an episode page, with clickable chapters beside it. */
export default function EpisodePlayer({ video }: { video: LiveVideo }) {
  const [cut, setCut] = useState<Cut>("full");
  // null = still showing the thumbnail. `nonce` remounts the player when the
  // same chapter is clicked twice.
  const [playing, setPlaying] = useState<{ start: number; nonce: number } | null>(null);

  const chapters = video.chapters ?? [];
  const vertical = video.format === "vertical" || cut === "short";
  const id = cut === "short" && video.short ? video.short.youtube.id : video.youtube.id;
  const still = vertical ? video.poster : (video.thumbnail ?? video.poster);

  function play(start: number) {
    trackEvent("video_play", { slug: video.slug, cut, start, placement: "episode" });
    setPlaying((current) => ({ start, nonce: (current?.nonce ?? 0) + 1 }));
  }

  function switchTo(next: Cut) {
    setCut(next);
    setPlaying(null);
  }

  return (
    <div className={chapters.length > 0 ? "grid gap-6 lg:grid-cols-[1fr_300px] lg:gap-8" : ""}>
      <div className="min-w-0">
        <div
          className={`relative mx-auto overflow-hidden rounded-3xl border border-black/15 bg-black shadow-2xl shadow-black/15 ${
            vertical ? "aspect-9/16 w-full max-w-90" : "aspect-video w-full"
          }`}
        >
          {playing ? (
            <YouTubeFrame
              key={`${id}-${playing.nonce}`}
              id={id}
              title={fullTitle(video)}
              start={playing.start}
            />
          ) : (
            <button
              type="button"
              onClick={() => play(0)}
              aria-label={`Play ${fullTitle(video)}`}
              className="group absolute inset-0 h-full w-full cursor-pointer bg-[#eee9e3]"
            >
              <Image
                src={still}
                alt=""
                fill
                priority
                sizes={vertical ? "360px" : "(min-width: 1024px) 820px, 100vw"}
                className="object-cover transition duration-500 group-hover:scale-[1.02]"
              />
              <span className="absolute inset-0 grid place-items-center">
                <PlayBadge size="lg" />
              </span>
            </button>
          )}
        </div>

        {video.short && (
          <div className="mt-5 flex justify-center">
            <div
              role="group"
              aria-label="Choose a version"
              className="flex rounded-full border border-black/15 bg-white/50 p-1 text-xs font-semibold"
            >
              {(
                [
                  ["full", `Full episode · ${clock(video.duration)}`],
                  ["short", `In a hurry · ${clock(video.short.duration)}`],
                ] as const
              ).map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={cut === value}
                  onClick={() => switchTo(value)}
                  className={`cursor-pointer rounded-none px-4 py-2 transition ${
                    cut === value ? "bg-black text-[#EEE9E3]" : "text-black/60 hover:text-black"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {chapters.length > 0 && (
        <div className={cut === "short" ? "opacity-40" : ""}>
          <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-black/45">Jump to</h2>
          <ol className="mt-3 border-t border-black/15">
            {chapters.map((chapter) => {
              const active = cut === "full" && playing?.start === chapter.start;
              return (
                <li key={chapter.start} className="border-b border-black/10">
                  <button
                    type="button"
                    disabled={cut === "short"}
                    onClick={() => play(chapter.start)}
                    className={`flex w-full gap-4 py-2.5 text-left text-sm leading-snug transition enabled:cursor-pointer enabled:hover:text-[#ff4d00] ${
                      active ? "font-semibold text-[#ff4d00]" : "text-black/70"
                    }`}
                  >
                    <span className="w-9 shrink-0 font-mono text-xs leading-5 text-black/40">
                      {clock(chapter.start)}
                    </span>
                    {chapter.title}
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      )}
    </div>
  );
}
