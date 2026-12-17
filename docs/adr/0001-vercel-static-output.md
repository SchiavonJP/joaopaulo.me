# Deploy on Vercel as a static site

The site deploys only to Vercel, through the GitHub Actions workflows (a preview for each branch, production from `main`). It has no server-side features: no API routes, no request or cookie access, and two pages (`index.astro`, `resume.md`). So Astro builds it as static output with no adapter. We removed the old `@astrojs/netlify` adapter, `output: 'server'` and `netlify.toml`.

## Considered Options

- **`@astrojs/vercel` with `output: 'server'`:** it keeps server-side rendering available, but nothing uses it, and it adds a serverless function to every request.
- **Keeping the Netlify adapter:** it was left over from an earlier Netlify deploy. `vercel build` was building Netlify output, which works only by accident.

## Consequences

If a page ever needs server-side rendering (a form or an API route), add `@astrojs/vercel` and opt in that page alone with `export const prerender = false`. Don't switch the whole site back to server output.
