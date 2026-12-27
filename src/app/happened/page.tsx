import type { Metadata } from "next";
import Navbar from "@/modules/components/common/navbar";
import SiteFooter from "@/modules/components/common/site-footer";
import BreakItDemo from "@/modules/components/happened/break-it-demo";
import CopyLine from "@/modules/components/happened/copy-line";
import SetupSteps from "@/modules/components/happened/setup-steps";
import { explains, HAPPENED } from "@/data/happened";

const title = "What Just Happened - See Why Your Express App Broke";
const description =
  "A free npm package for Express. Click a button in your app and watch the request go from the page to your server and back, with the exact spot it broke and how to fix it.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "express debugging tool",
    "debug express js requests",
    "node js request visualizer",
    "express devtools",
    "why is my cookie not saved",
    "n+1 query detector node js",
  ],
  alternates: { canonical: "/happened" },
  openGraph: { type: "website", title, description, url: "/happened", siteName: "Backend Engineer" },
  twitter: { card: "summary_large_image", title, description },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "What Just Happened",
  description,
  url: "https://www.backendengineer.in/happened",
  downloadUrl: HAPPENED.npmUrl,
  applicationCategory: "DeveloperApplication",
  operatingSystem: "Node.js 20 or newer",
  license: "https://opensource.org/license/mit",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  author: { "@type": "Organization", name: "Backend Engineer", url: "https://www.backendengineer.in" },
};

const safety = [
  ["Stays on your machine", "Everything is kept in memory on your computer. Nothing is uploaded or written to disk."],
  ["Off in production", "The server half switches itself off when NODE_ENV is production, and the page half only wakes up on localhost."],
  ["Hides secrets", "Passwords and tokens are hidden by their names. A secret in an unusual field can still show, so look before you share a screenshot."],
];

export default function HappenedPage() {
  return (
    <main className="min-h-screen overflow-hidden">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Navbar />

      <section className="px-5 pb-16 pt-32 sm:px-8 lg:px-12 lg:pt-36">
        <div className="mx-auto max-w-6xl">
          <h1 className="max-w-4xl text-balance text-5xl font-semibold leading-[.94] tracking-[-.065em] sm:text-7xl">
            Click a button. See what <em className="font-serif font-normal text-[#ff4d00]">just happened.</em>
          </h1>
          <div className="mb-12 mt-7 flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <p className="max-w-xl text-lg leading-relaxed text-black/60">
              A free npm package for your Express app. It follows every click from the page, through
              your server, to the database and back. When something breaks, it shows you the spot,
              the reason and the fix.
            </p>
            <CopyLine text={HAPPENED.install} placement="hero" />
          </div>
          <BreakItDemo />
        </div>
      </section>

      <section className="border-t border-black/10 px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-4xl font-semibold tracking-[-.05em] sm:text-5xl">Two pastes and you&rsquo;re in.</h2>
          <div className="mt-10">
            <SetupSteps />
          </div>
          <p className="mt-10 max-w-2xl text-lg leading-relaxed text-black/65">
            Now use your app like you always do. A small dot sits in the corner and turns orange when
            something breaks. Click it for a quick look, or open{" "}
            <code className="rounded bg-black/8 px-1.5 py-0.5 font-mono text-[0.85em]">/__happened</code> on
            your server for the full page.
          </p>
        </div>
      </section>

      <section className="bg-black px-5 py-16 text-[#EEE9E3] sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.1fr_1fr_1fr] lg:gap-14">
          <h2 className="max-w-sm text-balance text-4xl font-semibold leading-none tracking-[-.05em] sm:text-5xl">
            What it can <em className="font-serif font-normal text-[#ff8051]">explain.</em>
          </h2>
          {(
            [
              ["In your server", explains.server],
              ["In the browser", explains.browser],
            ] as const
          ).map(([heading, items]) => (
            <div key={heading}>
              <h3 className="text-sm font-semibold text-[#ff8051]">{heading}</h3>
              <ul className="mt-4 border-t border-white/15">
                {items.map((item) => (
                  <li key={item} className="border-b border-white/10 py-3 text-base text-white/80">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-4xl font-semibold tracking-[-.05em] sm:text-5xl">Safe to leave in.</h2>
          <dl className="mt-10 grid gap-8 sm:grid-cols-3 sm:gap-10">
            {safety.map(([term, detail]) => (
              <div key={term}>
                <dt className="text-lg font-semibold tracking-tight">{term}</dt>
                <dd className="mt-2 text-base leading-relaxed text-black/60">{detail}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-14 grid gap-6 rounded-4xl bg-[#d9ff63] p-7 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="max-w-2xl">
              <h3 className="text-2xl font-semibold tracking-[-.04em]">It&rsquo;s a beta, so here is what it can&rsquo;t do yet.</h3>
              <p className="mt-3 text-base leading-relaxed text-black/70">
                It sees inside Express 4 and 5, and Postgres through pg. Next.js API routes and other
                backends are not covered yet. It also slows a server under heavy load, so turn it off
                before you measure speed. If something looks wrong or confusing,{" "}
                <a
                  href="mailto:support@backendengineer.in?subject=What%20Just%20Happened"
                  className="font-semibold text-black underline underline-offset-4"
                >
                  tell us
                </a>
                .
              </p>
            </div>
            <a
              href={HAPPENED.npmUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-fit rounded-full bg-black px-6 py-3.5 text-sm font-semibold text-[#EEE9E3] transition hover:bg-[#ff4d00]"
            >
              Full guide on npm ↗
            </a>
          </div>
        </div>
      </section>

      <SiteFooter note="What Just Happened: free, by Backend Engineer." />
    </main>
  );
}
