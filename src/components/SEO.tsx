import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import {
    BASE_URL,
    DEFAULT_DESCRIPTION,
    DEFAULT_IMAGE,
    SITE_NAME,
    toAbsolute,
} from "../utils/seo";

interface SEOProps {
    title?: string;
    description?: string;
    /** Full URL, or a site path like "/assets/banner.jpg" (made absolute automatically) */
    image?: string;
    url?: string;
    type?: string;
    /** true = ask search engines not to index this page (e.g. the 404 page) */
    noindex?: boolean;
}

export default function SEO({
    title = SITE_NAME,
    description = DEFAULT_DESCRIPTION,
    image = DEFAULT_IMAGE,
    url,
    type = "website",
    noindex = false,
}: SEOProps) {
    const fullTitle = title.includes(SITE_NAME)
        ? title
        : `${title} | ${SITE_NAME}`;

    const location = useLocation();
    // Canonical without a trailing slash (except the home page)
    const path =
        location.pathname !== "/"
            ? location.pathname.replace(/\/+$/, "")
            : location.pathname;
    const resolvedUrl = url ?? `${BASE_URL}${path === "/" ? "" : path}`;
    const resolvedImage = toAbsolute(image || DEFAULT_IMAGE);
    const resolvedDescription = description || DEFAULT_DESCRIPTION;

    return (
        <Helmet>
            {/* Primary */}
            <title>{fullTitle}</title>
            <meta name="description" content={resolvedDescription} />
            <link rel="canonical" href={resolvedUrl} />
            <meta
                name="robots"
                content={noindex ? "noindex, follow" : "index, follow"}
            />

            {/* Open Graph - Facebook, Messenger previews */}
            <meta property="og:title" content={fullTitle} />
            <meta property="og:description" content={resolvedDescription} />
            <meta property="og:image" content={resolvedImage} />
            <meta property="og:url" content={resolvedUrl} />
            <meta property="og:type" content={type} />
            {/* og:site_name is in index.html, so Google sees it without running JavaScript */}
            <meta property="og:locale" content="en_PH" />

            {/* Twitter / X previews */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={fullTitle} />
            <meta name="twitter:description" content={resolvedDescription} />
            <meta name="twitter:image" content={resolvedImage} />

            {/* Geo tags - helpful for local SEO */}
            <meta name="geo.region" content="PH-PAM" />
            <meta name="geo.placename" content="San Fernando, Pampanga" />
        </Helmet>
    );
}
