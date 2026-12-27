import { architectureProfiles } from "./architecture-profiles";

type Teaser = {
  topic: string;
  question: string;
  answer: [before: string, highlight: string, after: string];
  /** Short names for a few entries of the profile's techStack. */
  tools: string[];
};

// One question per case study, condensed from its profile for the homepage.
const teasers: Record<string, Teaser> = {
  netflix: {
    topic: "Chaos engineering",
    question: "What happens when a Netflix server crashes?",
    answer: [
      "Ideally, nobody notices. Netflix ",
      "crashes its own servers on purpose",
      ", so every team has to build services that survive it.",
    ],
    tools: ["Zuul", "Cassandra", "Kafka"],
  },
  uber: {
    topic: "Finding nearby drivers",
    question: "How does Uber know which drivers are near you?",
    answer: [
      "It divides the map into ",
      "a grid of hexagons",
      ", so finding nearby drivers is a quick lookup, not a distance check on every car.",
    ],
    tools: ["H3", "Go", "Kafka"],
  },
  discord: {
    topic: "Millions of live chats",
    question: "How does Discord keep millions of chats live at once?",
    answer: [
      "Every open connection gets ",
      "its own tiny, separate process",
      ", so one crashing doesn't take the others down.",
    ],
    tools: ["Elixir", "Rust", "Cassandra"],
  },
  stripe: {
    topic: "Payments that retry safely",
    question: "What if the same Stripe payment is sent twice?",
    answer: [
      "Each request can carry ",
      "a unique key",
      ". If that key shows up again, Stripe returns the first result instead of charging twice.",
    ],
    tools: ["Ruby", "Sorbet", "Kafka"],
  },
  airbnb: {
    topic: "Splitting a monolith",
    question: "How did Airbnb break up one giant codebase?",
    answer: [
      "One piece at a time. Parts moved out into ",
      "their own small services",
      " while the original app kept running everything else.",
    ],
    tools: ["Ruby on Rails", "Thrift", "Kubernetes"],
  },
  spotify: {
    topic: "Hundreds of services",
    question: "How does Spotify keep hundreds of services running?",
    answer: [
      "Each one belongs to ",
      "a small team that owns it end to end",
      ", from how it's built to who gets the call when it breaks.",
    ],
    tools: ["Java", "Google Cloud", "Docker"],
  },
};

export const homeCaseStudies = architectureProfiles.flatMap(({ slug, company, logo, techStack }) => {
  const teaser = teasers[slug];
  return teaser
    ? [{ slug, company, logo, ...teaser, moreTools: techStack.length - teaser.tools.length }]
    : [];
});
