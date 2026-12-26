/** Keeps the written files few, linked and free of private data. */
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";

const AGENTS_MAX_LINES = 120;
const ALLOWED_DOCS = [
  /^(AGENTS|README)\.md$/,
  /^docs\/(infrastructure|decisions)\.md$/,
  /^src\/content\//,
];
/** Instructions for one agent only; AGENTS.md is for all of them. */
const AGENT_SPECIFIC =
  /(^|\/)(\.cursorrules|\.windsurfrules|\.clinerules|\.cursor\/rules\/.*)$/;
const PHONE = /\+\d[\d\s().-]{7,}\d/;

const problems: string[] = [];
const files = execFileSync("git", ["ls-files", "-co", "--exclude-standard"], {
  encoding: "utf8",
})
  .split("\n")
  .filter((file) => file && existsSync(file));

for (const file of files) {
  if (
    /\.mdx?$/.test(file) &&
    !ALLOWED_DOCS.some((allowed) => allowed.test(file))
  )
    problems.push(
      `${file}: not an agreed document; put the text in an existing one`,
    );
  if (AGENT_SPECIFIC.test(file))
    problems.push(`${file}: use AGENTS.md instead`);
  if (
    !/\.(md|ya?ml|json|ts|astro|css|txt|svg)$/.test(file) ||
    file === "pnpm-lock.yaml"
  )
    continue;

  const text = readFileSync(file, "utf8");
  if (PHONE.test(text))
    problems.push(`${file}: looks like it contains a phone number`);
  if (!file.endsWith(".md")) continue;

  if (
    file === "AGENTS.md" &&
    text.trimEnd().split("\n").length > AGENTS_MAX_LINES
  )
    problems.push(`${file}: longer than ${AGENTS_MAX_LINES} lines`);
  for (const [, link = ""] of text.matchAll(
    /\]\((?!https?:|mailto:|#)([^)#\s]+)/g,
  ))
    if (!existsSync(join(dirname(file), link)))
      problems.push(`${file}: broken link ${link}`);
  // A path in backticks, such as `src/pages/`, must still exist.
  for (const [, path = ""] of text.matchAll(
    /`((?:src|docs|infra|scripts|tests|public|\.github)\/[^`\s*<>]*)`/g,
  ))
    if (!existsSync(path))
      problems.push(`${file}: mentions missing path ${path}`);
}

for (const problem of problems) console.error(problem);
if (problems.length > 0) process.exit(1);
console.log(`Checked ${files.length} files.`);
