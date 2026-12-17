import { makeRouteHandler } from "@keystatic/next/route-handler";
import config from "../../../../../keystatic.config";
import { keystaticRepoRoot } from "@/lib/keystatic-repo";
import {
  getAdminSessionFromCookieHeader,
  isValidAdminSession,
} from "@/lib/keystatic-auth";

let handler: ReturnType<typeof makeRouteHandler> | undefined;

function getHandler() {
  if (!handler) {
    handler = makeRouteHandler({
      config,
      localBaseDirectory: keystaticRepoRoot,
    });
  }
  return handler;
}

function unauthorized() {
  return Response.json(
    { error: "Authentication required." },
    { status: 401, headers: { "Cache-Control": "no-store" } },
  );
}

function configurationUnavailable() {
  const requiredVariables = [
    "KEYSTATIC_GITHUB_CLIENT_ID",
    "KEYSTATIC_GITHUB_CLIENT_SECRET",
    "KEYSTATIC_SECRET",
  ];
  const isConfigured = requiredVariables.every((name) =>
    Boolean(process.env[name]?.trim()),
  );

  if (isConfigured) return undefined;

  return Response.json(
    { error: "Content management is not configured for this deployment." },
    { status: 503, headers: { "Cache-Control": "no-store" } },
  );
}

export async function GET(request: Request) {
  const session = getAdminSessionFromCookieHeader(
    request.headers.get("cookie"),
  );
  if (!isValidAdminSession(session)) return unauthorized();

  const unavailable = configurationUnavailable();
  if (unavailable) return unavailable;

  return getHandler().GET(request);
}

export async function POST(request: Request) {
  const session = getAdminSessionFromCookieHeader(
    request.headers.get("cookie"),
  );
  if (!isValidAdminSession(session)) return unauthorized();

  const unavailable = configurationUnavailable();
  if (unavailable) return unavailable;

  return getHandler().POST(request);
}