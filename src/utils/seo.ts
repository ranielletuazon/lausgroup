// Shared SEO settings and helpers, used by src/components/SEO.tsx and the pages

// The live domain. Also set in vite.config.ts and public/robots.txt: keep them the same.
export const BASE_URL = "https://lausgroup.com.ph";
export const DEFAULT_IMAGE = `${BASE_URL}/lausgroup-logo.png`;
export const SITE_NAME = "LausGroup";
export const DEFAULT_DESCRIPTION =
    "LausGroup of Companies is the largest multi-brand automotive dealership network in the Philippines, with businesses in motorbikes, food, real estate, hotels and media. A passion for cars and customer care.";

// "/assets/x.jpg" -> "https://lausgroup.com.ph/assets/x.jpg"; full URLs stay as they are
export const toAbsolute = (path: string) =>
    /^https?:\/\//.test(path)
        ? path
        : `${BASE_URL}${path.startsWith("/") ? "" : "/"}${path}`;

// Turns long text into a meta description of about 160 characters
export const toDescription = (text?: string, max = 160) => {
    const clean = (text ?? "")
        .replace(/^##\s*/gm, "")
        .replace(/^-\s*/gm, "")
        .replace(/---/g, "")
        .replace(/\s+/g, " ")
        .trim();
    if (clean.length <= max) return clean;
    const cut = clean.slice(0, max - 1);
    return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,.;:]$/, "")}…`;
};
