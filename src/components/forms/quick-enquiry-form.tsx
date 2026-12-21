"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { toast } from "sonner";
import { services } from "@/data/services";
import { quickEnquirySchema, type QuickEnquiryValues } from "@/lib/validators";
import { Button } from "@/components/ui/button";
import { Field, HoneypotField, inputClassName } from "@/components/forms/form-primitives";

export function QuickEnquiryForm() {
  const [sent, setSent] = React.useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<QuickEnquiryValues>({
    resolver: zodResolver(quickEnquirySchema),
    defaultValues: {
      name: "",
      email: "",
      service: services[0].shortTitle,
      details: "",
      wantFreeCall: true,
      website: "",
    },
  });

  async function onSubmit(values: QuickEnquiryValues) {
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, mode: "quick" }),
      });
      const result = (await response.json()) as { ok: boolean; message: string };
      if (!response.ok || !result.ok) {
        toast.error(result.message || "Could not send enquiry.");
        return;
      }
      toast.success(result.message);
      setSent(true);
      reset();
    } catch {
      toast.error("Network error. Please try again.");
    }
  }

  if (sent) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center dark:border-emerald-500/30 dark:bg-emerald-500/10">
        <CheckCircle2 className="mx-auto h-9 w-9 text-emerald-600 dark:text-emerald-400" />
        <p className="mt-3 font-heading text-lg font-bold text-foreground">
          Got it — thanks for reaching out!
        </p>
        <p className="mt-1 text-sm text-foreground-muted">
          An engineer will review your note and reply within one business day.
        </p>
        <Button variant="secondary" size="sm" className="mt-4" onClick={() => setSent(false)}>
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <HoneypotField registerProps={register("website")} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Your name" htmlFor="q-name" required error={errors.name?.message}>
          <input
            id="q-name"
            type="text"
            placeholder="Alex Rivera"
            className={inputClassName}
            {...register("name")}
          />
        </Field>
        <Field label="Email address" htmlFor="q-email" required error={errors.email?.message}>
          <input
            id="q-email"
            type="email"
            placeholder="you@company.com"
            className={inputClassName}
            {...register("email")}
          />
        </Field>
      </div>

      <Field label="What do you need help with?" htmlFor="q-service" required error={errors.service?.message}>
        <select id="q-service" className={inputClassName} {...register("service")}>
          {services.map((s) => (
            <option key={s.slug} value={s.shortTitle}>
              {s.shortTitle}
            </option>
          ))}
          <option value="Hire Dedicated Developers">Hire Dedicated Developers</option>
        </select>
      </Field>

      <Field label="Short project brief" htmlFor="q-details" required error={errors.details?.message}>
        <textarea
          id="q-details"
          rows={3}
          placeholder="Tell us in 2–3 lines what you want to build or fix..."
          className={inputClassName}
          {...register("details")}
        />
      </Field>

      <label className="flex items-center gap-2 text-xs text-foreground-muted cursor-pointer">
        <input
          type="checkbox"
          className="h-4 w-4 rounded border-border-strong accent-[#1E3A8A]"
          {...register("wantFreeCall")}
        />
        Yes, include a link to book a free 30-minute call
      </label>

      <Button type="submit" variant="accent" size="lg" disabled={isSubmitting} className="w-full">
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Sending...
          </>
        ) : (
          <>
            Request a free reply
            <Send className="h-4 w-4" aria-hidden="true" />
          </>
        )}
      </Button>
    </form>
  );
}
