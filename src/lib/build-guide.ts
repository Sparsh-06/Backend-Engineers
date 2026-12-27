/**
 * Build projects are written so that they can be followed exactly, by a reader
 * and by `scripts/try-build.mjs`, which runs every guide for real.
 *
 * Each code fence says what to do with it:
 *
 *   ```js title="server.mjs"                          the whole file
 *   ```js title="server.mjs" append                   add at the end
 *   ```js title="server.mjs" insert-after="some text" add below that line
 *   ```js title="server.mjs" replace-line="some text" swap that line
 *   ```js title="server.mjs" replace-block="fn say("  swap that function
 *   ```bash title="Terminal 1"                        run it
 *   ```bash title="Terminal 1" start                  run it, it keeps running
 *
 * From that we work out the labels readers see ("Replace all of server.mjs",
 * "Terminal 1, press Ctrl+C first") and what every file looks like at the end.
 */
const FENCE = /^```(\w+)([^\n]*)\n([\s\S]*?)^```/gm;

export type GuideStep = { n: number; title: string; goal: string };

function option(meta: string, name: string): string | undefined {
  return new RegExp(`${name}="((?:[^"\\\\]|\\\\.)*)"`).exec(meta)?.[1].replace(/\\"/g, '"');
}

/** What a file looks like after a fence with this `meta` is applied to it. */
export function applyFence(file: string, meta: string, code: string, name = "file"): string {
  const piece = code.trimEnd();
  if (/ append\b/.test(meta)) return `${file.trimEnd()}\n\n${piece}\n`;

  const after = option(meta, "insert-after");
  const line = option(meta, "replace-line");
  const block = option(meta, "replace-block");
  const target = after ?? line ?? block;
  if (target === undefined) return code;

  const lines = file.split("\n");
  const at = lines.findIndex((text) => text.includes(target));
  if (at === -1) throw new Error(`${name} has no line with: ${target}`);

  if (after !== undefined) lines.splice(at + 1, 0, piece);
  else if (line !== undefined) lines.splice(at, 1, piece);
  else {
    const indent = /^ */.exec(lines[at])![0];
    let end = at + 1;
    while (end < lines.length && !lines[end].startsWith(`${indent}}`) && !lines[end].startsWith(`${indent}\`)`)) end++;
    if (end === lines.length) throw new Error(`${name}: can't find the end of: ${target}`);
    lines.splice(at, end - at + 1, piece);
  }
  return lines.join("\n");
}

export function guideSteps(source: string): GuideStep[] {
  return [...source.matchAll(/^<Step n=\{(\d+)\} title="([^"]*)" goal="([^"]*)">/gm)].map(([, n, title, goal]) => ({
    n: Number(n),
    title,
    goal,
  }));
}

/** Rewrites the fences with labels for readers, and adds the finished files at the end. */
export function prepareGuide(source: string): string {
  const files = new Map<string, { lang: string; text: string }>();
  const running = new Set<string>();

  const body = source.replace(FENCE, (fence, lang: string, meta: string, code: string) => {
    const title = option(meta, "title");
    if (!title) return fence;

    let label: string;
    if (title.startsWith("Terminal")) {
      label = running.has(title) ? `${title}, press Ctrl+C first` : title;
      if (/ start2?\b/.test(meta)) running.add(title);
      else running.delete(title);
    } else {
      const before = files.get(title);
      if (/ (append|insert-after)\b/.test(meta)) label = `Add to ${title}`;
      else if (/ replace-/.test(meta)) label = `Change in ${title}`;
      else label = before ? `Replace all of ${title}` : `Create ${title}`;
      files.set(title, { lang, text: applyFence(before?.text ?? "", meta, code, title) });
    }
    return `\`\`\`${lang} title="${label}"\n${code}\`\`\``;
  });

  if (files.size === 0) return body;
  const finished = [...files].map(
    ([name, { lang, text }]) => `<FinishedFile name="${name}">\n\n\`\`\`${lang}\n${text.trimEnd()}\n\`\`\`\n\n</FinishedFile>`,
  );
  return `${body.trimEnd()}

## The finished files

Something isn't working? Open the file you're unsure about, and compare it with yours.

${finished.join("\n\n")}
`;
}
