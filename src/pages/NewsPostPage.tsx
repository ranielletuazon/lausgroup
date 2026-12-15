import { useLocation } from "react-router-dom";
import {
    ArrowLeft,
    ArrowRight,
    CalendarDays,
    ExternalLink,
} from "lucide-react";
import Header from "../components/Header";
import SEO from "../components/SEO";
import { toDescription } from "../utils/seo";
import Footer from "../components/Footer";
import ImageGallery from "../components/ImageGallery";
import NotFound from "./NotFound";
import { newsPosts } from "../assets/data/news";

export default function NewsPostPage() {
    // The path in the address bar: /news-and-events/game-set-celebrate
    const { pathname } = useLocation();

    // The post whose href matches this page (posts are sorted newest first)
    const index = newsPosts.findIndex((item) => item.href === pathname);
    const post = newsPosts[index];

    // Unknown path: show the 404 page
    if (!post) return <NotFound />;

    // The neighbours, for the "Newer / Older post" links at the bottom
    const newerPost = newsPosts[index - 1];
    const olderPost = newsPosts[index + 1];

    // The 5 newest other posts, for the sidebar
    const RECENT_POSTS = newsPosts
        .filter((item) => item.href !== post.href)
        .slice(0, 5);

    // The gallery photos
    const PHOTOS = post.galleryUrls.map((src, photoIndex) => ({
        src,
        alt: `${post.title}, photo ${photoIndex + 1}`,
    }));

    // The article, split into blocks at each blank line
    const BLOCKS = post.description
        .split("\n\n")
        .map((block) => block.trim())
        .filter((block) => block);

    // "2025-03-06" -> "March 6, 2025" (UTC keeps the same day for every visitor)
    const formatDate = (date: string) =>
        new Date(date).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
            timeZone: "UTC",
        });

    return (
        <>
            <SEO
                title={post.title}
                description={toDescription(post.excerpt || post.description)}
                image={post.thumbnailUrl || undefined}
                type="article"
            />
            <Header />
            <main className="w-full max-w-full bg-neutral-100 text-neutral-900">
                {/* ===== Page header: title, date and categories ===== */}
                <section className="relative overflow-hidden border-b-4 border-red-600 bg-neutral-950 bg-[linear-gradient(115deg,transparent_62%,rgba(220,38,38,0.2)_62%,rgba(220,38,38,0.2)_70%,transparent_70%)] text-white">
                    <div className="container mx-auto px-4 pb-12 pt-10 md:pb-16 md:pt-14">
                        <nav aria-label="Breadcrumb">
                            <ol className="flex flex-wrap items-center gap-2 text-sm text-neutral-400">
                                <li>
                                    <a
                                        href="/"
                                        className="transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500"
                                    >
                                        Home
                                    </a>
                                </li>
                                <li aria-hidden="true">/</li>
                                <li>
                                    <a
                                        href="/news-and-events"
                                        className="transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500"
                                    >
                                        News and events
                                    </a>
                                </li>
                            </ol>
                        </nav>

                        <h1 className="mt-8 max-w-4xl text-3xl font-bold leading-tight md:text-5xl">
                            {post.title}
                        </h1>

                        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">
                            <time
                                dateTime={post.publishedDate}
                                className="flex items-center gap-2 text-neutral-300"
                            >
                                <CalendarDays
                                    className="h-4 w-4 text-red-500"
                                    aria-hidden="true"
                                />
                                {formatDate(post.publishedDate)}
                            </time>
                            <ul className="flex flex-wrap gap-2">
                                {post.categories.map((category) => (
                                    <li
                                        key={category}
                                        className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-neutral-200"
                                    >
                                        {category}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </section>

                <div className="container mx-auto grid gap-10 px-4 py-10 md:py-14 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-12">
                    {/* ===== The post (min-w-0 lets it shrink on small screens, so the gallery thumbnails scroll inside it) ===== */}
                    <article className="min-w-0 rounded-md bg-white p-4 shadow-sm ring-1 ring-neutral-200 md:p-8">
                        {/* Photos (a gallery when there's more than one) */}
                        <ImageGallery images={PHOTOS} />

                        {/* The article text */}
                        <div className="mt-8 space-y-5 text-lg leading-relaxed text-neutral-700">
                            {BLOCKS.map((block, blockIndex) =>
                                block === "---" ? (
                                    // Divider line
                                    <hr
                                        key={blockIndex}
                                        className="!my-10 border-neutral-200"
                                    />
                                ) : block.startsWith("## ") ? (
                                    // Small heading
                                    <h2
                                        key={blockIndex}
                                        className="pt-2 text-2xl font-bold text-neutral-900"
                                    >
                                        {block.slice(3)}
                                    </h2>
                                ) : (
                                    // Paragraph (single line breaks inside it are kept)
                                    <p
                                        key={blockIndex}
                                        className="whitespace-pre-line w-full"
                                    >
                                        {block}
                                    </p>
                                ),
                            )}
                        </div>

                        {/* Where the story was first published */}
                        {post.sources && post.sources.length > 0 && (
                            <div className="mt-10 border-t border-neutral-200 pt-6">
                                <h2 className="text-sm font-bold uppercase tracking-wide text-neutral-500">
                                    Sources
                                </h2>
                                <ul className="mt-2 space-y-1">
                                    {post.sources.map((source) => (
                                        <li key={source.href}>
                                            <a
                                                href={source.href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-1.5 font-semibold text-red-600 underline underline-offset-4 hover:text-red-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
                                            >
                                                {source.label}
                                                <ExternalLink
                                                    className="h-4 w-4"
                                                    aria-hidden="true"
                                                />
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {/* Newer / older post */}
                        <nav
                            aria-label="More posts"
                            className="mt-10 grid gap-3 border-t border-neutral-200 pt-6 sm:grid-cols-2"
                        >
                            {olderPost ? (
                                <a
                                    href={olderPost.href}
                                    className="group rounded-md p-4 ring-1 ring-neutral-200 transition-colors hover:ring-red-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
                                >
                                    <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-neutral-500">
                                        <ArrowLeft
                                            className="h-4 w-4"
                                            aria-hidden="true"
                                        />
                                        Older post
                                    </span>
                                    <span className="mt-1 line-clamp-2 block font-semibold text-neutral-800 group-hover:text-red-600">
                                        {olderPost.title}
                                    </span>
                                </a>
                            ) : (
                                <span />
                            )}
                            {newerPost && (
                                <a
                                    href={newerPost.href}
                                    className="group rounded-md p-4 text-right ring-1 ring-neutral-200 transition-colors hover:ring-red-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
                                >
                                    <span className="flex items-center justify-end gap-1.5 text-xs font-bold uppercase tracking-wide text-neutral-500">
                                        Newer post
                                        <ArrowRight
                                            className="h-4 w-4"
                                            aria-hidden="true"
                                        />
                                    </span>
                                    <span className="mt-1 line-clamp-2 block font-semibold text-neutral-800 group-hover:text-red-600">
                                        {newerPost.title}
                                    </span>
                                </a>
                            )}
                        </nav>
                    </article>

                    {/* ===== Sidebar (under the post on phones) ===== */}
                    <aside className="min-w-0 space-y-6 lg:sticky lg:top-20 lg:self-start">
                        {RECENT_POSTS.length > 0 && (
                            <div className="rounded-md bg-white p-6 shadow-sm ring-1 ring-neutral-200">
                                <h2 className="border-b-2 border-red-600 pb-3 text-xl font-bold uppercase">
                                    Recent posts
                                </h2>
                                <ul className="mt-2 divide-y divide-neutral-200">
                                    {RECENT_POSTS.map((item) => (
                                        <li key={item.href}>
                                            <a
                                                href={item.href}
                                                className="group flex gap-3 py-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
                                            >
                                                {item.thumbnailUrl && (
                                                    <img
                                                        src={item.thumbnailUrl}
                                                        alt=""
                                                        loading="lazy"
                                                        className="h-14 w-20 shrink-0 rounded-sm bg-neutral-200 object-cover"
                                                    />
                                                )}
                                                <span className="min-w-0">
                                                    <span className="line-clamp-2 text-sm font-semibold leading-snug text-neutral-800 transition-colors group-hover:text-red-600">
                                                        {item.title}
                                                    </span>
                                                    <time
                                                        dateTime={
                                                            item.publishedDate
                                                        }
                                                        className="mt-1 block text-xs text-neutral-500"
                                                    >
                                                        {formatDate(
                                                            item.publishedDate,
                                                        )}
                                                    </time>
                                                </span>
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        <a
                            href="/news-and-events"
                            className="inline-flex items-center gap-2 font-semibold text-neutral-600 transition-colors hover:text-red-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-600"
                        >
                            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                            All news and events
                        </a>
                    </aside>
                </div>
            </main>
            <Footer />
        </>
    );
}
