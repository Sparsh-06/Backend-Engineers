import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/modules/components/common/navbar";
import PageIntro from "@/modules/components/common/page-intro";
import SiteFooter from "@/modules/components/common/site-footer";
import { architectureProfiles } from "@/data/architecture-profiles";

export const metadata: Metadata = {
  title: "How They Scaled It - Real Tech Stacks Explained",
  description:
    "Pick a company to see how it actually architected its systems to scale - real tech stacks, microservices, and the specific engineering decisions behind them, based on their own public engineering writing.",
  keywords: [
    "how big tech companies scale",
    "real world system architecture",
    "big tech system design",
    "netflix tech stack",
    "uber tech stack",
    "discord tech stack",
    "stripe tech stack",
    "airbnb tech stack",
    "spotify tech stack",
    "what tech stack do big companies use",
    "backend architecture case studies",
  ],
  alternates: { canonical: "/architecture" },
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
    title: "How They Scaled It - Real Tech Stacks Explained",
    description:
      "Pick a company to see how it actually architected its systems to scale - real tech stacks and the engineering decisions behind them.",
    url: "/architecture",
    siteName: "Backend Engineer",
  },
  twitter: {
    card: "summary_large_image",
    title: "How They Scaled It - Real Tech Stacks Explained",
    description: "Pick a company to see how it actually architected its systems to scale.",
  },
};

export default function ArchitecturePage() {
  return (
    <main className="min-h-screen overflow-hidden">
      <Navbar />
      <section className="px-5 pb-16 pt-36 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <PageIntro title="What the big ones" accent="run on.">
            The real tech and the real decisions, taken from what each company&rsquo;s own engineers have published.
          </PageIntro>
        </div>
      </section>

      <section className="px-5 pb-24 sm:px-8 lg:px-12">
        <ul className="mx-auto grid max-w-6xl gap-4 md:grid-cols-2">
          {architectureProfiles.map((profile) => (
            <li key={profile.slug}>
              <Link
                href={`/architecture/${profile.slug}`}
                className="group flex h-full flex-col rounded-4xl border border-black/15 bg-white/50 p-7 transition hover:bg-white sm:p-9"
              >
                <Image src={profile.logo} alt="" width={120} height={32} style={{ width: "auto" }} className="h-8 max-w-32 self-start object-contain object-left" />
                <h2 className="mt-8 text-3xl font-semibold leading-none tracking-[-.045em]">{profile.company}</h2>
                <p className="mt-3 max-w-md leading-relaxed text-black/65">{profile.tagline}</p>
                <span className="mt-auto pt-7 text-sm font-semibold">
                  See how it works{" "}
                  <span aria-hidden="true" className="inline-block transition group-hover:translate-x-1">→</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <SiteFooter
        note={
          <>
            Summarized from public engineering blogs and talks. Not
            affiliated with the companies profiled.
          </>
        }
      />
    </main>
  );
}
