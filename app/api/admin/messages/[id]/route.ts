import { NextResponse } from "next/server";
import { isAuthed } from "@/lib/auth";
import { z } from "zod";
import { getPrisma } from "@/lib/prisma";


const schema = z.object({ isRead: z.boolean() });

/** PUT /api/admin/messages/[id] — mark a contact message read/unread. */
export async function PUT(request: Request, ctx: { params: Promise<{ id: string }> }) {
  if (!(await isAuthed(request))) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const prisma = getPrisma();
  if (!prisma) return NextResponse.json({ ok: false, error: "No database." }, { status: 503 });

  const { id } = await ctx.params;
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "Validation failed." }, { status: 422 });
  }

  try {
    await prisma.contactMessage.update({
      where: { id },
      data: { isRead: parsed.data.isRead },
    });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "Could not update message." }, { status: 500 });
  }
}

/** DELETE /api/admin/messages/[id] */
export async function DELETE(request: Request, ctx: { params: Promise<{ id: string }> }) {
  if (!(await isAuthed(request))) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const prisma = getPrisma();
  if (!prisma) return NextResponse.json({ ok: false, error: "No database." }, { status: 503 });

  const { id } = await ctx.params;
  try {
    await prisma.contactMessage.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "Could not delete message." }, { status: 500 });
  }
}
