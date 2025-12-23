"use client";

import { useEffect } from "react";
import { NextStudio, type NextStudioProps } from "next-sanity/studio";

// Wraps NextStudio and suppresses the Sanity version check fetch that can fail in dev
export function StudioWrapper(props: NextStudioProps) {
  useEffect(() => {
    if (typeof window === "undefined" || typeof window.fetch !== "function") return;

    const originalFetch = window.fetch;

    window.fetch = async (...args) => {
      const [input, init] = args;
      const url = typeof input === "string" ? input : input?.toString?.() ?? "";
      const method = (init as RequestInit | undefined)?.method ?? "GET";

      const isSanityVersionCheck =
        method === "GET" &&
        /https?:\/\/sanity-cdn\.(com|work)\/v1\/modules\/sanity\//.test(url);

      if (isSanityVersionCheck) {
        // Return a minimal success payload to avoid noisy console errors
        return new Response(JSON.stringify({ packageVersion: "0.0.0" }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      }

      return originalFetch(...args);
    };

    return () => {
      window.fetch = originalFetch;
    };
  }, []);

  return <NextStudio {...props} />;
}
