# margauxancel.com

Margaux Ancel's website, built with [Astro](https://astro.build) and hosted on Netlify.
Agents: read [AGENTS.md](AGENTS.md).

    npm ci
    npm run dev       # http://localhost:4321
    npm run verify    # run before publishing

## How it is set up

| What | Where |
| --- | --- |
| Code | GitHub: `SamTheGeek/margauxancel.com` (public). Margaux is a collaborator. |
| Hosting and forms | Netlify: project `margauxancel` in Sam's team, on the older ("legacy") Free plan |
| Domain | Moving from WordPress.com to Sam's Spaceship account |
| WordPress backup | Kept privately outside this repository. It contains old form messages, so never commit it. |

**Why Sam's Netlify team?** Netlify puts a "Powered by Netlify" badge on free sites, and teams created from October 30,
2026 cannot turn it off. Sam's team is older, so the badge is off. Do not switch that team to a credit-based plan: it
cannot be undone.

## What gets published where

| Branch | What Netlify does |
| --- | --- |
| `main` | Publishes the live site on every push or merge |
| `design` | Updates the preview at https://design--margauxancel.netlify.app on every push |
| Any other branch, or a pull request | Nothing: no build and no preview link |

To change the site: put the work on `design`, look at the preview, then merge `design` into `main` to publish.
Everything on `design` goes live in that merge, so check what else is waiting there first.

Previews are public but hidden from search engines. Contact forms on the preview are real: they send real messages.

The setting is in Netlify under *Project configuration → Developer settings → Branches and deploy contexts*: branch
deploys for `design` only, and Deploy Previews set to *None*.

## Limits

The legacy Free plan includes 300 build minutes and 100 GB of traffic a month, shared by every project in Sam's team,
and 100 form messages a month for this site. Builds of `main` and `design` both use build minutes, so group small edits
into one push. The limits are hard: nothing is charged, but builds or the sites can stop until the next month.

## Contact forms

Netlify stores the messages under *Forms* and emails a notification. The address is set under *Forms* in the project,
not in this code. If a message seems to be missing, look in *Forms → Spam submissions* first.

## Domain

| Type | Host | Value |
| --- | --- | --- |
| A | `@` | `75.2.60.5` |
| CNAME | `www` | `margauxancel.netlify.app` |

These records are set both at WordPress.com and at Spaceship.

Still to do (as of December 25, 2026; delete each line when it is done):

- Add Margaux's email notification for form messages in the new Netlify project, and test both forms.
- Move `margauxancel.com` from Margaux's old Netlify project to the one in Sam's team. Until then the live domain is
  served by the old project.
- When the transfer to Spaceship completes (expected around December 30), check that the domain uses Spaceship's name
  servers, `launch1.spaceship.net` and `launch2.spaceship.net`, and that its expiry date has moved on from January 24,
  2027.
- **Only after that**, cancel WordPress.com.
- Delete the old Netlify project once the new one serves the domain and both forms work.

## Editing with Claude Code or Codex in the cloud

1. Connect the GitHub repository in Claude Code on the web or in Codex.
2. If it asks for a setup command, use `npm ci`. Node 24 is required. No secrets or environment variables are needed.
3. Ask in plain words: "Add this job to my resume", "Add these photos to the Italy page".
4. Ask for the change on the `design` branch, look at https://design--margauxancel.netlify.app, then merge `design`
   into `main` to publish. Pull requests from other branches do not get a preview link.

## If hosting ever has to move

The build output in `dist/` is plain files and can go to another host such as Cloudflare. Only the redirects and headers in
`netlify.toml` and the two contact forms would need replacing.
