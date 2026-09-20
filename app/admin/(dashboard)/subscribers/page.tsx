import type { Metadata } from "next";
import { getPrisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Subscribers — Admin",
  robots: { index: false, follow: false },
};

const fmt = new Intl.DateTimeFormat("en-US", { dateStyle: "medium" });

export default async function AdminSubscribersPage() {
  const prisma = getPrisma();

  if (!prisma) {
    return <p className="text-muted">Database not configured. See README.</p>;
  }

  const subscribers = await prisma.newsletterSubscriber.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <>
      <h1 className="font-display text-2xl font-semibold text-ink">Subscribers</h1>
      <p className="mt-1 text-[0.9rem] text-muted">
        {subscribers.length} newsletter subscriber{subscribers.length === 1 ? "" : "s"}.
      </p>

      {subscribers.length === 0 ? (
        <div className="mt-8 rounded-(--radius-card) border border-dashed border-peri/40 bg-white p-12 text-center text-muted">
          No subscribers yet.
        </div>
      ) : (
        <div className="card-surface mt-8 overflow-x-auto">
          <table className="w-full text-left text-[0.9rem]">
            <thead>
              <tr className="border-b border-line font-mono text-[0.64rem] tracking-[0.14em] text-peri uppercase">
                <th className="px-6 py-4 font-medium">Email</th>
                <th className="px-6 py-4 font-medium">Subscribed</th>
              </tr>
            </thead>
            <tbody>
              {subscribers.map((subscriber) => (
                <tr key={subscriber.id} className="border-b border-line/60 last:border-0">
                  <td className="px-6 py-3.5 font-medium text-ink">{subscriber.email}</td>
                  <td className="px-6 py-3.5 text-muted">{fmt.format(subscriber.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
