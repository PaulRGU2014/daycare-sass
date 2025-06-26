import "../../scss/global.scss";
import { GoogleAnalytics } from "@next/third-parties/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/next";
import { Lato } from "next/font/google";
import client from "../../../client";
import Footer from "@/components/Footer/Footer";
import Header from "@/components/Header/Header";

const lato = Lato({
  weight: ["100", "300", "400", "700", "900"],
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

async function getDefaultData() {
  const [defaultMenuData, defaultFooterData] = await Promise.all([
    client.fetch(`*[_type=="header"]{...}`),
    client.fetch(`*[_type=="footer"]{...}`),
  ]);
  return { defaultMenuData, defaultFooterData };
}

export default async function PageLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [{ defaultMenuData, defaultFooterData }] = await Promise.all([
    getDefaultData(),
  ]);
  return (
    <>
      <Analytics />
      <GoogleAnalytics gaId="G-606GP5V2VM" />
      <Header content={(defaultMenuData as any)[0]} />
      {children}
      <Footer content={(defaultFooterData as any)[0]} />
    </>
  );
}
