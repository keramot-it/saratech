import { NextResponse } from "next/server";
import { z } from "zod";
import { getPrisma } from "@/lib/prisma";


const schema = z.object({
  email: z.email("Please enter a valid email address").max(200),
});

/** POST /api/newsletter — subscribe an email address. */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message ?? "Validation failed." },
      { status: 422 },
    );
  }

  const prisma = getPrisma();
  if (!prisma) {
    return NextResponse.json(
      { ok: false, error: "Newsletter is not configured yet." },
      { status: 503 },
    );
  }

  try {
    await prisma.newsletterSubscriber.upsert({
      where: { email: parsed.data.email },
      update: {},
      create: { email: parsed.data.email },
    });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("newsletter error:", error);
    return NextResponse.json(
      { ok: false, error: "Could not subscribe right now." },
      { status: 500 },
    );
  }
}
