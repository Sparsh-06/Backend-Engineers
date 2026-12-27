export type GlossaryTerm = {
  term: string;
  slug: string;
  definition: string;
  /** Slug of a full topic lesson on this term, if one exists. */
  relatedTopicSlug?: string;
  /** An everyday word, like "process". Listed in the glossary, but not linked automatically in lessons. */
  quiet?: boolean;
};

export const glossaryTerms: GlossaryTerm[] = [
  {
    term: "ACID",
    slug: "acid",
    definition:
      "Four promises a database makes about a transaction: it happens completely or not at all, it never breaks your rules, it doesn't mix with others running at the same time, and once it's saved it stays saved.",
    relatedTopicSlug: "acid-transactions",
  },
  {
    term: "API",
    slug: "api",
    definition:
      "A defined way for one piece of code to ask another to do something, without needing to know how it happens internally. Not a specific technology - a function signature, a library's exports, and a REST endpoint are all APIs.",
    relatedTopicSlug: "what-is-an-api",
  },
  {
    term: "API gateway",
    slug: "api-gateway",
    definition:
      "One front door for many services. It checks who you are, applies limits and sends you to the right service, so that each service doesn't have to do it again.",
    relatedTopicSlug: "api-gateway",
  },
  {
    term: "At-least-once delivery",
    slug: "at-least-once-delivery",
    definition:
      "A queue's promise that a message will arrive, maybe more than once. It's what most queues give you, and it's why the code that handles a message should cope with seeing it twice.",
    relatedTopicSlug: "delivery-semantics",
  },
  {
    term: "Authentication",
    slug: "authentication",
    definition:
      "Checking who you are, for example with a password. It comes before authorization, which asks what you're allowed to do.",
    relatedTopicSlug: "auth-and-security",
  },
  {
    term: "Authorization",
    slug: "authorization",
    definition:
      "Checking what you're allowed to do. You can be logged in as yourself, which is authentication, and still not be allowed to see somebody else's invoice.",
    relatedTopicSlug: "auth-and-security",
  },
  {
    term: "Autoscaling",
    slug: "autoscaling",
    definition:
      "Adding servers by itself when it gets busy, and removing them when it's quiet. It needs a signal to follow, like how hard the processors work or how long a queue is.",
    relatedTopicSlug: "kubernetes",
  },
  {
    term: "Availability",
    slug: "availability",
    definition:
      "How much of the time a system answers. \"Three nines,\" or 99.9 percent, still allows about 43 minutes of silence a month.",
    relatedTopicSlug: "fault-tolerance",
  },
  {
    term: "B-tree",
    slug: "b-tree",
    definition:
      "A sorted tree that's very wide and only a few levels deep. Most databases use it for indexes, because finding one row in millions takes just a handful of reads.",
    relatedTopicSlug: "b-trees",
  },
  {
    term: "Backpressure",
    slug: "backpressure",
    definition:
      "What happens when a fast producer sends data faster than a slow consumer can process it. Without a mechanism to signal 'slow down,' the unconsumed data piles up in memory until something breaks.",
    relatedTopicSlug: "nodejs-streams",
  },
  {
    term: "Batching",
    slug: "batching",
    definition:
      "Doing many small things in one go. Sending 100 rows in one insert is much quicker than 100 inserts, because you pay for the trip only once.",
  },
  {
    term: "Blocking",
    slug: "blocking",
    definition:
      "A function call that stops all other work until it finishes - like a phone call where you wait in silence for an answer. The opposite of non-blocking, where you start the work and move on immediately.",
    relatedTopicSlug: "sync-vs-async",
  },
  {
    term: "Bloom filter",
    slug: "bloom-filter",
    definition:
      "A tiny memory of what you've seen. It can say \"definitely not\" or \"probably yes,\" and never needs to store the things themselves. Databases use it to skip files that can't hold what you're looking for.",
    relatedTopicSlug: "bloom-filters",
  },
  {
    term: "Bulkhead",
    slug: "bulkhead",
    definition:
      "Giving each part of a system its own share of connections or threads, so that one stuck part can't use up everything. The name comes from ships, whose walls keep one leak from flooding every room.",
    relatedTopicSlug: "fault-tolerance",
  },
  {
    term: "Cache",
    slug: "cache",
    definition:
      "A copy of data kept somewhere faster to read from than its original source, so repeated requests don't have to pay the full cost every time. Deliberately allowed to be wrong or empty - a cache miss should never be treated as an error.",
    relatedTopicSlug: "cache-placement",
  },
  {
    term: "Cache stampede",
    slug: "cache-stampede",
    definition:
      "A popular cached value expires, and suddenly everyone asks the database for it in the same second. You prevent it by letting one request fetch it while the others wait.",
    relatedTopicSlug: "cache-invalidation",
  },
  {
    term: "Canary release",
    slug: "canary-release",
    definition:
      "Giving a new version to a few users first and watching what happens. If something breaks, only those few saw it.",
    relatedTopicSlug: "kubernetes",
  },
  {
    term: "CAP theorem",
    slug: "cap-theorem",
    definition:
      "The rule that a distributed system can't guarantee Consistency, Availability, and Partition tolerance all at once during a network split - it has to give one up. Partition tolerance usually isn't optional, so in practice the real choice is between consistency and availability.",
    relatedTopicSlug: "consensus",
  },
  {
    term: "CDN",
    slug: "cdn",
    definition:
      "Copies of your files on servers all over the world. Visitors get them from somewhere nearby, which is faster for them and less work for you.",
    relatedTopicSlug: "cdn-acceleration",
  },
  {
    term: "Change data capture",
    slug: "change-data-capture",
    definition:
      "Reading a database's own log of changes and passing them on as events. Other systems stay up to date without your code having to tell them.",
    relatedTopicSlug: "event-patterns",
  },
  {
    term: "Circuit breaker",
    slug: "circuit-breaker",
    definition:
      "A safeguard that stops calling a dependency after it fails too many times, failing fast instead of piling up retries against something that's already down. It closes again on its own once the dependency looks healthy.",
    relatedTopicSlug: "fault-tolerance",
  },
  {
    term: "Client-server model",
    slug: "client-server-model",
    definition:
      "The basic shape of almost every network interaction: whoever asks is the client, whoever answers is the server. Roles, not fixed machines - the same program can be both depending on which direction you look.",
    relatedTopicSlug: "client-server-model",
  },
  {
    term: "Clock skew",
    slug: "clock-skew",
    definition:
      "Two computers never agree on the time exactly. That's why \"the later timestamp wins\" can quietly pick the wrong one.",
  },
  {
    term: "Cold start",
    slug: "cold-start",
    definition:
      "The extra delay a serverless function or freshly started process takes on its first request, because the runtime has to initialize before any real work happens. Later ('warm') requests skip that cost.",
    relatedTopicSlug: "serverless",
  },
  {
    term: "Concurrency",
    slug: "concurrency",
    definition:
      "Multiple tasks in progress at once, not necessarily happening at the exact same instant - like juggling several conversations by switching between them. Different from parallelism, which means truly simultaneous.",
    relatedTopicSlug: "sync-vs-async",
  },
  {
    term: "Connection pooling",
    slug: "connection-pooling",
    definition:
      "Reusing a small set of already-open database connections across many requests, instead of opening and closing a new one every time - opening a connection is far more expensive than using one that's already there.",
    relatedTopicSlug: "connection-pooling",
  },
  {
    term: "Consensus",
    slug: "consensus",
    definition:
      "How a group of machines agree on a single value or decision even when some of them might be slow, unreachable, or lying about their state. The hard problem underneath things like leader election and distributed locks.",
    relatedTopicSlug: "consensus",
  },
  {
    term: "Consistent hashing",
    slug: "consistent-hashing",
    definition:
      "A way of mapping keys to servers so that adding or removing one server only reshuffles a small fraction of keys, not nearly all of them. What makes it practical to grow or shrink a cache or shard set without a mass migration.",
    relatedTopicSlug: "consistent-hashing",
  },
  {
    term: "Container",
    slug: "container",
    definition:
      "A program packed together with everything it needs to run. It shares the operating system's core with its neighbours, so it starts in a moment and is much lighter than a virtual machine.",
    relatedTopicSlug: "virtualization-containers",
    quiet: true,
  },
  {
    term: "Content negotiation",
    slug: "content-negotiation",
    definition:
      "The client says which formats it understands, in headers like Accept, and the server picks one it can offer.",
    relatedTopicSlug: "http-basics",
  },
  {
    term: "Cookie",
    slug: "cookie",
    definition:
      "A small piece of text a server asks your browser to keep. The browser sends it back with every request, and that's how a website remembers that you're logged in.",
    relatedTopicSlug: "auth-and-security",
  },
  {
    term: "CORS",
    slug: "cors",
    definition:
      "The browser's rule about which websites may read answers from your API. It protects the people using a browser, and it doesn't stop anyone calling your API from a script.",
    relatedTopicSlug: "auth-and-security",
  },
  {
    term: "CQRS",
    slug: "cqrs",
    definition:
      "Using one shape of data for writing and another for reading. It helps when the two needs are very different, and it costs you a delay between them.",
    relatedTopicSlug: "event-patterns",
  },
  {
    term: "CSRF",
    slug: "csrf",
    definition:
      "A trick where another website makes your browser send a request with your cookies. SameSite cookies and hidden tokens in forms prevent it.",
    relatedTopicSlug: "auth-and-security",
  },
  {
    term: "Database transaction",
    slug: "database-transaction",
    definition:
      "A group of changes that happen together or not at all. Money leaves one account and arrives in another, and never just the first half.",
    relatedTopicSlug: "acid-transactions",
  },
  {
    term: "Dead letter queue",
    slug: "dead-letter-queue",
    definition:
      "A holding queue for messages that failed processing too many times, so a broken message isn't retried forever or silently dropped - it gets set aside for a human or a separate process to look at.",
    relatedTopicSlug: "dead-letter-queues",
  },
  {
    term: "Deadlock",
    slug: "deadlock",
    definition:
      "Two workers each hold what the other needs, and both wait forever. Databases notice this and end one of them. Always taking locks in the same order prevents most of it.",
    relatedTopicSlug: "isolation-levels",
  },
  {
    term: "Denormalization",
    slug: "denormalization",
    definition:
      "Storing the same fact in more than one place on purpose, so that reading is quick. The price is that you have to update every copy.",
    relatedTopicSlug: "database-scaling",
  },
  {
    term: "Distributed lock",
    slug: "distributed-lock",
    definition:
      "A way for several servers to agree that only one of them may do something right now. It should always expire by itself, because the server holding it can crash.",
    relatedTopicSlug: "redis",
  },
  {
    term: "Distributed tracing",
    slug: "distributed-tracing",
    definition:
      "Following one request through every service it touches, with timings. It answers \"where did those two seconds go?\"",
    relatedTopicSlug: "logging-tracing",
  },
  {
    term: "DNS",
    slug: "dns",
    definition:
      "The system that turns a human-readable hostname into the numeric IP address computers actually use to route traffic. The internet's phonebook, distributed across a chain of servers rather than kept in one place.",
    relatedTopicSlug: "url-to-response",
  },
  {
    term: "Durability",
    slug: "durability",
    definition:
      "Once the database says \"saved,\" it stays saved, even if the power goes out one second later.",
    relatedTopicSlug: "acid-transactions",
  },
  {
    term: "Encryption at rest",
    slug: "encryption-at-rest",
    definition:
      "Data is stored scrambled, so that a stolen disk is useless without the key.",
    relatedTopicSlug: "object-storage",
  },
  {
    term: "Endpoint",
    slug: "endpoint",
    definition:
      "One address in your API that does one thing, like GET /orders/42.",
    relatedTopicSlug: "rest-openapi",
    quiet: true,
  },
  {
    term: "Environment variable",
    slug: "environment-variable",
    definition:
      "A setting that lives outside your code, like a database password. The same code can then run on your laptop and in production.",
    relatedTopicSlug: "environment-variables",
  },
  {
    term: "Event loop",
    slug: "event-loop",
    definition:
      "The mechanism that lets a single-threaded runtime like Node.js handle many operations at once by never sitting idle - it starts slow work, moves on, and comes back when a result is ready.",
    relatedTopicSlug: "nodejs-event-loop",
  },
  {
    term: "Event sourcing",
    slug: "event-sourcing",
    definition:
      "Saving everything that happened, and not just where things stand now. A bank account works like this: the balance is worked out from the list of payments.",
    relatedTopicSlug: "event-patterns",
  },
  {
    term: "Eventual consistency",
    slug: "eventual-consistency",
    definition:
      "A guarantee that if no new writes happen, every replica of the data will eventually agree - just not necessarily the instant a write happens. The tradeoff distributed systems make for speed and availability over always being perfectly up to date.",
    relatedTopicSlug: "database-scaling",
  },
  {
    term: "Exactly-once processing",
    slug: "exactly-once-processing",
    definition:
      "The effect of a message happens one time, even if the message arrives twice. Nobody can promise a single delivery, so you get there with retries and idempotency.",
    relatedTopicSlug: "delivery-semantics",
  },
  {
    term: "Exponential backoff",
    slug: "exponential-backoff",
    definition:
      "Waiting longer after each failed try: one second, two, four, eight. A struggling server gets room to recover.",
    relatedTopicSlug: "retries-backoff",
  },
  {
    term: "Failover",
    slug: "failover",
    definition:
      "Switching to a spare when the main one breaks. A failover you've never practised is only a hope.",
    relatedTopicSlug: "fault-tolerance",
  },
  {
    term: "Fan-out",
    slug: "fan-out",
    definition:
      "One thing turns into many. A message in a group of 200 people becomes 200 deliveries, and that's where chat and social apps get expensive.",
    relatedTopicSlug: "chat-system",
  },
  {
    term: "Feature flag",
    slug: "feature-flag",
    definition:
      "A toggle that turns a piece of functionality on or off without a new deploy, used to roll out changes gradually, run experiments, or kill a broken feature instantly.",
  },
  {
    term: "Foreign key",
    slug: "foreign-key",
    definition:
      "A column that points to a row in another table. The database makes sure it really exists, so you can't have an order for a customer who isn't there.",
  },
  {
    term: "Garbage collection",
    slug: "garbage-collection",
    definition:
      "The automatic process of reclaiming memory that's no longer reachable by any part of a running program, so developers don't have to manually free it. A memory leak happens when code keeps a reference to something it's actually done with.",
    relatedTopicSlug: "nodejs-gc",
  },
  {
    term: "Goroutine",
    slug: "goroutine",
    definition:
      "Go's very light version of a thread. It starts with a few kilobytes of memory, so a program can have hundreds of thousands of them.",
    relatedTopicSlug: "go-scheduler",
  },
  {
    term: "Graceful shutdown",
    slug: "graceful-shutdown",
    definition:
      "A server that's told to stop takes no new work, finishes what it has, and then leaves. Without it, every update cuts off a few people in the middle of something.",
    relatedTopicSlug: "kubernetes",
  },
  {
    term: "GraphQL",
    slug: "graphql",
    definition:
      "A way to ask an API for exactly the fields you want, in one request. The client decides the shape of the answer.",
    relatedTopicSlug: "graphql",
  },
  {
    term: "gRPC",
    slug: "grpc",
    definition:
      "A way for services to call each other's functions over the network, with small binary messages and a strict contract. It's common between servers and rare in browsers.",
    relatedTopicSlug: "grpc-protobuf",
  },
  {
    term: "Hash",
    slug: "hash",
    definition:
      "A fingerprint of some data. The same input always gives the same one, and you can't work backwards from it. Passwords are stored this way, with a slow kind made for the job.",
  },
  {
    term: "Health check",
    slug: "health-check",
    definition:
      "A small address that says whether a server is fine. Load balancers ask it every few seconds, and stop sending people to one that doesn't answer.",
    relatedTopicSlug: "load-balancing",
  },
  {
    term: "Heap",
    slug: "heap",
    definition:
      "The part of memory for things that have to live for a while. Someone has to clean it up later, usually a garbage collector. The word also names a data structure that always knows its smallest item.",
    relatedTopicSlug: "go-memory",
    quiet: true,
  },
  {
    term: "Horizontal scaling",
    slug: "horizontal-scaling",
    definition:
      "Handling more load by adding more machines running the same code, instead of making one machine bigger (vertical scaling). Usually the more sustainable path at real scale, but it only works if no server is the only place holding unique state.",
    relatedTopicSlug: "vertical-horizontal-scaling",
  },
  {
    term: "Hot partition",
    slug: "hot-partition",
    definition:
      "One shard gets far more traffic than the others, because of one very popular customer or a badly chosen key. The rest sit idle while it struggles.",
    relatedTopicSlug: "database-scaling",
  },
  {
    term: "HTTP status code",
    slug: "http-status-code",
    definition:
      "The three-digit number in every answer. 2xx means it worked, 3xx means look elsewhere, 4xx means you made a mistake, and 5xx means the server did.",
    relatedTopicSlug: "http-basics",
  },
  {
    term: "Idempotency",
    slug: "idempotency",
    definition:
      "The property of an operation where doing it multiple times has the same effect as doing it once - like pressing an elevator button repeatedly. Critical for safely retrying requests over an unreliable network.",
    relatedTopicSlug: "idempotency",
  },
  {
    term: "Index",
    slug: "index",
    definition:
      "A sorted extra list that helps a database find rows without reading the whole table. Like the one at the back of a book, it takes space and has to be updated.",
    relatedTopicSlug: "database-indexing",
    quiet: true,
  },
  {
    term: "Isolation level",
    slug: "isolation-level",
    definition:
      "How much transactions may notice of each other while they run. Stricter means fewer surprises and more waiting.",
    relatedTopicSlug: "isolation-levels",
  },
  {
    term: "Jitter",
    slug: "jitter",
    definition:
      "A bit of randomness added to a waiting time. Without it, a thousand clients that failed together also come back together.",
    relatedTopicSlug: "retries-backoff",
  },
  {
    term: "JWT",
    slug: "jwt",
    definition:
      "A signed note that says who you are. Any server can check it without asking a database, and for the same reason it's hard to cancel before it expires.",
    relatedTopicSlug: "auth-and-security",
  },
  {
    term: "Kubernetes",
    slug: "kubernetes",
    definition:
      "A system that keeps your containers running. You describe what you want, like three copies of this app, and it keeps making that true.",
    relatedTopicSlug: "kubernetes",
  },
  {
    term: "Latency",
    slug: "latency",
    definition:
      "How long one specific operation takes to complete, from request to response. Different from throughput, which measures total work done over time - a system can be excellent at one and mediocre at the other.",
    relatedTopicSlug: "latency-vs-throughput",
  },
  {
    term: "Leader election",
    slug: "leader-election",
    definition:
      "The process a distributed system uses to pick one node to coordinate a task - like accepting writes - and to automatically pick a new one if that node disappears.",
    relatedTopicSlug: "consensus",
  },
  {
    term: "Load balancer",
    slug: "load-balancer",
    definition:
      "A component that sits in front of multiple servers and distributes incoming requests across them, so no single machine gets overwhelmed and a crashed instance doesn't take the whole system down.",
    relatedTopicSlug: "load-balancing",
  },
  {
    term: "Long polling",
    slug: "long-polling",
    definition:
      "The client asks for news, and the server keeps the request open until there is some. It works everywhere, even where WebSockets don't.",
    relatedTopicSlug: "realtime-communication",
  },
  {
    term: "LRU",
    slug: "lru",
    definition:
      "Least recently used. When a cache is full, the thing nobody has touched for the longest time goes first.",
    relatedTopicSlug: "lru-cache",
  },
  {
    term: "LSM tree",
    slug: "lsm-tree",
    definition:
      "A way to store data that makes writing very quick. New data goes to memory and then to disk in sorted files, which are merged later in the background.",
    relatedTopicSlug: "lsm-trees",
  },
  {
    term: "Message queue",
    slug: "message-queue",
    definition:
      "A component that lets one part of a system hand off work to another without waiting for it to finish immediately - the sender moves on right away, and a separate worker processes the job whenever it gets to it.",
    relatedTopicSlug: "queues-vs-streams",
  },
  {
    term: "Microservice",
    slug: "microservice",
    definition:
      "A small program that does one job and can be updated on its own. You gain independence between teams, and you pay for it with network calls where there used to be function calls.",
  },
  {
    term: "Middleware",
    slug: "middleware",
    definition:
      "Code that runs between a request arriving and your actual logic handling it - checking auth, logging, parsing the body. A pipeline of small steps a request passes through before reaching its final handler.",
    relatedTopicSlug: "what-is-middleware",
  },
  {
    term: "Monolith",
    slug: "monolith",
    definition:
      "One program that does everything. It's the simplest way to begin, and for many companies the right way to stay.",
  },
  {
    term: "mTLS",
    slug: "mtls",
    definition:
      "Normal TLS checks only the server. With mutual TLS, both sides show a certificate, so a service knows for sure who's calling.",
    relatedTopicSlug: "network-gateways",
  },
  {
    term: "Multi-tenancy",
    slug: "multi-tenancy",
    definition:
      "Many customers share one system, and each sees only their own data. Forgetting one WHERE clause is the classic way to break it.",
  },
  {
    term: "N+1 query",
    slug: "n-1-query",
    definition:
      "You load a list with one query, and then run one more for every item in it. A hundred orders become 101 trips to the database.",
    relatedTopicSlug: "graphql",
  },
  {
    term: "NAT gateway",
    slug: "nat-gateway",
    definition:
      "Lets servers in a private network reach the internet, while nobody outside can start a connection to them.",
    relatedTopicSlug: "network-gateways",
  },
  {
    term: "OAuth",
    slug: "oauth",
    definition:
      "A way to let one app use another for you, without giving it your password. \"Log in with Google\" is built on top of it.",
    relatedTopicSlug: "auth-and-security",
  },
  {
    term: "Object storage",
    slug: "object-storage",
    definition:
      "A huge place for files, like photos, videos and backups. You save and fetch them by name over HTTP. Amazon S3 is the best known one.",
    relatedTopicSlug: "object-storage",
  },
  {
    term: "Observability",
    slug: "observability",
    definition:
      "The ability to understand what's happening inside a running system from what it outputs - logs, metrics, and traces - without having to guess or reproduce the problem locally.",
    relatedTopicSlug: "metrics",
  },
  {
    term: "Optimistic locking",
    slug: "optimistic-locking",
    definition:
      "Nobody waits. Each row has a version number, and you save only if it's still the one you read. If it isn't, somebody was quicker, and you try again.",
    relatedTopicSlug: "isolation-levels",
  },
  {
    term: "P99 latency",
    slug: "p99-latency",
    definition:
      "The response time below which 99% of requests complete. A more honest performance number than an average, because averages hide how badly the slowest fraction of requests are actually doing.",
    relatedTopicSlug: "latency-vs-throughput",
  },
  {
    term: "Pagination",
    slug: "pagination",
    definition:
      "Giving out a long list page by page. \"Everything after this item\" stays quick on page 5,000, and \"skip 100,000 rows\" doesn't.",
    relatedTopicSlug: "rest-openapi",
  },
  {
    term: "Partition key",
    slug: "partition-key",
    definition:
      "The value that decides which shard a row lives on. Choose one that spreads evenly and that your queries already know.",
    relatedTopicSlug: "database-scaling",
  },
  {
    term: "Pessimistic locking",
    slug: "pessimistic-locking",
    definition:
      "You lock a row before you change it, and everybody else waits until you're done. It's safe and simple, and slow when many people want the same row.",
    relatedTopicSlug: "isolation-levels",
  },
  {
    term: "Port",
    slug: "port",
    definition:
      "A number that says which program on a computer a message is for. The address finds the building, and the port finds the door.",
    relatedTopicSlug: "what-is-a-server",
    quiet: true,
  },
  {
    term: "Prepared statement",
    slug: "prepared-statement",
    definition:
      "A query with gaps for the values. The database gets the query and the values separately, so nothing a user types can turn into a command.",
  },
  {
    term: "Process",
    slug: "process",
    definition:
      "A running program with its own memory. If one crashes, the others carry on.",
    relatedTopicSlug: "nodejs-worker-threads",
    quiet: true,
  },
  {
    term: "Pub/Sub",
    slug: "pub-sub",
    definition:
      "A sender announces something, and everyone who's interested hears it. The sender doesn't know who they are or how many.",
    relatedTopicSlug: "event-patterns",
  },
  {
    term: "Quorum",
    slug: "quorum",
    definition:
      "A majority that has to agree before something counts. With five servers that's three, so two can fail and the system goes on.",
    relatedTopicSlug: "consensus",
  },
  {
    term: "Race condition",
    slug: "race-condition",
    definition:
      "The result depends on who happens to be faster. Two people buy the last ticket, both checks say \"one left,\" and you've sold it twice.",
    relatedTopicSlug: "acid-transactions",
  },
  {
    term: "Rate limiting",
    slug: "rate-limiting",
    definition:
      "Deliberately capping how many requests a client can make in a given time window, to keep a shared system fair and stable instead of letting one client's traffic degrade it for everyone else.",
    relatedTopicSlug: "rate-limiting",
  },
  {
    term: "Read replica",
    slug: "read-replica",
    definition:
      "A copy of the database that only answers questions. It takes work off the main one, and it can be a moment behind.",
    relatedTopicSlug: "database-scaling",
  },
  {
    term: "Replication",
    slug: "replication",
    definition:
      "Keeping copies of the same data on multiple machines, so a single disk or server failing doesn't mean the data is gone, and reads can be spread across more than one place.",
    relatedTopicSlug: "database-scaling",
  },
  {
    term: "Reverse proxy",
    slug: "reverse-proxy",
    definition:
      "A server that stands in front of yours and takes the visitors. It handles things like HTTPS and compression, and your app only sees tidy requests.",
    relatedTopicSlug: "proxies",
  },
  {
    term: "Rolling update",
    slug: "rolling-update",
    definition:
      "Replacing servers with a new version one by one, so there's always someone there to answer.",
    relatedTopicSlug: "kubernetes",
  },
  {
    term: "Round robin",
    slug: "round-robin",
    definition:
      "Taking turns: the first request goes to server one, the next to server two, and so on. It's fair as long as all requests are about the same size.",
    relatedTopicSlug: "load-balancing",
  },
  {
    term: "Saga",
    slug: "saga",
    definition:
      "A long job across several services, done as small steps. If step four fails, you undo the first three with new steps, like a refund for a charge.",
    relatedTopicSlug: "event-patterns",
    quiet: true,
  },
  {
    term: "Serialization",
    slug: "serialization",
    definition:
      "Turning data in memory into something you can send or save, like JSON. The way back is called deserialization.",
    relatedTopicSlug: "json-and-serialization",
  },
  {
    term: "Serverless",
    slug: "serverless",
    definition:
      "You upload a function, and the cloud runs it when somebody needs it. There are servers, but they're not your problem, and neither is paying for them when nothing happens.",
    relatedTopicSlug: "serverless",
  },
  {
    term: "Service discovery",
    slug: "service-discovery",
    definition:
      "How services find each other when their addresses keep changing. Usually you ask for a name, and something keeps track of who's behind it.",
    relatedTopicSlug: "kubernetes",
  },
  {
    term: "Service level objective",
    slug: "service-level-objective",
    definition:
      "The goal you set for yourself, like \"99.9 percent of requests work.\" What's left is your budget for things going wrong, and you can spend it on moving faster.",
    relatedTopicSlug: "metrics",
  },
  {
    term: "Session",
    slug: "session",
    definition:
      "What a server remembers about you between two requests. Your browser holds only a random number that points to it.",
    relatedTopicSlug: "auth-and-security",
    quiet: true,
  },
  {
    term: "Sharding",
    slug: "sharding",
    definition:
      "Splitting a single large database into multiple smaller pieces, each holding a subset of the data, so no one machine has to hold or serve all of it. Usually split by some key, like user ID or region.",
    relatedTopicSlug: "database-scaling",
  },
  {
    term: "Single point of failure",
    slug: "single-point-of-failure",
    definition:
      "The one part that takes everything down with it. Look for it by asking of each box in your drawing: what if this one is gone?",
    relatedTopicSlug: "fault-tolerance",
  },
  {
    term: "Socket",
    slug: "socket",
    definition:
      "The live, two-way connection between one specific client and a server. A port routes traffic to a process; a socket is the individual, ongoing conversation happening on top of that port.",
    relatedTopicSlug: "what-is-a-server",
  },
  {
    term: "Split brain",
    slug: "split-brain",
    definition:
      "The network breaks in half, and both halves think they're in charge. Both accept changes, and later nobody knows which are right. A quorum prevents it.",
    relatedTopicSlug: "consensus",
  },
  {
    term: "SQL injection",
    slug: "sql-injection",
    definition:
      "Someone types a piece of a database command into your form, and your code runs it. Prepared statements prevent it completely.",
  },
  {
    term: "Statelessness",
    slug: "statelessness",
    definition:
      "A design where no individual server process is the only place that remembers something about a client. State gets pushed to the client (a token) or shared storage (Redis, a database), so any server can handle any request.",
    relatedTopicSlug: "statelessness",
  },
  {
    term: "Tail latency",
    slug: "tail-latency",
    definition:
      "How slow the slowest few requests are. If a page needs 50 calls, it almost always meets one of them, so the rare slow case becomes the normal one.",
    relatedTopicSlug: "latency-vs-throughput",
  },
  {
    term: "TCP",
    slug: "tcp",
    definition:
      "The part of the internet that makes sure everything arrives, complete and in order. It numbers the pieces and sends lost ones again.",
    relatedTopicSlug: "tcp-ip-tls",
  },
  {
    term: "Thread pool",
    slug: "thread-pool",
    definition:
      "A fixed group of workers that share the jobs. When all are busy, new jobs wait in line, and nobody starts ten thousand threads.",
    relatedTopicSlug: "nodejs-async-io",
  },
  {
    term: "Throughput",
    slug: "throughput",
    definition:
      "The total amount of work a system completes over a given period - requests per second, jobs processed per hour. Optimizing for throughput can sometimes make individual latency worse, and vice versa.",
    relatedTopicSlug: "latency-vs-throughput",
  },
  {
    term: "Thundering herd",
    slug: "thundering-herd",
    definition:
      "Everybody arrives at once, for example when a server comes back and all clients reconnect in the same second. It often goes straight down again.",
    relatedTopicSlug: "retries-backoff",
  },
  {
    term: "TLS handshake",
    slug: "tls-handshake",
    definition:
      "The exchange that happens right after a connection opens, where a client and server agree on encryption keys before any real data is sent - the reason HTTPS costs a bit more time upfront than plain HTTP.",
    relatedTopicSlug: "url-to-response",
  },
  {
    term: "Token bucket",
    slug: "token-bucket",
    definition:
      "A rate limit with some patience. Tokens drip into a bucket, and each request takes one. You can save up for a short burst, but not for a flood.",
    relatedTopicSlug: "rate-limiter-api",
  },
  {
    term: "TTL",
    slug: "ttl",
    definition:
      "Time to live. How long something may be kept before it counts as too old.",
    relatedTopicSlug: "cache-invalidation",
  },
  {
    term: "UDP",
    slug: "udp",
    definition:
      "Sends data without checking whether it arrived. That makes it quick, which suits calls and games, where a late piece is no use anyway.",
    relatedTopicSlug: "http-evolution",
  },
  {
    term: "Vertical scaling",
    slug: "vertical-scaling",
    definition:
      "Getting a bigger machine. Nothing in your code changes, and that's its charm. One day there's no bigger one.",
    relatedTopicSlug: "vertical-horizontal-scaling",
  },
  {
    term: "Virtual machine",
    slug: "virtual-machine",
    definition:
      "A whole pretend computer inside a real one, with its own operating system. It's heavier than a container, and better separated from its neighbours.",
    relatedTopicSlug: "virtualization-containers",
  },
  {
    term: "VPC",
    slug: "vpc",
    definition:
      "Your own fenced-off network inside a cloud. You decide what can come in, what can go out, and which servers can see each other.",
    relatedTopicSlug: "vpc-architecture",
  },
  {
    term: "Webhook",
    slug: "webhook",
    definition:
      "Someone calls you when there's news. You give a service an address, and it sends a request there when, say, a payment went through.",
    relatedTopicSlug: "realtime-communication",
  },
  {
    term: "WebSocket",
    slug: "websocket",
    definition:
      "A connection that stays open so both sides can speak at any time. Chats and live scores use it.",
    relatedTopicSlug: "realtime-communication",
  },
  {
    term: "Worker thread",
    slug: "worker-thread",
    definition:
      "A separate JavaScript thread inside the same process, used to run CPU-heavy work without freezing the main event loop. Different from spinning up more processes (Cluster), which duplicates the whole app instead.",
    relatedTopicSlug: "nodejs-worker-threads",
  },
  {
    term: "Write-ahead log",
    slug: "write-ahead-log",
    definition:
      "A durability trick where a database writes down what it's about to do, in an append-only log, before actually changing anything - so after a crash it can replay the log and recover exactly where it left off.",
    relatedTopicSlug: "acid-transactions",
  },
];

export function getGlossaryTerm(slug: string) {
  return glossaryTerms.find((entry) => entry.slug === slug);
}
