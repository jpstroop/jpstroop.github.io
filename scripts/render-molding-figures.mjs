// Draws the molding Help and About page's figures into src/figures/moldings from the molding
// designer's own code. Run it against a molding_designer checkout at commit 5eec288, the last one
// with src/ui/about/CaseFigure.tsx, after `npm install` there:
//   node scripts/render-molding-figures.mjs path/to/molding_designer
import { mkdirSync } from "node:fs";
import { writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { pathToFileURL } from "node:url";

const designer = process.argv[2];
if (designer === undefined) {
  throw new Error("Give the path to a molding_designer checkout at commit 5eec288.");
}
const root = resolve(designer);
const out = fileURLToPath(new URL("../src/figures/moldings/", import.meta.url));

const FILES = {
  wall: "wall",
  groove: "groove",
  featherEdge: "feather-edge",
  twoQuirks: "two-quirks",
  raisedQuirk: "raised-quirk",
  quirkByCove: "quirk-by-cove",
  beadWithoutQuirk: "bead-without-quirk",
};
const CAPTION_HEIGHT = 28;
const CAPTION_CHAR_WIDTH = 7;
const STYLES = {
  uncut: "fill:none;stroke:var(--ink);stroke-width:1.5;stroke-dasharray:4 3;opacity:.5",
  wood: "fill:var(--wood);stroke:none",
  edge: "fill:none;stroke:var(--ink);stroke-width:1.5",
  face: "fill:none;stroke:var(--ink);stroke-width:1.5;stroke-dasharray:6 4",
  "about-outline": "fill:none;stroke:var(--ink);stroke-width:2;stroke-linejoin:round",
  "cut-spot": "fill:none;stroke:var(--warn);stroke-width:2",
};

const { createServer } = await import(
  pathToFileURL(join(root, "node_modules/vite/dist/node/index.js")).href
);
const require = createRequire(join(root, "package.json"));
const { renderToStaticMarkup } = require("react-dom/server");
const { createElement } = require("react");
const server = await createServer({
  root,
  configFile: false,
  logLevel: "error",
  cacheDir: join(tmpdir(), "render-molding-figures-vite"),
  server: { middlewareMode: true, hmr: false, ws: false },
  esbuild: { jsx: "automatic" },
  optimizeDeps: { noDiscovery: true, include: [] },
});
const escape = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;");
try {
  const { CAUSES, CASES } = await server.ssrLoadModule("/src/ui/about/aboutText.tsx");
  const { CaseFigure, ABOUT_FIGURE } = await server.ssrLoadModule("/src/ui/about/CaseFigure.tsx");
  mkdirSync(out, { recursive: true });
  for (const part of [...CAUSES, ...CASES]) {
    const name = FILES[part.section];
    if (name === undefined) throw new Error(`No file name for the ${part.section} figure.`);
    const html = renderToStaticMarkup(
      createElement(CaseFigure, { figure: part.figure, note: part.figureNote }),
    );
    const found = /<svg width="(\d+)" height="(\d+)"[^>]*>(.*)<\/svg>.*<code>(.*?)<\/code>/s.exec(
      html,
    );
    if (found === null) throw new Error(`Unexpected markup for the ${part.section} figure.`);
    const [, drawnWidth, drawnHeight, drawing, code] = found;
    const note = part.figureNote === undefined ? "" : `, ${escape(part.figureNote)}`;
    const captionLength = code.length + (part.figureNote === undefined ? 0 : part.figureNote.length + 2);
    const x = ABOUT_FIGURE.margin * ABOUT_FIGURE.ppi;
    const width = Math.max(Number(drawnWidth), Math.ceil(x + captionLength * CAPTION_CHAR_WIDTH));
    const height = Number(drawnHeight) + CAPTION_HEIGHT;
    const styled = drawing.replace(/class="([^"]+)"/g, (_, cls) => {
      const style = STYLES[cls];
      if (style === undefined) throw new Error(`No style for the ${cls} class.`);
      return `style="${style}"`;
    });
    const svg =
      `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">` +
      `<rect x="0.5" y="0.5" width="${width - 1}" height="${height - 1}" rx="6" style="fill:var(--panel);stroke:var(--line)"/>` +
      styled +
      `<text x="${x}" y="${height - 9}" style="fill:var(--muted);font:12px var(--sans)"><tspan style="font-family:var(--mono)">${code}</tspan>${note}</text>` +
      `</svg>\n`;
    writeFileSync(join(out, `${name}.svg`), svg);
  }
} finally {
  await server.close();
}
