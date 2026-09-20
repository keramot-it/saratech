"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import { Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/field";

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const form = new FormData(e.currentTarget);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: form.get("email"), password: form.get("password") }),
      });
      const data = (await res.json()) as { ok: boolean; error?: string };
      if (!data.ok) throw new Error(data.error ?? "Login failed");
      const next = searchParams.get("next") ?? "/admin";
      router.push(next);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
      setLoading(false);
    }
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-navy px-4">
      <div className="bg-blueprint-dark absolute inset-0" aria-hidden />
      <div className="relative w-full max-w-sm">
        <div className="mb-8 flex flex-col items-center">
          <Image
            src="/images/logo-white.png"
            alt="SARA Tech"
            width={140}
            height={38}
            className="h-9 w-auto"
          />
          <p className="mt-4 font-mono text-[0.7rem] tracking-[0.2em] text-white/50 uppercase">
            Admin dashboard
          </p>
        </div>
        <form
          onSubmit={onSubmit}
          className="space-y-5 rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm"
        >
          <Field label="Email" htmlFor="admin-email" className="[&_label]:text-white/80">
            <Input
              id="admin-email"
              name="email"
              type="email"
              required
              autoComplete="username"
              className="border-white/15 bg-white/10 text-white placeholder:text-white/40"
              placeholder="admin@saratechltd.com"
            />
          </Field>
          <Field label="Password" htmlFor="admin-password" className="[&_label]:text-white/80">
            <Input
              id="admin-password"
              name="password"
              type="password"
              required
              autoComplete="current-password"
              className="border-white/15 bg-white/10 text-white placeholder:text-white/40"
              placeholder="••••••••"
            />
          </Field>
          {error && (
            <p role="alert" className="rounded-lg bg-rose/15 px-4 py-2.5 text-[0.85rem] text-rose">
              {error}
            </p>
          )}
          <Button type="submit" className="w-full" disabled={loading}>
            <Lock className="size-4" /> {loading ? "Signing in…" : "Sign in"}
          </Button>
        </form>
      </div>
    </div>
  );
}
