import { z } from "zod";

export const serviceOptions = [
  "Accounting & year-end",
  "Bookkeeping",
  "Making Tax Digital",
  "VAT returns",
  "Payroll & CIS",
  "Self Assessment & tax",
  "Printing & stationery",
] as const;

const namePattern = /^[\p{L}\p{M}][\p{L}\p{M}'’.\- ]{0,98}[\p{L}\p{M}.]$/u;
const phonePattern = /^[0-9+().\s-]{7,30}$/;

export const enquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2)
    .max(100)
    .regex(namePattern, "Enter your full name."),
  email: z.string().trim().email().max(254),
  phone: z
    .string()
    .trim()
    .max(30)
    .refine((value) => value === "" || phonePattern.test(value), "Enter a valid phone number."),
  service: z.enum(serviceOptions),
  message: z.string().trim().max(2000),
  company_website: z.string().optional(),
  csrfToken: z.string().trim().min(32).max(200),
  turnstileToken: z.string().max(2048).optional(),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;

export const fieldMessages: Record<string, string> = {
  name: "Enter your full name.",
  email: "Enter a valid email address.",
  phone: "Enter a valid phone number, or leave it blank.",
  service: "Choose a service.",
  message: "Keep this to 2,000 characters or fewer.",
  csrfToken: "Refresh the page and try again.",
  turnstileToken: "Confirm you are not a robot and try again.",
};

export function friendlyFieldErrors(error: z.ZodError): Record<string, string> {
  const errors: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path[0];
    if (typeof key === "string" && !errors[key]) {
      errors[key] = fieldMessages[key] ?? "Check this field and try again.";
    }
  }
  return errors;
}
