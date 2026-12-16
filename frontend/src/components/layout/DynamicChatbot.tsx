"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { MessageSquareCode } from "lucide-react";

const LazyChatbot = dynamic(
  () => import("./Chatbot").then((m) => ({ default: m.Chatbot })),
  { ssr: false }
);

export function Chatbot() {
  const [activated, setActivated] = useState(false);

  if (activated) {
    return <LazyChatbot defaultOpen />;
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center justify-center group">
      <span className="absolute right-full top-1/2 -translate-y-1/2 mr-3 scale-0 opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100 bg-brand-surface text-brand-text px-3 py-1.5 rounded-full text-sm font-medium shadow-lg border border-line-dark whitespace-nowrap pointer-events-none origin-right">
        Ask About AnantNetra ✨
      </span>

      <button
        type="button"
        onClick={() => setActivated(true)}
        onMouseEnter={() => {
          void import("./Chatbot");
        }}
        className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-brand-accent hover:bg-brand-accent/90 text-brand-ink shadow-2xl transition-all duration-300 hover:scale-110 border border-line-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
        aria-label="Open chat"
      >
        <MessageSquareCode className="size-6" aria-hidden="true" />
      </button>
    </div>
  );
}
