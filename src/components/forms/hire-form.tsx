"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { toast } from "sonner";
import { hireRoles } from "@/data/company";
import { hireDeveloperSchema, type HireDeveloperValues } from "@/lib/validators";
import { Button } from "@/components/ui/button";
import { Field, HoneypotField, inputClassName } from "@/components/forms/form-primitives";

export function HireDeveloperForm() {
  const [sent, setSent] = React.useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<HireDeveloperValues>({
    resolver: zodResolver(hireDeveloperSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      role: hireRoles[0].title,
      developersCount: "1 developer",
      duration: "3 – 6 months",
      budget: "$1,800 – $3,500 / month",
      techStack: "",
      notes: "",
      website: "",
    },
  });

  async function onSubmit(values: HireDeveloperValues) {
    try {
      const response = await fetch("/api/hire", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = (await response.json()) as { ok: boolean; message: string };
      if (!response.ok || !result.ok) {
        toast.error(result.message || "Unable to submit request.");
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
          Developer request received
        </h3>
        <p className="mt-2 text-sm text-foreground-muted">
          We&apos;ll review your stack requirements and get back to you within 48 hours.
        </p>
        <Button variant="secondary" size="sm" className="mt-5" onClick={() => setSent(false)}>
          Submit another request
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <HoneypotField registerProps={register("website")} />

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name" htmlFor="h-name" required error={errors.name?.message}>
          <input id="h-name" type="text" placeholder="Your name" className={inputClassName} {...register("name")} />
        </Field>
        <Field label="Work email" htmlFor="h-email" required error={errors.email?.message}>
          <input
            id="h-email"
            type="email"
            placeholder="you@company.com"
            className={inputClassName}
            {...register("email")}
          />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Company" htmlFor="h-company" hint="Optional" error={errors.company?.message}>
          <input
            id="h-company"
            type="text"
            placeholder="Company name"
            className={inputClassName}
            {...register("company")}
          />
        </Field>
        <Field label="Role required" htmlFor="h-role" required error={errors.role?.message}>
          <select id="h-role" className={inputClassName} {...register("role")}>
            {hireRoles.map((r) => (
              <option key={r.title} value={r.title}>
                {r.title}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <Field label="How many?" htmlFor="h-count" required error={errors.developersCount?.message}>
          <select id="h-count" className={inputClassName} {...register("developersCount")}>
            <option value="1 developer">1 developer</option>
            <option value="2 developers">2 developers</option>
            <option value="3 – 5 developers">3 – 5 developers</option>
            <option value="Dedicated pod (5+)">Dedicated pod (5+)</option>
          </select>
        </Field>

        <Field label="Duration" htmlFor="h-duration" required error={errors.duration?.message}>
          <select id="h-duration" className={inputClassName} {...register("duration")}>
            <option value="Hourly / Short sprint">Hourly / Short sprint</option>
            <option value="1 – 2 months">1 – 2 months</option>
            <option value="3 – 6 months">3 – 6 months</option>
            <option value="6+ months (ongoing)">6+ months (ongoing)</option>
          </select>
        </Field>

        <Field label="Budget range" htmlFor="h-budget" required error={errors.budget?.message}>
          <select id="h-budget" className={inputClassName} {...register("budget")}>
            <option value="Hourly ($20–$45/hr)">Hourly ($20–$45/hr)</option>
            <option value="$1,800 – $3,500 / month">$1,800 – $3,500 / mo</option>
            <option value="$3,500 – $6,000 / month">$3,500 – $6,000 / mo</option>
            <option value="$6,000+ / month">$6,000+ / mo</option>
            <option value="Discuss on call">Discuss on call</option>
          </select>
        </Field>
      </div>

      <Field label="Required tech stack" htmlFor="h-stack" required error={errors.techStack?.message}>
        <input
          id="h-stack"
          type="text"
          placeholder="e.g., Next.js, TypeScript, Node.js, PostgreSQL, AWS"
          className={inputClassName}
          {...register("techStack")}
        />
      </Field>

      <Field
        label="Project context & overlap hours"
        htmlFor="h-notes"
        hint="Optional"
        error={errors.notes?.message}
      >
        <textarea
          id="h-notes"
          rows={4}
          placeholder="Share start date, product stage, or preferred time-zone overlap..."
          className={inputClassName}
          {...register("notes")}
        />
      </Field>

      <Button type="submit" variant="accent" size="lg" disabled={isSubmitting} className="w-full">
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Submitting request...
          </>
        ) : (
          <>
            Request developers
            <Send className="h-4 w-4" aria-hidden="true" />
          </>
        )}
      </Button>
    </form>
  );
}
