import { defineCloudflareConfig } from "@opennextjs/cloudflare";

const config = defineCloudflareConfig({});

export default {
  ...config,
  // `opennextjs-cloudflare build` runs this command to build Next.js.
  // Our `build` script runs OpenNext, so point this at a plain Next.js
  // build to avoid infinite recursion.
  buildCommand: "npm run build:next",
};
