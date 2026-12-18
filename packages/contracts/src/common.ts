import { z } from "zod";

export const localeSchema = z.enum(["en", "fr"]);
export type Locale = z.infer<typeof localeSchema>;

export const localizedTextSchema = z.object({
  en: z.string().min(1),
  fr: z.string().min(1),
});
export type LocalizedText = z.infer<typeof localizedTextSchema>;

export const statusSchema = z.enum(["draft", "published", "archived"]);
export type EntityStatus = z.infer<typeof statusSchema>;

export const aspectRatioSchema = z.enum(["16:9", "4:3", "1:1", "3:4"]);
export type AspectRatio = z.infer<typeof aspectRatioSchema>;

/**
 * Supports either a resolved processed image (src + variants) or a reserved
 * empty P1 media slot (src: null) so layout geometry & CLS stay locked until
 * real photos are uploaded.
 */
export const mediaVariantSchema = z.object({
  width: z.number().int().positive(),
  avif: z.string().min(1).optional(),
  webp: z.string().min(1),
});
export type MediaVariant = z.infer<typeof mediaVariantSchema>;

export const mediaRefSchema = z
  .object({
    src: z.string().min(1).nullable(),
    alt: z.string(),
    decorative: z.boolean().default(false),
    aspectRatio: aspectRatioSchema.default("16:9"),
    width: z.number().int().positive().optional(),
    height: z.number().int().positive().optional(),
    focalX: z.number().min(0).max(100).default(50),
    focalY: z.number().min(0).max(100).default(25),
    slotLabel: z.string().max(60).optional(),
    placeholder: z.string().optional(),
    variants: z.array(mediaVariantSchema).optional(),
  })
  .refine((val) => val.decorative || val.alt.trim().length > 0, {
    message: "Non-decorative media requires descriptive alt text",
    path: ["alt"],
  });
export type MediaRef = z.infer<typeof mediaRefSchema>;

export const linkKindSchema = z.enum([
  "live",
  "repo",
  "video",
  "store",
  "credential",
  "linkedin",
  "whatsapp",
  "email",
  "other",
]);
export type LinkKind = z.infer<typeof linkKindSchema>;

export const actionLinkSchema = z.object({
  kind: linkKindSchema,
  label: localizedTextSchema,
  url: z.string().min(1),
});
export type ActionLink = z.infer<typeof actionLinkSchema>;
