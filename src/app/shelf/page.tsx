import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/modules/components/common/navbar";
import SiteFooter, { INSTAGRAM_URL, REPO_URL } from "@/modules/components/common/site-footer";
import ShelfCover from "@/modules/components/shelf/shelf-cover";
import ShelfActions from "@/modules/components/shelf/shelf-actions";
import { catalogNumber, downloadName, shelf } from "@/data/shelf";

const title = "The Shelf - Backend Engineering Handbooks and Cheat Sheets (PDF)";
const description =
  "Backend engineering references worth keeping: an illustrated handbook, cheat sheets and roadmaps you can download, print and keep open next to your editor. No sign-up.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "backend engineering pdf",
    "backend engineering handbook",
    "backend developer handbook pdf",
    "system design pdf",
    "backend cheat sheet pdf",
    "backend roadmap pdf",
  ],
  alternates: { canonical: "/shelf" },
  openGraph: { type: "website", title, description, url: "/shelf", siteName: "Backend Engineer" },
  twitter: { card: "summary_large_image", title, description },
};

const listSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "The Shelf",
  description,
  url: "https://www.backendengineer.in/shelf",
  mainEntity: {
    "@type": "ItemList",
    itemListElement: shelf
      .filter((item) => item.status === "available")
      .map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.title,
        url: `https://www.backendengineer.in/shelf/${item.slug}`,
      })),
  },
};

export default function ShelfPage() {
  const nextNumber = catalogNumber({ number: Math.max(0, ...shelf.map((item) => item.number)) + 1 });

  return (
    <main className="min-h-screen overflow-hidden">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(listSchema) }} />
      <Navbar />

      <section className="px-5 pb-14 pt-36 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ff4d00]">The Shelf</p>
          <h1 className="mt-5 max-w-4xl text-balance text-5xl font-semibold leading-[.94] tracking-[-.065em] sm:text-7xl">
            References worth <em className="font-serif font-normal text-[#ff4d00]">keeping.</em>
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-black/60">
            The lessons teach one idea at a time. The Shelf is what you keep around after that:
            handbooks to read end to end, cheat sheets to print, and roadmaps to pin above your
            desk. Each one is numbered, versioned and fixed in the open when someone spots a
            mistake.
          </p>
        </div>
      </section>

      <section className="border-t border-black/10 px-5 py-12 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-6xl gap-6">
          {shelf.map((item) =>
            item.status === "available" && item.file && item.cover ? (
              <article
                key={item.slug}
                className="grid items-center gap-10 rounded-4xl border border-black/15 bg-white/40 p-7 sm:p-10 md:grid-cols-[220px_1fr] lg:gap-14"
              >
                <Link
                  href={`/shelf/${item.slug}`}
                  className="mx-auto block w-44 transition hover:-translate-y-1 md:w-full"
                  tabIndex={-1}
                >
                  <ShelfCover src={item.cover} title={item.title} sizes="220px" priority />
                </Link>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-black/45">
                    <span className="text-[#ff4d00]">{catalogNumber(item)}</span> · {item.kind} · v
                    {item.version} · {item.pages} pages
                  </p>
                  <h2 className="mt-3 text-3xl font-semibold leading-[1.05] tracking-[-.045em] sm:text-4xl">
                    <Link href={`/shelf/${item.slug}`} className="hover:underline">
                      {item.title}
                    </Link>
                  </h2>
                  <p className="mt-3 max-w-xl text-base leading-relaxed text-black/65">{item.tagline}</p>
                  <p className="mt-2 text-sm text-black/45">{item.uses.join(" · ")}</p>
                  <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
                    <ShelfActions
                      slug={item.slug}
                      file={item.file}
                      downloadName={downloadName(item)}
                      fileSize={item.fileSize}
                      placement="shelf-index"
                      compact
                    />
                    <Link
                      href={`/shelf/${item.slug}`}
                      className="text-sm font-semibold underline decoration-black/25 underline-offset-4 hover:decoration-black"
                    >
                      See what&rsquo;s inside →
                    </Link>
                  </div>
                </div>
              </article>
            ) : (
              <article key={item.slug} className="rounded-4xl border border-dashed border-black/20 p-7 sm:p-10">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-black/40">
                  {catalogNumber(item)} · {item.kind} · in the works
                </p>
                <h2 className="mt-3 text-2xl font-semibold tracking-[-.04em] text-black/60">{item.title}</h2>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-black/50">{item.tagline}</p>
              </article>
            ),
          )}

          <div className="flex flex-col gap-4 rounded-4xl border border-dashed border-black/20 p-7 sm:flex-row sm:items-center sm:justify-between sm:p-10">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-black/40">{nextNumber}</p>
              <p className="mt-2 text-lg font-semibold tracking-tight">The next one is being written.</p>
              <p className="mt-1 text-sm text-black/55">
                Follow along on Instagram or watch the repo to hear when it lands.
              </p>
            </div>
            <div className="flex gap-3">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-black/20 px-4 py-2 text-xs font-semibold text-black/70 transition hover:border-black hover:text-black"
              >
                Instagram ↗
              </a>
              <a
                href={REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-black/20 px-4 py-2 text-xs font-semibold text-black/70 transition hover:border-black hover:text-black"
              >
                GitHub ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter note="The Shelf: references worth keeping, from Backend Engineer." />
    </main>
  );
}
