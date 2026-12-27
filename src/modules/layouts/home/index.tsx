import Image from "next/image";
import Link from "next/link";
import Navbar from "@/modules/components/common/navbar";
import SiteFooter from "@/modules/components/common/site-footer";
import HappenedBand from "@/modules/components/happened/happened-band";
import CurriculumMap from "@/modules/components/learn/curriculum-map";
import StartButton from "@/modules/components/learn/start-button";
import { ShelfBanner } from "@/modules/components/shelf/shelf-promo";
import LatestEpisodeStrip from "@/modules/components/watch/latest-episode-strip";
import { architectureProfiles } from "@/data/architecture-profiles";
import { buildProjects } from "@/data/build-projects";
import { firstLesson, lessonCount, livePathCount, paths, shortTitle } from "@/data/curriculum";
import { topicGroupsFlat } from "@/data/topics";

function lessonLinks(slugs: string[]) {
  return topicGroupsFlat
    .filter((topic) => slugs.includes(topic.slug))
    .map((topic) => ({ href: `/topics/${topic.slug}`, label: shortTitle(topic.title) }));
}

/** Three ways in. The same lessons, picked for what brought you here. */
const doors = [
  {
    who: "I'm new to backend",
    promise: "Start with what a server actually is.",
    links: lessonLinks(["what-is-a-server", "client-server-model", "url-to-response"]),
    cta: { href: "/topics", label: "All the fundamentals" },
  },
  {
    who: "I learn by building",
    promise: "Make something real, and meet its problems yourself.",
    links: buildProjects.slice(0, 3).map((project) => ({ href: `/build/${project.slug}`, label: project.title })),
    cta: { href: "/build", label: "All projects" },
  },
  {
    who: "I already ship code",
    promise: "Go straight to what breaks in production.",
    links: lessonLinks(["database-indexing", "connection-pooling", "cache-invalidation"]),
    cta: { href: "/topics#data-storage", label: "All databases & caching" },
  },
];

const faqs = [
  {
    question: "Is it really free?",
    answer: "Yes, all of it. There is no paywall, and you don't sign up to read anything.",
  },
  {
    question: "Do I need backend experience to start?",
    answer:
      "No. The first path starts with what a server is and how a click becomes a response. If you can write a little code, you're ready.",
  },
  {
    question: "How much is ready to read?",
    answer: `All of it. There are ${lessonCount} lessons across ${livePathCount} paths, from what a server is to designing a payment system. New ones get added over time.`,
  },
  {
    question: "Is there anything hands-on?",
    answer: `Yes. There are ${buildProjects.length} projects you build yourself, step by step, and an npm package that explains your own app's bugs to you.`,
  },
  {
    question: "Who makes this?",
    answer:
      "One backend engineer, Sparsh Sharma. The site explains the parts most tutorials skip, starting from the beginning.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
};

const heading = "text-balance text-4xl font-semibold leading-none tracking-[-.05em] sm:text-5xl";
const textLink = "font-semibold underline decoration-black/25 underline-offset-[6px] transition hover:decoration-black";

export default function Home() {
  return (
    <main className="overflow-hidden">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navbar />

      <section className="px-5 pb-14 pt-36 sm:px-8 sm:pb-16 sm:pt-44 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <h1 className="max-w-5xl text-balance text-[clamp(3.5rem,11vw,8.5rem)] font-semibold leading-[.88] tracking-[-.07em]">
            Make the invisible <em className="font-serif font-normal text-[#ff4d00]">click.</em>
          </h1>
          <div className="mt-9 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <p className="max-w-xl text-lg leading-relaxed text-black/65 sm:text-xl">
              Backend engineering, explained visually and in plain English. From what a server is to
              how the big systems stay up.
            </p>
            <div className="flex flex-wrap items-center gap-x-7 gap-y-4 text-sm">
              <StartButton
                first={{ slug: firstLesson.slug, title: firstLesson.short }}
                className="rounded-full bg-black px-7 py-4 font-semibold text-[#EEE9E3] transition hover:bg-[#ff4d00] hover:text-black"
              />
              <Link href="/topics" className={textLink}>
                See all lessons
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="px-3 sm:px-4" aria-label="Every lesson on one map">
        <div className="mx-auto max-w-[84rem] rounded-4xl bg-black px-6 py-10 text-[#EEE9E3] sm:px-10 lg:px-14 lg:py-14">
          <h2 className="mb-8 text-2xl font-semibold tracking-[-.04em] sm:text-3xl">
            The whole backend, on one map
          </h2>
          <CurriculumMap paths={paths} />
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <h2 className={heading}>
            What brings you <em className="font-serif font-normal text-[#ff4d00]">here?</em>
          </h2>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {doors.map((door, index) => (
              <div
                key={door.who}
                className={`flex flex-col rounded-4xl p-7 ${index === 0 ? "bg-[#d9ff63]" : "border border-black/15 bg-white/50"}`}
              >
                <h3 className="text-2xl font-semibold leading-tight tracking-[-.04em]">{door.who}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-black/65">{door.promise}</p>
                <ul className="mb-7 mt-6 border-t border-black/15">
                  {door.links.map((link) => (
                    <li key={link.href} className="border-b border-black/15">
                      <Link href={link.href} className="group flex items-center justify-between gap-4 py-3.5 text-[15px] font-semibold leading-snug">
                        <span className="group-hover:underline group-hover:underline-offset-4">{link.label}</span>
                        <span aria-hidden="true" className="transition group-hover:translate-x-1">→</span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link href={door.cta.href} className={`mt-auto w-fit text-sm ${textLink}`}>
                  {door.cta.label}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <LatestEpisodeStrip />
      <HappenedBand />
      <ShelfBanner placement="home" />

      <section className="px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
            <h2 className={heading}>
              How the <em className="font-serif font-normal text-[#ff4d00]">big ones</em> do it
            </h2>
            <Link href="/architecture" className={`text-sm ${textLink}`}>
              All case studies
            </Link>
          </div>
          <ul className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3">
            {architectureProfiles.slice(0, 6).map((profile) => (
              <li key={profile.slug}>
                <Link
                  href={`/architecture/${profile.slug}`}
                  aria-label={`How ${profile.company} scaled its backend`}
                  className="grid h-28 place-items-center rounded-3xl border border-black/15 bg-white/60 px-6 transition hover:bg-white sm:h-36"
                >
                  <Image src={profile.logo} alt="" width={140} height={36} className="h-9 w-auto max-w-full object-contain" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-5 pb-24 pt-8 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_1.5fr]">
          <h2 className={heading}>Good questions</h2>
          <div className="border-t border-black/15">
            {faqs.map(({ question, answer }) => (
              <details key={question} className="group border-b border-black/15">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold tracking-tight [&::-webkit-details-marker]:hidden">
                  {question}
                  <span aria-hidden="true" className="text-2xl font-normal leading-none transition group-open:rotate-45">+</span>
                </summary>
                <p className="max-w-xl pb-6 leading-relaxed text-black/65">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter note="Free to read, no sign-up.">
        <div className="flex flex-wrap items-center gap-4">
          <a
            href="https://www.producthunt.com/products/backend-engineer?embed=true&utm_source=badge-featured&utm_medium=badge&utm_campaign=badge-backend-engineer"
            target="_blank"
            rel="noopener noreferrer"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=1227185&theme=light&t=1787249936641"
              alt="Backend Engineer on Product Hunt"
              width={150}
              height={32}
              loading="lazy"
              className="h-8 w-auto"
            />
          </a>
          <a href="https://launchbuff.com/products/backend-engineer-kwcqfv" target="_blank" rel="noopener noreferrer">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://launchbuff.com/badge-featured-light.svg"
              alt="Featured on LaunchBuff"
              width={256}
              height={80}
              loading="lazy"
              className="h-8 w-auto"
            />
          </a>
        </div>
      </SiteFooter>
    </main>
  );
}
