import { z } from "zod";
import { actionLinkSchema, localizedTextSchema, mediaRefSchema, statusSchema } from "./common";

export const socialPlatformSchema = z.enum([
  "youtube",
  "tiktok",
  "instagram",
  "github",
  "stackoverflow",
  "leetcode",
  "kaggle",
  "linkedin",
  "x",
  "email",
  "whatsapp",
  "other",
]);
export type SocialPlatform = z.infer<typeof socialPlatformSchema>;

export const socialLinkSchema = z.object({
  id: z.string().min(1),
  platform: socialPlatformSchema,
  label: z.string().min(1).max(60),
  handle: z.string().max(60).optional(),
  url: z.string().min(1),
  visible: z.boolean().default(true),
});
export type SocialLink = z.infer<typeof socialLinkSchema>;

export const profileSchema = z.object({
  displayName: z.string().min(1).max(80),
  italicSurname: z.string().max(40).optional(),
  channelName: z.string().min(1).max(80),
  handle: z.string().min(1).max(60),
  headline: localizedTextSchema,
  subline: localizedTextSchema,
  location: localizedTextSchema,
  availability: localizedTextSchema,
  bio: localizedTextSchema,
  avatar: mediaRefSchema,
  heroPortrait: mediaRefSchema,
  resumeUrl: z.string().nullable().default(null),
  publicEmail: z.string().email(),
  whatsappNumber: z.string().min(6).max(20),
});
export type Profile = z.infer<typeof profileSchema>;

export const techCategorySchema = z.enum([
  "language",
  "framework",
  "cloud",
  "database",
  "tool",
  "practice",
]);
export type TechCategory = z.infer<typeof techCategorySchema>;

export const techItemSchema = z.object({
  id: z.string().min(1),
  slug: z.string().min(1),
  name: z.string().min(1).max(40),
  category: techCategorySchema,
  iconKey: z.string().min(1),
  url: z.string().url().optional(),
  featured: z.boolean().default(false),
});
export type TechItem = z.infer<typeof techItemSchema>;

export const projectSectionSchema = z.object({
  heading: localizedTextSchema,
  body: localizedTextSchema,
});

export const projectMetricSchema = z.object({
  label: localizedTextSchema,
  value: z.string().min(1).max(40),
});

export const projectSchema = z.object({
  id: z.string().min(1),
  slug: z.string().regex(/^[a-z0-9-]+$/),
  title: localizedTextSchema,
  summary: localizedTextSchema,
  status: statusSchema.default("published"),
  featured: z.boolean().default(false),
  year: z.number().int().min(2000).max(2100),
  role: localizedTextSchema,
  cover: mediaRefSchema,
  tech: z.array(z.string()).default([]),
  links: z.array(actionLinkSchema).default([]),
  sections: z.array(projectSectionSchema).default([]),
  metrics: z.array(projectMetricSchema).max(4).default([]),
  tags: z.array(z.string()).default([]),
});
export type Project = z.infer<typeof projectSchema>;

export const videoSchema = z.object({
  id: z.string().min(1),
  slug: z.string().regex(/^[a-z0-9-]+$/),
  platform: z.enum(["youtube", "vimeo", "loom", "other"]).default("youtube"),
  url: z.string().url(),
  title: localizedTextSchema,
  description: localizedTextSchema,
  thumbnail: mediaRefSchema,
  publishedOn: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  durationLabel: z.string().max(16).optional(),
  projectSlug: z.string().optional(),
  tags: z.array(z.string()).default([]),
  featured: z.boolean().default(false),
  status: statusSchema.default("published"),
});
export type Video = z.infer<typeof videoSchema>;

export const certificateSchema = z.object({
  id: z.string().min(1),
  title: localizedTextSchema,
  issuer: z.string().min(1).max(80),
  issuedOn: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  credentialId: z.string().max(80).optional(),
  thumbnail: mediaRefSchema,
  caption: localizedTextSchema,
  link: actionLinkSchema.optional(),
  featured: z.boolean().default(false),
  status: statusSchema.default("published"),
});
export type Certificate = z.infer<typeof certificateSchema>;

export const eventSchema = z.object({
  id: z.string().min(1),
  title: localizedTextSchema,
  kind: z.enum(["talk", "workshop", "hackathon", "meetup", "conference", "competition"]),
  role: localizedTextSchema,
  startsOn: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  location: localizedTextSchema,
  isOnline: z.boolean().default(false),
  url: z.string().url().optional(),
  summary: localizedTextSchema,
  cover: mediaRefSchema,
  featured: z.boolean().default(false),
  status: statusSchema.default("published"),
});
export type EventItem = z.infer<typeof eventSchema>;

export const achievementSchema = z.object({
  id: z.string().min(1),
  title: localizedTextSchema,
  achievedOn: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  category: localizedTextSchema,
  description: localizedTextSchema,
  url: z.string().url().optional(),
  image: mediaRefSchema.optional(),
  featured: z.boolean().default(false),
  status: statusSchema.default("published"),
});
export type Achievement = z.infer<typeof achievementSchema>;

export const sponsorSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1).max(80),
  kind: z.enum(["sponsor", "partner", "client", "supporter"]),
  logo: mediaRefSchema,
  url: z.string().url().optional(),
  since: z.string().regex(/^\d{4}-\d{2}$/),
  blurb: localizedTextSchema,
  status: statusSchema.default("published"),
});
export type Sponsor = z.infer<typeof sponsorSchema>;

export const postSchema = z.object({
  id: z.string().min(1),
  platform: z.enum(["linkedin", "x", "tiktok", "instagram", "other"]),
  url: z.string().url(),
  postedOn: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  title: localizedTextSchema,
  excerpt: localizedTextSchema,
  thumbnail: mediaRefSchema,
  featured: z.boolean().default(false),
  status: statusSchema.default("published"),
});
export type Post = z.infer<typeof postSchema>;

export const experienceSchema = z.object({
  id: z.string().min(1),
  kind: z.enum(["experience", "education"]),
  org: z.string().min(1).max(100),
  role: localizedTextSchema,
  startOn: z.string().regex(/^\d{4}-\d{2}$/),
  endOn: z.string().nullable().default(null),
  location: localizedTextSchema,
  summary: localizedTextSchema,
  bullets: z.array(localizedTextSchema).default([]),
  tags: z.array(z.string()).default([]),
});
export type ExperienceItem = z.infer<typeof experienceSchema>;
