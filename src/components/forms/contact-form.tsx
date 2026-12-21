"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { toast } from "sonner";
import { services } from "@/data/services";
import { contactSchema, type ContactFormValues } from "@/lib/validators";
import { Button } from "@/components/ui/button";
import { Field, HoneypotField, inputClassName } from "@/components/forms/form-primitives";

const budgetOptions = [
  "Under $1,000 / ₹75k",
  "$1,000 – $3,000 / ₹75k – ₹2.5L",
  "$3,000 – $8,000 / ₹2.5L – ₹6.5L",
  "$8,000 – $20,000 / ₹6.5L – ₹16L",
  "$20,000+ / ₹16L+",
  "Monthly developer retainer",
  "Not sure yet",
];

const timelineOptions = [
  "ASAP (within 2 weeks)",
  "1 – 2 months",
  "3+ months",
  "Flexible / Exploring",
];

export function ContactForm({ defaultService }: { defaultService?: string }) {
  const router = useRouter();
  const [submitted, setSubmitted] = React.useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      service: defaultService || services[0].title,
      budget: "",
      timeline: "",
      details: "",
      wantFreeCall: true,
      consent: true,
      website: "",
    },
  });

  async function onSubmit(values: ContactFormValues) {
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = (await response.json()) as { ok: boolean; message: string };

      if (!response.ok || !result.ok) {
        toast.error(result.message || "Something went wrong. Please try again.");
        return;
      }

      toast.success(result.message);
      setSubmitted(true);
      reset();
      router.push("/thank-you?type=enquiry");
    } catch {
      toast.error("Network error. Please check your connection and try again.");
    }
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-8 text-center dark:border-emerald-500/30 dark:bg-emerald-500/10">
        <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600 dark:text-emerald-400" />
        <h3 className="mt-3 font-heading text-xl font-bold text-foreground">
          Enquiry sent successfully
        </h3>
        <p className="mt-2 text-sm text-foreground-muted">
          Thank you for reaching out. Expect a direct reply within one business day.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <HoneypotField registerProps={register("website")} />

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" htmlFor="c-name" required error={errors.name?.message}>
          <input
            id="c-name"
            type="text"
            placeholder="Your name"
            className={inputClassName}
            {...register("name")}
          />
        </Field>

        <Field label="Work email" htmlFor="c-email" required error={errors.email?.message}>
          <input
            id="c-email"
            type="email"
            placeholder="you@company.com"
            className={inputClassName}
            {...register("email")}
          />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          label="Phone / WhatsApp"
          htmlFor="c-phone"
          hint="Optional"
          error={errors.phone?.message}
        >
          <input
            id="c-phone"
            type="tel"
            placeholder="+91 98765 43210"
            className={inputClassName}
            {...register("phone")}
          />
        </Field>

        <Field
          label="Company / Startup"
          htmlFor="c-company"
          hint="Optional"
          error={errors.company?.message}
        >
          <input
            id="c-company"
            type="text"
            placeholder="Company name"
            className={inputClassName}
            {...register("company")}
          />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Service needed" htmlFor="c-service" required error={errors.service?.message}>
          <select id="c-service" className={inputClassName} {...register("service")}>
            {services.map((s) => (
              <option key={s.slug} value={s.title}>
                {s.shortTitle}
              </option>
            ))}
            <option value="Dedicated Developer Hiring">Hire Dedicated Developers</option>
            <option value="Technical Audit / Advisory">Technical Audit / Advisory</option>
            <option value="Other / Not sure yet">Other / Not sure yet</option>
          </select>
        </Field>

        <Field
          label="Estimated budget"
          htmlFor="c-budget"
          hint="Optional"
          error={errors.budget?.message}
        >
          <select id="c-budget" className={inputClassName} {...register("budget")}>
            <option value="">Select a range</option>
            {budgetOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field
        label="Preferred timeline"
        htmlFor="c-timeline"
        hint="Optional"
        error={errors.timeline?.message}
      >
        <select id="c-timeline" className={inputClassName} {...register("timeline")}>
          <option value="">Select timeline</option>
          {timelineOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </Field>

      <Field
        label="Tell us about your project"
        htmlFor="c-details"
        required
        error={errors.details?.message}
      >
        <textarea
          id="c-details"
          rows={5}
          placeholder="What are you looking to build, improve, or automate? Links to docs, Figma, or existing sites are welcome."
          className={inputClassName}
          {...register("details")}
        />
      </Field>

      <div className="space-y-3 rounded-xl border border-border bg-background-subtle p-4">
        <label className="flex items-start gap-2.5 text-sm text-foreground cursor-pointer">
          <input
            type="checkbox"
            className="mt-0.5 h-4 w-4 rounded border-border-strong accent-[#1E3A8A]"
            {...register("wantFreeCall")}
          />
          <span>I&apos;d like a free 30-minute discovery call to discuss scope and next steps.</span>
        </label>

        <label className="flex items-start gap-2.5 text-xs text-foreground-muted cursor-pointer">
          <input
            type="checkbox"
            className="mt-0.5 h-4 w-4 rounded border-border-strong accent-[#1E3A8A]"
            {...register("consent")}
          />
          <span>
            I agree to let CodeNestTech contact me about this enquiry in line with the Privacy
            Policy.
          </span>
        </label>
        {errors.consent?.message && (
          <p role="alert" className="text-xs font-medium text-danger">
            {errors.consent.message}
          </p>
        )}
      </div>

      <Button type="submit" variant="accent" size="lg" disabled={isSubmitting} className="w-full">
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Sending enquiry...
          </>
        ) : (
          <>
            Send project enquiry
            <Send className="h-4 w-4" aria-hidden="true" />
          </>
        )}
      </Button>
    </form>
  );
}
