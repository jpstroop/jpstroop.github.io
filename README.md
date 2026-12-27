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

The site's mark, favicons, touch icon and web manifest are in `public/dtaw/`, with sign-in images for later use. `brand/site-s2/` holds an alternative mark with the same set of files, not used on the site. The molding designer's mark and icons are in `public/dtaw/moldings/`, and the dovetail designer's are in `public/dtaw/dovetails/`. Its `mark-small.svg` is drawn for small sizes, and the page uses it as the favicon and in the heading. The Dovetails-CLI mark is in `public/dtaw/dovetails-cli/`. The 3D Prints mark is `public/dtaw/prints/mark.svg`. The dovetail markers' mark is `public/dtaw/dovetail-markers/mark.svg`, and the dust port's is `public/dtaw/dowel-dust-port/mark.svg`.

## Files for printing

The STL and STEP files for the dovetail markers, in `public/dtaw/dovetail-markers/`, and for the dust port, in `public/dtaw/dowel-dust-port/`, are unchanged copies from [dtaw-jigs](https://github.com/jpstroop/dtaw-jigs) at commit `2dab2c3`, where they are exported from FreeCAD drawings. `dovetail_markers.3mf`, an OrcaSlicer project with all four markers, is an unchanged copy too. To update them:

1. Copy the new files over the old ones, keeping the names, such as `dovetail_marker_1-5.stl`, or `dovetail_markers.3mf` for all four markers in one file. When a marker changes, update the 3MF too. The 3D view reads only binary STL, so it doesn't show the 3MF.
2. Change the commit named here.
3. Run `npm run build` and `npm run preview`, and check the 3D view and downloads on both pages.

To add a part, put its STL and STEP files in its page's folder under `public/dtaw/`, with names that differ only in the ending, and add a `printedPart` entry to the list in that page, `src/pages/dtaw/dovetail-markers/index.astro` or `src/pages/dtaw/dowel-dust-port/index.astro`. To offer a page's parts together in one 3MF file, give `PartFiles` a `set` with its name and address, as the dovetail markers' page does.

The [3D Prints](https://jopast.io/dtaw/prints/) page lists the print projects. To add one:

1. Put its STL and STEP files and its `mark.svg` in a new folder, `public/dtaw/<project>/`.
2. Add its page, `src/pages/dtaw/<project>/index.astro`, on the model of the dust port's. A [photo](#photos) is optional.
3. Add its name, description, address and mark to the `projects` list in `src/pages/dtaw/prints/index.astro`.

## Photos

The dust port's photo is `src/figures/dowel-dust-port/bolted-down.jpg`. The build resizes it for the page and removes the metadata from the published copies, but not from the original, which is public in this repository. To replace it, copy a new file over it and update the alt text in `src/pages/dtaw/dowel-dust-port/index.astro`. To add a photo to another page:

1. Put it in `src/figures/<project>/`, at least 1280 pixels wide.
2. Import it in the page, and copy the `Picture` element and the `.photo` style from the dust port's page. Write new alt text, and leave out `priority` unless the photo is near the top.

Remove camera and location data from any photo before you commit it.

## Updating the designers

The two designers share [dtaw-common](https://github.com/jpstroop/dtaw-common) as a peer dependency, at a release tag (`github:jpstroop/dtaw-common#<tag>`) or a range of releases (`github:jpstroop/dtaw-common#semver:<range>`), and the site installs the one release both of them use. When a tool release and the other tool on the site don't both take the site's dtaw-common, the update moves the site to the newest dtaw-common release both of them take. If there is none, the update stops and names the other tool's release and the dtaw-common to bring in, or says to release one first. Bring both in together by hand:

```bash
npm install dovetail-designer@github:jpstroop/dovetail_designer#<tag> molding-designer@github:jpstroop/molding_designer#<tag> dtaw-common@github:jpstroop/dtaw-common#<tag>
npm run build
```

Then commit `package.json` and `package-lock.json` and push to `main`.

The site's 3D view and the dovetail designer share `three`. The automatic update doesn't change the site's version, so when a dovetail designer release moves to a new range of `three`, install the same range here:

```bash
npm install "three@<range>"
npm install --save-dev "@types/three@<range>"
npm ls three
npm run build
```

`npm ls three` should mark the designer's copy `deduped`. Commit and push the same two files.

## Updating other dependencies

Dependabot checks the other npm packages on the 1st and 15th of each month and puts every update, major versions included, in one pull request. Security fixes come in separate pull requests as they are released. The `build` check builds the site on every pull request. Make sure it passed before you merge, because GitHub doesn't block the merge when it fails.

`.github/dependabot.yml` ignores the two designers, `dtaw-common`, `three` and `@types/three`. Update those as described in [Updating the designers](#updating-the-designers).

## License

GNU Affero General Public License, `AGPL-3.0-or-later`. The dovetail markers' and dust port's STL, STEP and 3MF files and the dust port's photo, `src/figures/dowel-dust-port/bolted-down.jpg`, are [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/).
