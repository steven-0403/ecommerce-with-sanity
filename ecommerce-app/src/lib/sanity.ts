import { createClient } from "@sanity/client"
import imageUrlBuilder from "@sanity/image-url"
import { env } from "./env"

const hasToken = Boolean(env.SANITY_API_TOKEN)

export const sanityClient = createClient({
  projectId: env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: env.NEXT_PUBLIC_SANITY_DATASET,
  apiVersion: env.SANITY_API_VERSION,
  // If a token is present (private dataset), avoid CDN so auth is respected
  useCdn: !hasToken,
  token: env.SANITY_API_TOKEN,
  perspective: "published",
})

export function getSanityClient(preview: boolean) {
  const useToken = preview || hasToken
  return createClient({
    projectId: env.NEXT_PUBLIC_SANITY_PROJECT_ID,
    dataset: env.NEXT_PUBLIC_SANITY_DATASET,
    apiVersion: env.SANITY_API_VERSION,
    // Disable CDN when using a token (private datasets or preview)
    useCdn: !useToken,
    token: useToken ? env.SANITY_API_TOKEN : undefined,
    perspective: preview ? (env.SANITY_API_TOKEN ? "previewDrafts" : "published") : "published",
  })
}

const builder = imageUrlBuilder(sanityClient)

export function urlFor(source: any) {
  return builder.image(source)
} 