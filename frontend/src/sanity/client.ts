
import "server-only";

import { draftMode } from "next/headers";
import { createClient, type QueryOptions, type QueryParams } from "next-sanity";

import { apiVersion, dataset, projectId } from "./env";
import { token } from "./lib/token";

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false, // Set to false when using drafts perspective
  token: token || undefined, // Use token only if available
  stega: {
    enabled:
      process.env.NEXT_PUBLIC_VERCEL_ENV === "preview" ||
      process.env.NODE_ENV === "development" ||
      // Allow stega in production when a read token is present so Visual Editing works
      !!process.env.SANITY_API_READ_TOKEN,
    studioUrl: process.env.NEXT_PUBLIC_SANITY_STUDIO_URL || "/admin",
  },
});

export async function sanityFetch<QueryResponse>({
  query,
  params = {},
  revalidate = 60,
  tags = [],
}: {
  query: string;
  params?: QueryParams;
  revalidate?: number | false;
  tags?: string[];
}) {
  const isDraftMode = (await draftMode()).isEnabled;
  if (isDraftMode && !token) {
    throw new Error("Missing environment variable SANITY_API_READ_TOKEN");
  }

  let dynamicRevalidate = revalidate;
  if (isDraftMode) {
    // Do not cache in Draft Mode
    dynamicRevalidate = 0;
  } else if (process.env.NODE_ENV === "development") {
    // Disable caching locally so freshly published Sanity content shows up immediately
    dynamicRevalidate = 0;
  } else if (tags.length) {
    // Cache indefinitely if tags supplied, purge with revalidateTag()
    dynamicRevalidate = false;
  }

  return client.fetch<QueryResponse>(query, params, {
    ...(isDraftMode &&
      ({
        token: token,
        perspective: "drafts",
        stega: true,
      } satisfies QueryOptions)),
    next: {
      revalidate: dynamicRevalidate,
      tags,
    },
  });
}