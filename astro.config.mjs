import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import { satteri } from "@astrojs/markdown-satteri";

export default defineConfig({
  site: "https://jopast.io",
  integrations: [react()],
  markdown: {
    processor: satteri({ features: { attributes: true } }),
  },
  redirects: {
    "/": "/dtaw/",
  },
});
