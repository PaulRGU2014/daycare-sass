import { GoogleAnalytics } from "@next/third-parties/google";
import CookieBanner from "./../utils/CookieBanner/CookieBanner";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/next";
import { Comic_Neue } from "next/font/google";
import { VisualEditing } from "next-sanity";
import { draftMode } from "next/headers";
import { DisableDraftMode } from "@/components/DisableDraftMode/DisableDraftMode";
import { Icon } from '@/utils/IconLibrary/IconLibrary';
import GlassLand from "@/utils/GlassLand/GlassLand";

const comicNeue = Comic_Neue({
  weight: ["300", "400", "700"],
  subsets: ["latin"],
  display: "swap",
});


type RootLayoutProps = {
  children: React.ReactNode;
};

export default async function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" suppressHydrationWarning={true} className={comicNeue.className}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body suppressHydrationWarning={true}>
          {children}
        <CookieBanner />
        {/* <SpeedInsights /> */}
        <Analytics />
        {(await draftMode()).isEnabled && (
          <>
            <VisualEditing />
            <DisableDraftMode />
          </>
        )}
        <GlassLand />
      </body>
      <GoogleAnalytics gaId="G-V414GTG53H" />
    </html>
  )
}