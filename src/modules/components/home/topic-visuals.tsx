import type { ReactNode } from "react";
import CacheScene from "./cache-scene";
import EventLoopScene from "./event-loop-scene";
import RateLimitScene from "./rate-limit-scene";
import RequestScene from "./request-scene";
import TreeScene from "./tree-scene";

export const topicVisuals: Record<string, { label: string; visual: ReactNode }> = {
  "backend-fundamentals": { label: "Request and response", visual: <RequestScene /> },
  "language-runtimes": { label: "Event loop", visual: <EventLoopScene /> },
  "protocols-and-apis": { label: "Rate limiting", visual: <RateLimitScene /> },
  "algorithms-in-backend": { label: "Finding 42 in a B-tree", visual: <TreeScene /> },
  "data-storage": { label: "Caching", visual: <CacheScene /> },
};
