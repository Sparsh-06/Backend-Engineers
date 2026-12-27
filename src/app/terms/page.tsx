import type { Metadata } from "next";
import Navbar from "@/modules/components/common/navbar";
import SiteFooter, { REPO_URL } from "@/modules/components/common/site-footer";

const description =
  "How you can use Backend Engineer: the licenses for the lessons, the handbooks and the code, and what the site does and doesn't promise.";

export const metadata: Metadata = {
  title: "Terms of Service",
  description,
  alternates: { canonical: "/terms" },
  openGraph: {
    type: "website",
    title: "Terms of Service",
    description,
    url: "/terms",
    siteName: "Backend Engineer",
  },
};

const CC_URL = "https://creativecommons.org/licenses/by-nc-nd/4.0/";

export default function TermsPage() {
  return (
    <main className="min-h-screen overflow-hidden">
      <Navbar />
      <section className="px-5 pb-20 pt-36 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <h1 className="text-balance text-5xl font-semibold leading-[.98] tracking-[-.03em] sm:text-7xl">
            Terms of Service
          </h1>

          {/* Mirrors LICENSE, src/content/LICENSE and public/shelf/LICENSE.txt.
              Those files are the source of truth; update this when they change. */}
          <div className="prose-article mt-10 max-w-2xl">
            <h2>Lessons</h2>
            <p>
              The written lessons and build projects are licensed under{" "}
              <a href={CC_URL}>CC BY-NC-ND 4.0</a>. You can read them, learn from them, link to
              them, and quote short excerpts with credit and a link to the original page.
            </p>
            <p>
              Without written permission, you can&rsquo;t republish or reword them elsewhere, use
              them commercially, or use them to train a model.
            </p>

            <h2>The Shelf</h2>
            <p>
              Handbooks and cheat sheets use the same <a href={CC_URL}>CC BY-NC-ND 4.0</a> license.
              Share the unmodified PDFs freely with credit. Don&rsquo;t sell, edit or rebrand them.
            </p>

            <h2>Code</h2>
            <p>
              The code that runs this site is open source under the{" "}
              <a href={`${REPO_URL}/blob/main/LICENSE`}>MIT license</a>, and is provided as is,
              without warranty.
            </p>

            <h2>Accuracy</h2>
            <p>
              Company architecture profiles are summarized from public engineering blogs and talks.
              Backend Engineer is not affiliated with the companies profiled. Capacity, latency and
              cost figures in the System Design Canvas are illustrative, not a sizing tool.
            </p>

            <h2>Questions</h2>
            <p>
              For permissions or anything else, email{" "}
              <a href="mailto:contact@backendengineer.in">contact@backendengineer.in</a>.
            </p>
          </div>

          <div className="mt-16 border-t border-black/15 pt-8">
            <h2 className="text-sm font-semibold text-black">Featured on</h2>
            <div className="mt-4 flex flex-wrap items-center gap-4">
              <a
                href="https://www.producthunt.com/products/backend-engineer?embed=true&utm_source=badge-featured&utm_medium=badge&utm_campaign=badge-backend-engineer"
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=1227185&theme=light&t=1787249936641"
                  alt="Backend Engineer - Backend engineering, explained visually | Product Hunt"
                  width={150}
                  height={32}
                  className="h-10 w-auto"
                />
              </a>
              <a
                href="https://launchbuff.com/products/backend-engineer-kwcqfv"
                target="_blank"
                rel="noopener noreferrer"
                title="Featured on LaunchBuff"
                className="shrink-0"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://launchbuff.com/badge-featured-light.svg"
                  alt="Featured on LaunchBuff"
                  width={256}
                  height={80}
                  className="h-10 w-auto"
                />
              </a>
            </div>
          </div>
        </div>
      </section>
      <SiteFooter note="Backend engineering, cloud, and systems thinking in one place." />
    </main>
  );
}
