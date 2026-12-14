import newsJson from "./news.json";

// A link to where a story was first published, e.g. { label: "TopGear Philippines", href: "https://..." }
export interface NewsSource {
    label: string;
    href: string;
}

// One post as it is written in news.json
export interface RawNewsPost {
    title: string;
    href: string; // e.g. "/news-and-events/game-set-celebrate"
    publishedDate: string; // "YYYY-MM-DD"
    createdAt: string; // "YYYY-MM-DD"
    categories: string[];
    excerpt: string;
    /**
     * The full article. Paragraphs are separated by a blank line ("\n\n").
     *   "## Some title" -> a small heading
     *   "---"           -> a divider line
     *   anything else   -> a paragraph
     */
    description: string;
    images: string; // folder name inside src/assets/news/images/ — every photo in it goes in the gallery
    thumbnail: string; // file name inside that folder (leave "" to use the first photo)
    /** Where the story was first published, shown at the end of the post */
    sources?: NewsSource[];
}

// One post as the pages use it
export interface NewsPost extends RawNewsPost {
    thumbnailUrl: string; // full URL for <img src>, "" when the folder has no photos
    galleryUrls: string[]; // every photo in the folder, thumbnail first
}

// Every photo inside src/assets/news/images/<folder>/, found automatically at build time.
// Key: "../news/images/bmwretailnext/LAUS3615.jpg" -> value: the URL to use in <img src>
const newsImages = import.meta.glob<string>(
    "../news/images/*/*.{jpg,jpeg,png,webp,gif,JPG,JPEG,PNG,WEBP,GIF}",
    { eager: true, import: "default" },
);

// All posts, newest first, so the order in news.json doesn't matter
export const newsPosts: NewsPost[] = [...(newsJson as RawNewsPost[])]
    .sort((a, b) => b.publishedDate.localeCompare(a.publishedDate))
    .map((post) => {
        const folderPath = `../news/images/${post.images}/`;

        // The photos in this post's folder, sorted by file name (1, 2, 10 — not 1, 10, 2)
        const photos = Object.keys(newsImages)
            .filter((path) => path.startsWith(folderPath))
            .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

        // The thumbnail goes first, then the rest
        const thumbnailPath =
            photos.find((path) => path === folderPath + post.thumbnail) ??
            photos[0];
        const ordered = thumbnailPath
            ? [
                  thumbnailPath,
                  ...photos.filter((path) => path !== thumbnailPath),
              ]
            : [];

        return {
            ...post,
            thumbnailUrl: thumbnailPath ? newsImages[thumbnailPath] : "",
            galleryUrls: ordered.map((path) => newsImages[path]),
        };
    });
