
import { defineLive } from "next-sanity/live";
import { client } from "./client";

export const { sanityFetch, SanityLive } = defineLive({
  client: client.withConfig({
    // Use write token for live preview — required for EventSource auth
    token: process.env.SANITY_API_WRITE_TOKEN,
  }),
  serverToken: process.env.SANITY_API_WRITE_TOKEN,
  browserToken: process.env.SANITY_API_WRITE_TOKEN,
});