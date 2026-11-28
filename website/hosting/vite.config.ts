import { defineConfig } from "vite";
import { cloudflare } from "@cloudflare/vite-plugin";
import { writeFileSync } from "node:fs";

/* The page is ../site, untouched: vite copies it as-is (publicDir) and nothing is bundled. Videos are left out of
   the upload (.assetsignore): they are over the asset size limit and are served from R2 instead. */
export default defineConfig({
  publicDir: "../site",
  build: { copyPublicDir: true },
  plugins: [
    cloudflare(),
    {
      name: "jatin-assetsignore",
      apply: "build",
      writeBundle(o) {
        if (o.dir && /(client|assets)$/.test(o.dir)) writeFileSync(o.dir + "/.assetsignore", "*.mp4\n.DS_Store\n");
      },
    },
  ],
});
