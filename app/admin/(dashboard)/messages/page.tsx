import type { Metadata } from "next";
import { getPrisma } from "@/lib/prisma";
import { MessageActions } from "@/components/admin/message-actions";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Messages — Admin",
  robots: { index: false, follow: false },
};

const fmt = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium",
  timeStyle: "short",
});

export default async function AdminMessagesPage() {
  const prisma = getPrisma();

  if (!prisma) {
    return <p className="text-muted">Database not configured. See README.</p>;
  }

  const messages = await prisma.contactMessage.findMany({
    orderBy: { createdAt: "desc" },
    take: 200,
  });

  return (
    <>
      <h1 className="font-display text-2xl font-semibold text-ink">Messages</h1>
      <p className="mt-1 text-[0.9rem] text-muted">
        Contact-form and quotation requests, newest first.
      </p>

      {messages.length === 0 ? (
        <div className="mt-8 rounded-(--radius-card) border border-dashed border-peri/40 bg-white p-12 text-center text-muted">
          No messages yet — they'll appear here as soon as the forms are used.
        </div>
      ) : (
        <ul className="mt-8 space-y-4">
          {messages.map((message) => (
            <li
              key={message.id}
              className={`rounded-(--radius-card) border bg-white p-6 shadow-(--shadow-soft) ${
                message.isRead ? "border-line opacity-75" : "border-rose/40"
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="font-display font-semibold text-ink">{message.name}</span>
                    <span className="font-mono text-[0.62rem] tracking-[0.14em] text-rose uppercase">
                      {message.source}
                    </span>
                    {!message.isRead && (
                      <span className="rounded-full bg-rose-soft px-2 py-0.5 font-mono text-[0.58rem] tracking-wide text-rose-deep uppercase">
                        new
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-[0.8rem] text-muted">
                    {message.email} · {message.phone}
                    {message.company ? ` · ${message.company}` : ""}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-mono text-[0.66rem] text-peri">
                    {fmt.format(message.createdAt)}
                  </span>
                  <MessageActions id={message.id} isRead={message.isRead} />
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {message.service && (
                  <span className="rounded-full bg-mist px-2.5 py-1 font-mono text-[0.62rem] tracking-wide text-ink/70 uppercase">
                    {message.service}
                  </span>
                )}
                {message.budget && (
                  <span className="rounded-full bg-mist px-2.5 py-1 font-mono text-[0.62rem] tracking-wide text-ink/70 uppercase">
                    budget: {message.budget}
                  </span>
                )}
                {message.timeline && (
                  <span className="rounded-full bg-mist px-2.5 py-1 font-mono text-[0.62rem] tracking-wide text-ink/70 uppercase">
                    timeline: {message.timeline}
                  </span>
                )}
              </div>
              <p className="mt-4 border-t border-line pt-4 text-[0.92rem] leading-relaxed whitespace-pre-wrap text-ink/85">
                {message.message}
              </p>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
