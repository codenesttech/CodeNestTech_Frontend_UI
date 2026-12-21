"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { toast } from "sonner";
import { careerApplicationSchema, type CareerApplicationValues } from "@/lib/validators";
import { Button } from "@/components/ui/button";
import { Field, HoneypotField, inputClassName } from "@/components/forms/form-primitives";

export function CareerApplicationForm({
  roleSlug,
  roleTitle,
}: {
  roleSlug: string;
  roleTitle: string;
}) {
  const [sent, setSent] = React.useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CareerApplicationValues>({
    resolver: zodResolver(careerApplicationSchema),
    defaultValues: {
      roleSlug,
      roleTitle,
      name: "",
      email: "",
      phone: "",
      portfolioUrl: "",
      experience: "0 – 1 year",
      coverNote: "",
      website: "",
    },
  });

  async function onSubmit(values: CareerApplicationValues) {
    try {
      const response = await fetch("/api/careers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = (await response.json()) as { ok: boolean; message: string };
      if (!response.ok || !result.ok) {
        toast.error(result.message || "Unable to submit application.");
        return;
      }
      toast.success(result.message);
      setSent(true);
      reset({ roleSlug, roleTitle, experience: "0 – 1 year" });
    } catch {
      toast.error("Network error. Please try again.");
    }
  }

  if (sent) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-7 text-center dark:border-emerald-500/30 dark:bg-emerald-500/10">
        <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600 dark:text-emerald-400" />
        <h3 className="mt-3 font-heading text-lg font-bold text-foreground">
          Application received!
        </h3>
        <p className="mt-1.5 text-sm text-foreground-muted">
          Thanks for applying for <strong>{roleTitle}</strong>. We&apos;ll review your profile and
          follow up if shortlisted.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <HoneypotField registerProps={register("website")} />
      <input type="hidden" {...register("roleSlug")} />
      <input type="hidden" {...register("roleTitle")} />

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full name" htmlFor="ca-name" required error={errors.name?.message}>
          <input id="ca-name" type="text" placeholder="Your name" className={inputClassName} {...register("name")} />
        </Field>
        <Field label="Email" htmlFor="ca-email" required error={errors.email?.message}>
          <input
            id="ca-email"
            type="email"
            placeholder="you@email.com"
            className={inputClassName}
            {...register("email")}
          />
        </Field>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Phone" htmlFor="ca-phone" hint="Optional" error={errors.phone?.message}>
          <input
            id="ca-phone"
            type="tel"
            placeholder="+91 98765 43210"
            className={inputClassName}
            {...register("phone")}
          />
        </Field>
        <Field label="Experience" htmlFor="ca-exp" required error={errors.experience?.message}>
          <select id="ca-exp" className={inputClassName} {...register("experience")}>
            <option value="Student / Intern">Student / Intern</option>
            <option value="0 – 1 year">0 – 1 year</option>
            <option value="1 – 3 years">1 – 3 years</option>
            <option value="3+ years">3+ years</option>
          </select>
        </Field>
      </div>

      <Field
        label="Resume / GitHub / Portfolio link"
        htmlFor="ca-url"
        hint="Drive, GitHub, or personal site"
        error={errors.portfolioUrl?.message}
      >
        <input
          id="ca-url"
          type="url"
          placeholder="https://github.com/yourhandle"
          className={inputClassName}
          {...register("portfolioUrl")}
        />
      </Field>

      <Field
        label="Short note about yourself"
        htmlFor="ca-note"
        required
        error={errors.coverNote?.message}
      >
        <textarea
          id="ca-note"
          rows={4}
          placeholder="Share what you've built recently and why this role interests you..."
          className={inputClassName}
          {...register("coverNote")}
        />
      </Field>

      <Button type="submit" variant="primary" size="lg" disabled={isSubmitting} className="w-full">
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Submitting...
          </>
        ) : (
          <>
            Apply for this role
            <Send className="h-4 w-4" aria-hidden="true" />
          </>
        )}
      </Button>
    </form>
  );
}
