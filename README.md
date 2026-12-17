# jopast.io

The source of [jopast.io](https://jopast.io), built with [Astro](https://astro.build).

## Running it

It needs Node.js 24 or later.

```bash
npm install
npm run dev
```

`npm run build` writes the static site to `dist/`. Pushing to `main` publishes it to GitHub Pages. Tagging a release of the dovetail or molding designer updates the site to that release and publishes it.

## Marks and icons

The site's mark, favicons, touch icon and web manifest are in `public/dtaw/`, with sign-in images for later use. `brand/site-s2/` holds an alternative mark with the same set of files, not used on the site. The molding designer's mark and icons are in `public/dtaw/moldings/`, and the dovetail designer's are in `public/dtaw/dovetails/`. Its `mark-small.svg` is drawn for small sizes, and the page uses it as the favicon and in the heading. The Dovetails-CLI mark is in `public/dtaw/dovetails-cli/`.

## Updating the designers

The two designers share [dtaw-common](https://github.com/jpstroop/dtaw-common) as a peer dependency, at a release tag (`github:jpstroop/dtaw-common#<tag>`) or a range of releases (`github:jpstroop/dtaw-common#semver:<range>`), and the site installs the one release both of them use. When a tool release and the other tool on the site don't both take the site's dtaw-common, the update moves the site to the newest dtaw-common release both of them take. If there is none, the update stops and names the other tool's release and the dtaw-common to bring in, or says to release one first. Bring both in together by hand:

```bash
npm install dovetail-designer@github:jpstroop/dovetail_designer#<tag> molding-designer@github:jpstroop/molding_designer#<tag> dtaw-common@github:jpstroop/dtaw-common#<tag>
npm run build
```

Then commit `package.json` and `package-lock.json` and push to `main`.

## License

GNU Affero General Public License, `AGPL-3.0-or-later`.
