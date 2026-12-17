import { createHash, createHmac, timingSafeEqual } from "node:crypto";

export const KEYSTATIC_SESSION_COOKIE =
  process.env.NODE_ENV === "production"
    ? "__Host-keystatic_admin_session"
    : "keystatic_admin_session";
export const KEYSTATIC_SESSION_MAX_AGE = 60 * 60 * 8;
const MIN_ADMIN_PASSWORD_LENGTH = 12;
const MIN_SESSION_SECRET_LENGTH = 32;

interface AdminAuthConfig {
  email: string;
  password: string;
  sessionSecret: string;
}

interface SessionPayload {
  email: string;
  expiresAt: number;
}

function isSessionPayload(value: unknown): value is SessionPayload {
  return (
    typeof value === "object" &&
    value !== null &&
    "email" in value &&
    typeof value.email === "string" &&
    "expiresAt" in value &&
    Number.isSafeInteger(value.expiresAt)
  );
}

function getAdminAuthSettings() {
  const email = process.env.KEYSTATIC_ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.KEYSTATIC_ADMIN_PASSWORD;
  const sessionSecret = process.env.KEYSTATIC_ADMIN_SESSION_SECRET;
  const issues: string[] = [];

  if (!email) issues.push("KEYSTATIC_ADMIN_EMAIL is required");
  if (!password) {
    issues.push("KEYSTATIC_ADMIN_PASSWORD is required");
  } else if (password.length < MIN_ADMIN_PASSWORD_LENGTH) {
    issues.push(
      `KEYSTATIC_ADMIN_PASSWORD must be at least ${MIN_ADMIN_PASSWORD_LENGTH} characters`,
    );
  }
  if (!sessionSecret) {
    issues.push("KEYSTATIC_ADMIN_SESSION_SECRET is required");
  } else if (sessionSecret.length < MIN_SESSION_SECRET_LENGTH) {
    issues.push(
      `KEYSTATIC_ADMIN_SESSION_SECRET must be at least ${MIN_SESSION_SECRET_LENGTH} characters`,
    );
  }

  const config =
    !issues.length && email && password && sessionSecret
      ? { email, password, sessionSecret }
      : undefined;

  return {
    config,
    issues,
  };
}

export function getAdminAuthConfigurationError() {
  const { issues } = getAdminAuthSettings();
  if (!issues.length) return undefined;

  const nextStep =
    process.env.NODE_ENV === "production"
      ? "Set them as server-side environment variables in the deployment and redeploy."
      : "Set them in frontend/.env.local and restart the dev server.";
  return `Sign-in configuration issue: ${issues.join("; ")}. ${nextStep}`;
}

function getAdminAuthConfig(): AdminAuthConfig | undefined {
  return getAdminAuthSettings().config;
}

function matchesSecret(value: string, expected: string) {
  const valueDigest = createHash("sha256").update(value).digest();
  const expectedDigest = createHash("sha256").update(expected).digest();
  return timingSafeEqual(valueDigest, expectedDigest);
}

function sign(payload: string, secret: string) {
  return createHmac("sha256", secret).update(payload).digest("base64url");
}

export function verifyAdminCredentials(email: string, password: string) {
  const config = getAdminAuthConfig();
  if (!config) return false;

  return (
    matchesSecret(email.trim().toLowerCase(), config.email) &&
    matchesSecret(password, config.password)
  );
}

export function createAdminSession(email: string) {
  const config = getAdminAuthConfig();
  if (!config) {
    throw new Error("Keystatic admin credentials are not configured.");
  }

  const payload: SessionPayload = {
    email: email.trim().toLowerCase(),
    expiresAt: Math.floor(Date.now() / 1000) + KEYSTATIC_SESSION_MAX_AGE,
  };
  const encodedPayload = Buffer.from(JSON.stringify(payload)).toString("base64url");
  return `${encodedPayload}.${sign(encodedPayload, config.sessionSecret)}`;
}

export function isValidAdminSession(token: string | undefined) {
  const config = getAdminAuthConfig();
  if (!config || !token) return false;

  const [encodedPayload, providedSignature, ...extra] = token.split(".");
  if (!encodedPayload || !providedSignature || extra.length > 0) return false;

  const expectedSignature = Buffer.from(
    sign(encodedPayload, config.sessionSecret),
    "base64url",
  );
  const actualSignature = Buffer.from(providedSignature, "base64url");
  if (
    expectedSignature.length !== actualSignature.length ||
    !timingSafeEqual(expectedSignature, actualSignature)
  ) {
    return false;
  }

  let payload: unknown;
  try {
    payload = JSON.parse(Buffer.from(encodedPayload, "base64url").toString("utf8"));
  } catch {
    return false;
  }

  if (!isSessionPayload(payload)) return false;

  return (
    payload.email === config.email &&
    payload.expiresAt > Math.floor(Date.now() / 1000)
  );
}

export function getAdminSessionFromCookieHeader(cookieHeader: string | null) {
  const cookie = cookieHeader
    ?.split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${KEYSTATIC_SESSION_COOKIE}=`));

  return cookie?.slice(KEYSTATIC_SESSION_COOKIE.length + 1);
}

export function createAdminSessionCookie(token: string, maxAge = KEYSTATIC_SESSION_MAX_AGE) {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  return `${KEYSTATIC_SESSION_COOKIE}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${secure}`;
}
