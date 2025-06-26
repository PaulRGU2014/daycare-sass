import { GoogleAnalytics } from "@next/third-parties/google";
import CookieBanner from "./../utils/CookieBanner/CookieBanner";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/next";
import { Lato } from "next/font/google";
import { VisualEditing } from "next-sanity";
import { draftMode } from "next/headers";
import { DisableDraftMode } from "@/components/DisableDraftMode/DisableDraftMode";

const lato = Lato({
  weight: ["100", "300", "400", "700", "900"],
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

type RootLayoutProps = {
  children: React.ReactNode;
  params: { lang: string }
};



export async function generateStaticParams() {
  return [{ lang: 'en' }, { lang: 'th' }]
}


export default async function RootLayout({ children, params}: RootLayoutProps) {

  return (
    <html lang="en" suppressHydrationWarning={true} className={lato.className}>
      <link rel="icon" href="/favicon.ico" sizes="any" />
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
      </body>
      <GoogleAnalytics gaId="G-606GP5V2VM" />
    </html>
  )
}