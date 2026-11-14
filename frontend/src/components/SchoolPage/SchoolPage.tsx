import ComponentLoader from "@/components/ComponentLoader";
import Footer from "@/components/Footer/Footer";
import Header from "@/components/Header/Header";
import SiteShell from "@/components/SiteShell/SiteShell";
import ErrorComponent from "@/utils/ErrorComponent/ErrorComponent";
import GlassLand from "@/utils/GlassLand/GlassLand";
import { getSchoolNavigation, getSchoolPage } from "@/sanity/schoolContent";
import { getCurrentLanguage } from "@/site/serverLanguage";
import type { Metadata } from "next";
import { stegaClean } from "@sanity/client/stega";
import { getLanguage } from "@/site/language";

export async function schoolMetadata(pathname: string): Promise<Metadata> {
  const page = await getSchoolPage(pathname, await getCurrentLanguage());
  return { title: page?.page_title ? `${page.page_title} | Bizybee` : "Bizybee" };
}

export default async function SchoolPage({ pathname }: { pathname: string }) {
  const language = await getCurrentLanguage();
  const [page, { header, footer }] = await Promise.all([
    getSchoolPage(pathname, language),
    getSchoolNavigation(language),
  ]);
  return (
    <SiteShell>
      <div lang={getLanguage(stegaClean(header?.language))}><Header content={header} /></div>
      {page ? (
        <main lang={getLanguage(stegaClean(page.language))}>
          <ComponentLoader components={page.components} language={getLanguage(stegaClean(page.language))} />
        </main>
      ) : <ErrorComponent status={404} language={language} />}
      <div lang={getLanguage(stegaClean(footer?.language))}><Footer content={footer} /></div>
      {page && <GlassLand />}
    </SiteShell>
  );
}
