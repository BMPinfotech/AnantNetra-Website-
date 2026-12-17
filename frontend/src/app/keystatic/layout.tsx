import type { Metadata } from "next";
import { cookies } from "next/headers";

import {
  isValidAdminSession,
  KEYSTATIC_SESSION_COOKIE,
} from "@/lib/keystatic-auth";

import KeystaticApp from "./keystatic";
import { KeystaticLogin } from "./KeystaticLogin";

export const metadata: Metadata = {
  title: "Keystatic | AnantNetra Content",
  robots: { index: false, follow: false },
};

export default async function KeystaticLayout() {
  const cookieStore = await cookies();
  const session = cookieStore.get(KEYSTATIC_SESSION_COOKIE)?.value;

  if (!isValidAdminSession(session)) {
    return <KeystaticLogin />;
  }

  return (
    <>
      <form
        action="/api/keystatic-auth/logout"
        method="post"
        className="fixed right-4 top-4 z-[10000]"
      >
        <button
          type="submit"
          className="rounded-lg border border-black/10 bg-white px-3 py-2 text-sm font-medium text-black shadow"
        >
          Sign out
        </button>
      </form>
      <KeystaticApp />
    </>
  );
}