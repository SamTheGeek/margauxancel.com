# margauxancel.com

Margaux Ancel's website, built with [Astro](https://astro.build) and hosted on Netlify.
Agents: read [AGENTS.md](AGENTS.md).

    npm ci
    npm run dev       # http://localhost:4321
    npm run verify    # run before publishing

## Going live, in order

> **Do not cancel WordPress.com until step 5 is finished and the domain transfer is complete.** The transfer away from
> WordPress.com (Automattic) started on December 25, 2026. The registration expires on January 24, 2027, so confirm at
> the new registrar that the transfer finished and the expiry date moved.

1. **GitHub.** Margaux creates a personal GitHub account and a repository named `margauxancel.com`, and this folder is
   pushed to `main`. Add Sam as a collaborator if Sam will help.
2. **Netlify.** Margaux signs up for a Free account with that GitHub login, chooses *Add new project → Import an
   existing project*, and picks the repository. `netlify.toml` supplies the settings.
   Then make the site public under *Project configuration → General → Visitor access → Project visibility*.
3. **Forms.** Open *Forms* and enable form detection. It only applies to deploys made afterwards, so the forms appear
   after the next production deploy. Add an email notification to Margaux's address for form submissions. Send a test
   message from `/contact/` and from `/consulting-services/` and confirm that both arrive.
4. **Check the netlify.app address** on a computer and a phone.
5. **Domain.** Merge `design` into `main` first, so the live site and its forms are final. In Netlify, add
   `margauxancel.com` under *Domain management*. Then set these records:

   | Type | Host | Value |
   | --- | --- | --- |
   | A | `@` | `75.2.60.5` |
   | CNAME | `www` | `margauxancel.netlify.app` |

   Set them in both places, because WordPress.com stops answering for the domain when the transfer completes:
   - **Spaceship** (the new registrar): in the Transfer Manager, choose Spaceship's name servers and enter the records
     before the transfer completes.
   - **WordPress.com**: in the domain's DNS records, replace the existing `@` A records and `www` CNAME.

   If Netlify shows different values, use Netlify's. When the site loads over https at margauxancel.com, it is done.
6. **Keep a backup.** Export the WordPress content and media before closing anything.

## Editing with Claude Code or Codex in the cloud

1. Connect the GitHub repository in Claude Code on the web or in Codex.
2. If it asks for a setup command, use `npm ci`. Node 24 is required. No secrets or environment variables are needed.
3. Ask in plain words: "Add this job to my resume", "Add these photos to the Italy page".
4. It opens a pull request. Open the Netlify preview link, look at the page, then merge to publish.

## Trying out design changes

Work on the `design` branch. Each push updates https://design--margauxancel.netlify.app, which costs no credits.
Merge `design` into `main` when it is ready; that is the step that publishes and uses 15 credits.

This needs branch deploys turned on once, in Netlify: *Project configuration → Developer settings → Continuous
deployment → Branches and deploy contexts → Configure*, then add the branch `design`.

## Free plan limits

Netlify Free includes 300 credits a month. A production publish uses 15 and each GB of traffic 20; previews and
branch deploys are free.
That is roughly ten publishes plus 7 GB of traffic. If credits run out, the site pauses until the next month, so group
small edits into one merge.

If that becomes a problem, the build output in `dist/` can move to Cloudflare as it is. Only the redirects, headers and
the two contact forms would need replacing.
