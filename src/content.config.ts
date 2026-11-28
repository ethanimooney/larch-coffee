import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const posts = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/posts" }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    category: z
      .enum(["roaster-spotlight", "brew-guide", "journal"])
      .default("journal"),
    roaster: z.string().optional(),
    location: z.string().optional(),
    tastingNotes: z.array(z.string()).default([]),
    summary: z.string(),
  }),
});

export const collections = { posts };
