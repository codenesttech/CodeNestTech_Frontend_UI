import { NextResponse } from "next/server";
import { careerApplicationSchema } from "@/lib/validators";
import { buildSummaryHtml, buildSummaryText, sendNotificationEmail } from "@/lib/email";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

export async function POST(request: Request) {
  const ip = getClientIp(request);
  if (!checkRateLimit(`careers:${ip}`, 8, 60_000)) {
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

  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true, message: "Application received." });
  }

  const parsed = careerApplicationSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please check the required fields and try again.",
        errors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const d = parsed.data;
  const fields: Array<[string, string | boolean | undefined]> = [
    ["Role", d.roleTitle],
    ["Name", d.name],
    ["Email", d.email],
    ["Phone", d.phone],
    ["Portfolio / Resume Link", d.portfolioUrl],
    ["Experience", d.experience],
    ["Cover Note", d.coverNote],
  ];

  const result = await sendNotificationEmail({
    subject: `[CodeNestTech] Career Application: ${d.roleTitle} — ${d.name}`,
    replyTo: d.email,
    text: buildSummaryText(`Career Application: ${d.roleTitle}`, fields),
    html: buildSummaryHtml(`Career Application: ${d.roleTitle}`, fields),
  });

  if (!result.delivered) {
    return NextResponse.json(
      {
        ok: false,
        message: "Could not submit your application right now. Please try again later.",
      },
      { status: 502 }
    );
  }

  return NextResponse.json({
    ok: true,
    message: "Application received! Our team will review your profile and reach out if shortlisted.",
  });
}
