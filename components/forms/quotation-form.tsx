"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { CheckCircle2, ChevronDown, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, Input, Select, Textarea } from "@/components/ui/field";
import { services } from "@/lib/content/services";

type QuotationValues = {
  name: string;
  phone: string;
  email: string;
  company: string;
  service: string;
  budget: string;
  timeline: string;
  message: string;
  website?: string;
};

// mirrors lib/validation.ts (zod) — the server re-validates authoritatively
const rules = {
  name: { required: "Please enter the contact person's name", minLength: { value: 2, message: "Please enter the contact person's name" } },
  phone: {
    required: "Please enter a valid phone number",
    pattern: { value: /^[+\d][\d\s\-()]{5,}$/, message: "Please enter a valid phone number" },
  },
  email: {
    required: "Please enter a valid email address",
    pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Please enter a valid email address" },
  },
  company: { required: "Please enter your company name" },
  service: { required: "Please choose a service type" },
  message: {
    required: "Give us a few details about the project (10+ characters)",
    minLength: { value: 10, message: "Give us a few details about the project (10+ characters)" },
  },
} as const;

export function QuotationForm() {
  const [serverError, setServerError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<QuotationValues>();

  async function onSubmit(values: QuotationValues) {
    setServerError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, source: "quotation" }),
      });
      const data = (await res.json()) as { ok: boolean; error?: string };
      if (!res.ok || !data.ok) throw new Error(data.error ?? "Failed to send");
      setDone(true);
      reset();
    } catch (err) {
      setServerError(err instanceof Error ? err.message : "Could not send your request.");
    }
  }

  if (done) {
    return (
      <div className="flex flex-col items-center rounded-(--radius-card) border border-line bg-white p-10 text-center shadow-(--shadow-soft)">
        <CheckCircle2 className="size-12 text-rose" />
        <h3 className="mt-4 font-display text-xl font-semibold text-ink">
          Request received
        </h3>
        <p className="mt-2 max-w-sm text-[0.95rem] leading-relaxed text-muted">
          We'll review your requirements and reply with a detailed quotation,
          usually within two business days.
        </p>
        <Button variant="outline" className="mt-6" onClick={() => setDone(false)}>
          Submit another request
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        className="hidden"
        {...register("website")}
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Contact person" htmlFor="q-name" error={errors.name?.message} required>
          <Input id="q-name" placeholder="Contact person's name" autoComplete="name" {...register("name", rules.name)} />
        </Field>
        <Field label="Contact number" htmlFor="q-phone" error={errors.phone?.message} required>
          <Input id="q-phone" placeholder="e.g. +880-1234567890" inputMode="tel" {...register("phone", rules.phone)} />
        </Field>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Contact email" htmlFor="q-email" error={errors.email?.message} required>
          <Input
            id="q-email"
            type="email"
            placeholder="e.g. example@example.com"
            autoComplete="email"
            {...register("email", rules.email)}
          />
        </Field>
        <Field label="Company name" htmlFor="q-company" error={errors.company?.message} required>
          <Input id="q-company" placeholder="Your company name" autoComplete="organization" {...register("company", rules.company)} />
        </Field>
      </div>
      <Field label="Service type" htmlFor="q-service" error={errors.service?.message} required>
        <div className="relative">
          <Select id="q-service" defaultValue="" {...register("service", rules.service)}>
            <option value="" disabled>
              Choose service type
            </option>
            {services.map((service) => (
              <option key={service.slug} value={service.title}>
                {service.title}
              </option>
            ))}
          </Select>
          <ChevronDown className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-peri" />
        </div>
      </Field>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Budget" htmlFor="q-budget" error={errors.budget?.message}>
          <Input id="q-budget" placeholder="e.g. 500 USD, 60,000 JPY" {...register("budget")} />
        </Field>
        <Field label="Timeline" htmlFor="q-timeline" error={errors.timeline?.message}>
          <Input id="q-timeline" placeholder="e.g. 1 month, 6 months, 1 year" {...register("timeline")} />
        </Field>
      </div>
      <Field label="Project details" htmlFor="q-message" error={errors.message?.message} required>
        <Textarea
          id="q-message"
          placeholder="Describe your project — scope, target users, existing systems, anything that helps us quote accurately."
          {...register("message", rules.message)}
        />
      </Field>

      {serverError && (
        <p role="alert" className="rounded-xl bg-rose-soft px-4 py-3 text-[0.88rem] text-rose-deep">
          {serverError}
        </p>
      )}

      <Button type="submit" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
        {isSubmitting ? "Submitting…" : "Request quotation"} <FileText className="size-4" />
      </Button>
    </form>
  );
}
