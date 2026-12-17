import nodemailer from "nodemailer";

import { flushQuantiqen, trackLog } from "../telemetry.mjs";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function escapeHtml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sanitizeHttpUrl(raw) {
  try {
    const parsed = new URL(raw);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export async function POST(req) {
  const startedAt = Date.now();

  try {
    const contentLength = Number(req.headers.get("content-length") ?? 0);
    if (contentLength > 16384) {
      return Response.json({ error: "Request is too large." }, { status: 413 });
    }

    let body;
    try {
      body = await req.json();
    } catch {
      return Response.json({ error: "Invalid registration request." }, { status: 400 });
    }

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return Response.json({ error: "Invalid registration request." }, { status: 400 });
    }

    const fullName = String(body?.fullName ?? "").trim();
    const email = String(body?.email ?? "").trim();
    const company = String(body?.company ?? "").trim();
    const linkedin = String(body?.linkedin ?? "").trim();
    const contactNumber = String(body?.contactNumber ?? "").trim();
    const transactionId = String(body?.transactionId ?? "").trim();
    const idea = String(body?.idea ?? "").trim();
    const eventTitle = String(body?.eventTitle ?? "").trim();

    const missingFields = [
      ["fullName", fullName],
      ["email", email],
      ["contactNumber", contactNumber],
      ["transactionId", transactionId],
      ["idea", idea],
      ["eventTitle", eventTitle],
    ]
      .filter(([, value]) => !value)
      .map(([name]) => name);

    if (
      missingFields.length > 0 ||
      !EMAIL_REGEX.test(email) ||
      fullName.length > 120 ||
      email.length > 254 ||
      company.length > 160 ||
      linkedin.length > 500 ||
      contactNumber.length > 40 ||
      transactionId.length > 128 ||
      idea.length > 5000 ||
      eventTitle.length > 200
    ) {
      await trackLog({
        level: "warn",
        message: "Event registration rejected: validation failed",
        attributes: {
          route: "/api/event-registration",
          stage: "validation",
          status: 400,
          missingCount: missingFields.length,
          // Field names only — never the submitted values.
          missingFields: missingFields.join(","),
          durationMs: Date.now() - startedAt,
        },
      });
      return Response.json(
        { error: "Missing or invalid required fields" },
        { status: 400 },
      );
    }

    const smtpHost = process.env.SMTP_HOST?.trim();
    const smtpUser = process.env.SMTP_USER?.trim();
    const smtpPass = process.env.SMTP_PASS;
    const recipient = process.env.COMPANY_EMAIL?.trim() || "contact@anantnetra.com";
    const smtpPort = Number(process.env.SMTP_PORT || 465);

    if (
      !smtpHost ||
      !smtpUser ||
      !smtpPass ||
      !Number.isInteger(smtpPort) ||
      smtpPort < 1 ||
      smtpPort > 65535
    ) {
      await trackLog({
        level: "error",
        message: "Event registration email is not configured",
        attributes: {
          route: "/api/event-registration",
          stage: "configuration",
          status: 503,
          durationMs: Date.now() - startedAt,
        },
      });
      return Response.json(
        { error: "Event registration is temporarily unavailable." },
        { status: 503, headers: { "Cache-Control": "no-store" } },
      );
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const safeFullName = escapeHtml(fullName);
    const safeEmail = escapeHtml(email);
    const safeCompany = escapeHtml(company || "N/A");
    const safeContact = escapeHtml(contactNumber);
    const safeTransactionId = escapeHtml(transactionId);
    const safeIdea = escapeHtml(idea);
    const safeEventTitle = escapeHtml(eventTitle);
    const safeLinkedinUrl = linkedin ? sanitizeHttpUrl(linkedin) : null;


    const htmlContent = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #f8fafc; padding: 16px 8px;">
      <!-- Main Card -->

       <div style="background-color: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1); border: 1px solid #e2e8f0;">

      <!-- Header Banner -->
      <div style="background: linear-gradient(135deg, #4f46e5 0%, #3b82f6 100%); padding: 28px 16px; text-align: center; color: #ffffff;">
        <span style="background: rgba(255, 255, 255, 0.2); font-size: 11px; text-transform: uppercase; letter-spacing: 1px; padding: 4px 12px; border-radius: 20px; font-weight: 600;">AnantNetra Event</span>
        <h1 style="margin: 12px 0 0 0; font-size: 20px; font-weight: 700; color: #ffffff;">New Event Registration</h1>
        <p style="margin: 6px 0 0 0; font-size: 13px; color: #e0e7ff; font-weight: 500;">${safeEventTitle}</p>
      </div>

      <!-- Content Area -->
      <div style="padding: 20px 16px;">

        <!-- Field 1: Full Name -->
        <div style="margin-bottom: 12px; padding: 12px; background-color: #f8fafc; border-radius: 8px; border: 1px solid #f1f5f9;">
          <div style="font-size: 11px; font-weight: 700; text-transform: uppercase; color: #64748b; letter-spacing: 0.5px; margin-bottom: 4px;">Full Name</div>
          <div style="font-size: 15px; font-weight: 600; color: #0f172a; word-break: break-word;">${safeFullName}</div>
        </div>

        <!-- Field 2: Email Address -->
        <div style="margin-bottom: 12px; padding: 12px; background-color: #f8fafc; border-radius: 8px; border: 1px solid #f1f5f9;">
          <div style="font-size: 11px; font-weight: 700; text-transform: uppercase; color: #64748b; letter-spacing: 0.5px; margin-bottom: 4px;">Email Address</div>
          <div style="font-size: 14px; color: #0f172a; word-break: break-word;">
            <a href="mailto:${safeEmail}" style="color: #4f46e5; text-decoration: none; font-weight: 500;">${safeEmail}</a>
          </div>
        </div>

        <!-- Field 3: Company & Contact Number (Stacked Box) -->
        <div style="margin-bottom: 12px; padding: 12px; background-color: #f8fafc; border-radius: 8px; border: 1px solid #f1f5f9;">
          <div style="font-size: 11px; font-weight: 700; text-transform: uppercase; color: #64748b; letter-spacing: 0.5px; margin-bottom: 4px;">Company</div>
          <div style="font-size: 14px; color: #334155; margin-bottom: 10px; word-break: break-word;">${safeCompany}</div>

          <div style="border-top: 1px solid #e2e8f0; margin: 8px 0;"></div>

          <div style="font-size: 11px; font-weight: 700; text-transform: uppercase; color: #64748b; letter-spacing: 0.5px; margin-bottom: 4px; margin-top: 8px;">Contact Number</div>
          <div style="font-size: 14px; color: #334155; word-break: break-word;">${safeContact}</div>
        </div>

        <!-- Field 4: LinkedIn Profile -->
        <div style="margin-bottom: 12px; padding: 12px; background-color: #f8fafc; border-radius: 8px; border: 1px solid #f1f5f9;">
          <div style="font-size: 11px; font-weight: 700; text-transform: uppercase; color: #64748b; letter-spacing: 0.5px; margin-bottom: 4px;">LinkedIn Profile</div>
          <div style="font-size: 14px; color: #334155; word-break: break-all;">
            ${
              safeLinkedinUrl
                ? `<a href="${escapeHtml(safeLinkedinUrl)}" target="_blank" rel="noopener noreferrer" style="color: #2563eb; text-decoration: none; font-weight: 500;">View LinkedIn Profile &rarr;</a>`
                : "N/A"
            }
          </div>
        </div>

        <!-- Field 5: Transaction ID -->
        <div style="margin-bottom: 12px; padding: 12px; background-color: #f0fdf4; border-radius: 8px; border: 1px solid #bbf7d0;">
          <div style="font-size: 11px; font-weight: 700; text-transform: uppercase; color: #166534; letter-spacing: 0.5px; margin-bottom: 4px;">Transaction ID</div>
          <div style="font-size: 15px; font-weight: 700; color: #15803d; font-family: monospace; letter-spacing: 0.5px; word-break: break-all;">${safeTransactionId}</div>
        </div>

        <!-- Field 6: Idea / Product Description -->
        <div style="padding: 12px; background-color: #f8fafc; border-radius: 8px; border: 1px solid #f1f5f9;">
          <div style="font-size: 11px; font-weight: 700; text-transform: uppercase; color: #64748b; letter-spacing: 0.5px; margin-bottom: 6px;">Idea / Product Description</div>
          <div style="font-size: 14px; color: #334155; line-height: 1.5; white-space: pre-line; word-break: break-word;">${safeIdea}</div>
        </div>

      </div>

      <!-- Footer -->
      <div style="background-color: #f8fafc; padding: 16px; border-top: 1px solid #e2e8f0; text-align: center;">
        <p style="margin: 0; font-size: 11px; color: #94a3b8;">This is an automated notification from <strong>AnantNetra</strong> Event Registration System.</p>
      </div>

     </div>
    </div>
    `;

    await transporter.sendMail({
      from: `"Event Registration" <${smtpUser}>`,
      to: recipient,
      subject: `New Registration: ${fullName} - ${eventTitle}`,
      html: htmlContent,
    });

    const userEmailHtml = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #f8fafc; padding: 16px 8px;">
       <div style="background-color: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1); border: 1px solid #e2e8f0;">

       <div style="background: linear-gradient(135deg, #4f46e5 0%, #3b82f6 100%); padding: 32px 16px; text-align: center; color: #ffffff;">
         <h1 style="margin: 0; font-size: 24px; font-weight: 700;">Registration Successful! 🎉</h1>
       </div>

       <div style="padding: 24px 20px;">
         <p style="font-size: 16px; color: #0f172a; margin: 0 0 16px 0;">Hi ${safeFullName},</p>
         <p style="font-size: 15px; color: #334155; line-height: 1.6; margin: 0 0 12px 0;">
           Thank you for signing up. We have received your details and will share your Event Pass with you soon via email.
         </p>
       </div>

       <div style="background-color: #f8fafc; padding: 20px; border-top: 1px solid #e2e8f0; text-align: center;">
         <p style="margin: 0 0 4px 0; font-size: 13px; color: #475569; font-weight: 600;">Best regards,</p>
         <p style="margin: 0; font-size: 14px; color: #4f46e5; font-weight: 700;">AnantNetra Technologies Team</p>
       </div>

      </div>
    </div>
    `;

    try {
      await transporter.sendMail({
        from: `"AnantNetra Technologies" <${smtpUser}>`,
        to: email,
        subject: `Registration Successful - ${eventTitle}`,
        html: userEmailHtml,
      });
    } catch (userError) {
      console.error("Failed to send confirmation email to user:", userError);
      await trackLog({
        level: "error",
        message: "Event registration: user confirmation email failed",
        attributes: {
          route: "/api/event-registration",
          stage: "user-confirmation",
          durationMs: Date.now() - startedAt,
        },
      });
    }

    return Response.json({ success: true });
  } catch (error) {
    console.error("Error sending registration email:", error);
    await trackLog({
      level: "error",
      message: "Event registration: SMTP send failed",
      attributes: {
        route: "/api/event-registration",
        stage: "smtp",
        status: 500,
        durationMs: Date.now() - startedAt,
      },
    });
    return Response.json({ error: "Failed to send registration email" }, { status: 500 });
  } finally {
    await flushQuantiqen();
  }
}