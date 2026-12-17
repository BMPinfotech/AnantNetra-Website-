const CACHE_SECONDS = 300;
const DEFAULT_REPO = "BMPinfotech/AnantNetra-Website-";
const GITHUB_API_ROOT = "https://api.github.com";
const GITHUB_RAW_ROOT = "https://raw.githubusercontent.com";

const [owner, repository, ...extra] = (
  process.env.KEYSTATIC_GITHUB_REPO ?? DEFAULT_REPO
).split("/");

if (
  !owner ||
  !repository ||
  extra.length > 0 ||
  !/^[A-Za-z0-9_.-]+$/.test(owner) ||
  !/^[A-Za-z0-9_.-]+$/.test(repository)
) {
  throw new Error("KEYSTATIC_GITHUB_REPO must use the owner/repository format.");
}

interface GitHubDirectoryEntry {
  name: string;
  type: string;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function apiHeaders() {
  return {
    Accept: "application/vnd.github+json",
    "User-Agent": "AnantNetra-Website",
    "X-GitHub-Api-Version": "2022-11-28",
  };
}

async function getDefaultBranch() {
  const response = await fetch(
    `${GITHUB_API_ROOT}/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repository)}`,
    {
      headers: apiHeaders(),
      next: { revalidate: 3600 },
    },
  );

  if (!response.ok) {
    throw new Error(
      `Unable to read GitHub repository settings (${response.status}).`,
    );
  }

  const data: unknown = await response.json();
  if (!isRecord(data) || typeof data.default_branch !== "string") {
    throw new Error("GitHub repository response is missing its default branch.");
  }

  return data.default_branch;
}

export async function listGitHubDirectory(path: string) {
  const branch = await getDefaultBranch();
  const encodedPath = path.split("/").map(encodeURIComponent).join("/");
  const url = new URL(
    `${GITHUB_API_ROOT}/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repository)}/contents/${encodedPath}`,
  );
  url.searchParams.set("ref", branch);

  const response = await fetch(url, {
    headers: apiHeaders(),
    next: { revalidate: CACHE_SECONDS },
  });

  if (response.status === 404) return [];
  if (!response.ok) {
    throw new Error(
      `Unable to read GitHub content directory "${path}" (${response.status}).`,
    );
  }

  const data: unknown = await response.json();
  if (!Array.isArray(data)) {
    throw new Error(`GitHub response for "${path}" is not a directory listing.`);
  }

  return data.map((entry, index): GitHubDirectoryEntry => {
    if (
      !isRecord(entry) ||
      typeof entry.name !== "string" ||
      typeof entry.type !== "string"
    ) {
      throw new Error(
        `GitHub directory entry ${index} for "${path}" is invalid.`,
      );
    }

    return { name: entry.name, type: entry.type };
  });
}

export async function readGitHubFile(
  path: string,
  options: { optional?: boolean } = {},
) {
  const branch = await getDefaultBranch();
  const encodedBranch = branch.split("/").map(encodeURIComponent).join("/");
  const encodedPath = path.split("/").map(encodeURIComponent).join("/");
  const url = `${GITHUB_RAW_ROOT}/${encodeURIComponent(owner)}/${encodeURIComponent(repository)}/${encodedBranch}/${encodedPath}`;
  const response = await fetch(url, {
    next: { revalidate: CACHE_SECONDS },
  });

  if (response.status === 404 && options.optional) return undefined;
  if (!response.ok) {
    throw new Error(
      `Unable to read GitHub content file "${path}" (${response.status}).`,
    );
  }

  return response.text();
}

export async function readGitHubJson(
  path: string,
  options: { optional?: boolean } = {},
): Promise<unknown | undefined> {
  const text = await readGitHubFile(path, options);
  if (text === undefined) return undefined;

  try {
    return JSON.parse(text) as unknown;
  } catch {
    throw new Error(`GitHub content file "${path}" contains invalid JSON.`);
  }
}

export function isJsonRecord(value: unknown): value is Record<string, unknown> {
  return isRecord(value);
}
