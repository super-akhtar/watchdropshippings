import { defineField, defineType } from "sanity";

export default defineType({
  name: "order",
  title: "Order",
  type: "document",
  fields: [
    defineField({
      name: "orderId",
      title: "Order ID",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "user",
      title: "Customer",
      type: "reference",
      to: [{ type: "user" }],
    }),
    defineField({
      name: "guestEmail",
      title: "Guest Email",
      type: "string",
      description: "Used when order placed without account",
    }),
    defineField({
      name: "status",
      title: "Order Status",
      type: "string",
      options: {
        list: [
          { title: "Pending", value: "pending" },
          { title: "Confirmed", value: "confirmed" },
          { title: "Processing", value: "processing" },
          { title: "Shipped", value: "shipped" },
          { title: "Delivered", value: "delivered" },
          { title: "Cancelled", value: "cancelled" },
          { title: "Refunded", value: "refunded" },
        ],
      },
      initialValue: "confirmed",
    }),
    defineField({
      name: "items",
      title: "Order Items",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "productId", title: "Product ID", type: "string" }),
            defineField({ name: "name", title: "Product Name", type: "string" }),
            defineField({ name: "slug", title: "Slug", type: "string" }),
            defineField({ name: "price", title: "Unit Price", type: "number" }),
            defineField({ name: "quantity", title: "Quantity", type: "number" }),
            defineField({ name: "collection", title: "Collection", type: "string" }),
            defineField({ name: "imageUrl", title: "Image URL", type: "string" }),
          ],
          preview: {
            select: { title: "name", subtitle: "quantity" },
            prepare({ title, subtitle }) {
              return { title, subtitle: `Qty: ${subtitle}` };
            },
          },
        },
      ],
    }),
    defineField({
      name: "shipping",
      title: "Shipping Address",
      type: "object",
      fields: [
        defineField({ name: "firstName", title: "First Name", type: "string" }),
        defineField({ name: "lastName", title: "Last Name", type: "string" }),
        defineField({ name: "email", title: "Email", type: "string" }),
        defineField({ name: "phone", title: "Phone", type: "string" }),
        defineField({ name: "address", title: "Address", type: "string" }),
        defineField({ name: "city", title: "City", type: "string" }),
        defineField({ name: "state", title: "State", type: "string" }),
        defineField({ name: "zip", title: "ZIP Code", type: "string" }),
        defineField({ name: "country", title: "Country", type: "string" }),
      ],
    }),
    defineField({
      name: "payment",
      title: "Payment Info",
      type: "object",
      fields: [
        defineField({ name: "method", title: "Method", type: "string" }),
        defineField({ name: "last4", title: "Last 4 Digits", type: "string" }),
        defineField({ name: "cardType", title: "Card Type", type: "string" }),
        defineField({ name: "status", title: "Status", type: "string" }),
      ],
    }),
    defineField({
      name: "subtotal",
      title: "Subtotal",
      type: "number",
    }),
    defineField({
      name: "shippingCost",
      title: "Shipping Cost",
      type: "number",
    }),
    defineField({
      name: "tax",
      title: "Tax",
      type: "number",
    }),
    defineField({
      name: "total",
      title: "Total",
      type: "number",
    }),
    defineField({
      name: "placedAt",
      title: "Placed At",
      type: "datetime",
    }),
  ],
  orderings: [
    {
      title: "Newest First",
      name: "placedAtDesc",
      by: [{ field: "placedAt", direction: "desc" }],
    },
  ],
  preview: {
    select: {
      title: "orderId",
      subtitle: "status",
      total: "total",
    },
    prepare({ title, subtitle, total }) {
      return {
        title,
        subtitle: `${subtitle?.toUpperCase()} — $${total?.toFixed(2)}`,
      };
    },
  },
});