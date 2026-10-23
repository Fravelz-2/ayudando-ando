import { describe, expect, it } from "vitest";

import { formatCop, formatPercent } from "@/lib/format-cop";

describe("formatCop", () => {
  it("formats COP amounts without decimals", () => {
    expect(formatCop(50000)).toMatch(/50\.?000/);
  });

  it("rejects non-finite amounts", () => {
    expect(() => formatCop(Number.NaN)).toThrow("finite number");
  });
});

describe("formatPercent", () => {
  it("formats ratios as Colombian percentages", () => {
    expect(formatPercent(0.125)).toMatch(/12/);
  });

  it("rejects non-finite ratios", () => {
    expect(() => formatPercent(Number.POSITIVE_INFINITY)).toThrow(
      "finite number",
    );
  });
});
