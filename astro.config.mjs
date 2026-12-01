import { defineConfig } from "astro/config";

// BASE_PATH is set by the GitHub workflow: "/repository-name" on github.io, empty with a custom domain.
const base = (process.env.BASE_PATH || "").replace(/\/$/, "");

// Old Wix addresses that changed: they keep working and lead to the new page.
const moved = {
  "/copia-di-dalla-creta-1": "/flysch",
  "/copia-di-flysch": "/grit",
  "/copia-di-frantumi": "/cyanotype",
  "/quisquilia": "/quisquilia-ii",
  "/øyeblikk": "/oyeblikk",
  "/about": "/biography",
};

export default defineConfig({
  site: process.env.SITE_URL || undefined,
  base: base || "/",
  trailingSlash: "ignore",
  redirects: Object.fromEntries(Object.entries(moved).map(([from, to]) => [from, base + to])),
});
