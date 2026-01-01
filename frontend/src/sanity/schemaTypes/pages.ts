import { defineField, defineType } from "sanity";

export const pages = defineType({
  name: "pages",
  title: "Page",
  type: "document",
  fields: [
    defineField({
      name: "page_title",
      type: "string",
    }),
    defineField({
      name: "page_url",
      type: "slug",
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
