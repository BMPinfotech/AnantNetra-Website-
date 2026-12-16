import { QuantiqenClient } from "@quantiqen/sdk";

const DEFAULT_SOURCE = "anantnetra-website";
const API_KEY_PATTERN = /^qtn_(live|test|dev)_/;
const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const SENSITIVE_KEY_PATTERN =
  /token|secret|key|password|authorization|cookie|email|ip|session/i;

function readEnv(name) {
  const value = process.env[name];
  return typeof value === "string" && value.trim() ? value.trim() : undefined;
}

function truncate(value) {
  const redacted = value.replace(
    /qtn_(live|test|dev)_[A-Za-z0-9_-]+/g,
    "qtn_***",
  );
  return redacted.length > 280 ? `${redacted.slice(0, 280)}…` : redacted;
}

function sanitizePayload(input) {
  const output = {};
  if (!input) return output;

  let count = 0;
  for (const [key, value] of Object.entries(input)) {
    if (count >= 20 || SENSITIVE_KEY_PATTERN.test(key)) continue;
    if (typeof value === "string") {
      output[key] = truncate(value);
    } else if (typeof value === "number" || typeof value === "boolean") {
      output[key] = value;
    } else if (Array.isArray(value)) {
      output[key] = value
        .slice(0, 20)
        .filter(
          (item) =>
            typeof item === "string" ||
            typeof item === "number" ||
            typeof item === "boolean",
        )
        .map((item) => (typeof item === "string" ? truncate(item) : item));
    }
    count += 1;
  }
  return output;
}

function createClient() {
  const apiKey = readEnv("QUANTIQEN_API_KEY");
  if (!apiKey || !API_KEY_PATTERN.test(apiKey)) return null;

  try {
    return new QuantiqenClient({
      apiKey,
      baseUrl: readEnv("QUANTIQEN_BASE_URL"),
      maxRetries: 1,
      logger: (message) => console.warn(`[quantiqen] ${message}`),
    });
  } catch (error) {
    console.warn(
      "[quantiqen] Failed to initialise client:",
      error instanceof Error ? error.message : "unknown error",
    );
    return null;
  }
}

function getClient() {
  if (globalThis.__quantiqenClient === undefined) {
    globalThis.__quantiqenClient = createClient();
  }
  return globalThis.__quantiqenClient;
}

function buildCommon(idempotencyKey) {
  const rawAssetId = readEnv("QUANTIQEN_ASSET_ID");
  const assetId =
    rawAssetId && UUID_PATTERN.test(rawAssetId) ? rawAssetId : undefined;

  return {
    source: readEnv("QUANTIQEN_SOURCE") ?? DEFAULT_SOURCE,
    occurredAt: new Date().toISOString(),
    ...(assetId ? { assetId } : {}),
    ...(idempotencyKey ? { idempotencyKey } : {}),
  };
}

export async function trackLog(input) {
  const client = getClient();
  if (!client) return;

  try {
    await client.sendLog(
      {
        level: input.level,
        message: truncate(input.message),
        attributes: sanitizePayload(input.attributes),
      },
      buildCommon(input.idempotencyKey),
    );
  } catch (error) {
    console.warn(
      "[quantiqen] trackLog failed:",
      error instanceof Error ? error.message : "unknown error",
    );
  }
}

export async function flushQuantiqen() {
  const client = getClient();
  if (!client) return;

  try {
    await client.flush();
  } catch (error) {
    console.warn(
      "[quantiqen] flush failed:",
      error instanceof Error ? error.message : "unknown error",
    );
  }
}

export async function shutdownQuantiqen() {
  const client = getClient();
  if (!client) return;

  try {
    await client.shutdown();
  } catch (error) {
    console.warn(
      "[quantiqen] shutdown failed:",
      error instanceof Error ? error.message : "unknown error",
    );
  }
}
