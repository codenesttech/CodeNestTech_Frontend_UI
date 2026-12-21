import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(120),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  service: z.string().trim().min(1, "Please select a service."),
  budget: z.string().trim().optional().or(z.literal("")),
  timeline: z.string().trim().optional().or(z.literal("")),
  details: z
    .string()
    .trim()
    .min(15, "Please share at least a short sentence about your project (15+ characters).")
    .max(4000),
  wantFreeCall: z.boolean(),
  consent: z.boolean().refine((val) => val === true, {
    message: "Please agree to be contacted regarding your enquiry.",
  }),
  // Honeypot anti-spam field — real users leave it empty
  website: z.string().max(0).optional().or(z.literal("")),
});

export type ContactFormValues = z.infer<typeof contactSchema>;

export const quickEnquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(120),
  email: z.string().trim().email("Please enter a valid email address."),
  service: z.string().trim().min(1, "Please select a service."),
  details: z.string().trim().min(10, "Please add a quick note (10+ characters).").max(2000),
  wantFreeCall: z.boolean(),
  website: z.string().max(0).optional().or(z.literal("")),
});

export type QuickEnquiryValues = z.infer<typeof quickEnquirySchema>;

export const hireDeveloperSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(120),
  email: z.string().trim().email("Please enter a valid email address."),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  role: z.string().trim().min(1, "Please choose a role."),
  developersCount: z.string().trim().min(1, "Select how many developers you need."),
  duration: z.string().trim().min(1, "Select an estimated duration."),
  budget: z.string().trim().min(1, "Select a budget range."),
  techStack: z.string().trim().min(2, "Mention the tech stack you need.").max(300),
  notes: z.string().trim().max(3000).optional().or(z.literal("")),
  website: z.string().max(0).optional().or(z.literal("")),
});

export type HireDeveloperValues = z.infer<typeof hireDeveloperSchema>;

export const freelancerSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name.").max(120),
  email: z.string().trim().email("Please enter a valid email address."),
  skills: z.string().trim().min(3, "List your primary skills.").max(400),
  experience: z.string().trim().min(1, "Select your experience level."),
  portfolioUrl: z
    .string()
    .trim()
    .url("Please enter a valid URL (include https://)."),
  expectedRate: z.string().trim().min(1, "Share your expected rate range.").max(120),
  availability: z.string().trim().min(1, "Select your availability."),
  notes: z.string().trim().max(2000).optional().or(z.literal("")),
  website: z.string().max(0).optional().or(z.literal("")),
});

export type FreelancerValues = z.infer<typeof freelancerSchema>;

export const careerApplicationSchema = z.object({
  roleSlug: z.string().trim().min(1),
  roleTitle: z.string().trim().min(1),
  name: z.string().trim().min(2, "Please enter your full name.").max(120),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  portfolioUrl: z
    .string()
    .trim()
    .url("Please enter a valid URL (include https://).")
    .optional()
    .or(z.literal("")),
  experience: z.string().trim().min(1, "Please select your experience level."),
  coverNote: z
    .string()
    .trim()
    .min(15, "Write a short note about your experience and interest.")
    .max(3000),
  website: z.string().max(0).optional().or(z.literal("")),
});

export type CareerApplicationValues = z.infer<typeof careerApplicationSchema>;
