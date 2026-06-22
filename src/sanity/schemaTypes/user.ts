import { defineField, defineType } from "sanity";

export default defineType({
  name: "user",
  title: "User",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Full Name",
      type: "string",
    }),
    defineField({
      name: "email",
      title: "Email Address",
      type: "string",
      validation: (Rule) => Rule.required().email(),
    }),
    defineField({
      name: "password",
      title: "Hashed Password",
      type: "string",
      description: "bcrypt hashed — never stored as plain text",
      hidden: true, // hidden in Studio UI
    }),
    defineField({
      name: "image",
      title: "Avatar",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "provider",
      title: "Auth Provider",
      type: "string",
      options: {
        list: [
          { title: "Credentials", value: "credentials" },
          { title: "Google", value: "google" },
          { title: "GitHub", value: "github" },
        ],
      },
      initialValue: "credentials",
    }),
    defineField({
      name: "providerId",
      title: "Provider User ID",
      type: "string",
      description: "OAuth provider's user ID (Google sub / GitHub id)",
    }),
    defineField({
      name: "emailVerified",
      title: "Email Verified",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "role",
      title: "Role",
      type: "string",
      options: {
        list: [
          { title: "Customer", value: "customer" },
          { title: "Admin", value: "admin" },
        ],
      },
      initialValue: "customer",
    }),
    defineField({
      name: "createdAt",
      title: "Created At",
      type: "datetime",
    }),
  ],
  preview: {
    select: {
      title: "name",
      subtitle: "email",
      media: "image",
    },
  },
});