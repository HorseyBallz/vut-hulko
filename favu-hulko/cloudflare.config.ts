// favu.hulko.xyz: an assets-only Worker serving site/ (made by build.sh); cf deploy site
import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "favu-hulko",
    compatibilityDate: "2026-11-10",
    // workers.dev and preview URLs stay off: the site is only on its hulko.xyz domain
    workersDev: false,
    previewUrls: false,
    domains: ["favu.hulko.xyz"],
  },
});
