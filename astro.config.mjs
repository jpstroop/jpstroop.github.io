import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import { satteri } from "@astrojs/markdown-satteri";
import { inlineSvgImages } from "./src/markdown/inlineSvgImages.mjs";

export default defineConfig({
  site: "https://jopast.io",
  integrations: [react()],
  markdown: {
    processor: satteri({ features: { attributes: true }, mdastPlugins: [inlineSvgImages] }),
  },
  redirects: {
    "/": "/dtaw/",
  },
});
