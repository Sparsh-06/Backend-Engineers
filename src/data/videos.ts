/**
 * Watch - the animated explainers from the YouTube channel.
 *
 * Everything reads from this list: /watch, the episode pages, the "Watch it"
 * cards inside lessons, the homepage strip, the sitemap and the OG images.
 *
 * Putting a finished video live once it is on YouTube is one line: add
 *   youtube: { id: "<the part after watch?v= or /shorts/>", publishedAt: "<ISO date>" }
 * to its entry. Until then it shows on /watch as "coming soon" and gets no page.
 *
 * Adding a new video:
 *   1. Put `poster.jpg` (720x1120) in `public/watch/<slug>/`, and optionally a
 *      short silent `preview.mp4`. Landscape videos also need `thumbnail.jpg`.
 *   2. Write the short text version in `src/content/watch/<slug>.mdx`.
 *   3. Add an entry below, newest first within its series.
 */

export type VideoSeriesSlug = "nodejs-can-do-that" | "how-big-tech-works" | "quick-ones";

export type VideoSeries = {
  slug: VideoSeriesSlug;
  title: string;
  /** The word or two set in orange serif italics. */
  accent: string;
  description: string;
};

export type YouTubeRef = {
  id: string;
  /** ISO date-time the video went public. */
  publishedAt: string;
};

export type VideoChapter = { start: number; title: string };

export type VideoPlacements = {
  topics?: string[];
  builds?: string[];
  deepDives?: string[];
  architecture?: string[];
};

export type Video = {
  slug: string;
  series: VideoSeriesSlug;
  episode?: number;
  title: string;
  accent: string;
  /** One line that makes someone press play. */
  hook: string;
  description: string;
  format: "landscape" | "vertical";
  /** Seconds. Leave out while a video is still being made. */
  duration?: number;
  youtube?: YouTubeRef;
  /** Vertical artwork for cards. Leave out if nothing is drawn yet. */
  poster?: string;
  /** 16:9 still shown on the player of landscape videos. */
  thumbnail?: string;
  /** Short silent loop that plays on hover. */
  preview?: string;
  chapters?: VideoChapter[];
  /** A shorter cut of the same video. */
  short?: { duration: number; youtube: YouTubeRef };
  /** Pages this video explains, which show it as a "Watch it" card. */
  placements: VideoPlacements;
  keywords: string[];
};

export type LiveVideo = Video & { youtube: YouTubeRef; duration: number; poster: string };

export const YOUTUBE_URL = "https://www.youtube.com/@backendengineerin";

export const videoSeries: VideoSeries[] = [
  {
    slug: "nodejs-can-do-that",
    title: "Node.js",
    accent: "can do that",
    description: "The parts of Node most people never open up, one at a time.",
  },
  {
    slug: "how-big-tech-works",
    title: "How big tech",
    accent: "works",
    description: "One product you use every day, and the engineering trick holding it up.",
  },
  {
    slug: "quick-ones",
    title: "Quick",
    accent: "ones",
    description: "One idea, under a minute.",
  },
];

export const videos: Video[] = [
  {
    slug: "single-threaded-until-it-isnt",
    series: "nodejs-can-do-that",
    episode: 2,
    title: "Node is single-threaded...",
    accent: "until it isn't.",
    hook: "One thread, thousands of requests. So who is doing all the work?",
    description: "The next episode of Node.js Can Do That.",
    format: "landscape",
    placements: { topics: ["nodejs-event-loop", "nodejs-worker-threads"] },
    keywords: ["is node js single threaded", "node js event loop explained"],
  },
  {
    slug: "your-logs-are-lying",
    series: "nodejs-can-do-that",
    episode: 1,
    title: "Your logs are",
    accent: "lying.",
    hook: "Three users, three failed payments, and the logs blame Meera for all of them.",
    description:
      "Why a global variable mixes up your users when requests overlap, and how AsyncLocalStorage gives every request its own memory. A visual Node.js explainer.",
    format: "landscape",
    duration: 347,
    youtube: { id: "stzD6_8XC0E", publishedAt: "2026-12-25T20:42:48Z" },
    poster: "/watch/your-logs-are-lying/poster.jpg",
    thumbnail: "/watch/your-logs-are-lying/thumbnail.jpg",
    preview: "/watch/your-logs-are-lying/preview.mp4",
    chapters: [
      { start: 0, title: "The logs are lying" },
      { start: 27, title: "The problem: whose payment failed?" },
      { start: 68, title: "The \"clever\" global variable fix" },
      { start: 117, title: "The real fix: AsyncLocalStorage" },
      { start: 177, title: "How it works (the coat check)" },
      { start: 223, title: "Logging, transactions and tracing" },
      { start: 248, title: "3 mistakes to avoid" },
      { start: 297, title: "Recap" },
    ],
    short: {
      duration: 78,
      youtube: { id: "QFAf0lbHC3U", publishedAt: "2026-12-25T20:57:35Z" },
    },
    placements: { topics: ["nodejs-async-local-storage"] },
    keywords: [
      "asynclocalstorage explained",
      "asynclocalstorage video",
      "node js request context",
      "node js logging user id",
      "node js global variable bug",
    ],
  },
  {
    slug: "how-netflix-never-buffers",
    series: "how-big-tech-works",
    episode: 1,
    title: "How Netflix",
    accent: "never buffers.",
    hook: "When you hit play, the video does not come from America.",
    description:
      "How Netflix streams from a box inside your internet provider's building instead of across the ocean. Open Connect, explained visually in under a minute.",
    format: "vertical",
    duration: 55,
    youtube: { id: "n3khwid8Jsw", publishedAt: "2026-12-27T17:04:34Z" },
    poster: "/watch/how-netflix-never-buffers/poster.jpg",
    preview: "/watch/how-netflix-never-buffers/preview.mp4",
    placements: { topics: ["cdn-acceleration", "video-streaming"], architecture: ["netflix"] },
    keywords: ["how netflix works", "netflix open connect explained", "netflix cdn"],
  },
  {
    slug: "how-node-remembers-you",
    series: "quick-ones",
    title: "How Node",
    accent: "remembers you.",
    hook: "One thread, three users. How does Node know whose turn it is?",
    description:
      "How Node pins a ticket to your work at every await, so your data finds its way back to you. AsyncLocalStorage explained visually in under a minute.",
    format: "vertical",
    duration: 53,
    youtube: { id: "HG3_zKoN18E", publishedAt: "2026-12-27T17:10:34Z" },
    poster: "/watch/how-node-remembers-you/poster.jpg",
    preview: "/watch/how-node-remembers-you/preview.mp4",
    // The AsyncLocalStorage lesson keeps the full episode.
    placements: { topics: ["nodejs-async-io"] },
    keywords: ["how does asynclocalstorage work", "node js async context", "node js await explained"],
  },
  {
    slug: "rate-limiting",
    series: "quick-ones",
    title: "Rate limiting with a",
    accent: "bucket.",
    hook: "10,000 requests a second, all from one user.",
    description:
      "How the token bucket stops one noisy client from taking your whole server down, explained visually in under a minute.",
    format: "vertical",
    duration: 44,
    youtube: { id: "q4UX-rlao04", publishedAt: "2026-12-27T17:02:44Z" },
    poster: "/watch/rate-limiting/poster.jpg",
    preview: "/watch/rate-limiting/preview.mp4",
    placements: { topics: ["rate-limiting", "rate-limiter-api"], builds: ["rate-limiter"] },
    keywords: ["token bucket explained", "rate limiting explained", "429 too many requests"],
  },
  {
    slug: "why-chrome-eats-your-ram",
    series: "quick-ones",
    title: "Why Chrome eats your",
    accent: "RAM.",
    hook: "Dozens of processes for a few tabs. It is not a bug.",
    description:
      "Why Chrome gives every website its own process, and what your memory is buying you. A visual explainer in under a minute.",
    format: "vertical",
    duration: 50,
    youtube: { id: "lpamm5ZyCOs", publishedAt: "2026-12-27T17:03:52Z" },
    poster: "/watch/why-chrome-eats-your-ram/poster.jpg",
    preview: "/watch/why-chrome-eats-your-ram/preview.mp4",
    placements: { deepDives: ["why-your-browser-runs-dozens-of-processes"] },
    keywords: ["why does chrome use so much ram", "chrome processes explained", "site isolation"],
  },
];

export function isLive(video: Video): video is LiveVideo {
  return Boolean(video.youtube && video.duration && video.poster);
}

export const liveVideos: LiveVideo[] = videos
  .filter(isLive)
  .sort((a, b) => b.youtube.publishedAt.localeCompare(a.youtube.publishedAt));

/** Newest live video - the hero on /watch and the homepage strip. */
export const latestVideo: LiveVideo | undefined = liveVideos[0];

export function getLiveVideo(slug: string): LiveVideo | undefined {
  return liveVideos.find((video) => video.slug === slug);
}

export function getSeries(slug: VideoSeriesSlug): VideoSeries {
  return videoSeries.find((series) => series.slug === slug)!;
}

/** The newest live video that explains a given page, if there is one. */
export function findVideoFor(kind: keyof VideoPlacements, slug: string): LiveVideo | undefined {
  return liveVideos.find((video) => video.placements[kind]?.includes(slug));
}

export function fullTitle(video: Video): string {
  return `${video.title} ${video.accent}`;
}

/** "Node.js can do that · Ep. 01", or just the series name for one-offs. */
export function episodeLabel(video: Video): string {
  const series = getSeries(video.series);
  const name = `${series.title} ${series.accent}`;
  return video.episode ? `${name} · Ep. ${String(video.episode).padStart(2, "0")}` : name;
}

/** 347 -> "5:47" */
export function clock(seconds: number): string {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

/** 347 -> "6 minutes", 44 -> "44 seconds" */
export function spokenLength(seconds: number): string {
  if (seconds < 100) return `${seconds} seconds`;
  return `${Math.round(seconds / 60)} minutes`;
}

/** 347 -> "PT5M47S", the format schema.org wants. */
export function isoDuration(seconds: number): string {
  return `PT${Math.floor(seconds / 60)}M${seconds % 60}S`;
}
