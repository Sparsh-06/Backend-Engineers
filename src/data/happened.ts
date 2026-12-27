/**
 * What Just Happened - the npm package. The page at /happened, its demo and
 * the homepage band read from here. Wording in `breakages` is copied from the
 * tool's own output (0.1.0-beta.2), so update it if the package's words change.
 */
export const HAPPENED = {
  npm: "@backendengineer.in/happened",
  npmUrl: "https://www.npmjs.com/package/@backendengineer.in/happened",
  install: "npm install @backendengineer.in/happened@beta",
} as const;

export type Breakage = {
  id: "pay" | "login" | "orders";
  /** The button in the demo shop. */
  button: string;
  /** What the server box says. */
  stop: string;
  /** "crash" answers 500, "cookie" is refused by the browser, "stuck" never answers. */
  kind: "crash" | "cookie" | "stuck";
  note?: string;
  title: string;
  why: string;
  where?: string;
  fix: string;
  code?: string;
  lesson: { slug: string; title: string };
};

export const breakages: Breakage[] = [
  {
    id: "pay",
    button: "Pay ₹1,499",
    stop: "/api/pay",
    kind: "crash",
    title: "/api/pay crashed on the server",
    why: "It tried to use \"last4\" on something that is missing. Often the database found no row, or the request did not contain that field.",
    where: "server.js, line 10",
    fix: "Check that it exists before using \".last4\", and answer with 404 or 400 when it does not.",
    lesson: { slug: "nodejs-error-handling", title: "Error handling in Node.js" },
  },
  {
    id: "login",
    button: "Log in",
    stop: "/api/login",
    kind: "cookie",
    title: "The browser refused the cookie \"session\"",
    why: "It says SameSite=None, but Secure is missing. The browser only accepts the two together.",
    fix: "Add Secure when your server sets this cookie.",
    code: "SameSite=None; Secure",
    lesson: { slug: "auth-and-security", title: "Auth and security" },
  },
  {
    id: "orders",
    button: "My orders",
    stop: "checkStock",
    kind: "stuck",
    note: "4.0 s",
    title: "checkStock never let go of the request",
    why: "Most likely: checkStock did not call next() and did not send an answer, so the request is stuck there.",
    fix: "Call next() when it is done.",
    code: "function check(req, res, next) {\n  // your code\n  next()\n}",
    lesson: { slug: "what-is-middleware", title: "What is middleware, really?" },
  },
];

const clientLines =
  "import { happened } from '@backendengineer.in/happened/client'\nhappened('http://localhost:3000')";

export const frontends: { name: string; file: string; code: string; note?: string }[] = [
  { name: "React / Vue", file: "top of src/main.jsx, main.tsx or main.js", code: clientLines },
  {
    name: "Next.js",
    file: "a new file, instrumentation-client.ts",
    code: clientLines,
    note: "Next.js 15.3 or newer. Put the file next to package.json, or inside src if you have one.",
  },
  { name: "Angular", file: "top of src/main.ts", code: clientLines },
  {
    name: "Plain HTML",
    file: "top of <head>",
    code: "<script src=\"http://localhost:3000/__happened/dot.js\"></script>",
    note: "Nothing to install for this one. Remove the tag before you publish.",
  },
];

export const backendCode =
  "const happened = require('@backendengineer.in/happened')\n\napp.use(happened())   // before your routes";

export const explains = {
  server: [
    "Crashes, with the exact line",
    "Middleware that forgot next()",
    "Too many database queries (N+1)",
    "Slow queries and slow outside calls",
    "Database errors",
    "Wrong addresses, with a \"did you mean\"",
    "The whole server going down",
  ],
  browser: [
    "Cookies that were refused",
    "Cookies that were forgotten or never deleted",
    "\"Not logged in\" replies",
    "CORS",
    "Bad values in localStorage",
    "Errors in your page's code",
  ],
};
