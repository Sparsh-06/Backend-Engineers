import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/modules/components/common/navbar";
import PageIntro from "@/modules/components/common/page-intro";
import SiteFooter from "@/modules/components/common/site-footer";
import { howItWorksArticles } from "@/data/how-it-works";

export const metadata: Metadata = {
  title: "Deep Dives - How Everyday Tech Actually Works",
  description:
    "How VPNs, cloud gaming, BitTorrent, and video streaming actually work - standalone explainers, same no-fluff style as the rest of this site.",
  keywords: [
    "how does a vpn work",
    "how does cloud gaming work",
    "how does bittorrent work",
    "how do search engines work",
    "how does video streaming work",
    "how does wifi work",
    "tech explainers",
    "systems engineering explained",
  ],
  alternates: { canonical: "/deep-dives" },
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
    title: "Deep Dives - How Everyday Tech Actually Works",
    description:
      "Standalone explainers for the systems behind things you use every day, explained the same way this site explains backend engineering.",
    url: "/deep-dives",
    siteName: "Backend Engineer",
  },
  twitter: {
    card: "summary_large_image",
    title: "Deep Dives - How Everyday Tech Actually Works",
    description: "Standalone explainers for the systems behind things you use every day.",
  },
};

function groupByCategory(articles: typeof howItWorksArticles) {
  const groups = new Map<string, typeof howItWorksArticles>();
  for (const article of articles) {
    if (!groups.has(article.category)) groups.set(article.category, []);
    groups.get(article.category)!.push(article);
  }
  return [...groups.entries()];
}

export default function DeepDivesPage() {
  const groups = groupByCategory(howItWorksArticles);

  return (
    <main className="overflow-hidden">
      <Navbar />
      <section className="px-5 pb-16 pt-36 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <PageIntro title="How everyday tech" accent="actually works.">
            The systems behind things you already use, taken apart one at a time.
          </PageIntro>

          <div className="mt-16 grid gap-14">
            {groups.map(([category, articles]) => (
              <div key={category}>
                <h2 className="text-2xl font-semibold tracking-[-.04em]">{category}</h2>
                <ul className="mt-4 border-t border-black/15">
                  {articles.map((article) => (
                    <li key={article.slug} className="border-b border-black/15">
                      <Link
                        href={`/deep-dives/${article.slug}`}
                        className="group grid items-baseline gap-x-12 gap-y-1.5 py-5 md:grid-cols-[1fr_1.3fr_auto]"
                      >
                        <h3 className="text-lg font-semibold leading-snug tracking-tight group-hover:underline group-hover:underline-offset-4">
                          {article.title}
                        </h3>
                        <p className="text-[15px] leading-relaxed text-black/60">{article.description}</p>
                        <span aria-hidden="true" className="hidden transition group-hover:translate-x-1 md:block">
                          →
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
      <SiteFooter note="Free to read, no sign-up." />
    </main>
  );
}
