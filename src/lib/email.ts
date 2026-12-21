import nodemailer from "nodemailer";
import { Resend } from "resend";

export interface SendEmailPayload {
  subject: string;
  replyTo?: string;
  text: string;
  html: string;
}

export interface EmailResult {
  delivered: boolean;
  provider: "resend" | "smtp" | "console";
  error?: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function buildSummaryHtml(title: string, fields: Array<[string, string | boolean | undefined]>) {
  const rows = fields
    .filter(([, val]) => val !== undefined && val !== "")
    .map(([label, val]) => {
      const display = typeof val === "boolean" ? (val ? "Yes" : "No") : escapeHtml(String(val));
      return `
        <tr>
          <td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;color:#475569;font-size:13px;font-weight:600;width:190px;vertical-align:top;">${escapeHtml(label)}</td>
          <td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;color:#0f172a;font-size:14px;white-space:pre-wrap;vertical-align:top;">${display}</td>
        </tr>`;
    })
    .join("");

  return `
    <div style="font-family:Inter,Arial,sans-serif;max-width:640px;margin:0 auto;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;">
      <div style="background:#1E3A8A;color:#ffffff;padding:20px 24px;">
        <h2 style="margin:0;font-size:18px;">${escapeHtml(title)}</h2>
        <p style="margin:4px 0 0;font-size:12px;opacity:0.85;">Submitted via CodeNestTech website</p>
      </div>
      <table style="width:100%;border-collapse:collapse;background:#ffffff;">
        <tbody>${rows}</tbody>
      </table>
    </div>`;
}

export function buildSummaryText(title: string, fields: Array<[string, string | boolean | undefined]>) {
  const lines = fields
    .filter(([, val]) => val !== undefined && val !== "")
    .map(([label, val]) => `${label}: ${typeof val === "boolean" ? (val ? "Yes" : "No") : val}`);
  return `${title}\n${"=".repeat(title.length)}\n\n${lines.join("\n")}`;
}

export async function sendNotificationEmail(payload: SendEmailPayload): Promise<EmailResult> {
  const to = process.env.CONTACT_TO_EMAIL || "hello@codenesttech.in";
  const from = process.env.CONTACT_FROM_EMAIL || "CodeNestTech <noreply@codenesttech.in>";
  const preferred = (process.env.EMAIL_PROVIDER || "").toLowerCase();

  // Resend path
  if ((preferred === "resend" || (!preferred && process.env.RESEND_API_KEY)) && process.env.RESEND_API_KEY) {
    try {
      const resend = new Resend(process.env.RESEND_API_KEY);
      const { error } = await resend.emails.send({
        from,
        to,
        subject: payload.subject,
        replyTo: payload.replyTo,
        text: payload.text,
        html: payload.html,
      });
      if (error) {
        console.error("[email:resend]", error);
        return { delivered: false, provider: "resend", error: error.message };
      }
      return { delivered: true, provider: "resend" };
    } catch (err) {
      const message = err instanceof Error ? err.message : "Resend delivery failed";
      console.error("[email:resend]", message);
      return { delivered: false, provider: "resend", error: message };
    }
  }

  // Nodemailer SMTP path
  if (
    (preferred === "smtp" || (!preferred && process.env.SMTP_HOST && process.env.SMTP_USER)) &&
    process.env.SMTP_HOST &&
    process.env.SMTP_USER &&
    process.env.SMTP_PASS
  ) {
    try {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT || 587),
        secure: process.env.SMTP_SECURE === "true",
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });
      await transporter.sendMail({
        from,
        to,
        subject: payload.subject,
        replyTo: payload.replyTo,
        text: payload.text,
        html: payload.html,
      });
      return { delivered: true, provider: "smtp" };
    } catch (err) {
      const message = err instanceof Error ? err.message : "SMTP delivery failed";
      console.error("[email:smtp]", message);
      return { delivered: false, provider: "smtp", error: message };
    }
  }

  // Safe local/dev console fallback when no mail credentials are configured
  console.info("[email:console] Submission captured (configure RESEND_API_KEY or SMTP_* to deliver):");
  console.info(payload.text);
  return { delivered: true, provider: "console" };
}
