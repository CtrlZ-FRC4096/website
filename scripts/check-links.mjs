// Checks the built site (dist/) for links and pictures that point to pages
// or files that don't exist. Run it with `npm run check`.
import fs from 'node:fs';
import path from 'node:path';

const DIST = 'dist';
const htmlFiles = [];
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith('.html')) htmlFiles.push(p);
  }
})(DIST);

const exists = (url) => {
  const clean = decodeURI(url.split(/[?#]/)[0]);
  const f = path.join(DIST, clean);
  return fs.existsSync(f) && fs.statSync(f).isFile() || fs.existsSync(path.join(f, 'index.html'));
};

const problems = [];
for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  for (const [, attr, url] of html.matchAll(/\s(href|src)="(\/[^"/][^"]*|\/)"/g)) {
    if (!exists(url)) problems.push(`${file.replace(/\\/g, '/').replace(/^dist/, '')}: ${attr === 'src' ? 'picture' : 'link'} to ${url} goes nowhere`);
  }
}

if (problems.length) {
  console.error(`Found ${problems.length} broken link(s):\n` + [...new Set(problems)].map((p) => '  ' + p).join('\n'));
  console.error('\nFix the address in the Markdown file, or add the missing page or picture.');
  process.exit(1);
}
console.log(`Checked ${htmlFiles.length} pages: every link and picture works.`);
