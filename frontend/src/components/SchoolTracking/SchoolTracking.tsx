"use client";

import { GoogleAnalytics } from "@next/third-parties/google";
import { Analytics } from "@vercel/analytics/next";
import { usePathname } from "next/navigation";
import CookieBanner from "@/utils/CookieBanner/CookieBanner";

export default function SchoolTracking() {
  const pathname = usePathname();

  if (pathname === "/platform" || pathname.startsWith("/platform/")) {
    return null;
  }

  return (
    <>
      <CookieBanner />
      <Analytics />
      <GoogleAnalytics gaId="G-V414GTG53H" />
    </>
  );
}
