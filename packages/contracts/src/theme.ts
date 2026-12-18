import { z } from "zod";

export const themeSchema = z.object({
  name: z.string().min(1),
  defaultMode: z.enum(["dark", "light"]).default("dark"),
  fonts: z.object({
    display: z.literal("Playfair"),
    body: z.literal("Poppins"),
    mono: z.literal("Spline Sans Mono"),
  }),
  radius: z.enum(["sm", "md", "lg"]).default("lg"),
  motion: z.enum(["none", "subtle", "expressive"]).default("subtle"),
});
export type ThemeConfig = z.infer<typeof themeSchema>;
