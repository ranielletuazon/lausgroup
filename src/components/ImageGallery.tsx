import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface GalleryImage {
    src: string;
    alt: string;
}

interface ImageGalleryProps {
    images: GalleryImage[];
}

// How far a finger has to swipe (in pixels) to change the image
const SWIPE_DISTANCE = 50;

/**
 * 1 image   -> just the image.
 * 2+ images -> a gallery: arrows, "3 / 8" counter, thumbnails, swipe and keyboard arrows.
 *
 * The main image has a fixed shape (16:10). Each photo is shown whole, and a blurred
 * copy of it fills the empty sides, so tall and wide photos both look right.
 */
export default function ImageGallery({ images }: ImageGalleryProps) {
    const [current, setCurrent] = useState(0); // the image that is shown
    const touchStartX = useRef<number | null>(null);

    const count = images.length;
    if (count === 0) return null;

    const image = images[current] ?? images[0];

    // Go to an image, wrapping around at both ends
    const goTo = (index: number) => setCurrent((index + count) % count);

    return (
        <div>
            {/* ===== Main image ===== */}
            <div
                className="relative aspect-[16/10] touch-pan-y select-none overflow-hidden rounded-md bg-neutral-900"
                tabIndex={count > 1 ? 0 : undefined}
                aria-label={count > 1 ? "Photo gallery" : undefined}
                onKeyDown={(e) => {
                    if (e.key === "ArrowLeft") goTo(current - 1);
                    if (e.key === "ArrowRight") goTo(current + 1);
                }}
                onPointerDown={(e) => {
                    if (e.pointerType !== "mouse")
                        touchStartX.current = e.clientX;
                }}
                onPointerUp={(e) => {
                    if (touchStartX.current === null) return;
                    const distance = e.clientX - touchStartX.current;
                    touchStartX.current = null;
                    if (Math.abs(distance) > SWIPE_DISTANCE) {
                        goTo(current + (distance < 0 ? 1 : -1));
                    }
                }}
            >
                {/* Blurred copy that fills the empty sides */}
                <img
                    src={image.src}
                    alt=""
                    aria-hidden="true"
                    draggable={false}
                    className="absolute inset-0 h-full w-full scale-110 object-cover opacity-50 blur-2xl"
                />
                {/* The photo itself, shown whole */}
                <img
                    key={image.src}
                    src={image.src}
                    alt={image.alt}
                    draggable={false}
                    className="relative h-full w-full object-contain"
                />

                {count > 1 && (
                    <>
                        {/* Previous / next */}
                        <button
                            type="button"
                            onClick={() => goTo(current - 1)}
                            aria-label="Previous photo"
                            className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-black/50 text-white backdrop-blur-sm transition-colors hover:bg-red-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                        >
                            <ChevronLeft
                                className="h-5 w-5"
                                aria-hidden="true"
                            />
                        </button>
                        <button
                            type="button"
                            onClick={() => goTo(current + 1)}
                            aria-label="Next photo"
                            className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-black/50 text-white backdrop-blur-sm transition-colors hover:bg-red-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                        >
                            <ChevronRight
                                className="h-5 w-5"
                                aria-hidden="true"
                            />
                        </button>

                        {/* Counter */}
                        <p
                            aria-live="polite"
                            className="absolute bottom-3 right-3 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold tabular-nums text-white"
                        >
                            {current + 1} / {count}
                        </p>
                    </>
                )}
            </div>

            {/* ===== Thumbnails (scroll sideways when there are many) ===== */}
            {count > 1 && (
                <ul className="mt-3 flex gap-2 overflow-x-auto pb-1">
                    {images.map((item, index) => (
                        <li key={item.src} className="shrink-0">
                            <button
                                type="button"
                                onClick={() => setCurrent(index)}
                                aria-label={`Show photo ${index + 1}`}
                                aria-current={
                                    index === current ? "true" : undefined
                                }
                                className={`block h-16 w-24 cursor-pointer overflow-hidden rounded-sm ring-2 transition md:h-20 md:w-28 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 ${
                                    index === current
                                        ? "ring-red-600"
                                        : "opacity-60 ring-transparent hover:opacity-100"
                                }`}
                            >
                                <img
                                    src={item.src}
                                    alt=""
                                    loading="lazy"
                                    draggable={false}
                                    className="h-full w-full object-cover"
                                />
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
