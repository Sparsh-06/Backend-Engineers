import type { Metadata } from "next";
import Navbar from "@/modules/components/common/navbar";
import PageIntro from "@/modules/components/common/page-intro";
import SiteFooter from "@/modules/components/common/site-footer";
import GlossaryList from "@/modules/layouts/concepts/glossary-list";
import { glossaryTerms } from "@/data/glossary";

export const metadata: Metadata = {
  title: "Backend Engineering Glossary",
  description:
    "A plain-English glossary of backend engineering terms - idempotency, backpressure, sharding, p99 latency, and more, each with a real definition and a link to the full lesson.",
  keywords: [
    "backend engineering glossary",
    "backend terms explained",
    "what does idempotency mean",
    "what is backpressure",
    "what is p99 latency",
    "backend dictionary",
    "system design terms",
    "software engineering glossary",
  ],
  alternates: { canonical: "/concepts" },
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
    title: "Backend Engineering Glossary",
    description:
      "A plain-English glossary of backend engineering terms, each with a real definition and a link to the full lesson.",
    url: "/concepts",
    siteName: "Backend Engineer",
  },
  twitter: {
    card: "summary_large_image",
    title: "Backend Engineering Glossary",
    description:
      "A plain-English glossary of backend engineering terms, each with a real definition and a link to the full lesson.",
  },
};

const glossarySchema = {
  "@context": "https://schema.org",
  "@type": "DefinedTermSet",
  name: "Backend Engineering Glossary",
  url: "https://www.backendengineer.in/concepts",
  hasDefinedTerm: glossaryTerms.map((entry) => ({
    "@type": "DefinedTerm",
    name: entry.term,
    description: entry.definition,
    url: `https://www.backendengineer.in/concepts#${entry.slug}`,
  })),
};

export default function ConceptsPage() {
  return (
    <main className="min-h-screen overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(glossarySchema) }}
      />
      <Navbar />
      <section className="px-5 pb-16 pt-36 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <PageIntro title="Backend words," accent="in plain English.">
            {glossaryTerms.length} terms you keep hearing, explained without more jargon.
          </PageIntro>
          <GlossaryList terms={glossaryTerms} />
        </div>
      </section>
      <SiteFooter note="Free to read, no sign-up." />
    </main>
  );
}
