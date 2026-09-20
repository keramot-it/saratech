import { NextResponse } from "next/server";
import { contactSchema, quotationSchema } from "@/lib/validation";
import { getPrisma } from "@/lib/prisma";


/**
 * POST /api/contact — accepts both the simple contact form and the
 * detailed quotation form (source: "contact" | "quotation").
 */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  const raw = body as Record<string, unknown>;
  const source = raw.source === "quotation" ? "quotation" : "contact";
  const parsed =
    source === "quotation"
      ? quotationSchema.safeParse(body)
      : contactSchema.safeParse(body);

  if (!parsed.success) {
    const first = parsed.error.issues[0];
    return NextResponse.json(
      { ok: false, error: first ? `${first.message}` : "Validation failed." },
      { status: 422 },
    );
  }

  // honeypot filled → silently accept (bots) without storing
  if (parsed.data.website) {
    return NextResponse.json({ ok: true });
  }

  const prisma = getPrisma();
  if (!prisma) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "The form backend is not configured yet. Please email sales@saratechltd.com directly.",
      },
      { status: 503 },
    );
  }

  try {
    const data = parsed.data;
    await prisma.contactMessage.create({
      data: {
        name: data.name,
        email: data.email,
        phone: data.phone,
        company: data.company,
        message: data.message,
        source,
        ...(source === "quotation"
          ? {
              service: (data as unknown as { service: string }).service,
              budget: (data as unknown as { budget?: string }).budget || null,
              timeline: (data as unknown as { timeline?: string }).timeline || null,
            }
          : {}),
      },
    });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("contact form error:", error);
    return NextResponse.json(
      { ok: false, error: "Something went wrong on our side. Please try again." },
      { status: 500 },
    );
  }
}
