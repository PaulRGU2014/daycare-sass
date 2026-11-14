import "../../scss/global.scss";
import { sanityFetch } from "@/sanity/client";
import ComponentLoader from "@/components/ComponentLoader";
import Footer from "@/components/Footer/Footer";
import Header from "@/components/Header/Header";
import type { Metadata } from "next";
import ErrorComponent from "@/utils/ErrorComponent/ErrorComponent";
import { Analytics } from "@vercel/analytics/next";
import GlassLand from "@/utils/GlassLand/GlassLand";
import SiteShell from "@/components/SiteShell/SiteShell";

type Props = {
  params: Promise<{ slug: string[] }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const pathname = `/${resolvedParams.slug.join("/")}`;
  const query = `*[_type=="pages"&& page_url.current==$pathname]{...,components[]->}`;
  const data = await sanityFetch<any[]>({
    query,
    params: { pathname },
    tags: ["pages"],
  });

  if (!data || data.length === 0) {
    return {
      title: "Default Title", // Fallback title
    };
  }

  return {
    title: `${data[0].page_title} | Bizybee`,
  };
}

async function getPageData(pathname: string) {
  const query = `*[_type=="pages"&& page_url.current==$pathname]{
    ...,
    components[],
    footer->,
    menu->
  }`;
  const data = await sanityFetch<any[]>({
    query,
    params: { pathname },
    tags: ["pages"],
  });
  return data;
}

async function getDefaultData() {
  const [defaultMenuData, defaultFooterData] = await Promise.all([
    sanityFetch<any[]>({
      query: `*[_type=="header"]{...}`,
      tags: ["header"],
    }),
    sanityFetch<any[]>({
      query: `*[_type=="footer"]{...}`,
      tags: ["footer"],
    })
  ]);
  return { defaultMenuData, defaultFooterData };
}

export default async function Page({ params }: Props) {
  const resolvedParams = await params;
  const pathname = `/${resolvedParams.slug.join("/")}`;

  const [data, { defaultMenuData, defaultFooterData }] = await Promise.all([
    getPageData(pathname),
    getDefaultData()
  ]);

  if (!data || data.length === 0) {
    return (
      <SiteShell>
        <Header content={(defaultMenuData as any)[0]} />
        <ErrorComponent status={404} />
        <Footer content={(defaultFooterData as any)[0]} />
      </SiteShell>
    );
  }

  return (
    <SiteShell>
      {/* <Header content={(data[0].menu as any)} /> */}
      <Analytics />
      <Header content={(defaultMenuData as any)[0]} />
      {/* <DonateButton content={(data as any)[0]?.sideButton} /> */}
      <ComponentLoader components={data[0].components as any[]} />
      {/* <Footer content={(data[0].footer as any)} /> */}
      <Footer content={(defaultFooterData as any)[0]} />
      <GlassLand />
    </SiteShell>
  );
}
