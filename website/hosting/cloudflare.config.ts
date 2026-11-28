import { defineConfig, bindings } from "cf/config";

/* 2026-11-28, security pass (his "yes, all five"): the site moved off GitHub Pages so the repo can go private and
   every response carries security headers. Static files are Workers assets (built from ../site by vite.config.ts);
   files over the 25 MiB asset limit (his edits) live in R2 and stream from here with byte ranges (Safari needs them). */
export default defineConfig({
  worker: {
    name: "jatin-site",
    entrypoint: "./src/index.ts",
    compatibilityDate: "2026-10-01",
    domains: ["justjatin.thotahub.in"],
    assets: { htmlHandling: "auto-trailing-slash", notFoundHandling: "404-page", runWorkerFirst: true },
    env: {
      ASSETS: bindings.assets(),
      MEDIA: bindings.r2({ name: "jatin-site-media" }),
    },
  },
});
