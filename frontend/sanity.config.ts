"use client";

/**
 * This configuration is used to for the Sanity Studio that’s mounted on the `/app/backend/[[...tool]]/page.tsx` route
 */

import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { presentationTool } from "sanity/presentation";
import { media } from "sanity-plugin-media";
import { Logo_BZBees } from "./public/Logo_BZBees";

// Go to https://www.sanity.io/docs/api-versioning to learn how API versioning works
import { apiVersion, dataset, projectId } from "./src/sanity/env";
import { schema } from "./src/sanity/schemaTypes";
import { structure } from "./src/sanity/structure";
import { codeInput } from "@sanity/code-input";

export default defineConfig({
  basePath: "/admin",
  projectId,
  dataset,
  title: "Bizybee Admin Panel",
  // Add and edit the content schema in the './sanity/schemaTypes' folder
  icon: Logo_BZBees,
  schema,
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Main")
          .items([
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
            // S.listItem()
            //   .title("Page Components")
            //   .child(
            //     S.list()
            //       .title("Page Components")
            //       .items([
            //         S.documentTypeListItem("header"),
            //         S.documentTypeListItem("footer"),
            //         // Add more page types here
            //       ]),
            //   ),
            // Activate Header and Footer when we want them to be different per page
            // S.divider(),
            // S.listItem()
            //   .title("Hero Components")
            //   .child(
            //     S.list()
            //       .title("Hero Components")
            //       .items([
            //         S.documentTypeListItem("hero"),
            //         //addHere
            //         S.documentTypeListItem("heroBannerImg"),
            //         S.documentTypeListItem("fullPageZoom"),
            //         S.documentTypeListItem("fullPageHero"),
            //       ])
            //   ),
            // S.listItem()
            //   .title("Carousel Components")
            //   .child(
            //     S.list()
            //       .title("Carousel Components")
            //       .items([
            //         //associateHere
            //         S.documentTypeListItem("gridLinksCarousel"),
            //         S.documentTypeListItem("ctasCarousel"),
            //         S.documentTypeListItem("contentBubbles"),
            //       ])
            //   ),
            // S.listItem()
            //   .title("Media Components")
            //   .child(
            //     S.list()
            //       .title("Media Components")
            //       .items([
            //         //assignHere
            //         S.documentTypeListItem("textAndImage"),
            //         S.documentTypeListItem("twoColumnSlider"),
            //         S.documentTypeListItem("textTwoImages"),
            //         S.documentTypeListItem("textImageButton"),
            //         S.documentTypeListItem("ctaTitleImg"),
            //         S.documentTypeListItem("galleryCollage"),
            //       ])
            //   ),
            // S.listItem()
            //   .title("Other Components")
            //   .child(
            //     S.list()
            //       .title("Other Components")
            //       .items([
            //         //appendHere
            //         S.documentTypeListItem("richTextComp"),
            //         S.documentTypeListItem("hardcodedBlocks"),
            //         S.documentTypeListItem("resume"),
            //       ])
            //   ),
          ]),
    }),
    // Vision is for querying with GROQ from inside the Studio
    // https://www.sanity.io/docs/the-vision-plugin
    visionTool({ defaultApiVersion: apiVersion }),
    media(),
    codeInput(),
    presentationTool({
      previewUrl: {
        origin: process.env.SANITY_STUDIO_PREVIEW_ORIGIN ||
                process.env.NEXT_PUBLIC_SITE_URL ||
                (typeof window !== 'undefined' ? window.location.origin : "https://krupaul.com"),
        preview: "/",
        previewMode: {
          enable: "/api/draft-mode/enable",
          disable: "/api/draft-mode/disable",
        },
      },
    }),
  ],
});
