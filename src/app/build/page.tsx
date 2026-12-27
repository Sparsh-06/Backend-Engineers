import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/modules/components/common/navbar";
import PageIntro from "@/modules/components/common/page-intro";
import SiteFooter from "@/modules/components/common/site-footer";
import { buildProjects } from "@/data/build-projects";

export const metadata: Metadata = {
  title: "Build It - Backend Projects You Actually Build",
  description:
    "Backend projects you build step by step - a web server, your own Redis, a job queue, a payment API and more. Every file, every command, and what you should see.",
  keywords: [
    "backend projects to build",
    "backend engineering practice projects",
    "how to build a rate limiter",
    "how to build a url shortener",
    "how to build a chat server",
    "system design practice projects",
    "learn backend by building",
    "backend project ideas",
    "node js practice projects",
    "backend engineering tutorials",
  ],
  alternates: { canonical: "/build" },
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
    title: "Build It - Backend Projects You Actually Build",
    description:
      "Guided, from-scratch backend projects with real code and real trade-offs - not just theory.",
    url: "/build",
    siteName: "Backend Engineer",
  },
  twitter: {
    card: "summary_large_image",
    title: "Build It - Backend Projects You Actually Build",
    description: "Guided, from-scratch backend projects with real code and real trade-offs.",
  },
};

const buildHubSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Build It - Backend Projects You Actually Build",
  description:
    "Guided, from-scratch backend projects with real code and real trade-offs, not just theory.",
  url: "https://www.backendengineer.in/build",
  isPartOf: {
    "@type": "WebSite",
    name: "Backend Engineer",
    url: "https://www.backendengineer.in",
  },
  mainEntity: {
    "@type": "ItemList",
    itemListElement: buildProjects.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: project.title,
      url: `https://www.backendengineer.in/build/${project.slug}`,
    })),
  },
};

export default function BuildPage() {
  return (
    <main className="min-h-screen overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildHubSchema) }}
      />
      <Navbar />
      <section className="px-5 pb-16 pt-36 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <PageIntro title="Stop reading." accent="Build the thing.">
            {buildProjects.length} real systems, built step by step. You get every file, every command, and what you should see after each one.
          </PageIntro>
        </div>
      </section>

      <section className="px-5 pb-24 sm:px-8 lg:px-12">
        <ul className="mx-auto grid max-w-6xl gap-4 md:grid-cols-2 lg:grid-cols-3">
          {buildProjects.map((project) => (
            <li key={project.slug}>
              <Link
                href={`/build/${project.slug}`}
                className="group flex h-full flex-col rounded-4xl border border-black/15 bg-white/50 p-7 transition hover:bg-white"
              >
                <p className="text-sm text-black/55">
                  {project.difficulty}, {project.timeEstimate}
                </p>
                <h2 className="mt-4 text-2xl font-semibold leading-[1.1] tracking-[-.04em]">{project.title}</h2>
                <p className="mt-3 text-[15px] leading-relaxed text-black/65">{project.description}</p>
                <p className="mt-4 text-sm text-black/55">{project.stack.join(", ")}</p>
                <span className="mt-auto pt-7 text-sm font-semibold">
                  Start building{" "}
                  <span aria-hidden="true" className="inline-block transition group-hover:translate-x-1">→</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <SiteFooter note="Free to read, no sign-up." />
    </main>
  );
}
