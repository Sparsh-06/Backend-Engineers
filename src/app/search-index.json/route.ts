import { architectureDeepDives } from "@/data/architecture-deep-dives";
import { architectureProfiles } from "@/data/architecture-profiles";
import { buildProjects } from "@/data/build-projects";
import { cloudServiceCategories } from "@/data/cloud-services";
import { paths } from "@/data/curriculum";
import { glossaryTerms } from "@/data/glossary";
import { howItWorksArticles } from "@/data/how-it-works";
import { availableShelf } from "@/data/shelf";
import { fullTitle, liveVideos } from "@/data/videos";
import type { SearchEntry } from "@/modules/components/search/site-search";

// Built once with the site. The search box downloads it the first time it opens.
export const dynamic = "force-static";

export function GET() {
  const entries: SearchEntry[] = [
    ...paths.flatMap((path) =>
      path.lessons
        .filter((lesson) => lesson.live)
        .map((lesson) => ({
          kind: "Lesson",
          title: lesson.title,
          href: `/topics/${lesson.slug}`,
          words: `${path.name} ${lesson.keywords}`,
        })),
    ),
    ...liveVideos.map((video) => ({
      kind: "Video",
      title: fullTitle(video),
      href: `/watch/${video.slug}`,
      words: `${video.hook} ${video.keywords.join(" ")}`,
    })),
    ...howItWorksArticles.map((article) => ({
      kind: "Deep dive",
      title: article.title,
      href: `/deep-dives/${article.slug}`,
      words: article.keywords.join(" "),
    })),
    ...architectureProfiles.map((profile) => ({
      kind: "Case study",
      title: `How ${profile.company} scaled its backend`,
      href: `/architecture/${profile.slug}`,
      words: `${profile.tagline} ${profile.techStack.map((item) => item.name).join(" ")}`,
    })),
    ...architectureDeepDives.map((dive) => ({
      kind: "Case study",
      title: dive.title,
      href: `/architecture/${dive.companySlug}/${dive.slug}`,
      words: `${dive.companySlug} ${dive.tagline}`,
    })),
    ...buildProjects.map((project) => ({
      kind: "Project",
      title: project.title,
      href: `/build/${project.slug}`,
      words: `${project.stack.join(" ")} ${project.keywords.join(" ")}`,
    })),
    ...availableShelf.map((item) => ({
      kind: item.kind,
      title: item.title,
      href: `/shelf/${item.slug}`,
      words: `pdf ${item.keywords.join(" ")}`,
    })),
    {
      kind: "Tool",
      title: "What Just Happened",
      href: "/happened",
      words: "npm package express debug devtools happened cookies cors n+1",
    },
    {
      kind: "Page",
      title: "AWS vs GCP vs Azure",
      href: "/cloud",
      words: cloudServiceCategories.map((item) => JSON.stringify(item)).join(" ").replace(/[^\w ]+/g, " ").slice(0, 4000),
    },
    ...glossaryTerms.map((term) => ({
      kind: "Glossary",
      title: term.term,
      href: `/concepts#${term.slug}`,
      words: "",
    })),
  ];
  return Response.json(entries);
}
