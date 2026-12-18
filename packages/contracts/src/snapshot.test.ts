import { describe, expect, it } from "vitest";
import { mediaRefSchema, snapshotSchema } from "./index";

describe("mediaRefSchema", () => {
  it("allows reserved empty media slots when descriptive alt text is provided", () => {
    const parsed = mediaRefSchema.safeParse({
      src: null,
      alt: "Portrait slot for Mukete Princewill Yome",
      aspectRatio: "3:4",
      slotLabel: "PORTRAIT · 3:4",
    });
    expect(parsed.success).toBe(true);
  });

  it("rejects non-decorative media without alt text", () => {
    const parsed = mediaRefSchema.safeParse({
      src: "/logo.webp",
      alt: "   ",
      decorative: false,
    });
    expect(parsed.success).toBe(false);
  });
});

describe("snapshotSchema", () => {
  it("rejects incomplete snapshots missing required fields", () => {
    const parsed = snapshotSchema.safeParse({ schemaVersion: 1 });
    expect(parsed.success).toBe(false);
  });
});
