/**
 * The Shelf - downloadable references (handbooks, cheat sheets, roadmaps),
 * numbered like a small series: No. 01, No. 02 ...
 *
 * Adding one is a data change only:
 *   1. Drop the PDF in `public/shelf/<slug>.pdf` (keep the filename stable
 *      across versions so shared links never break - the version lives here).
 *   2. Render a cover and a few preview pages into `public/shelf/<slug>/`.
 *   3. Add an entry below with the next catalog number.
 * The /shelf index, the detail page, the sitemap and the OG image all read
 * from this list.
 *
 * Shipping a new version: replace the PDF, bump `version`, and add a line to
 * the top of `changelog`. Then attach the same PDF to a GitHub release tagged
 * `shelf-<NN>-v<version>` (see `releaseTag`) so old versions stay downloadable.
 *
 * Something announced but not ready can use `status: "coming-soon"` and leave
 * out `file` - it shows on /shelf as a placeholder and gets no detail page.
 */

export type ShelfChapter = {
  /** "00", "01" ... or "A", "B" for appendices. */
  number: string;
  title: string;
  /** Section names straight from the document's contents page. */
  sections: string[];
  /** Printed page number, as shown in the document. */
  page: number;
  /**
   * Lessons on the site that cover the same ground. Planned (unpublished)
   * slugs are fine here - they're filtered out until the lesson goes live,
   * then show up on their own.
   */
  relatedTopicSlugs?: string[];
};

export type ShelfPart = {
  label: string;
  chapters: ShelfChapter[];
};

export type ShelfPreview = {
  src: string;
  /** Printed page number. */
  page: number;
  caption: string;
};

export type ShelfChange = {
  version: string;
  /** ISO date. */
  date: string;
  notes: string[];
};

export type ShelfItem = {
  /** Catalog number, shown as "No. 01". Never reuse one. */
  number: number;
  slug: string;
  status: "available" | "coming-soon";
  kind: "Handbook" | "Cheat sheet" | "Roadmap" | "Workbook";
  title: string;
  /** Current version, e.g. "1.0". */
  version: string;
  tagline: string;
  description: string;
  /** Short paragraphs for the detail page intro. */
  intro: string[];
  /** A couple of lines from the author on why this exists, signed. */
  authorNote?: { text: string; signature: string };
  /** What you actually do with it - shown under the title. */
  uses: string[];
  /** Public path to the PDF. Required when status is "available". */
  file?: string;
  fileSize?: string;
  pages?: number;
  cover?: string;
  /** Small PNG used inside the generated OG image (satori can't read webp). */
  ogCover?: string;
  stats: { value: string; label: string }[];
  topics: string[];
  audience: string[];
  previews: ShelfPreview[];
  parts: ShelfPart[];
  /** Newest first. */
  changelog: ShelfChange[];
  keywords: string[];
  /** ISO date the current version was published. */
  updatedAt: string;
};

export const shelf: ShelfItem[] = [
  {
    number: 1,
    slug: "backend-engineering-zero-to-one",
    status: "available",
    kind: "Handbook",
    title: "Backend Engineering: Zero to One",
    version: "1.0",
    tagline: "Everything that happens behind the screen, from the first packet to systems that serve millions.",
    description:
      "An illustrated handbook that goes from how a packet finds a server to designing systems that serve millions. 16 chapters, 85 diagrams, cheat sheets and a glossary, in one PDF.",
    intro: [
      "Think of this as the whole map in one place. The lessons on this site go deep on one idea at a time, and this handbook lays the full route out end to end, from the network all the way to system design, so you always know where the idea you're learning fits.",
      "Every chapter starts from first principles, gives you a simple mental model to hang the idea on, and then gets into the real details with diagrams, code and the mistakes that bite real teams. Read it in order the first time, then keep it open as a reference.",
    ],
    authorNote: {
      text: "I wanted one place that connects all the pieces the lessons cover one at a time. This is the book I wish someone had handed me when I started out in backend.",
      signature: "Sparsh, Backend Engineer",
    },
    uses: ["Read it front to back once", "Print the cheat sheets", "Keep it open next to your editor"],
    file: "/shelf/backend-engineering-zero-to-one.pdf",
    fileSize: "5.5 MB",
    pages: 135,
    cover: "/shelf/backend-engineering-zero-to-one/cover.webp",
    ogCover: "/shelf/backend-engineering-zero-to-one/cover-og.png",
    stats: [
      { value: "135", label: "pages" },
      { value: "16", label: "chapters" },
      { value: "85", label: "diagrams" },
      { value: "3", label: "appendices" },
    ],
    topics: [
      "Networking",
      "HTTP",
      "APIs",
      "SQL",
      "Indexes",
      "NoSQL",
      "Caching",
      "Auth",
      "Security",
      "Queues",
      "Scaling",
      "Reliability",
      "Observability",
      "CI/CD",
      "System Design",
    ],
    audience: [
      "You're starting out and want one place that connects all the pieces.",
      "You write backend code already and want the gaps filled in properly.",
      "You have interviews coming up and need a structured revision guide.",
    ],
    previews: [
      { src: "/shelf/backend-engineering-zero-to-one/page-5.webp", page: 4, caption: "A typical production architecture, with each box tagged by the chapter that explains it" },
      { src: "/shelf/backend-engineering-zero-to-one/page-8.webp", page: 7, caption: "Every chapter opens with what it covers and a simple mental model" },
      { src: "/shelf/backend-engineering-zero-to-one/page-63.webp", page: 62, caption: "Caching patterns, drawn out request by request" },
      { src: "/shelf/backend-engineering-zero-to-one/page-97.webp", page: 96, caption: "Sharding strategies and consistent hashing" },
      { src: "/shelf/backend-engineering-zero-to-one/page-108.webp", page: 107, caption: "Why you measure percentiles and not averages" },
      { src: "/shelf/backend-engineering-zero-to-one/page-130.webp", page: 129, caption: "Cheat sheets: REST checklist, SQL and Redis on one page" },
    ],
    parts: [
      {
        label: "Orientation",
        chapters: [
          {
            number: "00",
            title: "The Big Picture",
            page: 3,
            sections: ["The anatomy of a modern backend", "What a backend engineer is responsible for", "How this handbook is organised", "The backend mindset"],
            relatedTopicSlugs: ["what-is-a-server", "backend-components"],
          },
        ],
      },
      {
        label: "Part I · Foundations",
        chapters: [
          {
            number: "01",
            title: "How the Internet Works",
            page: 7,
            sections: ["The client-server model", "IP addresses, ports and sockets", "The network layer cake", "TCP vs UDP", "DNS: the Internet's phone book", "TLS and HTTPS", "What happens when you type a URL"],
            relatedTopicSlugs: ["client-server-model", "tcp-ip-tls", "url-to-response"],
          },
          {
            number: "02",
            title: "HTTP in Depth",
            page: 15,
            sections: ["Anatomy of a request and a response", "Methods, safety and idempotency", "Status codes that matter", "Headers you must know", "Cookies and state", "Caching with HTTP", "HTTP/1.1, HTTP/2 and HTTP/3", "Content negotiation and compression"],
            relatedTopicSlugs: ["http-basics", "http-evolution"],
          },
          {
            number: "03",
            title: "What a Backend Actually Does",
            page: 22,
            sections: ["The core responsibilities", "The lifecycle of a request inside a server", "Middleware: the onion", "Layered architecture", "Statelessness: the key to scaling", "Configuration and environments", "Monolith vs microservices"],
            relatedTopicSlugs: ["what-is-middleware", "statelessness", "environment-variables"],
          },
        ],
      },
      {
        label: "Part II · APIs & Data",
        chapters: [
          {
            number: "04",
            title: "Designing APIs",
            page: 29,
            sections: ["REST, properly understood", "Request and response design", "Errors: one consistent shape", "Pagination, filtering and sorting", "Versioning and evolution", "Idempotency keys", "GraphQL and gRPC", "Real-time APIs", "Webhooks", "Documenting with OpenAPI"],
            relatedTopicSlugs: ["rest-openapi", "idempotency", "graphql", "grpc-protobuf", "realtime-communication"],
          },
          {
            number: "05",
            title: "Relational Databases & SQL",
            page: 39,
            sections: ["Tables, rows and keys", "Relationships", "Essential SQL: CRUD", "Joins, visualised", "Aggregation and grouping", "Normalization", "Schema design walkthrough: an online shop"],
          },
          {
            number: "06",
            title: "Indexes, Transactions & Concurrency",
            page: 46,
            sections: ["How indexes work", "Composite and covering indexes", "Reading EXPLAIN plans", "Transactions and ACID", "Isolation levels and anomalies", "Connection pools", "ORMs, the N+1 problem and migrations"],
            relatedTopicSlugs: ["database-indexing", "acid-transactions", "isolation-levels", "connection-pooling", "b-trees"],
          },
          {
            number: "07",
            title: "NoSQL & Choosing a Datastore",
            page: 55,
            sections: ["Why NoSQL exists", "The NoSQL families", "Data modelling for document and wide-column stores", "CAP and PACELC", "Consistency models", "Choosing a datastore"],
            relatedTopicSlugs: ["mongodb", "wide-column-stores", "lsm-trees"],
          },
          {
            number: "08",
            title: "Caching",
            page: 61,
            sections: ["The caching hierarchy", "Caching patterns", "TTL and eviction", "Invalidation strategies", "Stampedes, penetration and hot keys", "Redis essentials", "CDNs"],
            relatedTopicSlugs: ["cache-placement", "cache-patterns", "cache-invalidation", "redis", "lru-cache"],
          },
        ],
      },
      {
        label: "Part III · Security & Async",
        chapters: [
          {
            number: "09",
            title: "Authentication & Authorization",
            page: 69,
            sections: ["Authentication vs authorization", "Storing passwords safely", "Sessions vs tokens (JWT)", "Access and refresh tokens", "OAuth 2.0 and OpenID Connect", "Authorization models", "API keys and service-to-service auth"],
            relatedTopicSlugs: ["auth-and-security"],
          },
          {
            number: "10",
            title: "Security Essentials",
            page: 77,
            sections: ["The security mindset", "SQL injection", "Cross-site scripting (XSS)", "Cross-site request forgery (CSRF)", "CORS explained properly", "SSRF, IDOR and mass assignment", "Validating input", "Secrets management", "Rate limiting and abuse prevention", "Security headers checklist"],
            relatedTopicSlugs: ["auth-and-security", "rate-limiting"],
          },
          {
            number: "11",
            title: "Async Work: Queues, Events & Jobs",
            page: 85,
            sections: ["Synchronous vs asynchronous", "Message queues and workers", "Publish/subscribe and events", "Event logs: the Kafka model", "Delivery guarantees", "Retries, backoff and dead-letter queues", "The outbox pattern", "Sagas", "Scheduled and recurring jobs"],
            relatedTopicSlugs: ["sync-vs-async", "queues-vs-streams", "event-patterns", "delivery-semantics", "dead-letter-queues"],
          },
        ],
      },
      {
        label: "Part IV · Scale & Production",
        chapters: [
          {
            number: "12",
            title: "Scaling: From One Server to Millions",
            page: 92,
            sections: ["Measuring load: latency, throughput, utilisation", "Vertical vs horizontal scaling", "Load balancing", "Stateless application tiers", "Read replicas", "Sharding and partitioning", "Consistent hashing", "The scaling journey"],
            relatedTopicSlugs: ["latency-vs-throughput", "vertical-horizontal-scaling", "load-balancing", "database-scaling", "consistent-hashing"],
          },
          {
            number: "13",
            title: "Reliability & Resilience",
            page: 99,
            sections: ["Failure is normal", "Timeouts everywhere", "Retries with backoff and jitter", "Circuit breakers", "Bulkheads and load shedding", "Rate-limiting algorithms", "Graceful degradation", "Health checks, redundancy and recovery"],
            relatedTopicSlugs: ["fault-tolerance", "retries-backoff", "rate-limiting"],
          },
          {
            number: "14",
            title: "Observability",
            page: 105,
            sections: ["The three pillars", "Structured logging", "Metrics: RED and USE", "Percentiles, not averages", "Distributed tracing", "SLIs, SLOs, SLAs and error budgets", "Alerting and on-call"],
            relatedTopicSlugs: ["metrics", "logging-tracing"],
          },
          {
            number: "15",
            title: "Testing, Containers & Shipping",
            page: 110,
            sections: ["The testing pyramid", "Containers and Docker", "CI/CD pipelines", "Deployment strategies", "Feature flags", "The twelve-factor app", "Reverse proxies and web servers", "Kubernetes in one page"],
            relatedTopicSlugs: ["virtualization-containers", "kubernetes", "proxies"],
          },
        ],
      },
      {
        label: "Part V · Putting it together",
        chapters: [
          {
            number: "16",
            title: "System Design Fundamentals",
            page: 119,
            sections: ["A six-step framework", "Back-of-envelope estimation", "Latency numbers every engineer should know", "Worked design: a URL shortener", "Worked design: a notification system", "Common trade-offs"],
            relatedTopicSlugs: ["url-shortener"],
          },
        ],
      },
      {
        label: "Appendices",
        chapters: [
          {
            number: "A",
            title: "Your Learning Roadmap",
            page: 125,
            sections: ["Five stages of growth", "Projects that prove each skill", "Resources by topic"],
          },
          {
            number: "B",
            title: "Cheat Sheets",
            page: 128,
            sections: ["HTTP at a glance", "REST API design checklist", "SQL quick reference (PostgreSQL)", "Redis quick reference", "Docker and Git quick reference", "Numbers to remember", "Production-readiness checklist", "System design checklist"],
          },
          {
            number: "C",
            title: "Glossary",
            page: 132,
            sections: ["A-Z of backend terms"],
          },
        ],
      },
    ],
    changelog: [
      {
        version: "1.0",
        date: "2026-12-13",
        notes: ["First edition: 16 chapters, 3 appendices, 85 diagrams, cheat sheets and a glossary."],
      },
    ],
    keywords: [
      "backend engineering pdf",
      "backend engineering handbook",
      "free backend engineering book",
      "backend development pdf free download",
      "system design pdf",
      "learn backend engineering",
      "backend roadmap pdf",
      "backend engineering cheat sheet",
      "backend developer guide",
      "backend fundamentals book",
    ],
    updatedAt: "2026-12-13",
  },
];

export const availableShelf = shelf.filter(
  (item): item is ShelfItem & { file: string } => item.status === "available" && !!item.file,
);

export function getShelfItem(slug: string) {
  return availableShelf.find((item) => item.slug === slug);
}

/** The item we push across the site (navbar, lesson footer, homepage). */
export const featuredShelfItem = availableShelf[0];

/** "No. 01" */
export function catalogNumber(item: Pick<ShelfItem, "number">) {
  return `No. ${String(item.number).padStart(2, "0")}`;
}

/** Filename people get when they download, e.g. Backend-Engineering-Zero-to-One-v1.0.pdf */
export function downloadName(item: Pick<ShelfItem, "title" | "version">) {
  const base = item.title.replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return `${base}-v${item.version}.pdf`;
}

/** Git tag for the GitHub release that archives this version, e.g. shelf-01-v1.0 */
export function releaseTag(item: Pick<ShelfItem, "number" | "version">) {
  return `shelf-${String(item.number).padStart(2, "0")}-v${item.version}`;
}

/** The chapter of an item that covers a given lesson, if any. */
export function findChapterForTopic(item: ShelfItem, topicSlug: string) {
  for (const part of item.parts) {
    const chapter = part.chapters.find((c) => c.relatedTopicSlugs?.includes(topicSlug));
    if (chapter) return chapter;
  }
  return undefined;
}
