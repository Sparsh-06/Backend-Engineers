import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ShelfDetail from "@/modules/layouts/shelf/shelf-detail";
import { availableShelf, catalogNumber, getShelfItem } from "@/data/shelf";
import { topicGroupsFlat } from "@/data/topics";

type Params = { slug: string };

const siteName = "Backend Engineer";
const baseUrl = "https://www.backendengineer.in";

export function generateStaticParams() {
  return availableShelf.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getShelfItem(slug);
  if (!item) return { title: "Not found on the Shelf" };

  const title = `${item.title} - ${item.kind} (${item.pages}-page PDF)`;
  const canonical = `/shelf/${slug}`;

  return {
    title,
    description: item.description,
    keywords: item.keywords,
    alternates: { canonical },
    authors: [{ name: siteName }],
    creator: siteName,
    publisher: siteName,
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    },
    openGraph: {
      title: `${title} | ${siteName}`,
      description: item.description,
      type: "book",
      siteName,
      url: canonical,
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${siteName}`,
      description: item.description,
    },
  };
}

export default async function ShelfItemPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const item = getShelfItem(slug);
  if (!item || !item.cover) notFound();

  const published = new Map(topicGroupsFlat.map((topic) => [topic.slug, topic.title]));
  const lessonsByChapter: Record<string, { slug: string; title: string }[]> = {};
  for (const part of item.parts) {
    for (const chapter of part.chapters) {
      lessonsByChapter[chapter.number] = (chapter.relatedTopicSlugs ?? [])
        .filter((topicSlug) => published.has(topicSlug))
        .map((topicSlug) => ({ slug: topicSlug, title: published.get(topicSlug)! }));
    }
  }

  const pageUrl = `${baseUrl}/shelf/${slug}`;
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: siteName, item: baseUrl },
        { "@type": "ListItem", position: 2, name: "The Shelf", item: `${baseUrl}/shelf` },
        { "@type": "ListItem", position: 3, name: item.title, item: pageUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Book",
      name: item.title,
      description: item.description,
      url: pageUrl,
      image: `${baseUrl}${item.cover}`,
      bookFormat: "https://schema.org/EBook",
      numberOfPages: item.pages,
      bookEdition: `${catalogNumber(item)}, v${item.version}`,
      inLanguage: "en",
      isAccessibleForFree: true,
      dateModified: item.updatedAt,
      license: "https://creativecommons.org/licenses/by-nc-nd/4.0/",
      author: { "@type": "Organization", name: siteName, url: baseUrl },
      publisher: { "@type": "Organization", name: siteName, url: baseUrl },
      keywords: item.keywords.join(", "),
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
        url: pageUrl,
      },
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <ShelfDetail item={{ ...item, cover: item.cover }} lessonsByChapter={lessonsByChapter} />
    </>
  );
}
