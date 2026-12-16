import { describe, expect, it } from "vitest";

import { enquirySchema } from "@/lib/enquiry";

const valid = {
  name: "Ada Lovelace",
  email: "ada@example.co.uk",
  businessName: "Analytical Engines Ltd",
  businessType: "Limited company",
  companyRegistered: "Yes",
  hasAccountant: "In between",
  helpWith: "Year-end accounts and VAT.",
  message: "A small limited company.",
  updatesOptIn: false,
  csrfToken: "a".repeat(43),
  turnstileToken: "token",
};

describe("enquirySchema", () => {
  it("accepts a complete enquiry", () => {
    expect(enquirySchema.safeParse(valid).success).toBe(true);
  });

  it("rejects an injected email", () => {
    const result = enquirySchema.safeParse({
      ...valid,
      email: "ada@example.co.uk\r\nBcc: bad@example.com",
    });
    expect(result.success).toBe(false);
  });

  it("rejects an answer that is not one of the options", () => {
    expect(
      enquirySchema.safeParse({ ...valid, businessType: "Something else" }).success,
    ).toBe(false);
    expect(enquirySchema.safeParse({ ...valid, hasAccountant: "Maybe" }).success).toBe(
      false,
    );
  });

  it("requires what they need help with", () => {
    expect(enquirySchema.safeParse({ ...valid, helpWith: "" }).success).toBe(false);
  });

  it("allows a blank business name and message", () => {
    expect(
      enquirySchema.safeParse({ ...valid, businessName: "", message: "" }).success,
    ).toBe(true);
  });
});
