import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { readFileSync } from "node:fs";
import { defineConfig, type Plugin } from "vite";

// Keep this the same as BASE_URL in src/components/SEO.tsx and the Sitemap line in public/robots.txt
const BASE_URL = "https://lausgroup.com.ph";

interface JsonItem {
    href?: string;
    category?: string;
    publishedDate?: string;
    dealerships?: { href?: string }[];
}

const readJson = (file: string): JsonItem[] =>
    JSON.parse(
        readFileSync(
            new URL(`./src/assets/data/${file}`, import.meta.url),
            "utf-8",
        ),
    );

// Builds sitemap.xml from the same JSON files the routes in App.tsx use,
// so a new brand, branch or news post is added to the sitemap automatically.
function sitemap(): Plugin {
    const build = () => {
        const today = new Date().toISOString().slice(0, 10);
        const pages = new Map<string, { lastmod: string; priority: string }>();
        const add = (
            href: string | undefined,
            priority: string,
            lastmod = today,
        ) => {
            // Only pages on this site, not links to other websites
            if (href && href.startsWith("/") && !pages.has(href)) {
                pages.set(href, { lastmod, priority });
            }
        };

        // Main pages (keep in step with App.tsx)
        add("/", "1.0");
        [
            "/automotive",
            "/motorbikes",
            "/affiliates",
            "/news-and-events",
        ].forEach((p) => add(p, "0.9"));
        [
            "/about-us",
            "/about-us/company-profile",
            "/about-us/mission-vision",
            "/about-us/about-the-founder",
            "/contact-us",
            "/lgcece-roadside-assistance",
        ].forEach((p) => add(p, "0.7"));
        add("/privacy-policy", "0.3");

        // Car, truck and bus brands, and their branches
        [
            ...readJson("automativebrands.json"),
            ...readJson("trucksbus.json"),
        ].forEach((brand) => {
            add(brand.href, "0.8");
            brand.dealerships?.forEach((branch) => add(branch.href, "0.8"));
        });
        readJson("motorbikes.json").forEach((item) => add(item.href, "0.8"));
        readJson("foodgroups.json").forEach((item) => add(item.href, "0.6"));

        // Affiliates: only the categories that have pages (same list as AffiliatePage.tsx)
        const CATEGORIES_WITH_PAGES = [
            "Auto Industry",
            "Hotel",
            "Real Estate",
            "Media",
        ];
        [...readJson("affiliates.json"), ...readJson("mediagroups.json")]
            .filter((item) =>
                CATEGORIES_WITH_PAGES.includes(item.category ?? ""),
            )
            .forEach((item) => add(item.href, "0.6"));

        readJson("news.json").forEach((post) =>
            add(post.href, "0.6", post.publishedDate || today),
        );

        const urls = [...pages]
            .map(
                ([href, { lastmod, priority }]) =>
                    `  <url>\n    <loc>${BASE_URL}${href === "/" ? "/" : href}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <priority>${priority}</priority>\n  </url>`,
            )
            .join("\n");
        return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
    };

    return {
        name: "sitemap",
        // npm run dev: serve it at /sitemap.xml
        configureServer(server) {
            server.middlewares.use("/sitemap.xml", (_req, res) => {
                res.setHeader("Content-Type", "application/xml");
                res.end(build());
            });
        },
        // npm run build: write it to dist/sitemap.xml
        generateBundle() {
            this.emitFile({
                type: "asset",
                fileName: "sitemap.xml",
                source: build(),
            });
        },
    };
}

// https://vite.dev/config/
export default defineConfig({
    plugins: [react(), tailwindcss(), sitemap()],
    // Server - removed when done
    server: {
        host: true,
    },
});
