import { z } from "zod";
import { actionLinkSchema, localizedTextSchema } from "./common";

export const layerKindSchema = z.enum([
  "gradient",
  "glow",
  "grid",
  "dots",
  "noise",
  "shape",
  "image",
]);

export const layerSchema = z.object({
  kind: layerKindSchema,
  x: z.number().int().min(0).max(100),
  y: z.number().int().min(0).max(100),
  size: z.enum(["xs", "sm", "md", "lg", "xl", "cover"]),
  color: z.enum(["accent", "signal", "border", "surface", "fg"]),
  opacity: z.number().int().min(0).max(100),
  blend: z.enum(["normal", "screen", "multiply", "overlay"]).default("normal"),
  blur: z.enum(["none", "sm", "md", "lg"]).default("none"),
  depth: z.enum(["behind", "above"]).default("behind"),
  motion: z.enum(["none", "float", "parallax"]).default("none"),
  hideOnMobile: z.boolean().default(false),
});
export type Layer = z.infer<typeof layerSchema>;

export const sectionShellSchema = z.object({
  anchor: z.string().max(40).optional(),
  width: z.enum(["narrow", "normal", "wide", "full"]).default("normal"),
  spacing: z.enum(["none", "sm", "md", "lg"]).default("md"),
  tone: z.enum(["default", "raised", "inverted", "brand"]).default("default"),
  visible: z.boolean().default(true),
  layers: z.array(layerSchema).max(6).default([]),
});
export type SectionShellConfig = z.infer<typeof sectionShellSchema>;

export const collectionKindSchema = z.enum([
  "projects",
  "videos",
  "certificates",
  "events",
  "achievements",
  "posts",
  "sponsors",
]);
export type CollectionKind = z.infer<typeof collectionKindSchema>;

export const heroBlockSchema = z.object({
  type: z.literal("hero"),
  version: z.literal(1).default(1),
  shell: sectionShellSchema.optional(),
  props: z.object({
    eyebrow: localizedTextSchema.optional(),
    ctas: z.array(actionLinkSchema).max(2),
    showPortrait: z.boolean().default(true),
    showSocials: z.boolean().default(true),
  }),
});

export const richTextBlockSchema = z.object({
  type: z.literal("rich-text"),
  version: z.literal(1).default(1),
  shell: sectionShellSchema.optional(),
  props: z.object({
    heading: localizedTextSchema,
    paragraphs: z.array(localizedTextSchema).min(1),
  }),
});

export const collectionGridBlockSchema = z.object({
  type: z.literal("collection-grid"),
  version: z.literal(1).default(1),
  shell: sectionShellSchema.optional(),
  props: z.object({
    eyebrow: localizedTextSchema.optional(),
    heading: localizedTextSchema,
    collection: collectionKindSchema,
    source: z.enum(["featured", "latest", "all"]).default("featured"),
    limit: z.number().int().min(1).max(24).default(6),
    columns: z.enum(["2", "3", "4"]).default("3"),
    viewAllHref: z.string().optional(),
  }),
});

export const videoSpotlightBlockSchema = z.object({
  type: z.literal("video-spotlight"),
  version: z.literal(1).default(1),
  shell: sectionShellSchema.optional(),
  props: z.object({
    eyebrow: localizedTextSchema.optional(),
    heading: localizedTextSchema,
    videoSlug: z.string().optional(),
  }),
});

export const timelineBlockSchema = z.object({
  type: z.literal("timeline"),
  version: z.literal(1).default(1),
  shell: sectionShellSchema.optional(),
  props: z.object({
    eyebrow: localizedTextSchema.optional(),
    heading: localizedTextSchema,
    include: z.array(z.enum(["experience", "education"])).min(1),
    limit: z.number().int().min(1).max(20).default(6),
  }),
});

export const techStackBlockSchema = z.object({
  type: z.literal("tech-stack"),
  version: z.literal(1).default(1),
  shell: sectionShellSchema.optional(),
  props: z.object({
    eyebrow: localizedTextSchema.optional(),
    heading: localizedTextSchema,
    featuredOnly: z.boolean().default(false),
  }),
});

export const logoWallBlockSchema = z.object({
  type: z.literal("logo-wall"),
  version: z.literal(1).default(1),
  shell: sectionShellSchema.optional(),
  props: z.object({
    eyebrow: localizedTextSchema.optional(),
    heading: localizedTextSchema,
  }),
});

export const socialLinksBlockSchema = z.object({
  type: z.literal("social-links"),
  version: z.literal(1).default(1),
  shell: sectionShellSchema.optional(),
  props: z.object({
    heading: localizedTextSchema.optional(),
  }),
});

export const statsBlockSchema = z.object({
  type: z.literal("stats"),
  version: z.literal(1).default(1),
  shell: sectionShellSchema.optional(),
  props: z.object({
    items: z
      .array(
        z.object({
          label: localizedTextSchema,
          value: z.string().min(1).max(24),
        }),
      )
      .min(1)
      .max(4),
  }),
});

export const ctaBlockSchema = z.object({
  type: z.literal("cta"),
  version: z.literal(1).default(1),
  shell: sectionShellSchema.optional(),
  props: z.object({
    eyebrow: localizedTextSchema.optional(),
    heading: localizedTextSchema,
    text: localizedTextSchema,
    primaryCta: actionLinkSchema,
    secondaryCta: actionLinkSchema.optional(),
  }),
});

export const contactFormBlockSchema = z.object({
  type: z.literal("contact-form"),
  version: z.literal(1).default(1),
  shell: sectionShellSchema.optional(),
  props: z.object({
    heading: localizedTextSchema,
    description: localizedTextSchema,
  }),
});

export const dividerBlockSchema = z.object({
  type: z.literal("divider"),
  version: z.literal(1).default(1),
  shell: sectionShellSchema.optional(),
  props: z.object({
    style: z.enum(["line", "space"]).default("line"),
  }),
});

export const blockSchema = z.discriminatedUnion("type", [
  heroBlockSchema,
  richTextBlockSchema,
  collectionGridBlockSchema,
  videoSpotlightBlockSchema,
  timelineBlockSchema,
  techStackBlockSchema,
  logoWallBlockSchema,
  socialLinksBlockSchema,
  statsBlockSchema,
  ctaBlockSchema,
  contactFormBlockSchema,
  dividerBlockSchema,
]);
export type BlockConfig = z.infer<typeof blockSchema>;

export const pageSchema = z.object({
  slug: z.string().min(1),
  title: localizedTextSchema,
  description: localizedTextSchema,
  inNav: z.boolean().default(false),
  navLabel: localizedTextSchema.optional(),
  blocks: z.array(blockSchema),
});
export type PageConfig = z.infer<typeof pageSchema>;
