import { describe, expect, it } from "vitest";

import { formatPaypalDisplay } from "@/features/donate/format-paypal-display";

describe("formatPaypalDisplay", () => {
  it("formats paypal.me links", () => {
    expect(formatPaypalDisplay("https://paypal.me/fravelz")).toBe(
      "paypal.me/fravelz",
    );
  });

  it("formats paypal.com/paypalme links", () => {
    expect(formatPaypalDisplay("https://www.paypal.com/paypalme/fravelz")).toBe(
      "paypal.me/fravelz",
    );
  });

  it("returns the original string for invalid URLs", () => {
    expect(formatPaypalDisplay("not-a-url")).toBe("not-a-url");
  });
});
