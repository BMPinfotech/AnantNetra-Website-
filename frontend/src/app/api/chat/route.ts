import { POST as chat } from "../../../../api/src/routes/chat.mjs";

export const runtime = "nodejs";

export async function POST(request: Request) {
  return chat(request);
}
