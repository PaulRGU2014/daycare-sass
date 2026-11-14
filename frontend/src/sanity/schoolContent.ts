import { sanityFetch } from "./client";
import type { Language } from "@/site/language";

const languageFilter = `(language == $language || language == "en" || !defined(language))`;
const languageOrder = `order(select(language == $language => 0, language == "en" => 1, 2), _id asc)`;

export type SchoolDocument = {
  language?: Language;
  page_title?: string;
  components?: unknown[];
  [key: string]: unknown;
};

export async function getSchoolPage(pathname: string, language: Language) {
  return sanityFetch<SchoolDocument | null>({
    query: `*[_type == "pages" && page_url.current == $pathname && ${languageFilter}] | ${languageOrder} [0]{...,components[],footer->,menu->}`,
    params: { pathname, language },
    tags: ["pages"],
  });
}

export async function getSchoolNavigation(language: Language) {
  const [header, footer] = await Promise.all([
    sanityFetch<SchoolDocument | null>({
      query: `*[_type == "header" && ${languageFilter}] | ${languageOrder} [0]{...}`,
      params: { language },
      tags: ["header"],
    }),
    sanityFetch<SchoolDocument | null>({
      query: `*[_type == "footer" && ${languageFilter}] | ${languageOrder} [0]{...}`,
      params: { language },
      tags: ["footer"],
    }),
  ]);
  return { header, footer };
}
