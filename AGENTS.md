# margauxancel.com: instructions for AI agents

Personal website of Margaux Ancel (philanthropy consultant): resume, consulting page, essays, travel photos.
It is a faithful copy of the WordPress site it replaced. **Keep the design as it is unless asked to change it.**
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
| Menu, email, LinkedIn address | `src/site.ts` |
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

**Add a photo.** Shrink it to at most 2400px on the long side and strip its metadata (travel photos can contain GPS
locations). Save it under `src/assets/photos/<folder>/`, then:

    <Photo src="italy/venice.jpg" ratio="3/4" zoom alt="Canal in Venice" />

Props are documented in `src/components/Photo.astro`. `alt` is required in practice: the site check fails without it.

**Add a travel page.** Copy `src/pages/singapore.astro`, then add the page to `NAV` in `src/site.ts` and a photo link in
`src/pages/travel.astro`.

**Add an essay.** Create the `.md` file, then link it from `src/pages/writing.astro`. Nothing lists essays automatically.

**Add a blog post.** Create the `.md` file at its dated path. Nothing links to posts automatically either.

## Layout classes (`src/styles/site.css`)

- `.stack`: vertical column; children are centred at 820px. `.flow`: the same, with children filling the width.
- `.wide` = 1000px, `.full` = edge to edge.
- `.cols` > `.col`: columns, stacked below 782px. Set a width with `style="--basis:33%"`.
- `.row`: photos side by side, sized by pixel width. Use `<Photo grow={1.2}>` to override the share.
- `.gap-0`, `.gap-30`, `.gap-40`, `.gap-80`: spacing between children. Default is `--space-50`.
- `.section`: padded band. `.flush-top` and `.flush-bottom` remove its padding.
- `<div class="spacer" style="--h:100px"></div>`: fixed gap.

Some spacers and empty `<div>`s look odd (`124px`, an empty column). They reproduce the original layout; leave them.

## Rules

1. **Never remove or rename a page URL** without a redirect in `netlify.toml` and an update to `REQUIRED` in
   `scripts/check-site.mjs`. Do not weaken that script to make it pass.
2. **Forms:** keep `data-netlify="true"`, the hidden `form-name` input, the hidden `subject` input (it becomes the
   subject of Margaux's notification email), the `website` honeypot and the form names
   `contact` and `consulting`. Netlify only detects forms present in the built HTML. They do not send anything locally.
3. Internal links start and end with `/` (`/about-me/`).
4. Never commit secrets, original full-size photos, or anything private: treat the repository as public.
5. Check visual changes at 1440px, 820px and 390px wide.
6. Design work goes on the `design` branch, which previews at design--margauxancel.netlify.app for free.
   For anything else, work on a branch and open a pull request. Netlify adds a preview link. Merging to `main` publishes the site, and each
   publish uses part of the free monthly allowance, so group small edits together.
7. `npm audit` may list problems in packages Astro uses while building. The published site is plain files and does not
   contain them. Never run `npm audit fix --force`: it downgrades Astro.

## Known oddities, kept on purpose

- `/welcome-2/` links to `/resources-for-nonprofits/`, which did not exist on the old site either.
- The Orientalism, curatorial statement and thesis pages are `.astro`, not Markdown, because of their custom layouts.
