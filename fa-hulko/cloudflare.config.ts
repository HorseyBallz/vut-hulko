// fa.hulko.xyz: an assets-only Worker serving site/ (made by build.sh); cf deploy site
import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "fa-hulko",
    compatibilityDate: "2026-11-10",
    domains: ["fa.hulko.xyz"],
  },
});
