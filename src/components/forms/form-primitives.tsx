import * as React from "react";
import { cn } from "@/lib/utils";

export const inputClassName =
  "w-full rounded-xl border border-border-strong bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-foreground-subtle transition-colors focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/20 disabled:opacity-60";

export function Field({
  label,
  htmlFor,
  error,
  required,
  hint,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  required?: boolean;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={htmlFor} className="block text-sm font-medium text-foreground">
          {label}
          {required && <span className="ml-0.5 text-[#F97316]" aria-hidden="true">*</span>}
        </label>
        {hint && <span className="text-xs text-foreground-subtle">{hint}</span>}
      </div>
      {children}
      {error && (
        <p role="alert" className="text-xs font-medium text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

export function HoneypotField({
  registerProps,
}: {
  registerProps: React.InputHTMLAttributes<HTMLInputElement>;
}) {
  return (
    <div className={cn("hidden")} aria-hidden="true">
      <label htmlFor="hp_website">Leave this field empty</label>
      <input
        id="hp_website"
        type="text"
        tabIndex={-1}
        autoComplete="off"
        {...registerProps}
      />
    </div>
  );
}
