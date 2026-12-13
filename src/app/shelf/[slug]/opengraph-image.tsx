import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { availableShelf, catalogNumber, getShelfItem } from "@/data/shelf";

export const alt = "Backend Engineer - The Shelf";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

type Params = { slug: string };

export function generateStaticParams() {
  return availableShelf.map((item) => ({ slug: item.slug }));
}

export default async function Image({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const item = getShelfItem(slug);

  const title = item?.title ?? "The Shelf";
  const stats = (item?.stats ?? []).slice(0, 3);

  let coverSrc: string | null = null;
  if (item?.ogCover) {
    // ogCover is a public path like /shelf/x/cover-og.png; the literal
    // "public" prefix keeps Next's file tracer scoped to that folder.
    const data = await readFile(join(process.cwd(), "public", item.ogCover), "base64");
    coverSrc = `data:image/png;base64,${data}`;
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          backgroundColor: "#EEE9E3",
          position: "relative",
          padding: "56px 64px",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -150,
            right: 180,
            width: 520,
            height: 520,
            borderRadius: "50%",
            backgroundColor: "rgba(255, 77, 0, 0.14)",
            display: "flex",
          }}
        />

        <div style={{ display: "flex", flexDirection: "column", flex: 1, paddingRight: 40 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 20, fontWeight: 700, color: "#000" }}>Backend</span>
            <span
              style={{ display: "flex", width: 7, height: 7, borderRadius: "50%", backgroundColor: "#ff4d00" }}
            />
            <span style={{ fontSize: 20, fontWeight: 700, color: "#000" }}>Engineer</span>
          </div>

          <div
            style={{
              display: "flex",
              marginTop: 44,
              fontSize: 15,
              fontWeight: 700,
              letterSpacing: 1.5,
              textTransform: "uppercase",
              color: "#ff4d00",
            }}
          >
            {item ? `The Shelf · ${catalogNumber(item)} · ${item.kind}` : "The Shelf"}
          </div>

          <div style={{ display: "flex", flexDirection: "column", flex: 1, justifyContent: "center" }}>
            <span
              style={{
                display: "flex",
                fontSize: 64,
                fontWeight: 700,
                letterSpacing: -2.5,
                lineHeight: 1.02,
                color: "#000",
              }}
            >
              {title}
            </span>
            <span style={{ display: "flex", marginTop: 18, fontSize: 26, color: "rgba(0,0,0,0.6)" }}>
              {item?.tagline ?? "References worth keeping."}
            </span>
          </div>

          <div
            style={{ display: "flex", borderTop: "1px solid rgba(0,0,0,0.15)", paddingTop: 24, gap: 36 }}
          >
            {stats.map((stat) => (
              <span key={stat.label} style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
                <span style={{ display: "flex", fontSize: 30, fontWeight: 700, color: "#000" }}>{stat.value}</span>
                <span
                  style={{
                    display: "flex",
                    fontSize: 14,
                    fontWeight: 700,
                    letterSpacing: 1,
                    textTransform: "uppercase",
                    color: "rgba(0,0,0,0.45)",
                  }}
                >
                  {stat.label}
                </span>
              </span>
            ))}
            <span
              style={{
                display: "flex",
                marginLeft: "auto",
                alignSelf: "center",
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: 1,
                textTransform: "uppercase",
                color: "rgba(0,0,0,0.45)",
              }}
            >
              backendengineer.in
            </span>
          </div>
        </div>

        {coverSrc && (
          <div style={{ display: "flex", alignItems: "center" }}>
            <img
              src={coverSrc}
              width={340}
              height={481}
              alt=""
              style={{
                borderRadius: 6,
                transform: "rotate(3deg)",
                boxShadow: "0 30px 60px rgba(0,0,0,0.35)",
              }}
            />
          </div>
        )}
      </div>
    ),
    { ...size },
  );
}
