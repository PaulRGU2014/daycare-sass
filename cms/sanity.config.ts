import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { presentationTool } from "sanity/presentation";
import { dashboardTool } from "@sanity/dashboard";
import { media } from "sanity-plugin-media";
import { codeInput } from "@sanity/code-input";
import { Logo_BW } from "./public/Logo_BW";
import { esESLocale } from "@sanity/locale-es-es";
import { documentInternationalization } from "@sanity/document-internationalization";

// Go to https://www.sanity.io/docs/api-versioning to learn how API versioning works
import { apiVersion, dataset, projectId } from "./src/sanity/env";
import { schema } from "./src/sanity/schemaTypes";
import { dashboardConfig } from "./src/sanity/dashboardConfig";

const previewOrigin = process.env.SANITY_STUDIO_PREVIEW_ORIGIN;
if (process.env.NODE_ENV === "production" && !previewOrigin) {
  throw new Error("SANITY_STUDIO_PREVIEW_ORIGIN must be set to the frontend URL");
}

export default defineConfig({
  basePath: "/",
  projectId,
  dataset,
  title: "Bizybee Admin Panel",
  // Add and edit the content schema in the './sanity/schemaTypes' folder
  icon: Logo_BW,
  schema,
  plugins: (() => {
    const base = [
      esESLocale(),
      documentInternationalization({
        supportedLanguages: [
          { id: "en", title: "English" },
          { id: "es", title: "Español" },
        ],
        schemaTypes: ["pages", "header", "footer"],
      }),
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

    if (previewOrigin) {
      base.push(
        presentationTool({
          previewUrl: {
            origin: previewOrigin,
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
  })(),
});
