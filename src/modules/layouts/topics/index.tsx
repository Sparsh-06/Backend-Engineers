import Navbar from "@/modules/components/common/navbar";
import SiteFooter from "@/modules/components/common/site-footer";
import { lessonCount, paths } from "@/data/curriculum";
import TopicsBrowser from "./topics-browser";

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Backend Engineer", item: "https://www.backendengineer.in" },
    { "@type": "ListItem", position: 2, name: "Topics", item: "https://www.backendengineer.in/topics" },
  ],
};

export default function TopicsHub() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Navbar />
      <div className="px-5 pb-24 pt-32 sm:px-8 sm:pt-36 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <h1 className="text-balance text-5xl font-semibold leading-[.94] tracking-[-.06em] sm:text-7xl">
            One path <em className="font-serif font-normal text-[#ff4d00]">at a time.</em>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-black/60">
            {lessonCount} backend lessons, in the order that makes sense. New here? Start at the top
            of Fundamentals and keep going.
          </p>
          <TopicsBrowser paths={paths} />
        </div>
      </div>
      <SiteFooter note="Free to read, no sign-up." />
    </main>
  );
}
