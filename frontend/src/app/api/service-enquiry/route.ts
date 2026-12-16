import { POST as serviceEnquiry } from "../../../../api/src/routes/service-enquiry.mjs";

export const runtime = "nodejs";

export async function POST(request: Request) {
  return serviceEnquiry(request);
}
