import tailwind from "@astrojs/tailwind";
import { defineConfig } from "astro/config";

// https://astro.build/config
// Static output on Vercel: see docs/adr/0001-vercel-static-output.md
export default defineConfig({
  site: "https://joaopaulo.me",
  integrations: [tailwind()],
  vite: {
    ssr: {
      external: ["svgo"],
    },
  },
});
