"use client";

import { GoogleAnalytics } from "@next/third-parties/google";
import { Analytics } from "@vercel/analytics/next";
import { usePathname } from "next/navigation";
import CookieBanner from "@/utils/CookieBanner/CookieBanner";
import type { Language } from "@/site/language";

export default function SchoolTracking({ language = "en" }: { language?: Language }) {
  const pathname = usePathname();

  if (pathname === "/platform" || pathname.startsWith("/platform/")) {
    return null;
  }

  return (
    <>
      <CookieBanner language={language} />
      <Analytics />
      <GoogleAnalytics gaId="G-V414GTG53H" />
    </>
  );
}
