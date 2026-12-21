import { NextResponse } from "next/server";
import { contactSchema, quickEnquirySchema } from "@/lib/validators";
import { buildSummaryHtml, buildSummaryText, sendNotificationEmail } from "@/lib/email";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

export async function POST(request: Request) {
  const ip = getClientIp(request);
  if (!checkRateLimit(`contact:${ip}`, 8, 60_000)) {
    return NextResponse.json(
      { ok: false, message: "Too many submissions. Please wait a minute and try again." },
      { status: 429 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid JSON payload." }, { status: 400 });
  }

  // Honeypot silent drop for bots
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true, message: "Enquiry received." });
  }

  const isQuick = body.mode === "quick";
  let title: string;
  let senderName: string;
  let senderEmail: string;
  let serviceLabel: string;
  let fields: Array<[string, string | boolean | undefined]>;

  if (isQuick) {
    const parsed = quickEnquirySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please check the highlighted fields and try again.",
          errors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }
    const data = parsed.data;
    title = "New Quick Enquiry";
    senderName = data.name;
    senderEmail = data.email;
    serviceLabel = data.service;
    fields = [
      ["Name", data.name],
      ["Email", data.email],
      ["Service", data.service],
      ["Free 30-min call requested", data.wantFreeCall],
      ["Project Details", data.details],
    ];
  } else {
    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please check the highlighted fields and try again.",
          errors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }
    const data = parsed.data;
    title = "New Project Enquiry";
    senderName = data.name;
    senderEmail = data.email;
    serviceLabel = data.service;
    fields = [
      ["Name", data.name],
      ["Email", data.email],
      ["Phone / WhatsApp", data.phone],
      ["Company", data.company],
      ["Service", data.service],
      ["Budget", data.budget],
      ["Timeline", data.timeline],
      ["Free 30-min call requested", data.wantFreeCall],
      ["Project Details", data.details],
    ];
  }

  const result = await sendNotificationEmail({
    subject: `[CodeNestTech] ${title}: ${senderName} (${serviceLabel})`,
    replyTo: senderEmail,
    text: buildSummaryText(title, fields),
    html: buildSummaryHtml(title, fields),
  });

  if (!result.delivered) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "We could not deliver your enquiry right now. Please email us directly at hello@codenesttech.in.",
      },
      { status: 502 }
    );
  }

  return NextResponse.json({
    ok: true,
    message: "Thanks for reaching out! We'll reply within one business day.",
    provider: result.provider,
  });
}
