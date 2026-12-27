/**
 * Follows a build project like a reader would: creates every file, runs every
 * command, and compares the output with what the guide promises.
 *
 *   node scripts/try-build.mjs job-queue
 *
 * It uses the ports of the guide (3000, 3001, 4000...), so stop your own
 * servers first. See src/lib/build-guide.ts for how the guides are marked up.
 * Extra words that only this script reads: `start2` (Terminal 2 keeps running),
 * `sleep=3` (wait first), `show-server` (compare with Terminal 1's output), and
 * on <Expect>: `wait="9"`, `manual` and `note` (output differs, look yourself).
 */
import { spawn } from "node:child_process";
import { closeSync, existsSync, mkdirSync, mkdtempSync, openSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { applyFence } from "../src/lib/build-guide.ts";

const slug = process.argv[2];
const guide = readFileSync(join(import.meta.dirname, `../src/content/build/${slug}.mdx`), "utf8");
const root = mkdtempSync(join(tmpdir(), `${slug}-`));
const servers = {};
const tally = { same: 0, look: 0, wrong: 0 };
let cwd = root;
let shown = { output: "" };
let count = 0;

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function run(command) {
  const log = join(root, `.log-${++count}`);
  const fd = openSync(log, "w");
  const child = spawn("bash", ["-c", command], { cwd, stdio: ["ignore", fd, fd], detached: true });
  closeSync(fd);
  return { child, log };
}

async function stop(terminal) {
  if (!servers[terminal]) return;
  try {
    process.kill(-servers[terminal].child.pid, "SIGKILL");
  } catch {} // it already ended
  delete servers[terminal];
  await wait(150);
}

async function runCommand(title, meta, code) {
  const sleep = / sleep=(\d+)/.exec(meta)?.[1];
  if (sleep) await wait(sleep * 1000);
  await stop(title); // a reader has to press Ctrl+C here, too

  if (/ start2?\b/.test(meta)) {
    servers[title] = run(code);
    shown = servers[title];
    return wait(code.includes("&") ? 2500 : 900); // several servers need a bit longer
  }

  const { child, log } = run(code);
  const ended = await Promise.race([new Promise((resolve) => child.on("exit", () => resolve(true))), wait(60_000)]);
  if (!ended) throw new Error(`Still running after a minute: ${code}`);
  await wait(100);
  shown = { log };
  if (/ show-server/.test(meta)) {
    await wait(700);
    shown = servers["Terminal 1"];
  }
  const folder = /^mkdir ([\w-]+)/.exec(code)?.[1];
  if (folder) cwd = join(root, folder);
}

function compare(attributes, code) {
  const want = code.trim();
  const got = readFileSync(shown.log, "utf8").replaceAll("\r", "").trim();
  if (want === got) return tally.same++;
  const look = /note=|manual/.test(attributes);
  tally[look ? "look" : "wrong"]++;
  console.log(`  ${look ? "Look at this yourself" : "DIFFERENT"}\n--- the guide says\n${want}\n--- it was\n${got}\n---`);
}

try {
  let expect;
  const parts = /^<Step n=\{(\d+)\} title="([^"]*)"|^<Expect([^>]*)>|^```(\w+)([^\n]*)\n([\s\S]*?)^```/gm;
  for (const [, n, step, attributes, , meta, code] of guide.matchAll(parts)) {
    if (n) console.log(`Step ${n}: ${step}`);
    else if (attributes !== undefined) expect = attributes;
    else if (expect !== undefined) {
      await wait(Number(/wait="(\d+)"/.exec(expect)?.[1] ?? 0) * 1000);
      compare(expect, code);
      expect = undefined;
    } else {
      const title = /title="([^"]*)"/.exec(meta)?.[1];
      if (!title) continue;
      if (title.startsWith("Terminal")) await runCommand(title, meta, code);
      else {
        const file = join(cwd, title);
        mkdirSync(dirname(file), { recursive: true });
        writeFileSync(file, applyFence(existsSync(file) ? readFileSync(file, "utf8") : "", meta, code, title));
      }
    }
  }
} finally {
  for (const terminal of Object.keys(servers)) await stop(terminal);
}

console.log(`${slug}: ${tally.same} the same, ${tally.look} to look at, ${tally.wrong} wrong. Files are in ${root}`);
process.exit(tally.wrong ? 1 : 0);
