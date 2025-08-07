import { defineField, defineType } from "sanity";
import { ComponentName } from "../../sanity/schemaTypes/preview/ComponentName";

export const imageCarousel = defineType({
  name: "imageCarousel",
  title: "ImageCarousel",
  type: "document",
  components: { preview: ComponentName("ImageCarousel") },
  preview: {
    select: {
      title: "title",
    },
  },
  fields: [
    defineField({
      name: "info",
      title: "Component Information",
      type: "text",
      rows: 3,
      readOnly: true,
      initialValue: "This is an Image Carousel component. It displays a series of images in a carousel format.",
    }),
    defineField({
      name: "title",
      type: "string",
      description:
        "This is for reference only and will not be displayed in the frontend.",
    }),
    defineField({
      name: "Images",
      title: "Images",
      description: "Add images for the carousel. Minimum 3 images required.",
      
      type: "array",
      of: [
        {
              name: "image",
              title: "Image",
              type: "image",
              options: {
                accept: "image/webp",
              },
              description: "Accept only .webp format image.",
              fields: [
                {
                  name: "alt",
                  title: "Image Alt Text",
                  type: "string",
                  validation: (Rule) => Rule.required(),
                  initialValue: "Image alt text",
                },
              ],

        },
      ],
      validation: (Rule) => Rule.required().min(3).error("You must provide minimum 3 images."),
    }),
  ],
});
