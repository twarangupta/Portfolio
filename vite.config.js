import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import Sitemap from "vite-plugin-sitemap";
import { routes, notFoundMeta, renderHead, SITE_URL } from "./src/data/seo.js";

const SEO_BLOCK = /<!-- seo:start -->[\s\S]*?<!-- seo:end -->/;
const withMeta = (html, meta) => html.replace(SEO_BLOCK, `<!-- seo:start -->\n    ${renderHead(meta)}\n    <!-- seo:end -->`);

// Emits a static HTML file per route so crawlers that skip JS (LinkedIn, WhatsApp, X)
// get page-specific meta, and so Vercel serves deep links instead of 404ing.
function seoPages() {
  return {
    name: "seo-pages",
    enforce: "post",
    transformIndexHtml: (html) => withMeta(html, routes[0]),
    generateBundle(_, bundle) {
      const html = bundle["index.html"].source;
      for (const meta of routes.slice(1)) {
        this.emitFile({ type: "asset", fileName: `${meta.path.slice(1)}/index.html`, source: withMeta(html, meta) });
      }
      this.emitFile({ type: "asset", fileName: "404.html", source: withMeta(html, notFoundMeta) });
    },
  };
}

export default defineConfig({
  plugins: [
    react(),
    seoPages(),
    Sitemap({
      hostname: SITE_URL,
      exclude: ["/404"],
    }),
  ],
});
