import { NextResponse } from "next/server";
import { hireDeveloperSchema } from "@/lib/validators";
import { buildSummaryHtml, buildSummaryText, sendNotificationEmail } from "@/lib/email";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

export async function POST(request: Request) {
  const ip = getClientIp(request);
  if (!checkRateLimit(`hire:${ip}`, 8, 60_000)) {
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
    return NextResponse.json({ ok: true, message: "Request received." });
  }

  const parsed = hireDeveloperSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please review the required fields.",
        errors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const d = parsed.data;
  const fields: Array<[string, string | boolean | undefined]> = [
    ["Name", d.name],
    ["Email", d.email],
    ["Company", d.company],
    ["Role Needed", d.role],
    ["Developers Count", d.developersCount],
    ["Duration", d.duration],
    ["Budget Range", d.budget],
    ["Tech Stack", d.techStack],
    ["Notes", d.notes],
  ];

  const result = await sendNotificationEmail({
    subject: `[CodeNestTech] Developer Request: ${d.role} (${d.developersCount}) — ${d.name}`,
    replyTo: d.email,
    text: buildSummaryText("Developer Hiring Request", fields),
    html: buildSummaryHtml("Developer Hiring Request", fields),
  });

  if (!result.delivered) {
    return NextResponse.json(
      {
        ok: false,
        message: "Unable to send request right now. Please email hello@codenesttech.in directly.",
      },
      { status: 502 }
    );
  }

  return NextResponse.json({
    ok: true,
    message: "Request received! We'll share shortlisted profiles or follow-up questions shortly.",
  });
}
