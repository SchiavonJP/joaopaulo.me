# Deploy on Netlify as a static site

The site deploys on Netlify through Netlify's GitHub app: every pull request gets a deploy preview, and `main` goes to production at joaopaulo.me, behind Cloudflare. It has no server-side features: no API routes, no request or cookie access, and two pages (`index.astro`, `resume.md`). So Astro builds it as static output with no adapter, and `netlify.toml` only sets the build command and the `dist` folder.

## Considered Options

- **Vercel:** the repo had GitHub Actions workflows for Vercel. They were disabled, and the live site was already on Netlify. Their last production deploy was in January 2024. Moving to Vercel would have meant fixing its build and moving DNS for no gain, so we deleted the workflows.
- **`@astrojs/netlify` with `output: 'server'`:** this was the old setup. It ran every page as a function even though nothing needed server-side rendering.

## Consequences

If a page ever needs server-side rendering (a form or an API route), add `@astrojs/netlify` and opt in that page alone with `export const prerender = false`. Don't switch the whole site back to server output.

Static builds optimize images at build time and need `sharp`. `package.json` allows its install script under `allowScripts`, because npm 12 blocks install scripts by default.
