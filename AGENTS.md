# margauxancel.com: instructions for AI agents

Personal website of Margaux Ancel (philanthropy consultant): resume, consulting page, essays, travel photos.
It began as a copy of a WordPress site and was then redesigned. **Keep the design as it is unless asked to change it.**
The person asking for changes may not be a developer: explain results in plain language.

## Stack

Astro, fully static. Node 24. No framework, no CSS library, no database, no server code.
Netlify builds and hosts it, and Netlify Forms receives the two contact forms.
Do not add dependencies, a CMS, or an SSR adapter unless asked.

## Commands

    npm ci            # install
    npm run dev       # local site at http://localhost:4321
    npm run verify    # type check + build + site check. Must pass before every commit.

The first build takes longer because it resizes about 100 photos; later builds reuse a cache.

## Where things are

| To change | Edit |
| --- | --- |
| Menu, countries, email, LinkedIn address | `src/site.ts` |
| A page such as Resume, Consulting, Italy | `src/pages/<name>.astro` |
| An essay | `src/content/essays/<url>.md` |
| A blog post | `src/content/posts/<year>/<month>/<day>/<slug>.md` |
| Colours, fonts, spacing | tokens at the top of `src/styles/site.css` |
| Photos | `src/assets/photos/<folder>/` |
| PDFs | `public/files/` |
| Redirects, build settings, headers | `netlify.toml` |

For content collections the file path is the URL. Required front matter is defined in `src/content.config.ts`.

## Common tasks

**Edit text.** Find the wording with a search, change only that. Keep Margaux's wording and spelling; do not rewrite.

**Add a photo to a travel page.** Shrink it to at most 2400px on the long side and strip its metadata (travel photos
can contain GPS locations). Save it under `src/assets/photos/<country>/` and add its file name to the `photos` list of
the right `<Gallery>`. The gallery works out the rows, keeps photos uncropped on larger screens, and makes them zoomable.

**Add a single photo elsewhere.** `<Photo src="italy/venice.jpg" zoom alt="Canal in Venice" />`. Props are documented in
`src/components/Photo.astro`. The site check fails without `alt`.

**Add a travel page.** Copy `src/pages/singapore.astro` (it uses the `Country` layout, which adds the "All travel" and
"Next" links). Add the country to `COUNTRIES` in `src/site.ts` and to `trips` in `src/pages/travel.astro`.

**Add an essay.** Create the `.md` file, then link it from `src/pages/writing.astro`. Nothing lists essays automatically.

**Add a blog post.** Create the `.md` file at its dated path. Nothing links to posts automatically either.

## Design system (`src/styles/site.css`)

Every page uses `src/layouts/Page.astro`, which adds the name, menu and footer. Pass `heading` for the page title: each
page has exactly one `<h1>`.

**Type scale.** Use only these sizes, never one-off font sizes: `h1` page title, `h2` section, `h3` item, `.lead` one
intro line under a title, plain `p` for text, `.small` for captions and references.

**Layout.** Content is one left-aligned column. Spacing between elements is automatic, so do not add spacer elements.

- Direct children stop at a readable text width. `.wide` uses the full column, `.bleed` the full window.
- `.flow`: gives a nested box the same automatic spacing.
- `.entries` > `.entry`: label on the left, details on the right, first lines level (Resume, CV).
- `.cards`: equal boxes that wrap. `.names`: a list in two columns.
- `.button`, `.button.quiet`, and `.buttons` around a group.

## Rules

1. **Never remove or rename a page URL** without a redirect in `netlify.toml` and an update to `REQUIRED` in
   `scripts/check-site.mjs`. Do not weaken that script to make it pass.
2. **Forms:** keep `data-netlify="true"`, the hidden `form-name` input, the hidden `subject` input (it becomes the
   subject of Margaux's notification email), the `website` honeypot and the form names
   `contact` and `consulting`. Netlify only detects forms present in the built HTML. They do not send anything locally.
3. Internal links start and end with `/` (`/about-me/`).
4. Never commit secrets, original full-size photos, or anything private: treat the repository as public.
5. Check visual changes at 1440px, 820px and 390px wide.
6. **Work on the `design` branch.** It is the only branch with a preview: https://design--margauxancel.netlify.app updates
   on every push. Other branches and pull requests get no build and no preview link; if your tool insists on its own
   branch, open the pull request against `design`. Never push or merge to `main` unless the person asks to publish:
   it puts everything on `design` live. Tell them what else is waiting there (`git log origin/main..origin/design`).
   Every build uses monthly build minutes shared with other sites, so group small edits into one push.
   README.md explains the hosting setup.
7. `npm audit` may list problems in packages Astro uses while building. The published site is plain files and does not
   contain them. Never run `npm audit fix --force`: it downgrades Astro.

## Known oddities, kept on purpose

- `/welcome-2/` links to `/resources-for-nonprofits/`, which did not exist on the old site either.
- The curatorial statement, Orientalism and thesis pages are `.astro`, not Markdown. That is only historical.
