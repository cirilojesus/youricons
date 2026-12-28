import { mkdirSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { build } from "vite";
import { checkTranslations, LANGUAGES, SITE_URL } from "./vite.config.ts";

// La web publicada: inglés en /, español en /es/ y el panel de revisión, siempre en español, en /admin
checkTranslations();
const dist = new URL("dist/", import.meta.url);
rmSync(dist, { recursive: true, force: true });

const buildPage = (mode: string, input: string, isLast = false) => build({
    root: import.meta.dirname,
    mode,
    logLevel: "warn",
    build: {
        emptyOutDir: false,
        // Los archivos fijos se copian una sola vez: las fuentes pesan
        copyPublicDir: isLast,
        rolldownOptions: { input: fileURLToPath(new URL(input, import.meta.url)) },
    },
});
await buildPage("es", "index.html");
mkdirSync(new URL("es/", dist));
renameSync(new URL("index.html", dist), new URL("es/index.html", dist));
await buildPage("es", "admin.html");
await buildPage("en", "index.html", true);

const languages = Object.entries(LANGUAGES);
const alternates = [...languages.map(([lang, { path }]) => [lang, path]), ["x-default", ""]]
    .map(([lang, path]) => `    <xhtml:link rel="alternate" hreflang="${lang}" href="${SITE_URL}${path}" />`).join("\n");
writeFileSync(new URL("sitemap.xml", dist), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${languages.map(([, { path }]) => `  <url>
    <loc>${SITE_URL}${path}</loc>
    <lastmod>${new Date().toISOString().slice(0, 10)}</lastmod>
${alternates}
  </url>`).join("\n")}
</urlset>
`);
writeFileSync(new URL("robots.txt", dist), `User-agent: *\nAllow: /\nDisallow: /admin\n\nSitemap: ${SITE_URL}sitemap.xml\n`);
console.log("Web lista en site/dist");
