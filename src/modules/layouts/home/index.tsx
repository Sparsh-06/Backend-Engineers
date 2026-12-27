import Link from "next/link";
import Navbar from "@/modules/components/common/navbar";
import DesignCredit from "@/modules/components/common/design-credit";
import FooterWordmark from "@/modules/components/common/footer-wordmark";
import TurningArrow from "@/modules/components/common/turning-arrow";
import CaseStudyMap from "@/modules/components/home/case-study-map";
import FaqList from "@/modules/components/home/faq-list";
import HeroMotion from "@/modules/components/home/hero-motion";
import LearnerStack from "@/modules/components/home/learner-stack";
import ToolCards from "@/modules/components/home/tool-cards";
import TopicCards from "@/modules/components/home/topic-cards";
import { ShelfBanner } from "@/modules/components/shelf/shelf-promo";
import { SocialLinks } from "@/modules/components/common/site-footer";
import { visibleTopicGroups, topicGroupsFlat } from "@/data/topics";
import { homeCaseStudies } from "@/data/home-case-studies";

const Arrow = () => (
  <span aria-hidden="true" className="text-lg leading-none">
    ↗
  </span>
);

// Registration marks bounding the hero like an engineering drawing sheet -
// positioned on the corners of whatever container renders them, centered on
// the corner point via translate.
const CornerMark = ({ className }: { className: string }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 16 16"
    className={`absolute h-3.5 w-3.5 text-black/25 ${className}`}
  >
    <path d="M8 1V15M1 8H15" stroke="currentColor" strokeWidth="1" />
  </svg>
);

const faqs = [
  {
    question: "Is Backend Engineer actually free?",
    answer: "Yes, all of it. No paywall, no signup wall.",
    schemaAnswer:
      "Yes, all of it. No paywall, no signup wall on the lessons themselves. The newsletter is optional, not a gate.",
  },
  {
    question: "Do I need prior backend experience to start?",
    answer: "No. Phase 0 covers the fundamentals most tutorials skip.",
    schemaAnswer:
      "No. The curriculum starts at Phase 0 with the fundamentals most tutorials skip, such as what a server is and how a request becomes a response, before moving into runtimes, protocols, and distributed systems.",
  },
  {
    question: "Who is this actually for?",
    answer: "Junior-to-mid engineers, interview prep, and curious full-stack devs.",
    schemaAnswer:
      "Junior to mid-level engineers bridging the gap to system design, system design interview candidates, and frontend or full-stack developers who want a clear mental model of the backend and cloud infrastructure they depend on.",
  },
  {
    question: "How much of the curriculum is live right now?",
    answer:
      "52 lessons across five phases: fundamentals, runtimes, protocols and APIs, data structures in backend context, and data storage.",
    schemaAnswer:
      "Backend fundamentals, language runtimes, protocols and APIs, data structures in backend context, and data storage are live now, with 52 lessons across five phases. Distributed systems, cloud infrastructure, and production engineering are planned but not yet published.",
  },
  {
    question: "Is it just lessons, or is there anything hands-on?",
    answer:
      "An interactive system design canvas, three build-it-yourself projects, real company architecture case studies, and role-leveled interview questions.",
    schemaAnswer:
      "Beyond the written lessons, the site includes an interactive System Design Canvas for simulating architecture under load, three hands-on build projects (a rate limiter, a URL shortener, and a real-time chat server), architecture case studies on how Netflix, Uber, Discord, Stripe, Airbnb, and Spotify actually run their systems, and interview questions leveled by role (SDE1, SDE2, SDE3+/Senior) for each topic covered.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(({ question, schemaAnswer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: schemaAnswer },
  })),
};

export default function Home() {
  return (
    <main className="overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Navbar />
      <section className="relative overflow-hidden px-5 pb-8 pt-24 sm:px-8 lg:flex lg:min-h-[min(100svh,54rem)] lg:px-12 lg:pb-6 lg:pt-26">
        <div className="relative mx-auto w-full max-w-6xl px-5 py-6 sm:px-10 lg:grid lg:items-center lg:py-4">
          <CornerMark className="left-0 top-0 -translate-x-1/2 -translate-y-1/2" />
          <CornerMark className="right-0 top-0 translate-x-1/2 -translate-y-1/2" />
          <CornerMark className="bottom-0 left-0 -translate-x-1/2 translate-y-1/2" />
          <CornerMark className="bottom-0 right-0 translate-x-1/2 translate-y-1/2" />

          <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
            <div>
              <p className="text-sm font-semibold text-black/65">
                Backend engineering, explained visually
              </p>

              <h1 className="mt-3 text-balance text-[clamp(2.75rem,6.4vw,4.5rem)] lg:text-[clamp(2.75rem,min(5.6vw,9.5svh),4.5rem)] font-medium leading-[0.98] tracking-[-.03em] text-black">
                Make the <br className="hidden lg:block" />
                invisible{" "}
                <em className="font-normal text-[#ff4d00]">click.</em>
              </h1>

              <p className="mt-4 max-w-lg text-pretty text-lg leading-normal text-black/70">
                A backend engineer&rsquo;s library for learning backend
                engineering and system design, from what a server actually is
                to the first request to the last deployed container.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-4">
                <Link
                  href="/topics"
                  className="group inline-flex h-12 items-center gap-2 rounded-lg bg-black px-6 text-base font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
                >
                  Start exploring
                  <TurningArrow />
                </Link>
                <Link
                  href="/architecture"
                  className="text-base font-semibold text-black/80 underline decoration-black/25 underline-offset-[6px] transition-colors hover:text-black hover:decoration-black"
                >
                  See the maps
                </Link>
              </div>

              <LearnerStack className="mt-8" />
            </div>

            <HeroMotion />
          </div>
        </div>
      </section>

      <section className="px-5 py-8 text-black sm:px-8 lg:px-12 lg:py-10">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ff4d00]">
              Topics mapped
            </p>
            <h2 className="mt-5 text-balance text-3xl font-medium leading-tight tracking-[-.03em] sm:text-5xl">
              We skip the jargon. Let&rsquo;s form better technical{" "}
              <em className="font-normal text-[#ff4d00]">instincts</em> together.
            </h2>
          </div>
          <TopicCards />
        </div>
      </section>

      {/* Real company architecture case studies */}
      <section className="px-5 pb-20 pt-8 sm:px-8 lg:px-12 lg:pb-28 lg:pt-10">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ff4d00]">
              How real systems are built
            </p>
            <h2 className="mt-5 text-balance text-3xl font-medium leading-tight tracking-[-.03em] sm:text-5xl">
              Case studies from companies that{" "}
              <em className="font-normal text-[#ff4d00]">actually</em> run this stuff.
            </h2>
          </div>

          <CaseStudyMap studies={homeCaseStudies} />
        </div>
      </section>

      {/* The Shelf - handbook promo */}
      <ShelfBanner placement="home" />

      {/* More than lessons: the tools around the curriculum */}
      <section className="px-5 pb-16 pt-8 text-black sm:px-8 lg:px-12 lg:pb-20 lg:pt-10">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ff4d00]">
              More than lessons
            </p>
            <h2 className="mt-5 text-balance text-3xl font-medium leading-tight tracking-[-.03em] sm:text-5xl">
              A <em className="font-normal text-[#ff4d00]">workspace</em>, not just a reading list.
            </h2>
          </div>
          <ToolCards />
        </div>
      </section>

      {/* Why this exists */}
      <section className="bg-black px-5 py-20 text-[#EEE9E3] sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ff8051]">
              Why this exists
            </span>
            <h2 className="mt-4 text-balance text-3xl font-medium leading-tight tracking-[-.03em] sm:text-5xl">
              Built by one backend engineer, for the backend engineer he used to be.
            </h2>
          </div>
          <div className="flex flex-col gap-5 text-base leading-relaxed text-white/65 sm:text-lg">
            <p>
              Most backend resources are either academic papers or shallow
              tutorials that skip the &ldquo;why.&rdquo; This site starts from
              the parts nobody explains, like what a server actually is and why
              HTTP forgets you, and builds up to real system design, visually.
            </p>
            <p className="text-white/45">
              No paywall, on any of it. 52 lessons live across five phases:
              fundamentals, runtimes, protocols and APIs, data structures in
              backend context, and data storage. Distributed systems are being
              written next.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ff4d00]">
              FAQs
            </p>
            <h2 className="mt-5 text-3xl font-medium leading-tight tracking-[-.03em] text-black sm:text-5xl">
              Got <em className="font-normal text-[#ff4d00]">questions?</em>
            </h2>
          </div>
          <FaqList faqs={faqs.map(({ question, answer }) => ({ question, answer }))} />
        </div>
      </section>

      {/* Start here - real published lessons */}
      <section className="px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col justify-between gap-6 border-b border-black/15 pb-8 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ff4d00]">
                Start here
              </p>
              <h2 className="mt-3 text-4xl font-semibold tracking-tighter sm:text-5xl">
                Three lessons to begin with.
              </h2>
            </div>
            <Link
              href="/topics"
              className="group text-sm font-semibold underline decoration-black/25 underline-offset-4 hover:decoration-black"
            >
              See every topic{" "}
              <span className="inline-block transition-transform group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>

          <div className="grid gap-6 pt-8 md:grid-cols-3">
            {["what-is-a-server", "nodejs-event-loop", "lru-cache"].map(
              (slug, index) => {
                const topic = topicGroupsFlat.find((t) => t.slug === slug);
                if (!topic) return null;
                return (
                  <Link
                    key={slug}
                    href={`/topics/${slug}`}
                    className={`group rounded-4xl p-7 transition hover:-translate-y-1 sm:p-10 flex flex-col justify-between ${
                      index === 0
                        ? "bg-[#d9ff63]"
                        : "border border-black/15 bg-white/35"
                    }`}
                  >
                    <div>
                      <p
                        className={`text-xs font-semibold uppercase tracking-wider ${
                          index === 0 ? "text-black/60" : "text-[#ff4d00]"
                        }`}
                      >
                        {topic.phase} · {topic.groupTitle}
                      </p>
                      <h3 className="mt-8 text-2xl font-semibold leading-tight tracking-tight">
                        {topic.title}
                      </h3>
                    </div>
                    <div>
                      <p className="mt-8 text-sm leading-relaxed text-black/65">
                        {topic.description}
                      </p>
                      <div className="mt-6 flex items-center justify-between border-t border-black/10 pt-4 text-xs font-semibold">
                        <span>Read lesson</span>
                        <Arrow />
                      </div>
                    </div>
                  </Link>
                );
              },
            )}
          </div>
        </div>
      </section>

      {/* Awesome Footer */}
      <footer className="bg-black text-white/75 px-5 pb-5 pt-16 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-[1.2fr_1fr_auto_auto] xl:gap-x-14 border-b border-white/10 pb-12 mb-8">
            <div>
              <h4 className="-mt-1.5 text-2xl font-semibold tracking-tight text-white">Let&apos;s get started today</h4>
              <p className="mt-3 max-w-sm text-base leading-relaxed">
                One visual system design breakdown a month. No spam, easy to unsubscribe.
              </p>
              <form className="mt-5 flex max-w-sm flex-col sm:flex-row lg:flex-col xl:flex-row">
                <div className="relative min-w-0 flex-none sm:flex-1 lg:flex-none xl:flex-1">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-white/60"
                  >
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m3.5 7 8.5 6 8.5-6" />
                  </svg>
                  <input
                    type="email"
                    autoComplete="email"
                    aria-label="Email address"
                    placeholder="Your email"
                    className="h-12 w-full rounded-none border border-white/25 bg-white/10 pl-12 pr-4 text-base text-white placeholder-white/60 transition focus:border-[#ff8051] focus:outline-none"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="group inline-flex h-12 items-center justify-center gap-2 rounded-none bg-[#ff4d00] px-5 text-base font-semibold text-black transition-colors duration-300 ease-in-out hover:bg-[#ff8051] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Subscribe
                  <TurningArrow />
                </button>
              </form>
            </div>
            <div>
              <h4 className="text-sm uppercase font-semibold text-white tracking-widest mb-4">Learning paths</h4>
              <ul className="space-y-3 text-sm">
                {visibleTopicGroups.map((group) => (
                  <li key={group.slug}>
                    <Link href={`/topics#${group.slug}`} className="hover:text-white transition">
                      {group.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-sm uppercase font-semibold text-white tracking-widest mb-4">Explore</h4>
              <ul className="space-y-3 text-sm">
                <li><Link href="/topics" className="hover:text-white transition">All topics</Link></li>
                <li><Link href="/build" className="hover:text-white transition">Build it</Link></li>
                <li><Link href="/canvas" className="hover:text-white transition">Canvas</Link></li>
                <li><Link href="/architecture" className="hover:text-white transition">Architecture</Link></li>
                <li><Link href="/concepts" className="hover:text-white transition">Concepts</Link></li>
                <li><Link href="/cloud" className="hover:text-white transition">Cloud</Link></li>
                <li><Link href="/interview-prep" className="hover:text-white transition">Interview prep</Link></li>
                <li><Link href="/deep-dives" className="hover:text-white transition">Deep dives</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm uppercase font-semibold text-white tracking-widest mb-1">Social</h4>
              <SocialLinks className="text-white" />
              <h4 className="text-sm uppercase font-semibold text-white tracking-widest mt-6 mb-4">Contact</h4>
              <a href="mailto:contact@backendengineer.in" className="block text-sm hover:text-white transition">
                contact@backendengineer.in
              </a>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between gap-4 text-sm">
            <span>© {new Date().getFullYear()} Backend Engineer. All rights reserved.</span>
            <DesignCredit />
            <div className="flex flex-wrap items-center gap-4">
              <span className="hover:text-white cursor-pointer transition">Privacy Policy</span>
              <Link href="/terms" className="hover:text-white transition">Terms of Service</Link>
            </div>
          </div>
        </div>
        <FooterWordmark className="mt-16 text-white lg:mt-20" />
      </footer>
    </main>
  );
}
