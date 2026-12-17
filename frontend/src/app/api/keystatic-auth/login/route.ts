import {
  createAdminSession,
  createAdminSessionCookie,
  getAdminAuthConfigurationError,
  verifyAdminCredentials,
} from "@/lib/keystatic-auth";

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin) {
    try {
      if (new URL(origin).origin !== new URL(request.url).origin) {
        return Response.json({ error: "Invalid request origin." }, { status: 403 });
      }
    } catch {
      return Response.json({ error: "Invalid request origin." }, { status: 403 });
    }
  }

  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > 4096) {
    return Response.json({ error: "Request is too large." }, { status: 413 });
  }

  let credentials: { email?: unknown; password?: unknown };
  try {
    credentials = await request.json();
  } catch {
    return Response.json({ error: "Invalid sign-in request." }, { status: 400 });
  }

  if (
    typeof credentials.email !== "string" ||
    typeof credentials.password !== "string" ||
    credentials.email.length > 254 ||
    credentials.password.length > 1024
  ) {
    return Response.json({ error: "Enter a valid email and password." }, { status: 400 });
  }

  const configurationError = getAdminAuthConfigurationError();
  if (configurationError) {
    return Response.json(
      { error: configurationError },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }

  if (!verifyAdminCredentials(credentials.email, credentials.password)) {
    return Response.json(
      { error: "Email or password is incorrect." },
      { status: 401, headers: { "Cache-Control": "no-store" } },
    );
  }

  const token = createAdminSession(credentials.email);
  return Response.json(
    { ok: true },
    {
      headers: {
        "Cache-Control": "no-store",
        "Set-Cookie": createAdminSessionCookie(token),
      },
    },
  );
}
