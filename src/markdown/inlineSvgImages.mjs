import { readFileSync } from "node:fs";

/**
 * A Markdown plugin that puts each local SVG image into the page as inline markup, named by its
 * alt text, so its colors can follow the site's theme.
 */
export const inlineSvgImages = {
  name: "inline-svg-images",
  image(node, ctx) {
    if (!node.url.endsWith(".svg") || URL.canParse(node.url) || ctx.fileURL === undefined) return;
    const file = new URL(node.url, ctx.fileURL);
    const svg = readFileSync(file, "utf8").trim();
    if (!svg.startsWith("<svg ")) throw new Error(`${file.pathname} doesn't start with <svg.`);
    const label = (node.alt ?? "").replace(/&/g, "&amp;").replace(/"/g, "&quot;");
    if (label === "") throw new Error(`${file.pathname} needs alt text.`);
    ctx.replaceNode(node, {
      type: "html",
      value: `<svg role="img" aria-label="${label}" ${svg.slice("<svg ".length)}`,
    });
  },
};
