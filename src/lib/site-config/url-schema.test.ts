import { describe, expect, it } from "vitest";

import { siteConfigSchema } from "@/lib/site-config/types";

const validConfig = {
  donations: {
    nequiNumber: "3001234567",
    nequiHolder: "Marisol Otavo",
    paypalUrl: "https://paypal.me/fravelz",
  },
  social: {
    instagramUrl: "https://www.instagram.com/_ayudando_ando/",
    youtubeUrl: "https://www.youtube.com/@ayudando_ando",
    tiktokUrl: "https://www.tiktok.com/@_ayudando_ando",
    facebookUrl: "",
  },
  transparency: {
    lastUpdate: null,
    nextUpdate: null,
    entries: [],
  },
};

describe("siteConfigSchema URL validation", () => {
  it("accepts valid http(s) URLs", () => {
    expect(siteConfigSchema.safeParse(validConfig).success).toBe(true);
  });

  it("accepts empty optional URLs", () => {
    const result = siteConfigSchema.safeParse({
      ...validConfig,
      donations: { ...validConfig.donations, paypalUrl: "" },
      social: {
        instagramUrl: "",
        youtubeUrl: "",
        tiktokUrl: "",
        facebookUrl: "",
      },
    });

    expect(result.success).toBe(true);
  });

  it("rejects javascript URLs", () => {
    const result = siteConfigSchema.safeParse({
      ...validConfig,
      donations: {
        ...validConfig.donations,
        paypalUrl: "javascript:alert(1)",
      },
    });

    expect(result.success).toBe(false);
  });
});
