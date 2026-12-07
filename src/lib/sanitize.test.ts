import { describe, expect, it } from "vitest";

import { messageBody, oneLine } from "@/lib/sanitize";

describe("sanitize", () => {
  it("removes header breaks and angle brackets from single-line fields", () => {
    expect(oneLine("Ada\r\nBcc: bad@example.com <script>")).toBe(
      "Ada Bcc: bad@example.com script",
    );
  });

  it("keeps paragraph breaks in the message body", () => {
    expect(messageBody("Line one\r\nLine two\u0000")).toBe("Line one\nLine two");
  });
});
