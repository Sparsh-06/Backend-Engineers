import Link from "next/link";
import { clock, fullTitle, isLive, type Video } from "@/data/videos";
import BeMascot from "./be-mascot";
import PlayBadge from "./play-badge";
import PreviewMedia from "./preview-media";

/** Tall card for the series rows on /watch. Unreleased videos aren't links. */
export default function VideoCard({ video }: { video: Video }) {
  const live = isLive(video);

  const body = (
    <>
      <div className="relative aspect-9/14 overflow-hidden rounded-3xl border border-black/15 bg-[#e6dfd6]">
        {video.poster ? (
          <PreviewMedia
            poster={video.poster}
            preview={video.preview}
            sizes="(min-width: 1024px) 270px, (min-width: 640px) 33vw, 72vw"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col justify-between overflow-hidden bg-black p-6 text-[#EEE9E3]">
            <p className="text-3xl font-semibold leading-[1.02] tracking-[-.05em]">
              {video.title} <em className="font-serif font-normal text-[#ff8051]">{video.accent}</em>
            </p>
            <BeMascot crop="bust" className="be-on-dark -mb-6 w-[88%] self-center" />
          </div>
        )}
        {live && (
          <span className="absolute bottom-3 left-3 rounded-full bg-black px-2.5 py-1 font-mono text-[10px] font-semibold text-white">
            {clock(video.duration)}
          </span>
        )}
        {live && (
          <span className="absolute bottom-3 right-3">
            <PlayBadge size="sm" />
          </span>
        )}
      </div>
      <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-black/45">
        {video.episode ? `Ep. ${String(video.episode).padStart(2, "0")}` : "Short"}
        {!live && (
          <span className="ml-2 rounded-full bg-[#d9ff63] px-2 py-1 text-[10px] font-semibold text-black">
            Coming soon
          </span>
        )}
      </p>
      <h3
        className={`mt-1.5 text-lg font-semibold leading-snug tracking-tight ${
          live ? "group-hover:underline" : "text-black/70"
        }`}
      >
        {fullTitle(video)}
      </h3>
      <p className="mt-1.5 text-sm leading-relaxed text-black/55">{video.hook}</p>
    </>
  );

  return live ? (
    <Link href={`/watch/${video.slug}`} data-preview-card className="group block">
      {body}
    </Link>
  ) : (
    <div data-preview-card>{body}</div>
  );
}
