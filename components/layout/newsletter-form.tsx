"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = (await res.json()) as { ok: boolean; error?: string };
      if (!res.ok || !data.ok) throw new Error(data.error ?? "Something went wrong");
      setState("done");
    } catch (err) {
      setState("error");
      setMessage(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  if (state === "done") {
    return (
      <p className="flex items-center gap-2 text-[0.9rem] text-white/80">
        <Check className="size-4 text-rose" />
        You're on the list. Talk soon.
      </p>
    );
  }

  return (
    <form onSubmit={submit} className="flex max-w-md gap-2">
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        id="newsletter-email"
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@company.com"
        className="h-11 w-full rounded-xl border border-white/15 bg-white/5 px-4 text-[0.9rem] text-white placeholder:text-white/40 focus:border-rose focus:outline-none"
      />
      <button
        type="submit"
        disabled={state === "loading"}
        aria-label="Subscribe"
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-rose text-white transition-colors hover:bg-rose-deep disabled:opacity-60"
      >
        <ArrowRight className="size-4" />
      </button>
      {state === "error" && (
        <p role="alert" className="self-center text-[0.8rem] text-rose">
          {message}
        </p>
      )}
    </form>
  );
}
