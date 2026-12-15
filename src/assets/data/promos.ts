import promosJson from "./promos.json";

// One promo as it is written in promos.json
export interface RawPromo {
    title: string; // e.g. "Mitsubishi Year-End Deals" (also used as the image's alt text)
    brand: string; // e.g. "Mitsubishi"
    image: string | string[]; // file name(s) inside src/assets/images/promos/: "a.jpg" or ["a.jpg", "b.jpg"]
    places: string[]; // the pages that show it, by href: ["/carworld-bataan", "/carworld-malolos"]
    startDate?: string; // "YYYY-MM-DD", hidden before this day ("" or left out = already showing)
    endDate?: string; // "YYYY-MM-DD", hidden after this day ("" or left out = never ends)
}

// One promo image as the pages use it (a promo with 2 images becomes 2 of these, same title)
export interface Promo extends RawPromo {
    imageUrl: string; // full URL for <img src>
}

// Every image inside src/assets/images/promos/, found automatically at build time.
// Key: "../images/promos/mitsubishi-year-end-deals.jpg" -> value: the URL to use in <img src>
const promoImages = import.meta.glob<string>(
    "../images/promos/*.{jpg,jpeg,png,webp,gif,JPG,JPEG,PNG,WEBP,GIF}",
    { eager: true, import: "default" },
);

// Every promo image, each one its own slide (a missing or misspelled file is skipped)
export const promos: Promo[] = (promosJson as RawPromo[])
    .flatMap((promo) =>
        [promo.image].flat().map((fileName) => ({
            ...promo,
            imageUrl: promoImages[`../images/promos/${fileName}`] ?? "",
        })),
    )
    .filter((promo) => promo.imageUrl);
