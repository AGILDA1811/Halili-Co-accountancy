import { z } from "zod";

export const businessTypeOptions = [
  "Sole trader",
  "Limited company",
  "Landlord",
  "Not set up yet",
] as const;

export const registeredOptions = ["Yes", "No", "N/a"] as const;

export const accountantOptions = ["Yes", "No", "In between"] as const;

const namePattern = /^[\p{L}\p{M}][\p{L}\p{M}'’.\- ]{0,98}[\p{L}\p{M}.]$/u;

export const enquirySchema = z.object({
  name: z.string().trim().min(2).max(100).regex(namePattern, "Enter your full name."),
  email: z.string().trim().email().max(254),
  businessName: z.string().trim().max(120),
  businessType: z.enum(businessTypeOptions),
  companyRegistered: z.enum(registeredOptions),
  hasAccountant: z.enum(accountantOptions),
  helpWith: z.string().trim().min(2).max(1000),
  message: z.string().trim().max(2000),
  updatesOptIn: z.boolean(),
  company_website: z.string().optional(),
  csrfToken: z.string().trim().min(32).max(200),
  turnstileToken: z.string().max(2048).optional(),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;

export const fieldMessages: Record<string, string> = {
  name: "Enter your full name.",
  email: "Enter a valid email address.",
  businessName: "Keep this to 120 characters or fewer.",
  businessType: "Choose what best describes you.",
  companyRegistered: "Choose an answer.",
  hasAccountant: "Choose an answer.",
  helpWith: "Tell us briefly what you need help with.",
  message: "Keep this to 2,000 characters or fewer.",
  updatesOptIn: "Check this field and try again.",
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
