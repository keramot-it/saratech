import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/utils/cn";

const fieldBase =
  "w-full rounded-xl border border-line bg-white px-4 text-[0.95rem] text-ink placeholder:text-peri/70 transition-colors focus:border-rose focus:outline-none focus:ring-2 focus:ring-rose/25 disabled:opacity-60";

export function Input({ className, ...props }: ComponentProps<"input">) {
  return <input className={cn(fieldBase, "h-12", className)} {...props} />;
}

export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return <textarea className={cn(fieldBase, "min-h-32 py-3 leading-relaxed", className)} {...props} />;
}

export function Select({ className, children, ...props }: ComponentProps<"select">) {
  return (
    <select className={cn(fieldBase, "h-12 pr-10 appearance-none", className)} {...props}>
      {children}
    </select>
  );
}

export function Field({
  label,
  htmlFor,
  error,
  required,
  children,
  className,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("space-y-1.5", className)}>
      <label
        htmlFor={htmlFor}
        className="block text-[0.83rem] font-medium tracking-wide text-ink"
      >
        {label}
        {required && (
          <span className="ml-0.5 text-rose" aria-hidden>
            *
          </span>
        )}
      </label>
      {children}
      {error && (
        <p role="alert" className="text-[0.8rem] font-medium text-rose">
          {error}
        </p>
      )}
    </div>
  );
}
