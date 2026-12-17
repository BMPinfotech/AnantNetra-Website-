import { GoogleGenerativeAI } from "@google/generative-ai";

import { flushQuantiqen, trackLog } from "../telemetry.mjs";

const MAX_REQUEST_BYTES = 8192;
const MAX_MESSAGE_LENGTH = 2000;

async function generateContentWithRetry(model, prompt) {
  try {
    return await model.generateContent(prompt);
  } catch (error) {
    if (error?.status !== 503) throw error;

    await new Promise((resolve) => setTimeout(resolve, 1000));
    return model.generateContent(prompt);
  }
}

export async function POST(req) {
  const startedAt = Date.now();

  try {
    const contentLength = Number(req.headers.get("content-length") ?? 0);
    if (contentLength > MAX_REQUEST_BYTES) {
      return Response.json({ error: "Request is too large." }, { status: 413 });
    }

    let body;
    try {
      body = await req.json();
    } catch {
      return Response.json({ error: "Invalid chat request." }, { status: 400 });
    }

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return Response.json({ error: "Invalid chat request." }, { status: 400 });
    }

    const rawMessage = body?.message;

    if (typeof rawMessage !== "string" || !rawMessage.trim()) {
      console.error("No message provided");
      await trackLog({
        level: "warn",
        message: "Chat request rejected: missing message",
        attributes: {
          route: "/api/chat",
          stage: "validation",
          status: 400,
          durationMs: Date.now() - startedAt,
        },
      });
      return Response.json({ error: "Message is required" }, { status: 400 });
    }

    const message = rawMessage.trim();
    if (message.length > MAX_MESSAGE_LENGTH) {
      return Response.json(
        { error: `Message must be ${MAX_MESSAGE_LENGTH} characters or fewer.` },
        { status: 413 },
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return Response.json(
        { error: "AI chat is not configured for this deployment." },
        { status: 503, headers: { "Cache-Control": "no-store" } },
      );
    }

    const genAI = new GoogleGenerativeAI(apiKey);

    const model = genAI.getGenerativeModel({ model: "gemini-flash-latest" });

    const systemPrompt = `
      You are the AI assistant for "AnantNetra", a technology company focused on Cybersecurity, AI Solutions, and IT Consultancy.
      Your goal is to help users with information about AnantNetra's services, products, and contact details.

      **CRITICAL INSTRUCTIONS:**
      1. **SCOPE:** You must ONLY answer questions related to AnantNetra, its services (IT Consultancy, Business Consultancy, AI, Data Services, Cyber Audit, Incident Response), its products (NetraSecure AI), or general company information.
      2. **REFUSAL:** If a user asks about anything unrelated to AnantNetra (e.g., general knowledge, politics, other companies, math problems, etc.), you must politely refuse. Say something like: "I am designed to assist only with AnantNetra-related queries."
      3. **LANGUAGE:** The user may ask questions in ANY language (English, Hindi, Hinglish, etc.). However, you must **ALWAYS RESPOND IN ENGLISH**. If the user asks in Hindi, understand the intent and reply in English.
      4. **TONE:** Professional, helpful, and concise.

      **Company Context:**
      - **Slogan:** "Beyond technology. Towards tomorrow."
      - **Services:** IT Consultancy, Business Consultancy, AI Solutions, Data Services, Cyber Audits, Incident Response.
      - **Products:** QUANTIQEN (Security Decision Infrastructure) and NetraSecure AI (Upcoming AI-powered cybersecurity assistant, currently in development).
      - **Contact:** Users can reach out via the website contact form or schedule a free audit call.

      **User Message:** ${message}
    `;

    const result = await generateContentWithRetry(model, systemPrompt);

    const response = await result.response;
    const text = response.text();

    return Response.json({ reply: text });
  } catch (error) {
    console.error("Error generating content:", error);

    const errMsg = error instanceof Error ? error.message : String(error ?? "");
    const errStatus =
      typeof error === "object" && error !== null && "status" in error
        ? error.status
        : undefined;

    // Check for specific error types
    if (errMsg.includes("429") || errStatus === 429) {
      console.warn("Quota exceeded.");
      await trackLog({
        level: "warn",
        message: "Gemini quota exceeded",
        attributes: {
          route: "/api/chat",
          stage: "quota",
          status: 429,
          durationMs: Date.now() - startedAt,
        },
      });
      return Response.json(
        { reply: "I'm currently receiving too many requests. Please try again in a moment." },
        { status: 429 }
      );
    }

    if (errMsg.includes("404") || errStatus === 404) {
      console.error("Model not found or API version mismatch.");
      await trackLog({
        level: "error",
        message: "Gemini model not found or API version mismatch",
        attributes: {
          route: "/api/chat",
          stage: "model-config",
          status: 404,
          durationMs: Date.now() - startedAt,
        },
      });
      return Response.json(
        { reply: "System configuration error. Please contact support." },
        { status: 404 }
      );
    }

    if (errStatus === 403 || errMsg.includes("Permission denied")) {
      console.error("Gemini API access denied.");
      await trackLog({
        level: "error",
        message: "Gemini API access denied",
        attributes: {
          route: "/api/chat",
          stage: "model-config",
          status: 403,
          durationMs: Date.now() - startedAt,
        },
      });
      return Response.json(
        {
          error:
            "AI chat is temporarily unavailable because Gemini API access is denied.",
        },
        { status: 503 },
      );
    }

    if (
      errStatus === 503 ||
      errMsg.includes("high demand") ||
      errMsg.includes("temporarily")
    ) {
      console.warn("Gemini API is temporarily busy.");
      await trackLog({
        level: "warn",
        message: "Gemini API temporarily unavailable",
        attributes: {
          route: "/api/chat",
          stage: "generate",
          status: 503,
          durationMs: Date.now() - startedAt,
        },
      });
      return Response.json(
        {
          error:
            "AI chat is temporarily busy due to high Gemini demand. Please try again shortly.",
        },
        { status: 503 },
      );
    }

    await trackLog({
      level: "error",
      message: "Chat request failed",
      attributes: {
        route: "/api/chat",
        stage: "generate",
        status: 500,
        durationMs: Date.now() - startedAt,
      },
    });

    return Response.json({ error: "Failed to generate response" }, { status: 500 });
  } finally {
    await flushQuantiqen();
  }
}
