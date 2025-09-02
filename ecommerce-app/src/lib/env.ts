import { z } from "zod"

const envSchema = z.object({
  NEXT_PUBLIC_SANITY_PROJECT_ID: z.string().min(1, "Missing NEXT_PUBLIC_SANITY_PROJECT_ID"),
  NEXT_PUBLIC_SANITY_DATASET: z.string().min(1, "Missing NEXT_PUBLIC_SANITY_DATASET"),
  SANITY_API_VERSION: z.string().min(1, "Missing SANITY_API_VERSION"),
  SANITY_API_TOKEN: z.string().optional(),
  SANITY_PREVIEW_SECRET: z.string().optional(),
})

export type Env = z.infer<typeof envSchema>

export const env: Env = envSchema.parse({
  NEXT_PUBLIC_SANITY_PROJECT_ID: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  NEXT_PUBLIC_SANITY_DATASET: process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production",
  SANITY_API_VERSION: process.env.SANITY_API_VERSION ?? "2024-06-01",
  SANITY_API_TOKEN: process.env.SANITY_API_TOKEN,
  SANITY_PREVIEW_SECRET: process.env.SANITY_PREVIEW_SECRET,
}) 