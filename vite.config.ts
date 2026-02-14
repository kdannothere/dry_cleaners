import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { createOrUpdateSitemap } from "./scripts/sitemap-generator";

function sitemapPlugin(websiteUrl: string): Plugin {
  return {
    name: "sitemap-generator",
    buildStart: () => {
      createOrUpdateSitemap(websiteUrl);
    },
  };
}

export default defineConfig(({ mode }) => {
  // The third argument '' loads all variables, not just those prefixed with VITE_
  const env = loadEnv(mode, process.cwd(), "");
  const websiteUrl = env.VITE_WEBSITE_URL || "https://domain-not-found.com";

  return {
    plugins: [react(), tailwindcss(), sitemapPlugin(websiteUrl)],
  };
});
