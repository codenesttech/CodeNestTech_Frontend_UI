"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { toast } from "sonner";
import { freelancerSchema, type FreelancerValues } from "@/lib/validators";
import { Button } from "@/components/ui/button";
import { Field, HoneypotField, inputClassName } from "@/components/forms/form-primitives";

export function FreelancerForm() {
  const [sent, setSent] = React.useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FreelancerValues>({
    resolver: zodResolver(freelancerSchema),
    defaultValues: {
      name: "",
      email: "",
      skills: "",
      experience: "2 – 4 years",
      portfolioUrl: "",
      expectedRate: "",
      availability: "Part-time (15–25 hrs/week)",
      notes: "",
      website: "",
    },
  });

  async function onSubmit(values: FreelancerValues) {
    try {
      const response = await fetch("/api/freelancers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = (await response.json()) as { ok: boolean; message: string };
      if (!response.ok || !result.ok) {
        toast.error(result.message || "Could not submit application.");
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
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center dark:border-emerald-500/30 dark:bg-emerald-500/10">
        <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600 dark:text-emerald-400" />
        <h3 className="mt-3 font-heading text-xl font-bold text-foreground">
          Application submitted
        </h3>
        <p className="mt-2 text-sm text-foreground-muted">
          Thanks for applying to the CodeNestTech partner network. We review portfolios carefully
          and will reach out when a matching project opens up.
        </p>
        <Button variant="secondary" size="sm" className="mt-5" onClick={() => setSent(false)}>
          Submit another profile
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <HoneypotField registerProps={register("website")} />

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" htmlFor="f-name" required error={errors.name?.message}>
          <input id="f-name" type="text" placeholder="Your full name" className={inputClassName} {...register("name")} />
        </Field>
        <Field label="Email address" htmlFor="f-email" required error={errors.email?.message}>
          <input
            id="f-email"
            type="email"
            placeholder="you@domain.com"
            className={inputClassName}
            {...register("email")}
          />
        </Field>
      </div>

      <Field label="Primary skills & stack" htmlFor="f-skills" required error={errors.skills?.message}>
        <input
          id="f-skills"
          type="text"
          placeholder="e.g., React, Next.js, Node.js, Flutter, Figma, Shopify"
          className={inputClassName}
          {...register("skills")}
        />
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Experience" htmlFor="f-exp" required error={errors.experience?.message}>
          <select id="f-exp" className={inputClassName} {...register("experience")}>
            <option value="1 – 2 years">1 – 2 years</option>
            <option value="2 – 4 years">2 – 4 years</option>
            <option value="4 – 7 years">4 – 7 years</option>
            <option value="7+ years">7+ years</option>
          </select>
        </Field>
        <Field label="Availability" htmlFor="f-avail" required error={errors.availability?.message}>
          <select id="f-avail" className={inputClassName} {...register("availability")}>
            <option value="Full-time (35–40 hrs/week)">Full-time (35–40 hrs/week)</option>
            <option value="Part-time (15–25 hrs/week)">Part-time (15–25 hrs/week)</option>
            <option value="Project-based / Flexible">Project-based / Flexible</option>
            <option value="Weekends / Evening overlap">Weekends / Evening overlap</option>
          </select>
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          label="Portfolio / GitHub URL"
          htmlFor="f-url"
          required
          error={errors.portfolioUrl?.message}
        >
          <input
            id="f-url"
            type="url"
            placeholder="https://github.com/yourhandle"
            className={inputClassName}
            {...register("portfolioUrl")}
          />
        </Field>
        <Field
          label="Expected rate"
          htmlFor="f-rate"
          required
          hint="Hourly or monthly"
          error={errors.expectedRate?.message}
        >
          <input
            id="f-rate"
            type="text"
            placeholder="e.g., ₹800/hr or $25/hr"
            className={inputClassName}
            {...register("expectedRate")}
          />
        </Field>
      </div>

      <Field
        label="Anything else we should know?"
        htmlFor="f-notes"
        hint="Optional"
        error={errors.notes?.message}
      >
        <textarea
          id="f-notes"
          rows={4}
          placeholder="Highlight 1–2 shipped projects, your location/time zone, or links to live apps..."
          className={inputClassName}
          {...register("notes")}
        />
      </Field>

      <Button type="submit" variant="primary" size="lg" disabled={isSubmitting} className="w-full">
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Submitting application...
          </>
        ) : (
          <>
            Join our network
            <Send className="h-4 w-4" aria-hidden="true" />
          </>
        )}
      </Button>
    </form>
  );
}
