import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Cloudflare Pages (static) build.
// If you later want SSR on Cloudflare, switch `output` to "server" and add @astrojs/cloudflare adapter.
export default defineConfig({
  site: "https://www.regiscompliance.com",
  output: "static",
  integrations: [sitemap()]
});
