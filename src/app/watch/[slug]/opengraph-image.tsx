import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { clock, episodeLabel, getLiveVideo, liveVideos } from "@/data/videos";

export const alt = "Backend Engineer - Watch";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

type Params = { slug: string };

export function generateStaticParams() {
  return liveVideos.map((video) => ({ slug: video.slug }));
}

export default async function Image({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const video = getLiveVideo(slug);

  let posterSrc: string | null = null;
  if (video) {
    // The literal "public" prefix keeps Next's file tracer scoped to that folder.
    const data = await readFile(join(process.cwd(), "public", video.poster), "base64");
    posterSrc = `data:image/jpeg;base64,${data}`;
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          backgroundColor: "#EEE9E3",
          padding: "56px 64px",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", flex: 1, height: "100%", paddingRight: 48 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 22, fontWeight: 700 }}>
            <span>Backend</span>
            <span style={{ display: "flex", width: 8, height: 8, borderRadius: "50%", backgroundColor: "#ff4d00" }} />
            <span>Engineer</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", flex: 1, justifyContent: "center" }}>
            <span style={{ display: "flex", fontSize: 82, fontWeight: 700, letterSpacing: -4, lineHeight: 1 }}>
              {video?.title ?? "Watch"}
            </span>
            <span
              style={{ display: "flex", fontSize: 82, fontWeight: 700, letterSpacing: -4, lineHeight: 1.05, color: "#ff4d00" }}
            >
              {video?.accent ?? ""}
            </span>
            <span style={{ display: "flex", marginTop: 26, fontSize: 28, lineHeight: 1.35, color: "rgba(0,0,0,0.62)" }}>
              {video?.hook ?? ""}
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 22, color: "rgba(0,0,0,0.6)" }}>
            <span
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 56,
                height: 56,
                borderRadius: "50%",
                backgroundColor: "#ff4d00",
              }}
            >
              <svg width="22" height="22" viewBox="0 0 16 16">
                <path d="M4 1.5v13l11-6.5z" fill="#fff" />
              </svg>
            </span>
            <span style={{ display: "flex" }}>
              {video ? `${episodeLabel(video)} · ${clock(video.duration)}` : "backendengineer.in"}
            </span>
          </div>
        </div>
        {posterSrc && (
          <img
            src={posterSrc}
            width={320}
            height={498}
            alt=""
            style={{ borderRadius: 24, border: "2px solid rgba(0,0,0,0.15)", transform: "rotate(3deg)" }}
          />
        )}
      </div>
    ),
    { ...size },
  );
}
