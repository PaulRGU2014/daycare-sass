import { defineField, defineType, type SlugIsUniqueValidator } from "sanity";

const isUniquePerLanguage: SlugIsUniqueValidator = async (slug, context) => {
  const id = context.document?._id?.replace(/^drafts\./, "");
  if (!id) throw new Error("Cannot validate a page URL without a document ID");
  const language = context.document?.language === "es" ? "es" : "en";
  const client = context.getClient({ apiVersion: "2024-08-15" }).withConfig({
    perspective: "raw",
  });
  const exists = await client.fetch<boolean>(
    `count(*[_type == "pages" && page_url.current == $slug && coalesce(language, "en") == $language && !(_id in [$id, $draftId])]) > 0`,
    { slug, language, id, draftId: `drafts.${id}` },
  );
  return !exists;
};

export const pages = defineType({
  name: "pages",
  title: "Page",
  type: "document",
  fields: [
    defineField({
      name: "language",
      title: "Language",
      type: "string",
      readOnly: true,
      hidden: true,
      initialValue: "en",
    }),
    defineField({
      name: "page_title",
      type: "string",
    }),
    defineField({
      name: "page_url",
      type: "slug",
      description: "Use the same URL for the English and Spanish versions.",
      options: { isUnique: isUniquePerLanguage },
    }),
    // defineField({
    //   name: 'menu',
    //   title: 'Menu',
    //   type: 'reference',
    //   to: [{type: 'header'}]
    // }),
    //  Activate when we want different menu per page
    defineField({
      name: "components",
      type: "array",
      of: [
        //associateHere
	{ type : 'circleImageCtAs' },
	{ type : 'imageCarousel' },
	{ type : 'basicHero' },
        { type: "fullPageHero" },
        { type: "hardcodedBlocks" },
        { type: "richTextComp" },
      ],
      options: {
        insertMenu: {
          filter: true,
          showIcons: true,
          groups: [
            {
              name: "hero",
              title: "Hero Components",
              of: [
                //heroComponent
                'basicHero',                
                "fullPageHero",
              ],
            },
            {
              name: "carousel",
              title: "Carousel Components",
              of: [
                //carouselComponent
	'imageCarousel',
              ],
            },
            {
              name: "media",
              title: "Media Components",
              of: [
                //mediaComponent
	'circleImageCtAs',
              ],
            },
            {
              name: "other",
              title: "Other Components",
              of: [
                //otherComponent
                "hardcodedBlocks",
                "richTextComp",
              ],
            },
          ],
          views: [{ name: "list" }, { name: "grid" }],
        },
      },
    }),
    // defineField({
    //   name: 'footer',
    //   title: 'Footer',
    //   type: 'reference',
    //   to: [{type: 'footer'}]
    // }),
    //  Activate when we want different footer per page
  ],
});
