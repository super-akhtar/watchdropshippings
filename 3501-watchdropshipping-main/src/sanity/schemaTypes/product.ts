import { defineField, defineType } from "sanity";

export default defineType({
  name: "product",
  title: "Product",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Product Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "name", maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "price",
      title: "Price",
      type: "number",
      validation: (Rule) => Rule.required().positive(),
    }),
    defineField({
      name: "image",
      title: "Product Image",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Alt Text",
          type: "string",
          validation: (Rule) => Rule.required(),
        }),
      ],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "badge",
      title: "Badge",
      type: "string",
      options: {
        list: [
          { title: "New Arrival", value: "New Arrival" },
          { title: "Best Seller", value: "Best Seller" },
          { title: "Limited", value: "Limited" },
          { title: "Sale", value: "Sale" },
        ],
      },
    }),
    defineField({
      name: "collection",
      title: "Collection",
      type: "string",
      options: {
        list: [
          { title: "Prestige", value: "Prestige" },
          { title: "Classic", value: "Classic" },
          { title: "Sport", value: "Sport" },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "featured",
      title: "Featured on Homepage",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "stock",
      title: "In Stock",
      type: "boolean",
      initialValue: true,
    }),
    // ─── NEW SPECS FIELD ───────────────────────────────────────────
    defineField({
      name: "specs",
      title: "Specifications",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "label", title: "Label (e.g. Movement)", type: "string" }),
            defineField({ name: "value", title: "Value (e.g. Swiss Automatic)", type: "string" }),
          ],
        },
      ],
    }),
  ],
  preview: {
    select: { title: "name", subtitle: "collection", media: "image" },
  },
});