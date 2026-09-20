"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Check, Trash2, Undo2 } from "lucide-react";

/** Per-row actions for the messages table. */
export function MessageActions({ id, isRead }: { id: string; isRead: boolean }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function call(method: "PUT" | "DELETE", body?: object) {
    setBusy(true);
    try {
      await fetch(`/api/admin/messages/${id}`, {
        method,
        headers: { "Content-Type": "application/json" },
        body: body ? JSON.stringify(body) : undefined,
      });
      router.refresh();
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex justify-end gap-1.5">
      <button
        type="button"
        disabled={busy}
        title={isRead ? "Mark unread" : "Mark read"}
        onClick={() => call("PUT", { isRead: !isRead })}
        className="flex size-8 items-center justify-center rounded-lg border border-line text-peri transition-colors hover:border-rose hover:text-rose disabled:opacity-50"
      >
        {isRead ? <Undo2 className="size-3.5" /> : <Check className="size-3.5" />}
      </button>
      <button
        type="button"
        disabled={busy}
        title="Delete"
        onClick={() => {
          if (confirm("Delete this message permanently?")) call("DELETE");
        }}
        className="flex size-8 items-center justify-center rounded-lg border border-line text-peri transition-colors hover:border-rose hover:text-rose disabled:opacity-50"
      >
        <Trash2 className="size-3.5" />
      </button>
    </div>
  );
}
