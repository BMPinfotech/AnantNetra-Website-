import { POST as eventRegistration } from "../../../../api/src/routes/event-registration.mjs";

export const runtime = "nodejs";

export async function POST(request: Request) {
  return eventRegistration(request);
}
