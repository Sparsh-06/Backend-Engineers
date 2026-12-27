export type BuildProject = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  timeEstimate: string;
  stack: string[];
  keywords: string[];
  whatYoullBuild: string[];
  relatedTopicSlugs: string[];
};

export const buildProjects: BuildProject[] = [
  {
    slug: "web-server",
    title: "Build a web server",
    tagline: "Read a request and answer it, without any framework",
    description:
      "A web server made from a raw network connection. You read what browsers really send, answer by hand, handle forms, and serve a small website safely.",
    difficulty: "Beginner",
    timeEstimate: "60-90 min",
    stack: ["Node.js"],
    keywords: [
      "build a web server from scratch",
      "http server without express",
      "node js net module tutorial",
      "how does a web server work",
      "http request parsing explained",
      "content-length explained",
      "raw http request example",
      "path traversal prevention node",
      "write your own http server",
      "http from scratch",
    ],
    whatYoullBuild: [
      "A server that turns raw text into requests, and answers into web pages",
      "Forms and notes that arrive in pieces and still get read correctly",
      "A small website from a folder, and a break-in attempt that fails",
    ],
    relatedTopicSlugs: ["http-basics", "nodejs-http-internals", "tcp-ip-tls"],
  },
  {
    slug: "rate-limiter",
    title: "Build a rate limiter",
    tagline: "Stop one client from taking down your API for everyone else",
    description:
      "Build the obvious version first, watch it fail, and fix it with a token bucket. Then see what happens when two servers have to share one limit.",
    difficulty: "Beginner",
    timeEstimate: "45-60 min",
    stack: ["Node.js"],
    keywords: [
      "how to build a rate limiter",
      "token bucket algorithm explained",
      "rate limiting node js",
      "build rate limiter from scratch",
      "sliding window vs token bucket",
      "redis rate limiter",
      "api rate limiting tutorial",
      "how does rate limiting work",
      "distributed rate limiter",
      "leaky bucket vs token bucket",
    ],
    whatYoullBuild: [
      "A limiter that lets short bursts through and slows down floods",
      "Polite 'too many requests' answers that say when to come back",
      "One limit that holds across two servers at once",
    ],
    relatedTopicSlugs: ["rate-limiting", "rate-limiter-api", "latency-vs-throughput"],
  },
  {
    slug: "url-shortener",
    title: "Build a URL shortener",
    tagline: "Two simple actions, and one race you have to win",
    description:
      "A working link shortener with a real database. You make codes nobody can guess, send people on, and let the database settle it when two people want the same code.",
    difficulty: "Beginner",
    timeEstimate: "45-60 min",
    stack: ["Node.js", "SQLite"],
    keywords: [
      "how to build a url shortener",
      "url shortener system design",
      "base62 encoding explained",
      "url shortener tutorial node js",
      "how does bit.ly work",
      "short url collision handling",
      "url shortener database design",
      "build tinyurl clone",
      "unique id generation backend",
      "url shortener race condition",
    ],
    whatYoullBuild: [
      "Short random codes, and links that survive a restart",
      "Custom codes that only one person can get, even at the same moment",
      "A small cache, so that popular links hardly touch the database",
    ],
    relatedTopicSlugs: ["url-shortener", "database-indexing", "cache-patterns"],
  },
  {
    slug: "mini-redis",
    title: "Build your own Redis",
    tagline: "A map in memory, a network port, and a diary",
    description:
      "A small key-value store that other programs can use over the network. Keys expire, the data survives a restart, and old keys make room for new ones.",
    difficulty: "Intermediate",
    timeEstimate: "60-90 min",
    stack: ["Node.js"],
    keywords: [
      "build your own redis",
      "redis from scratch",
      "key value store tutorial",
      "how does redis work internally",
      "append only file explained",
      "lru cache javascript map",
      "build redis clone node js",
      "ttl expiry implementation",
      "in memory database from scratch",
      "redis incr atomic",
    ],
    whatYoullBuild: [
      "SET, GET, DEL, EXPIRE, TTL and INCR, over a plain network connection",
      "A diary on disk that brings everything back after a restart",
      "A size limit that throws out what nobody has used for longest",
    ],
    relatedTopicSlugs: ["redis", "lru-cache", "cache-patterns"],
  },
  {
    slug: "login-system",
    title: "Build a login system",
    tagline: "Passwords you can't read, and sessions you can end",
    description:
      "Sign up, log in, log out. You store passwords safely, hand out session cookies, prove that a stolen one stops working, and slow down people who guess.",
    difficulty: "Intermediate",
    timeEstimate: "60-90 min",
    stack: ["Node.js", "SQLite"],
    keywords: [
      "build a login system",
      "node js authentication from scratch",
      "session cookies explained",
      "password hashing scrypt node",
      "httponly samesite cookie",
      "session vs jwt",
      "login rate limiting",
      "how to store passwords",
      "logout invalidate session",
      "timing attack login",
    ],
    whatYoullBuild: [
      "Accounts whose passwords nobody can read, not even you",
      "Session cookies that work, and stop working when you log out",
      "A guard that blocks password guessing, even 50 tries at once",
    ],
    relatedTopicSlugs: ["auth-and-security", "rate-limiting", "http-basics"],
  },
  {
    slug: "job-queue",
    title: "Build a job queue",
    tagline: "Do slow work later, and never lose any of it",
    description:
      "Your app writes a job down and answers right away, and a worker does the slow part. You'll add retries, survive a crash, and prove that two workers never grab the same job.",
    difficulty: "Intermediate",
    timeEstimate: "60-90 min",
    stack: ["Node.js", "SQLite"],
    keywords: [
      "build a job queue",
      "background jobs node js",
      "job queue in database",
      "sqlite job queue",
      "worker retry backoff",
      "dead letter queue example",
      "for update skip locked explained",
      "visibility timeout explained",
      "task queue from scratch",
      "crash recovery worker",
    ],
    whatYoullBuild: [
      "Three workers sharing one list, without doing anything twice",
      "Failed jobs that wait a bit longer each time and then try again",
      "A job that gets done even though its first worker was killed",
    ],
    relatedTopicSlugs: ["delivery-semantics", "dead-letter-queues", "retries-backoff"],
  },
  {
    slug: "load-balancer",
    title: "Build a load balancer",
    tagline: "One address, three servers, and nobody notices a crash",
    description:
      "Share visitors between three copies of an app. Your balancer notices when one dies, stops sending people there, and welcomes it back when it's fine again.",
    difficulty: "Intermediate",
    timeEstimate: "45-60 min",
    stack: ["Node.js"],
    keywords: [
      "build a load balancer",
      "load balancer from scratch",
      "node js reverse proxy tutorial",
      "round robin load balancing",
      "least connections algorithm",
      "health checks load balancer",
      "how does a load balancer work",
      "http proxy node js",
      "failover example",
      "nginx upstream explained",
    ],
    whatYoullBuild: [
      "A proxy that passes requests along without keeping them in memory",
      "Health checks that take a dead app out, and bring it back",
      "A test with 2,000 requests where an app dies halfway and nobody sees an error",
    ],
    relatedTopicSlugs: ["load-balancing", "fault-tolerance", "vertical-horizontal-scaling"],
  },
  {
    slug: "realtime-chat-server",
    title: "Build a real-time chat server",
    tagline: "Open lines, rooms, and two servers that share a conversation",
    description:
      "A chat that works in your browser, over WebSockets. You'll add rooms and history, clean up after people who vanish, and connect two servers so they share one conversation.",
    difficulty: "Intermediate",
    timeEstimate: "60-90 min",
    stack: ["Node.js", "WebSockets"],
    keywords: [
      "how to build a chat server",
      "websocket server node js tutorial",
      "real-time chat architecture",
      "websocket vs http explained",
      "how does websocket broadcasting work",
      "scaling websockets across servers",
      "redis pub sub websocket",
      "build a chat app backend",
      "websocket connection state",
      "real-time messaging system design",
    ],
    whatYoullBuild: [
      "A chat page you can open in two tabs, with rooms and names",
      "A heartbeat that notices when someone's connection silently died",
      "Two servers that share one conversation through a tiny hub",
    ],
    relatedTopicSlugs: ["chat-system", "vertical-horizontal-scaling", "nodejs-event-loop"],
  },
  {
    slug: "payment-api",
    title: "Build a payment API",
    tagline: "Charge someone twice, then make it impossible",
    description:
      "A small shop, and a bank that sometimes loses its answers. You'll see how a double charge happens, and then make retries safe, even when a server dies halfway.",
    difficulty: "Advanced",
    timeEstimate: "60-90 min",
    stack: ["Node.js", "SQLite"],
    keywords: [
      "idempotency key example",
      "prevent double charge",
      "payment api design",
      "idempotent post request",
      "build a payment api",
      "retry payment safely",
      "idempotency node js",
      "duplicate request handling",
      "payment timeout handling",
      "crash recovery payments",
    ],
    whatYoullBuild: [
      "A double charge you cause on purpose, so you know it when you see it",
      "Payments that can be sent twenty times and count once",
      "A shop that finishes its open payments after a crash",
    ],
    relatedTopicSlugs: ["idempotency", "financial-ledger", "retries-backoff"],
  },
];

export function getBuildProject(slug: string) {
  return buildProjects.find((project) => project.slug === slug);
}
