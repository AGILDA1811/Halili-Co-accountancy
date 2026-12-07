import { describe, expect, it } from "vitest";

import { enquirySchema } from "@/lib/enquiry";

const valid = {
  name: "Ada Lovelace",
  email: "ada@example.co.uk",
  phone: "01234 567890",
  service: "Bookkeeping",
  message: "A small limited company.",
  csrfToken: "a".repeat(43),
  turnstileToken: "token",
};

describe("enquirySchema", () => {
  it("accepts a complete enquiry", () => {
    expect(enquirySchema.safeParse(valid).success).toBe(true);
  });

  it("rejects an injected email and an unknown service", () => {
    const result = enquirySchema.safeParse({
      ...valid,
      email: "ada@example.co.uk\r\nBcc: bad@example.com",
      service: "Something else",
    });
    expect(result.success).toBe(false);
  });

  it("allows a blank phone and message", () => {
    expect(enquirySchema.safeParse({ ...valid, phone: "", message: "" }).success).toBe(true);
  });
});
