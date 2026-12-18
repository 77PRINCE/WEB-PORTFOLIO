import { z } from "zod";
import { pageSchema } from "./blocks";
import {
  achievementSchema,
  certificateSchema,
  eventSchema,
  experienceSchema,
  postSchema,
  profileSchema,
  projectSchema,
  socialLinkSchema,
  sponsorSchema,
  techItemSchema,
  videoSchema,
} from "./collections";
import { themeSchema } from "./theme";

export const snapshotSchema = z.object({
  schemaVersion: z.literal(1),
  generatedAt: z.string(),
  theme: themeSchema,
  profile: profileSchema,
  socialLinks: z.array(socialLinkSchema),
  techItems: z.array(techItemSchema),
  projects: z.array(projectSchema),
  videos: z.array(videoSchema),
  certificates: z.array(certificateSchema),
  events: z.array(eventSchema),
  achievements: z.array(achievementSchema),
  sponsors: z.array(sponsorSchema),
  posts: z.array(postSchema),
  timeline: z.array(experienceSchema),
  pages: z.array(pageSchema),
});
export type PortfolioSnapshot = z.infer<typeof snapshotSchema>;
