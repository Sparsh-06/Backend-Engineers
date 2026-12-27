import type { Metadata } from "next";
import { notFound } from "next/navigation";
import EpisodeDetail, { type EpisodeLink } from "@/modules/layouts/watch/episode-detail";
import {
  episodeLabel,
  fullTitle,
  getLiveVideo,
  isoDuration,
  liveVideos,
  videos,
  type LiveVideo,
} from "@/data/videos";
import { topicGroupsFlat } from "@/data/topics";
import { buildProjects } from "@/data/build-projects";
import { howItWorksArticles } from "@/data/how-it-works";
import { architectureProfiles } from "@/data/architecture-profiles";
import { getWatchContent } from "@/lib/markdown";

type Params = { slug: string };

const siteName = "Backend Engineer";
const baseUrl = "https://www.backendengineer.in";

export function generateStaticParams() {
  return liveVideos.map((video) => ({ slug: video.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const video = getLiveVideo(slug);
  if (!video) return { title: "Video not found" };

  const title = `${fullTitle(video).replace(/\.$/, "")} (video)`;
  const canonical = `/watch/${slug}`;

  return {
    title,
    description: video.description,
    keywords: video.keywords,
    alternates: { canonical },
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
      title: `${title} | ${siteName}`,
      description: video.description,
      type: "article",
      siteName,
      url: canonical,
    },
    twitter: { card: "summary_large_image", title: `${title} | ${siteName}`, description: video.description },
  };
}

/** Every page on the site that covers the same idea as the video. */
function pagesFor({ placements }: LiveVideo): EpisodeLink[] {
  const links: EpisodeLink[] = [];
  for (const slug of placements.topics ?? []) {
    const topic = topicGroupsFlat.find((item) => item.slug === slug);
    if (topic) {
      links.push({ kind: "Lesson", href: `/topics/${slug}`, title: topic.title, description: topic.description });
    }
  }
  for (const slug of placements.deepDives ?? []) {
    const article = howItWorksArticles.find((item) => item.slug === slug);
    if (article) {
      links.push({ kind: "Deep dive", href: `/deep-dives/${slug}`, title: article.title, description: article.tagline });
    }
  }
  for (const slug of placements.architecture ?? []) {
    const profile = architectureProfiles.find((item) => item.slug === slug);
    if (profile) {
      links.push({
        kind: "Case study",
        href: `/architecture/${slug}`,
        title: `How ${profile.company} scaled its backend`,
        description: profile.tagline,
      });
    }
  }
  for (const slug of placements.builds ?? []) {
    const project = buildProjects.find((item) => item.slug === slug);
    if (project) {
      links.push({ kind: "Build it", href: `/build/${slug}`, title: project.title, description: project.tagline });
    }
  }
  return links;
}

export default async function EpisodePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const video = getLiveVideo(slug);
  if (!video) notFound();

  const written = await getWatchContent(slug);
  const pageUrl = `${baseUrl}/watch/${slug}`;
  const chapters = video.chapters ?? [];

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: siteName, item: baseUrl },
        { "@type": "ListItem", position: 2, name: "Watch", item: `${baseUrl}/watch` },
        { "@type": "ListItem", position: 3, name: fullTitle(video), item: pageUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "VideoObject",
      name: fullTitle(video),
      description: video.description,
      thumbnailUrl: [`${baseUrl}${video.thumbnail ?? video.poster}`],
      uploadDate: video.youtube.publishedAt,
      duration: isoDuration(video.duration),
      embedUrl: `https://www.youtube.com/embed/${video.youtube.id}`,
      url: pageUrl,
      inLanguage: "en",
      isAccessibleForFree: true,
      isPartOf: { "@type": "CreativeWorkSeries", name: episodeLabel(video).split(" · ")[0] },
      publisher: {
        "@type": "Organization",
        name: siteName,
        url: baseUrl,
        logo: { "@type": "ImageObject", url: `${baseUrl}/favicon.png` },
      },
      ...(chapters.length > 0
        ? {
            hasPart: chapters.map((chapter, index) => ({
              "@type": "Clip",
              name: chapter.title,
              startOffset: chapter.start,
              endOffset: chapters[index + 1]?.start ?? video.duration,
              url: `https://www.youtube.com/watch?v=${video.youtube.id}&t=${chapter.start}`,
            })),
          }
        : {}),
    },
  ];

  // Same series first, then everything else.
  const upNext = videos
    .filter((item) => item.slug !== slug)
    .sort((a, b) => Number(b.series === video.series) - Number(a.series === video.series))
    .slice(0, 4);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <EpisodeDetail video={video} content={written?.content ?? null} pages={pagesFor(video)} upNext={upNext} />
    </>
  );
}
