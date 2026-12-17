import tailwind from "@astrojs/tailwind";
import { defineConfig } from "astro/config";

// https://astro.build/config
// Static output on Netlify: see docs/adr/0001-netlify-static-output.md
export default defineConfig({
  site: "https://joaopaulo.me",
  integrations: [tailwind()],
  vite: {
    ssr: {
      external: ["svgo"],
    },
  },
});
