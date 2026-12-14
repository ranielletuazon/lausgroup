import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
    Download,
    Maximize2,
    RotateCcw,
    X,
    ZoomIn,
    ZoomOut,
} from "lucide-react";

interface ImageViewerProps {
    src: string;
    alt: string;
    /** Optional text shown under the image. */
    caption?: string;
    className?: string;
}

/**
 * Shows an image. Clicking it opens a full-screen viewer with:
 * zoom in / out (buttons, + / - keys, double-click), drag to pan,
 * open/download the original, and close (X button, Esc or clicking the backdrop).
 */
export default function ImageViewer({
    src,
    alt,
    caption,
    className = "",
}: ImageViewerProps) {
    const [open, setOpen] = useState(false);
    const [zoom, setZoom] = useState(1);
    // Size of the image when it fits the screen (zoom 1).
    const [fit, setFit] = useState<{ width: number; height: number } | null>(
        null,
    );

    const stageRef = useRef<HTMLDivElement>(null);
    const imgRef = useRef<HTMLImageElement>(null);
    const drag = useRef<{
        x: number;
        y: number;
        left: number;
        top: number;
    } | null>(null);

    // Fits the image inside the viewer area.
    const measure = useCallback(() => {
        const stage = stageRef.current;
        const img = imgRef.current;
        if (!stage || !img || !img.naturalWidth) return;
        const scale = Math.min(
            (stage.clientWidth - 32) / img.naturalWidth,
            (stage.clientHeight - 32) / img.naturalHeight,
            1,
        );
        setFit({
            width: img.naturalWidth * scale,
            height: img.naturalHeight * scale,
        });
    }, []);

    // Changes the zoom and keeps the same spot in the middle of the screen.
    const changeZoom = (next: number) => {
        const value = Math.min(4, Math.max(1, next));
        const stage = stageRef.current;
        if (stage) {
            const x =
                (stage.scrollLeft + stage.clientWidth / 2) / stage.scrollWidth;
            const y =
                (stage.scrollTop + stage.clientHeight / 2) / stage.scrollHeight;
            requestAnimationFrame(() => {
                stage.scrollLeft =
                    x * stage.scrollWidth - stage.clientWidth / 2;
                stage.scrollTop =
                    y * stage.scrollHeight - stage.clientHeight / 2;
            });
        }
        setZoom(value);
    };

    const close = () => {
        setOpen(false);
        setZoom(1);
    };

    // While open: keyboard shortcuts, refit on resize, and no page scrolling behind.
    useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                setOpen(false);
                setZoom(1);
            }
            if (e.key === "+" || e.key === "=")
                setZoom((z) => Math.min(4, z + 0.5));
            if (e.key === "-") setZoom((z) => Math.max(1, z - 0.5));
            if (e.key === "0") setZoom(1);
        };
        const oldOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", onKey);
        window.addEventListener("resize", measure);
        return () => {
            document.body.style.overflow = oldOverflow;
            window.removeEventListener("keydown", onKey);
            window.removeEventListener("resize", measure);
        };
    }, [open, measure]);

    return (
        <figure className={className}>
            {/* Thumbnail */}
            <button
                type="button"
                onClick={() => setOpen(true)}
                className="group relative block min-h-40 w-full overflow-hidden rounded-md bg-neutral-50 ring-1 ring-neutral-200 transition hover:ring-red-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 cursor-pointer"
            >
                <img
                    src={src}
                    alt={alt}
                    loading="lazy"
                    className="mx-auto block h-auto w-full"
                />
                <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-neutral-950/80 px-3 py-1.5 text-xs font-semibold text-white shadow transition group-hover:bg-red-600">
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    View full size
                </span>
            </button>

            {caption && (
                <figcaption className="mt-2 text-center text-sm text-neutral-500">
                    {caption}
                </figcaption>
            )}

            {/* Viewer */}
            {open &&
                createPortal(
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-label={alt}
                        className="fixed inset-0 z-[100] flex flex-col bg-neutral-950/95 text-white"
                    >
                        {/* Toolbar */}
                        <div className="flex items-center gap-2 border-b border-white/10 px-3 py-2 sm:px-4">
                            <p className="min-w-0 flex-1 truncate text-sm font-semibold">
                                {alt}
                            </p>

                            <button
                                type="button"
                                onClick={() => changeZoom(zoom - 0.5)}
                                disabled={zoom <= 1}
                                aria-label="Zoom out"
                                className="grid h-9 w-9 place-items-center rounded-full bg-white/10 transition hover:bg-red-600 disabled:opacity-40 disabled:hover:bg-white/10"
                            >
                                <ZoomOut
                                    className="h-4 w-4"
                                    aria-hidden="true"
                                />
                            </button>
                            <span className="hidden w-12 text-center text-sm tabular-nums text-neutral-300 sm:block">
                                {Math.round(zoom * 100)}%
                            </span>
                            <button
                                type="button"
                                onClick={() => changeZoom(zoom + 0.5)}
                                disabled={zoom >= 4}
                                aria-label="Zoom in"
                                className="grid h-9 w-9 place-items-center rounded-full bg-white/10 transition hover:bg-red-600 disabled:opacity-40 disabled:hover:bg-white/10"
                            >
                                <ZoomIn
                                    className="h-4 w-4"
                                    aria-hidden="true"
                                />
                            </button>
                            <button
                                type="button"
                                onClick={() => setZoom(1)}
                                disabled={zoom === 1}
                                aria-label="Reset zoom"
                                className="grid h-9 w-9 place-items-center rounded-full bg-white/10 transition hover:bg-red-600 disabled:opacity-40 disabled:hover:bg-white/10"
                            >
                                <RotateCcw
                                    className="h-4 w-4"
                                    aria-hidden="true"
                                />
                            </button>
                            <a
                                href={src}
                                download
                                target="_blank"
                                rel="noreferrer"
                                aria-label="Download image"
                                className="grid h-9 w-9 place-items-center rounded-full bg-white/10 transition hover:bg-red-600"
                            >
                                <Download
                                    className="h-4 w-4"
                                    aria-hidden="true"
                                />
                            </a>
                            <button
                                type="button"
                                onClick={close}
                                aria-label="Close"
                                autoFocus
                                className="ml-1 grid h-9 w-9 place-items-center rounded-full bg-red-600 transition hover:bg-red-700"
                            >
                                <X className="h-5 w-5" aria-hidden="true" />
                            </button>
                        </div>

                        {/* Image area: scrolls when zoomed in, click the dark area to close */}
                        <div
                            ref={stageRef}
                            onClick={(e) =>
                                e.target === e.currentTarget && close()
                            }
                            onPointerDown={(e) => {
                                const stage = stageRef.current;
                                if (
                                    zoom === 1 ||
                                    e.pointerType !== "mouse" ||
                                    !stage
                                )
                                    return;
                                drag.current = {
                                    x: e.clientX,
                                    y: e.clientY,
                                    left: stage.scrollLeft,
                                    top: stage.scrollTop,
                                };
                            }}
                            onPointerMove={(e) => {
                                const stage = stageRef.current;
                                if (!drag.current || !stage) return;
                                stage.scrollLeft =
                                    drag.current.left -
                                    (e.clientX - drag.current.x);
                                stage.scrollTop =
                                    drag.current.top -
                                    (e.clientY - drag.current.y);
                            }}
                            onPointerUp={() => (drag.current = null)}
                            onPointerLeave={() => (drag.current = null)}
                            className={`grid min-h-0 flex-1 overflow-auto p-4 ${zoom > 1 ? "cursor-grab active:cursor-grabbing" : ""}`}
                        >
                            <img
                                ref={imgRef}
                                src={src}
                                alt={alt}
                                draggable={false}
                                onLoad={measure}
                                onDoubleClick={() =>
                                    changeZoom(zoom > 1 ? 1 : 2)
                                }
                                style={
                                    fit
                                        ? {
                                              width: fit.width * zoom,
                                              height: fit.height * zoom,
                                          }
                                        : undefined
                                }
                                className={`m-auto select-none rounded-sm bg-white shadow-2xl ${zoom === 1 ? "cursor-zoom-in" : ""} ${fit ? "max-w-none" : "max-h-full max-w-full"}`}
                            />
                        </div>

                        <p className="hidden pb-3 text-center text-xs text-neutral-400 sm:block">
                            Double-click to zoom · Drag to move · Esc to close
                        </p>
                    </div>,
                    document.body,
                )}
        </figure>
    );
}
