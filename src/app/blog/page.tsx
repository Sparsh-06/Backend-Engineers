import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/modules/components/common/navbar";
import PageIntro from "@/modules/components/common/page-intro";
import SiteFooter from "@/modules/components/common/site-footer";
import { fieldNotes } from "@/data/field-notes";

const siteName = "Backend Engineer";
const description =
  "Short, curated takes on real engineering blog posts, postmortems, and incidents worth understanding - reactions, not summaries.";

export const metadata: Metadata = {
  title: "Field Notes",
  description,
  keywords: [
    "backend engineering field notes",
    "engineering postmortem analysis",
    "system design blog reactions",
    "backend engineering commentary",
    "engineering incident writeups",
    "backend engineering blog",
    "postmortem breakdown",
    "system design case studies",
  ],
  alternates: { canonical: "/blog" },
  authors: [{ name: "Sparsh Sharma" }],
  creator: "Sparsh Sharma",
  publisher: "Backend Engineer",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    title: "Field Notes",
    description:
      "Short, curated takes on real engineering blog posts, postmortems, and incidents worth understanding.",
    url: "/blog",
    siteName: "Backend Engineer",
  },
  twitter: {
    card: "summary_large_image",
    title: "Field Notes",
    description: "Short, curated takes on real engineering blog posts, postmortems, and incidents.",
  },
};

// Only emitted once real notes exist - structured data claiming a Blog with
// items when the page is honestly empty would be inaccurate markup.
const fieldNotesSchema =
  fieldNotes.length > 0
    ? {
        "@context": "https://schema.org",
        "@type": "Blog",
        name: "Field Notes",
        description,
        url: "https://www.backendengineer.in/blog",
        publisher: { "@type": "Organization", name: siteName },
        blogPost: fieldNotes.map((note) => ({
          "@type": "BlogPosting",
          headline: note.title,
          url: note.sourceUrl,
          datePublished: note.date,
        })),
      }
    : null;

export default function BlogPage() {
  return (
    <main className="min-h-screen overflow-hidden">
      {fieldNotesSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(fieldNotesSchema) }}
        />
      )}
      <Navbar />
      <section className="px-5 pb-16 pt-36 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-4xl">
          <PageIntro title="Reactions," accent="not summaries.">
            Short takes on engineering posts, postmortems and incidents: what they teach, not just what happened.
          </PageIntro>
        </div>
      </section>

      <section className="border-t border-black/10 px-5 py-16 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-4xl">
          {fieldNotes.length === 0 ? (
            <div className="rounded-[1.75rem] border border-dashed border-black/20 bg-white/30 p-10 text-center sm:p-16">
              <h2 className="mt-4 text-2xl font-semibold tracking-tight text-black sm:text-3xl">
                The first note is still being written.
              </h2>
              <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-black/60">
                Until then, there are plenty of lessons to read.
              </p>
              <Link
                href="/topics"
                className="mt-8 inline-block rounded-full bg-black px-6 py-3 text-sm font-semibold text-[#EEE9E3] transition hover:bg-[#ff4d00]"
              >
                Browse topics instead →
              </Link>
            </div>
          ) : (
            <div className="grid gap-6">
              {fieldNotes.map((note) => (
                <a
                  key={note.slug}
                  href={note.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-[1.75rem] border border-black/15 bg-white/35 p-7 transition hover:-translate-y-1 hover:bg-white sm:p-9"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-black/45">
                    {note.date} · reacting to &ldquo;{note.sourceTitle}&rdquo;
                  </p>
                  <h2 className="mt-4 text-2xl font-semibold leading-tight tracking-tight">
                    {note.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-black/60">
                    {note.takeaway}
                  </p>
                  <div className="mt-6 flex items-center justify-between border-t border-black/10 pt-4 text-xs font-semibold">
                    <span>Read the source</span>
                    <span className="transition-transform group-hover:translate-x-1">↗</span>
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      </section>

      <SiteFooter note="Free to read, no sign-up." />
    </main>
  );
}
