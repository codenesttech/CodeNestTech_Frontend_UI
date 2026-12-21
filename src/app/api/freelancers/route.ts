import { NextResponse } from "next/server";
import { freelancerSchema } from "@/lib/validators";
import { buildSummaryHtml, buildSummaryText, sendNotificationEmail } from "@/lib/email";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

export async function POST(request: Request) {
  const ip = getClientIp(request);
  if (!checkRateLimit(`freelancers:${ip}`, 8, 60_000)) {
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

  const parsed = freelancerSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please review the highlighted fields.",
        errors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const d = parsed.data;
  const fields: Array<[string, string | boolean | undefined]> = [
    ["Name", d.name],
    ["Email", d.email],
    ["Skills", d.skills],
    ["Experience", d.experience],
    ["Portfolio / GitHub", d.portfolioUrl],
    ["Expected Rate", d.expectedRate],
    ["Availability", d.availability],
    ["Notes", d.notes],
  ];

  const result = await sendNotificationEmail({
    subject: `[CodeNestTech] Partner Network Application: ${d.name}`,
    replyTo: d.email,
    text: buildSummaryText("Freelancer / Partner Application", fields),
    html: buildSummaryHtml("Freelancer / Partner Application", fields),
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
    message: "Application submitted! We review every portfolio and reply when there's a fit.",
  });
}
