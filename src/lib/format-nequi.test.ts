import { describe, expect, it } from "vitest";

import { formatNequiNumber } from "@/lib/format-nequi";

describe("formatNequiNumber", () => {
  it("formats 10-digit Colombian numbers in groups of 3", () => {
    expect(formatNequiNumber("3225963277")).toBe("322 596 3277");
  });

  it("returns input unchanged when not 10 digits", () => {
    expect(formatNequiNumber("12345")).toBe("12345");
  });
});
