"use client";

import Link from "next/link";
import type { CloudServiceCategory } from "@/data/cloud-services";
import { toWords, useFilter } from "@/lib/url-state";
import FilterBox from "@/modules/components/common/filter-box";

const PROVIDERS = ["AWS", "GCP", "Azure"] as const;
const columns = "lg:grid lg:grid-cols-[minmax(0,1.7fr)_repeat(3,minmax(0,1fr))] lg:gap-8";

/** One row per idea, one column per cloud. */
export default function ServiceExplorer({ categories }: { categories: CloudServiceCategory[] }) {
  const [query, setQuery] = useFilter();
  const words = toWords(query);
  const found = categories.filter((item) => {
    const names = item.services.map((service) => service.name).join(" ");
    const text = `${item.category} ${item.whatItMeans} ${names}`.toLowerCase();
    return words.every((word) => text.includes(word));
  });

  return (
    <>
      <FilterBox label="Filter, like S3 or Lambda" value={query} onChange={setQuery} className="mt-10 max-w-sm" />
      {found.length === 0 ? (
        <p role="status" className="mt-14 text-black/60">
          Nothing for &ldquo;{query}&rdquo; yet. Try a shorter word.
        </p>
      ) : (
        <div className="mt-8">
          <div aria-hidden="true" className={`sticky top-20 z-10 hidden border-b border-black bg-[#EEE9E3] py-4 text-sm font-semibold ${columns}`}>
            <span>What you need</span>
            {PROVIDERS.map((provider) => (
              <span key={provider}>{provider}</span>
            ))}
          </div>
          {found.map((item) => (
            <section key={item.slug} id={item.slug} className={`scroll-mt-36 border-b border-black/15 py-7 ${columns}`}>
              <div>
                <h2 className="text-xl font-semibold leading-tight tracking-tight">{item.category}</h2>
                <p className="mt-2 max-w-md text-[15px] leading-relaxed text-black/60">{item.whatItMeans}</p>
                {item.relatedTopicSlug && (
                  <Link
                    href={`/topics/${item.relatedTopicSlug}`}
                    className="mt-2 inline-block text-sm font-semibold underline decoration-black/25 underline-offset-4 hover:decoration-black"
                  >
                    Read the lesson
                  </Link>
                )}
              </div>
              <dl className="mt-4 grid gap-2 lg:col-span-3 lg:mt-0 lg:grid-cols-3 lg:gap-8">
                {PROVIDERS.map((provider) => (
                  <div key={provider} className="flex gap-4 lg:block">
                    <dt className="w-12 shrink-0 text-sm text-black/55 lg:sr-only">{provider}</dt>
                    <dd className="font-semibold leading-snug">
                      {item.services.find((service) => service.provider === provider)?.name ?? "-"}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
      )}
    </>
  );
}
