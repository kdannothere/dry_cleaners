import * as fs from "fs";
import * as path from "path";

/**
 * Creates or updates the sitemap.xml file in the /public directory.
 * This function can be used as part of a build process.
 * It generates language-specific URLs for the homepage based on the provided websiteUrl.
 *
 * @param websiteUrl The full base URL for the website (e.g., "https://www.example.com").
 */
export function createOrUpdateSitemap(websiteUrl: string): void {
  // A hardcoded list of supported languages.
  // 'en' is treated as the default language.
  const languages = ["en", "es", "ru", "ua"];

  // Clean the base URL to ensure there's no trailing slash.
  const baseUrl = websiteUrl.endsWith("/") ? websiteUrl.slice(0, -1) : websiteUrl;

  // Generate a <url> block for each language.
  const urlDeclarations = languages
    .map((lang) => {
      // The default language ('en') is at the root URL, others are in subdirectories.
      const locUrl = lang === "en" ? `${baseUrl}/` : `${baseUrl}/${lang}/`;

      // Create alternate links for every other language version.
      const alternateLinks = languages.map((altLang) => {
        const href = altLang === "en" ? `${baseUrl}/` : `${baseUrl}/${altLang}/`;
        return `    <xhtml:link rel="alternate" hreflang="${altLang}" href="${href}" />`;
      });

      // Add the 'x-default' link pointing to the default language URL.
      alternateLinks.push(
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${baseUrl}/" />`,
      );

      // Assemble the <url> block.
      return `  <url>
    <loc>${locUrl}</loc>
${alternateLinks.join("\n")}
  </url>`;
    })
    .join("\n");

  // Assemble the final sitemap XML content.
  const sitemapContent = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urlDeclarations}
</urlset>
`;

  // Determine the output path for sitemap.xml inside the 'public' directory.
  const sitemapPath = path.resolve(process.cwd(), "public", "sitemap.xml");
  const publicDir = path.dirname(sitemapPath);

  try {
    // Ensure the 'public' directory exists.
    if (!fs.existsSync(publicDir)) {
      fs.mkdirSync(publicDir, { recursive: true });
    }
    // Write the sitemap file.
    fs.writeFileSync(sitemapPath, sitemapContent.trim());
  } catch (error) {
    console.error("Failed to generate sitemap:", error);
    // Exit with an error code to fail any script that called this function.
    process.exit(1);
  }
}
