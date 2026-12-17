import { execFileSync } from "node:child_process";

const previous = process.env.VERCEL_GIT_PREVIOUS_SHA;
const current = process.env.VERCEL_GIT_COMMIT_SHA;
const validSha = /^[a-f0-9]{40,64}$/i;

if (!validSha.test(previous ?? "") || !validSha.test(current ?? "")) {
  console.log("Cannot identify the previous deployment commit; continue build.");
  process.exit(1);
}

let changedFiles;
try {
  changedFiles = execFileSync(
    "git",
    ["diff", "--name-only", "--no-renames", previous, current],
    { encoding: "utf8" },
  )
    .split(/\r?\n/)
    .filter(Boolean);
} catch (error) {
  console.error("Unable to inspect changed files; continue build.", error);
  process.exit(1);
}

const contentOnlyPaths = [
  /^frontend\/content\/press\//,
  /^frontend\/content\/knowledge-base\//,
  /^frontend\/content\/knowledge-base-settings\.json$/,
];

const isContentOnly =
  changedFiles.length > 0 &&
  changedFiles.every((file) => contentOnlyPaths.some((pattern) => pattern.test(file)));

if (isContentOnly) {
  console.log("Skipping deployment for Press/Knowledge Base content-only changes.");
  process.exit(0);
}

console.log("Code or non-runtime content changed; continue build.");
process.exit(1);
