# William Chen — portfolio

Target repository: https://github.com/Elder-Tiger/elder-tiger.github.io

## Preview

Open `index.html` in a browser. No installation, build command, or server is
required. Use the menu to browse Design, Photography or Teaching. Each cover opens a local project page.

The site is not published. The pages retain `noindex` while the migration is
being reviewed.

## Implemented

- Homepage: the 11 saved Adobe cover crops, original order, hover labels,
  sticky header, and mobile menu. The centered grid is capped at 1600px
  with 5px gaps, switching to two columns at 932px and one at 540px.
- Seiche Acoustics: all 10 supplied presentation panels with their original
  artwork, type, diagrams, and spacing.
- Seiche includes a transcript with text and diagram descriptions for screen readers.
- The other ten Design projects include all 214 panels in their saved order,
  with local responsive images and panel descriptions. Design and Teaching images are non-interactive. Photography images open a full-screen viewer with a close button and Escape support.
- Local responsive WebP images with explicit dimensions and lazy loading below
  the initial content. The supplied originals remain in the project workspace.
- Desktop three-column gallery, tablet two-column gallery, mobile one-column
  gallery, keyboard skip links, image descriptions, and a back-to-top link.
- Photography has six entries in a two-column index, including Just Roots and ID85, which also appear in Design. Frozen Time and For and By Music Lovers retain their grouped photographs.
- Teaching has seven entries in a three-column index. Course details and student credits follow the saved references.
- All three sections use local navigation, system fonts and local images.

The homepage uses the browser capture in `Adobe Portfolio Pages/Design Section/Design Homepage` as
its reference. Optimized cover images are stored in `assets/homepage/`. The
Seiche page still uses the supplied project panels.

## Still needed

- Browser review on desktop and mobile, and testing from a mainland China
  connection after deployment.

## Validation

The saved homepage supplied all 11 cover images and the theme styles. The
remote Adobe Fonts stylesheet embedded in the saved HTML points to a font
file that was not included. The homepage uses local system fonts instead.

## GitHub Pages

The site is buildless. Publish the contents of this directory at the configured
GitHub Pages source root, including `.nojekyll` and `assets/`, once the migration
is ready. Remove the `noindex` meta tags when publishing the finished site.
Do not upload the input ZIP archives or temporary reference files.
