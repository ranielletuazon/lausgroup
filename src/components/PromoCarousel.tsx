import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { ImageLightbox } from "./ImageViewer";
import { promos, type Promo } from "../assets/data/promos";

interface PromoCarouselProps {
    /** The page's href, e.g. "/carworld-bataan". Shows the promos whose "places" include it. */
    place: string;
}

/**
 * A small card with the promos for one page, shown as a turning 3D cube.
 * Turns by itself every few seconds (pauses on hover), arrows/dots/swipe to move,
 * click the promo to open it full size. Shows nothing when the page has no promos.
 */
export default function PromoCarousel({ place }: PromoCarouselProps) {
    // Today as "YYYY-MM-DD", to hide promos that haven't started or have ended
    const today = new Date().toLocaleDateString("en-CA");

    // The promos for this page that are running today
    const PROMOS = promos.filter(
        (promo) =>
            promo.places.includes(place) &&
            (!promo.startDate || promo.startDate <= today) &&
            (!promo.endDate || promo.endDate >= today),
    );

    // How far the cube has turned: +1 = one turn forward, -1 = one turn back (never resets)
    const [step, setStep] = useState(0);
    const [paused, setPaused] = useState(false);
    const [openPromo, setOpenPromo] = useState<Promo | null>(null);
    const [width, setWidth] = useState(0); // the cube's width in px, needed for the 3D depth

    const cubeRef = useRef<HTMLDivElement>(null);
    const swipe = useRef({ x: 0, moved: false });

    const count = PROMOS.length;
    const index = ((step % count) + count) % count; // the promo in front
    const frontFace = ((step % 4) + 4) % 4; // the cube face in front (a cube has 4 sides)

    // Keep track of the cube's width (it changes with the screen size)
    useEffect(() => {
        const cube = cubeRef.current;
        if (!cube) return;
        const observer = new ResizeObserver(() => setWidth(cube.clientWidth));
        observer.observe(cube);
        return () => observer.disconnect();
    }, [count]);

    // Turn by itself every 4 seconds (not when paused, opened, or the visitor prefers less motion)
    useEffect(() => {
        if (count < 2 || paused || openPromo) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
            return;
        const timer = window.setInterval(() => setStep((s) => s + 1), 4000);
        return () => window.clearInterval(timer);
    }, [count, paused, openPromo]);

    if (count === 0) return null;

    // "2026-12-31" -> "Dec 31, 2026"
    const formatDate = (date: string) =>
        new Date(date).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
            timeZone: "UTC",
        });

    const current = PROMOS[index];

    return (
        <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
            className="overflow-hidden rounded-md bg-white shadow-sm ring-1 ring-neutral-200"
        >
            {/* Title bar (same look as the contact card) */}
            <p className="flex items-center gap-2 bg-neutral-900 px-6 py-4 text-sm font-bold uppercase tracking-wide text-white">
                Latest Offers
            </p>

            <div className="p-4">
                {/* The cube. Swipe left/right on phones. */}
                <div
                    ref={cubeRef}
                    onPointerDown={(e) =>
                        (swipe.current = { x: e.clientX, moved: false })
                    }
                    onPointerUp={(e) => {
                        const distance = e.clientX - swipe.current.x;
                        if (count > 1 && Math.abs(distance) > 40) {
                            swipe.current.moved = true;
                            setStep((s) => s + (distance < 0 ? 1 : -1));
                        }
                    }}
                    className="relative aspect-square touch-pan-y select-none [perspective:1200px]"
                >
                    <div
                        style={{
                            transform: `translateZ(${-width / 2}px) rotateY(${-90 * step}deg)`,
                        }}
                        className="absolute inset-0 transition-transform duration-700 ease-in-out [transform-style:preserve-3d] motion-reduce:transition-none"
                    >
                        {/* 4 faces. The front one shows the current promo, the side ones the next/previous. */}
                        {[0, 1, 2, 3].map((face) => {
                            const offset = (face - frontFace + 4) % 4; // 0 = front, 1 = right, 2 = back, 3 = left
                            const promo =
                                PROMOS[
                                    (index +
                                        (offset === 3 ? -1 : offset) +
                                        count * 4) %
                                        count
                                ];
                            return (
                                <div
                                    key={face}
                                    aria-hidden={offset !== 0}
                                    style={{
                                        transform: `rotateY(${90 * face}deg) translateZ(${width / 2}px)`,
                                    }}
                                    className="absolute inset-0 overflow-hidden rounded-sm bg-neutral-100 [backface-visibility:hidden]"
                                >
                                    <img
                                        src={promo.imageUrl}
                                        alt=""
                                        draggable={false}
                                        className="h-full w-full object-contain"
                                    />
                                </div>
                            );
                        })}
                    </div>

                    {/* Click the promo in front to open it full size */}
                    <button
                        type="button"
                        onClick={() => {
                            if (swipe.current.moved) return; // it was a swipe, not a click
                            setOpenPromo(current);
                        }}
                        aria-label={`View promo full size: ${current.title}`}
                        className="group absolute inset-0 z-10 cursor-zoom-in rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
                    >
                        <span className="absolute right-2 top-2 inline-flex items-center gap-1.5 rounded-full bg-neutral-950/80 px-2.5 py-1 text-xs font-semibold text-white opacity-90 shadow transition group-hover:bg-red-600 group-hover:opacity-100">
                            <Maximize2 className="h-3 w-3" aria-hidden="true" />
                            View
                        </span>
                    </button>
                </div>

                {/* The promo's name, brand and end date (read out when it changes) */}
                <div aria-live="polite" className="mt-4 min-h-[3.5rem]">
                    <p className="text-xs font-bold uppercase tracking-wide text-red-600">
                        {current.brand}
                    </p>
                    <p className="mt-0.5 line-clamp-2 font-semibold leading-snug text-neutral-900">
                        {current.title}
                    </p>
                    {current.endDate && (
                        <p className="mt-1 text-xs text-neutral-500">
                            Valid until {formatDate(current.endDate)}
                        </p>
                    )}
                </div>

                {/* Arrows and dots, only when there's more than one promo */}
                {count > 1 && (
                    <div className="mt-4 flex items-center justify-between gap-3">
                        <button
                            type="button"
                            onClick={() => setStep((s) => s - 1)}
                            aria-label="Previous promo"
                            className="grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-full ring-1 ring-neutral-200 transition-colors hover:bg-red-600 hover:text-white hover:ring-red-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
                        >
                            <ChevronLeft
                                className="h-4 w-4"
                                aria-hidden="true"
                            />
                        </button>

                        <ul className="flex flex-wrap justify-center gap-1.5">
                            {PROMOS.map((promo, promoIndex) => (
                                <li key={promo.title + promoIndex}>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setStep(step + (promoIndex - index))
                                        }
                                        aria-label={`Show promo ${promoIndex + 1}: ${promo.title}`}
                                        aria-current={promoIndex === index}
                                        className={`block h-2 cursor-pointer rounded-full transition-all ${
                                            promoIndex === index
                                                ? "w-6 bg-red-600"
                                                : "w-2 bg-neutral-300 hover:bg-neutral-400"
                                        }`}
                                    />
                                </li>
                            ))}
                        </ul>

                        <button
                            type="button"
                            onClick={() => setStep((s) => s + 1)}
                            aria-label="Next promo"
                            className="grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-full ring-1 ring-neutral-200 transition-colors hover:bg-red-600 hover:text-white hover:ring-red-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
                        >
                            <ChevronRight
                                className="h-4 w-4"
                                aria-hidden="true"
                            />
                        </button>
                    </div>
                )}
            </div>

            {/* Full-size viewer */}
            {openPromo && (
                <ImageLightbox
                    src={openPromo.imageUrl}
                    alt={openPromo.title}
                    onClose={() => setOpenPromo(null)}
                />
            )}
        </div>
    );
}
