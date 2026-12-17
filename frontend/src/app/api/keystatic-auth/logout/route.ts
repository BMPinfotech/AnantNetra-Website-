import { createAdminSessionCookie } from "@/lib/keystatic-auth";

export async function POST(request: Request) {
  return new Response(null, {
    status: 303,
    headers: {
      "Cache-Control": "no-store",
      Location: new URL("/keystatic", request.url).toString(),
      "Set-Cookie": createAdminSessionCookie("", 0),
    },
  });
}
