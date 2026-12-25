// Checks the built site in dist/: every original URL still exists, every internal
// link and file resolves, every photo has alt text, and both forms are intact.
// Run with `npm test` after `npm run build`. No dependencies.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const DIST = 'dist';
const errors = [];

// URLs that existed on the WordPress site. People and search engines link to
// these, so never remove one without adding a redirect in netlify.toml.
const REQUIRED = [
  '/', '/about-me/', '/resume/', '/resume-cv/', '/consulting-services/', '/contact/', '/writing/', '/welcome-2/',
  '/travel/', '/japan/', '/singapore/', '/indonesia/', '/france/', '/copenhagen/', '/italy/', '/canada/',
  '/projects/', '/projects/museum-membership-research/', '/projects/online-fundraising-for-art-museums/',
  '/collection-management/', '/edward-hopper-and-the-unconscious/',
  '/modernity-and-impressionism-in-19th-century-paris/',
  '/orientalism-in-western-art-and-popular-culture/',
  '/exploring-the-value-of-an-art-history-bachelors-degree-at-uconn/',
  '/curatorial-statement-blurring-the-lines-between-real-virtual-worlds/',
  '/2020/12/01/adapting-special-events-to-the-virtual-world/',
];
// Broken on the original site too; kept until Margaux decides what to do with it.
const KNOWN_BROKEN = ['/resources-for-nonprofits/'];

if (!existsSync(DIST)) {
  console.error('dist/ not found. Run `npm run build` first.');
  process.exit(1);
}

const resolves = (path) => {
  const file = join(DIST, decodeURIComponent(path));
  return existsSync(file) && (statSync(file).isFile() || existsSync(join(file, 'index.html')));
};

for (const url of REQUIRED) if (!resolves(url)) errors.push(`missing page: ${url}`);

const pages = readdirSync(DIST, { recursive: true }).filter((f) => f.endsWith('.html')).map((f) => join(DIST, f));
const forms = new Set();

for (const file of pages) {
  const html = readFileSync(file, 'utf8');
  const page = '/' + relative(DIST, file).replace(/index\.html$/, '');

  if (!/<title>[^<]+<\/title>/.test(html)) errors.push(`${page}: no <title>`);
  for (const [, url] of html.matchAll(/\s(?:href|src)="(\/[^"#?]*)/g)) {
    if (!url.startsWith('//') && !KNOWN_BROKEN.includes(url) && !resolves(url)) errors.push(`${page}: broken link ${url}`);
  }
  for (const [img] of html.matchAll(/<img\b[^>]*>/g)) {
    // The zoom viewer's <img> has no src until a photo is clicked.
    if (/\ssrc=/.test(img) && !/\salt="[^"]+"/.test(img)) errors.push(`${page}: photo without alt text: ${img.slice(0, 90)}`);
  }
  for (const [form] of html.matchAll(/<form\b[\s\S]*?<\/form>/g)) {
    const name = form.match(/<form[^>]*\sname="([^"]+)"/)?.[1];
    forms.add(name);
    if (!/data-netlify="true"/.test(form)) errors.push(`${page}: form "${name}" is missing data-netlify`);
    if (!form.includes(`name="form-name" value="${name}"`)) errors.push(`${page}: form "${name}" is missing its form-name field`);
    for (const field of ['name', 'email', 'comment', 'subject']) {
      if (!form.includes(`name="${field}"`)) errors.push(`${page}: form "${name}" is missing the ${field} field`);
    }
  }
}
for (const name of ['contact', 'consulting']) if (!forms.has(name)) errors.push(`form "${name}" not found`);

if (errors.length) {
  console.error(`✗ ${errors.length} problem(s)\n` + errors.map((e) => `  - ${e}`).join('\n'));
  process.exit(1);
}
console.log(`✓ ${pages.length} pages, all links, photos and forms OK`);
