import type { CSSProperties, ReactNode } from "react";
import { stegaClean } from "@sanity/client/stega";
import { sanityFetch } from "@/sanity/client";
import { resolveTheme } from "@/site/themes";
import "./SiteShell.scss";

type ThemeStyles = CSSProperties & {
  "--site-background": string;
  "--site-background-edge": string;
  "--site-accent": string;
  "--site-surface": string;
  "--site-text": string;
};

export default async function SiteShell({ children }: { children: ReactNode }) {
  const settings = await sanityFetch<{ theme?: string } | null>({
    query: `*[_type == "siteSettings" && _id == "siteSettings"][0]{theme}`,
  });
  const theme = resolveTheme(stegaClean(settings?.theme));
  const style: ThemeStyles = {
    "--site-background": theme.background,
    "--site-background-edge": theme.edge,
    "--site-accent": theme.accent,
    "--site-surface": theme.surface,
    "--site-text": theme.text,
  };

  return <div className="site-shell" style={style}>{children}</div>;
}
