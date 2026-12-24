import { mkdir, writeFile } from 'node:fs/promises';

const outputDirectory = new URL('./dist/', import.meta.url);
await mkdir(outputDirectory, { recursive: true });

const page = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="description" content="An independent collection of apps and digital products.">
    <title>Idraak’s Collection</title>
    <link rel="stylesheet" href="assets/site.css">
    <script defer src="assets/site.js"></script>
  </head>
  <body>
    <main class="page">
      <p class="eyebrow">Independent software</p>
      <h1>The collection starts here.</h1>
      <p>This page is generated from source files. We’ll build the catalog in small steps.</p>
    </main>
  </body>
</html>
`;

await writeFile(new URL('index.html', outputDirectory), page);
console.log('Built the starter page in dist/.');