import { defineField, defineType } from "sanity";
import { Star } from "lucide-react";
import { productHooks } from "../documentActions/productHooks";
export const Product = defineType({
  name: "product",
  title: "Product",
  type: "document",
  //@ts-ignore
  icon: Star,
  fields: [
    defineField({
      name: "title",
      title: "Product Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "subtitle",
      title: "Product Subtitle",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "name",
        maxLength: 96,
      },
    }),
    defineField({
      name: "images", // Changed from "image" to "images"
      title: "Product Images", // Updated title to reflect multiple images
      type: "array", // Changed type to array
      of: [
        {
          // Specify the array items
          type: "image",
          options: {
            hotspot: true,
          },
          fields: [
            {
              name: "alt",
              type: "string",
              title: "Alternative Text",
            },
          ],
        },
      ],
      validation: (Rule) => Rule.min(1).max(10), // Optional: Add validation for min/max images
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "specifications",
      title: "Specifications",
      type: "markdown",
    }),
    defineField({
      name: "price",
      title: "Price",
      type: "number",
      validation: (Rule) => Rule.required().positive(),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "reference",
      to: [{ type: "category" }],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "ratings",
      title: "Ratings",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            {
              name: "rating",
              type: "number",
              validation: (Rule) => Rule.required().min(1).max(5),
            },
            {
              name: "reviewerId",
              type: "reference",
              to: [{ type: "user" }],
            },
          ],
        },
      ],
    }),

    defineField({
      name: "isFeatured",
      title: "Featured Product",
      type: "boolean",
      description: "Set to true if this is a featured best product",
    }),
    defineField({
      name: "stockQuantity",
      title: "Stock Quantity",
      type: "number",
      validation: (Rule) => Rule.required().min(0),
    }),
    defineField({
      name: "tags",
      title: "Tags",
      type: "array",
      of: [{ type: "string" }],
      options: {
        layout: "tags",
      },
    }),
    defineField({
      name: "salePrice",
      title: "Sale Price",
      type: "number",
      description: "Set this if the product is on sale",
    }),
    defineField({
      name: "bestSellerRank",
      title: "Best Seller Rank",
      type: "number",
      description: "Rank of the product in best sellers list (if applicable)",
    }),
    defineField({
      name: "brand",
      title: "Brand",
      type: "string",
      description: "Name of the brand associated with the product",
    }),
  ],
  preview: {
    select: {
      title: "title",
      ratings: "ratings",
    },
  },
});
