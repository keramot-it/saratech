import type { Metadata } from "next";
import Link from "next/link";
import { Inbox, Users } from "lucide-react";
import { getPrisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Overview",
  robots: { index: false, follow: false },
};

export default async function AdminOverviewPage() {
  const prisma = getPrisma();

  if (!prisma) {
    return (
      <div className="mx-auto max-w-xl rounded-(--radius-card) border border-dashed border-peri/50 bg-white p-10 text-center">
        <h1 className="font-display text-xl font-semibold text-ink">Database not configured</h1>
        <p className="mt-3 text-[0.92rem] leading-relaxed text-muted">
          Set <code className="rounded bg-mist px-1.5 py-0.5 font-mono text-[0.8rem]">DATABASE_URL</code>,{" "}
          <code className="rounded bg-mist px-1.5 py-0.5 font-mono text-[0.8rem]">ADMIN_EMAIL</code>,{" "}
          <code className="rounded bg-mist px-1.5 py-0.5 font-mono text-[0.8rem]">ADMIN_PASSWORD</code> and{" "}
          <code className="rounded bg-mist px-1.5 py-0.5 font-mono text-[0.8rem]">AUTH_SECRET</code> in your
          environment to enable the dashboard. See the README for the Neon setup steps.
        </p>
      </div>
    );
  }

  const [messages, unread, subscribers] = await Promise.all([
    prisma.contactMessage.count(),
    prisma.contactMessage.count({ where: { isRead: false } }),
    prisma.newsletterSubscriber.count(),
  ]);

  const stats = [
    { label: "Total messages", value: messages, sub: `${unread} unread`, href: "/admin/messages", icon: Inbox },
    { label: "Subscribers", value: subscribers, sub: "newsletter", href: "/admin/subscribers", icon: Users },
  ];

  return (
    <>
      <h1 className="font-display text-2xl font-semibold text-ink">Overview</h1>
      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="group rounded-(--radius-card) border border-line bg-white p-7 shadow-(--shadow-soft) transition-all hover:-translate-y-0.5 hover:shadow-(--shadow-lift)"
          >
            <div className="flex items-center justify-between">
              <stat.icon className="size-5 text-rose" />
              <span className="font-mono text-[0.62rem] tracking-[0.14em] text-peri uppercase">
                {stat.sub}
              </span>
            </div>
            <p className="mt-5 font-display text-4xl font-semibold text-ink">{stat.value}</p>
            <p className="mt-1 text-[0.9rem] text-muted group-hover:text-indigo">{stat.label}</p>
          </Link>
        ))}
      </div>
    </>
  );
}
