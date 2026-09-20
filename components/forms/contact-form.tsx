"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { CheckCircle2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, Input, Textarea } from "@/components/ui/field";

type ContactValues = {
  name: string;
  phone: string;
  email: string;
  company: string;
  message: string;
  website?: string;
};

// mirrors lib/validation.ts (zod) — the server re-validates authoritatively
const rules = {
  name: { required: "Please enter your full name", minLength: { value: 2, message: "Please enter your full name" }, maxLength: 120 },
  phone: {
    required: "Please enter a valid phone number",
    pattern: { value: /^[+\d][\d\s\-()]{5,}$/, message: "Please enter a valid phone number" },
  },
  email: {
    required: "Please enter a valid email address",
    pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Please enter a valid email address" },
  },
  company: { required: "Please enter your company name", maxLength: 200 },
  message: {
    required: "Tell us a bit more (10+ characters)",
    minLength: { value: 10, message: "Tell us a bit more (10+ characters)" },
  },
} as const;

export function ContactForm() {
  const [serverError, setServerError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>();

  async function onSubmit(values: ContactValues) {
    setServerError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, source: "contact" }),
      });
      const data = (await res.json()) as { ok: boolean; error?: string };
      if (!res.ok || !data.ok) throw new Error(data.error ?? "Failed to send");
      setDone(true);
      reset();
    } catch (err) {
      setServerError(
        err instanceof Error ? err.message : "Could not send your message.",
      );
    }
  }

  if (done) {
    return (
      <div className="flex flex-col items-center rounded-(--radius-card) border border-line bg-white p-10 text-center shadow-(--shadow-soft)">
        <CheckCircle2 className="size-12 text-rose" />
        <h3 className="mt-4 font-display text-xl font-semibold text-ink">
          Message received
        </h3>
        <p className="mt-2 max-w-sm text-[0.95rem] leading-relaxed text-muted">
          Thank you — we usually reply within two business days.
        </p>
        <Button variant="outline" className="mt-6" onClick={() => setDone(false)}>
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      {/* honeypot */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        className="hidden"
        {...register("website")}
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" htmlFor="c-name" error={errors.name?.message} required>
          <Input id="c-name" placeholder="Jane Alam" autoComplete="name" {...register("name", rules.name)} />
        </Field>
        <Field label="Phone number" htmlFor="c-phone" error={errors.phone?.message} required>
          <Input id="c-phone" placeholder="+880 1XXX-XXXXXX" autoComplete="tel" inputMode="tel" {...register("phone", rules.phone)} />
        </Field>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Email" htmlFor="c-email" error={errors.email?.message} required>
          <Input
            id="c-email"
            type="email"
            placeholder="you@company.com"
            autoComplete="email"
            {...register("email", rules.email)}
          />
        </Field>
        <Field label="Company name" htmlFor="c-company" error={errors.company?.message} required>
          <Input
            id="c-company"
            placeholder="Company Ltd."
            autoComplete="organization"
            {...register("company", rules.company)}
          />
        </Field>
      </div>
      <Field label="Message" htmlFor="c-message" error={errors.message?.message} required>
        <Textarea
          id="c-message"
          placeholder="Tell us about your project — goals, timeline, anything that helps."
          {...register("message", rules.message)}
        />
      </Field>

      {serverError && (
        <p role="alert" className="rounded-xl bg-rose-soft px-4 py-3 text-[0.88rem] text-rose-deep">
          {serverError}
        </p>
      )}

      <Button type="submit" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
        {isSubmitting ? "Sending…" : "Send message"} <Send className="size-4" />
      </Button>
    </form>
  );
}
