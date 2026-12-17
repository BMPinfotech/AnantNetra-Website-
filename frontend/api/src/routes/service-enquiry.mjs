import nodemailer from "nodemailer";

import { flushQuantiqen, trackLog } from "../telemetry.mjs";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+\d\s().-]{7,24}$/;

function escapeHtml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(req) {
  const requestStartedAt = Date.now();

  try {
    const contentLength = Number(req.headers.get("content-length") ?? 0);
    if (contentLength > 16384) {
      return Response.json({ error: "Request is too large." }, { status: 413 });
    }

    let body;
    try {
      body = await req.json();
    } catch {
      return Response.json({ error: "Invalid enquiry request." }, { status: 400 });
    }

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return Response.json({ error: "Invalid enquiry request." }, { status: 400 });
    }

    // Honeypot & instant-submit bot check
    const honeypot = String(body.website ?? "").trim();
    const formStartedAt = Number(body.startedAt ?? 0);
    if (honeypot.length > 0 || (formStartedAt > 0 && Date.now() - formStartedAt < 800)) {
      await trackLog({
        level: "warn",
        message: "Service enquiry rejected by spam check",
        attributes: {
          route: "/api/service-enquiry",
          stage: "spam-protection",
          status: 400,
          durationMs: Date.now() - requestStartedAt,
        },
      });
      return Response.json(
        { error: "Unable to process submission." },
        { status: 400 },
      );
    }

    const fullName = String(body.fullName ?? "").trim();
    const workEmail = String(body.workEmail ?? "").trim();
    const companyName = String(body.companyName ?? "").trim();
    const phoneNumber = String(body.phoneNumber ?? "").trim();
    const serviceRequired = String(body.serviceRequired ?? "").trim();
    const requirementSummary = String(body.requirementSummary ?? "").trim();
    const sourcePage = String(body.sourcePage ?? "services").trim();

    if (
      fullName.length < 2 ||
      fullName.length > 100 ||
      !EMAIL_REGEX.test(workEmail) ||
      workEmail.length > 254 ||
      companyName.length < 2 ||
      companyName.length > 120 ||
      !serviceRequired ||
      serviceRequired.length > 120 ||
      requirementSummary.length < 10 ||
      requirementSummary.length > 3000 ||
      sourcePage.length > 200 ||
      phoneNumber.length > 40 ||
      (phoneNumber && !PHONE_REGEX.test(phoneNumber))
    ) {
      await trackLog({
        level: "warn",
        message: "Service enquiry rejected: validation failed",
        attributes: {
          route: "/api/service-enquiry",
          stage: "validation",
          status: 400,
          sourcePage,
          durationMs: Date.now() - requestStartedAt,
        },
      });
      return Response.json(
        { error: "Please check the required enquiry fields and try again." },
        { status: 400 },
      );
    }

    const recipientEmail =
      process.env.SERVICE_ENQUIRY_EMAIL ||
      process.env.COMPANY_EMAIL ||
      "contact@anantnetra.com";

    const hasSmtp =
      Boolean(process.env.SMTP_HOST) &&
      Boolean(process.env.SMTP_USER) &&
      Boolean(process.env.SMTP_PASS);

    if (hasSmtp) {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT || 465),
        secure: Number(process.env.SMTP_PORT || 465) === 465,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      const safeFullName = escapeHtml(fullName);
      const safeEmail = escapeHtml(workEmail);
      const safeCompany = escapeHtml(companyName);
      const safePhone = escapeHtml(phoneNumber || "Not provided");
      const safeService = escapeHtml(serviceRequired);
      const safeSummary = escapeHtml(requirementSummary);
      const safeSource = escapeHtml(sourcePage);

      const htmlContent = `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif; max-width: 620px; margin: 0 auto; background: #171426; padding: 24px 16px; color: #f5f3f8;">
          <div style="background: #272238; border-radius: 14px; border: 1px solid rgba(255,255,255,0.12); overflow: hidden;">
            <div style="padding: 24px; border-bottom: 1px solid rgba(255,255,255,0.1);">
              <div style="font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase; color: #f47b35; font-weight: 700;">AnantNetra Service Enquiry</div>
              <h1 style="margin: 8px 0 0 0; font-size: 20px; color: #f5f3f8;">${safeService}</h1>
              <p style="margin: 6px 0 0 0; font-size: 12px; color: #b7b0c5;">Submitted from: ${safeSource}</p>
            </div>
            <div style="padding: 20px 24px; font-size: 14px; line-height: 1.6;">
              <p style="margin: 0 0 10px 0;"><strong style="color: #9b8bbf;">Full Name:</strong> ${safeFullName}</p>
              <p style="margin: 0 0 10px 0;"><strong style="color: #9b8bbf;">Work Email:</strong> <a href="mailto:${safeEmail}" style="color: #f47b35;">${safeEmail}</a></p>
              <p style="margin: 0 0 10px 0;"><strong style="color: #9b8bbf;">Company Name:</strong> ${safeCompany}</p>
              <p style="margin: 0 0 10px 0;"><strong style="color: #9b8bbf;">Phone Number:</strong> ${safePhone}</p>
              <p style="margin: 0 0 14px 0;"><strong style="color: #9b8bbf;">Service Required:</strong> ${safeService}</p>
              <div style="padding: 14px; border-radius: 10px; background: #171426; border: 1px solid rgba(255,255,255,0.1);">
                <div style="font-size: 11px; text-transform: uppercase; letter-spacing: 0.12em; color: #f47b35; margin-bottom: 6px;">Requirement Summary</div>
                <div style="white-space: pre-line; color: #f5f3f8;">${safeSummary}</div>
              </div>
            </div>
          </div>
        </div>
      `;

      await transporter.sendMail({
        from: `"AnantNetra Website" <${process.env.SMTP_USER}>`,
        to: recipientEmail,
        replyTo: workEmail,
        subject: `[Service Enquiry] ${serviceRequired} — ${companyName}`,
        html: htmlContent,
      });

      await trackLog({
        level: "info",
        message: "Service enquiry delivered via SMTP",
        attributes: {
          route: "/api/service-enquiry",
          stage: "smtp",
          status: 200,
          sourcePage,
          serviceRequired,
          durationMs: Date.now() - requestStartedAt,
        },
      });

      return Response.json({ success: true });
    }

    const web3FormsKey =
      process.env.WEB3FORMS_ACCESS_KEY ||
      process.env.NEXT_PUBLIC_FORM_ACCESS_KEY_For_Contact ||
      "";

    if (web3FormsKey) {
      const formData = new FormData();
      formData.append("access_key", web3FormsKey);
      formData.append("subject", `[Service Enquiry] ${serviceRequired} — ${companyName}`);
      formData.append("from_name", fullName);
      formData.append("replyto", workEmail);
      formData.append("name", fullName);
      formData.append("email", workEmail);
      formData.append("company", companyName);
      if (phoneNumber) formData.append("phone", phoneNumber);
      formData.append("service", serviceRequired);
      formData.append("source_page", sourcePage);
      formData.append("message", requirementSummary);

      const web3Res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const web3Data = await web3Res.json();

      if (web3Res.ok && web3Data.success) {
        await trackLog({
          level: "info",
          message: "Service enquiry delivered via Web3Forms",
          attributes: {
            route: "/api/service-enquiry",
            stage: "web3forms",
            status: 200,
            sourcePage,
            serviceRequired,
            durationMs: Date.now() - requestStartedAt,
          },
        });
        return Response.json({ success: true });
      }
    }

    await trackLog({
      level: "error",
      message: "Service enquiry failed: no delivery transport configured or upstream rejected",
      attributes: {
        route: "/api/service-enquiry",
        stage: "delivery",
        status: 503,
        sourcePage,
        durationMs: Date.now() - requestStartedAt,
      },
    });

    return Response.json(
      { error: "Enquiry delivery is currently unavailable." },
      { status: 503 },
    );
  } catch (error) {
    console.error("Service enquiry error:", error);
    await trackLog({
      level: "error",
      message: "Service enquiry unexpected failure",
      attributes: {
        route: "/api/service-enquiry",
        stage: "exception",
        status: 500,
        durationMs: Date.now() - requestStartedAt,
      },
    });
    return Response.json(
      { error: "Failed to process service enquiry." },
      { status: 500 },
    );
  } finally {
    await flushQuantiqen();
  }
}
