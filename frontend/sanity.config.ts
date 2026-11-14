"use client";

/**
 * This configuration is used to for the Sanity Studio that’s mounted on the `/app/backend/[[...tool]]/page.tsx` route
 */

import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { presentationTool } from "sanity/presentation";
import { dashboardTool } from "@sanity/dashboard";
import { media } from "sanity-plugin-media";
import { codeInput } from "@sanity/code-input";
import { Logo_BW } from "./public/Logo_BW";

// Go to https://www.sanity.io/docs/api-versioning to learn how API versioning works
import { apiVersion, dataset, projectId } from "./src/sanity/env";
import { schema } from "./src/sanity/schemaTypes";
import { structure } from "./src/sanity/structure";
import { dashboardConfig } from "./src/sanity/dashboardConfig";

export default defineConfig({
  basePath: "/admin",
  projectId,
  dataset,
  title: "Bizybee Admin Panel",
  // Add and edit the content schema in the './sanity/schemaTypes' folder
  icon: Logo_BW,
  schema,
  plugins: ((isProd) => {
    const base = [
      structureTool({
        structure: (S) =>
          S.list()
            .title("Main")
            .items([
              S.listItem()
                .title("Website settings")
                .child(S.document().schemaType("siteSettings").documentId("siteSettings")),
              S.listItem()
                .title("Menu")
                .child(S.document().schemaType("header").documentId("header")),
              S.listItem()
                .title("Pages")
                .child(
                  S.documentTypeList("pages")
                    .title("Pages")
                    .child((documentId) =>
                      S.document()
                        .documentId(documentId)
                        .schemaType("pages")
                        .views([S.view.form()])
                    )
                ),
              S.listItem()
                .title("Footer")
                .child(S.document().schemaType("footer").documentId("footer")),
            ]),
      }),
      dashboardTool(dashboardConfig),
      visionTool({ defaultApiVersion: apiVersion }),
      media(),
      codeInput(),
    ];

    if (isProd) {
      base.push(
        presentationTool({
          previewUrl: {
            origin:
              process.env.SANITY_STUDIO_PREVIEW_ORIGIN ||
              process.env.NEXT_PUBLIC_SITE_URL ||
              (typeof window !== "undefined" ? window.location.origin : undefined),
            preview: "/",
            previewMode: {
              enable: "/api/draft-mode/enable",
              disable: "/api/draft-mode/disable",
            },
          },
        })
      );
    }

    return base;
  })(process.env.NODE_ENV === "production"),
});
