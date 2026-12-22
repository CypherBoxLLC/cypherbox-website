// Writes worker/media-sizes.json: the size in bytes of each file in dist/media/. worker/media.js needs it to answer
// byte-range requests, because the static assets don't tell a Worker how big a file is. It runs as part of
// `npm run build`, right after Astro, so the list always matches the files being deployed.
import fs from 'node:fs';
import path from 'node:path';

const dir = 'dist/media';
const sizes = {};
for (const name of fs.existsSync(dir) ? fs.readdirSync(dir).sort() : []) {
  const stat = fs.statSync(path.join(dir, name));
  if (stat.isFile()) sizes[`/media/${name}`] = stat.size;
}
fs.writeFileSync('worker/media-sizes.json', `${JSON.stringify(sizes, null, 2)}\n`);
console.log(`media sizes: ${Object.keys(sizes).length} file(s) -> worker/media-sizes.json`);
