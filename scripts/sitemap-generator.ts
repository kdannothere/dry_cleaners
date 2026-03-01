import * as fs from "fs";
import * as path from "path";

export function createOrUpdateSitemap(websiteUrl: string): void {
  // 'ua' is the primary language for the root URL
  const languages = ["ua", "en", "es", "ru"];
  const defaultLang = "ua";

  const baseUrl = websiteUrl.endsWith("/") ? websiteUrl.slice(0, -1) : websiteUrl;

  const urlDeclarations = languages
    .map((currentLang) => {
      // 1. Determine the URL for this specific block
      const locUrl = currentLang === defaultLang ? `${baseUrl}/` : `${baseUrl}/${currentLang}/`;

      // 2. RE-ORDER: Ensure the current language (self-reference) is the FIRST link in the list
      const otherLangs = languages.filter((l) => l !== currentLang);
      const orderedLangs = [currentLang, ...otherLangs];

      // 3. Generate the alternate links in the new order
      const alternateLinks = orderedLangs.map((altLang) => {
        const href = altLang === defaultLang ? `${baseUrl}/` : `${baseUrl}/${altLang}/`;
        
        // SEO FIX: 'ua' directory must use 'uk' hreflang code for Google
        const hreflangCode = altLang === "ua" ? "uk" : altLang;
        
        return `    <xhtml:link rel="alternate" hreflang="${hreflangCode}" href="${href}" />`;
      });

      // 4. Add x-default fallback at the end
      alternateLinks.push(
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${baseUrl}/" />`
      );

      return `  <url>\n    <loc>${locUrl}</loc>\n${alternateLinks.join("\n")}\n  </url>`;
    })
    .join("\n");

  const sitemapContent = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urlDeclarations}
</urlset>`.trim();

  const sitemapPath = path.resolve(process.cwd(), "public", "sitemap.xml");

  try {
    const publicDir = path.dirname(sitemapPath);
    if (!fs.existsSync(publicDir)) {
      fs.mkdirSync(publicDir, { recursive: true });
    }

    let existingContent = "";
    if (fs.existsSync(sitemapPath)) {
      existingContent = fs.readFileSync(sitemapPath, "utf-8").trim();
    }

    // Only write if something actually changed to avoid triggering build-watchers
    if (existingContent !== sitemapContent) {
      fs.writeFileSync(sitemapPath, sitemapContent);
      console.log("✅ Sitemap generated with optimized self-referencing order.");
    } else {
      console.log("ℹ️ Sitemap is already optimized. No changes needed.");
    }
  } catch (error) {
    console.error("❌ Failed to generate sitemap:", error);
    process.exit(1);
  }
}