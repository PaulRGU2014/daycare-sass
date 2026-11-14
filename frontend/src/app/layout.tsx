import { Comic_Neue } from "next/font/google";
import { VisualEditing } from "next-sanity/visual-editing";
import { draftMode } from "next/headers";
import { DisableDraftMode } from "@/components/DisableDraftMode/DisableDraftMode";
import SchoolTracking from "@/components/SchoolTracking/SchoolTracking";
import { getCurrentLanguage } from "@/site/serverLanguage";


const comicNeue = Comic_Neue({
  weight: ["300", "400", "700"],
  subsets: ["latin"],
  display: "swap",
});


type RootLayoutProps = {
  children: React.ReactNode;
};

export default async function RootLayout({ children }: RootLayoutProps) {
  const language = await getCurrentLanguage();
  return (
    <html lang={language} suppressHydrationWarning={true} className={comicNeue.className}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body suppressHydrationWarning={true}>
          {children}
        <SchoolTracking language={language} />
        {(await draftMode()).isEnabled && (
          <>
            <VisualEditing />
            <DisableDraftMode />
          </>
        )}

      </body>
    </html>
  )
}