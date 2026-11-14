import { defineField, defineType } from "sanity";
import { themes } from "../../../../shared/themes";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Website settings",
  type: "document",
  fields: [
    defineField({
      name: "theme",
      title: "Website theme",
      description: "Choose the color palette used on the public website.",
      type: "string",
      options: { list: themes.map(({ title, value }) => ({ title, value })) },
      initialValue: "honey",
      validation: (rule) => rule.required(),
    }),
  ],
});
