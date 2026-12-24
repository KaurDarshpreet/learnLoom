# LearnLoom - Lesson 1

We will build a static catalog following [Idraak Collection](https://github.com/idraakk/Idraak-Collection).

## Planned structure

- package.json defines the build command.
- products.mjs stores each product once.
- build.mjs runs in Node.js to generate HTML and copy assets.
- assets/site.css styles the pages.
- assets/site.js runs in the browser and handles interactions.
- dist/ contains generated pages and assets. Git ignores this folder.

## Follow a product

Suppose we list Study Timer. The build script reads its name from products.mjs and uses it for both a catalog card and a detail page. To rename it, edit the record and rebuild. A manual change in dist/ disappears on the next build.

## Next lessons

1. Generate a LearnLoom homepage and open dist/index.html.
2. Render a card from one record, then add a second to test reuse.
3. Generate detail pages and test navigation.
4. Style the catalog for phones and desktops.
5. Add browser interactions and test the controls.
6. Verify a fresh build and prepare deployment.
