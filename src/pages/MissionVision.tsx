import Header from "../components/Header";
import SEO from "../components/SEO";
import Footer from "../components/Footer";
import ImageViewer from "../components/ImageViewer";

import mv1 from "../assets/images/mv1.jpg";
import mv2 from "../assets/images/mv2.jpg";
import mv3 from "../assets/images/mv3.jpg";

export default function MissionVision() {
    // Shown left to right on large screens, top to bottom on smaller ones
    const PANELS = [
        {
            name: "Mission and Vision",
            image: mv1,
            alt: "LausGroup mission and vision: God willing, we shall transform the LausGroup from a good to a great company",
        },
        {
            name: "Core Values",
            image: mv2,
            alt: "LausGroup core values: customer satisfaction, honesty and integrity, hardwork and productivity, efficiency, and social responsibility",
        },
        {
            name: "Ethics Statement",
            image: mv3,
            alt: "LausGroup ethics statement: Live up, Abide, Uphold, Seek, Give, Reject, Observe, Uplift and Pursue",
        },
    ];

    return (
        <>
            <SEO
                title="Mission and Vision"
                description="The mission, vision and values that drive LausGroup of Companies: a passion for cars and customer care."
            />
            <Header />
            <main className="w-full max-w-full text-neutral-900">
                {/* Page header */}
                <section className="relative overflow-hidden border-b-4 border-red-600 bg-neutral-950 bg-[linear-gradient(115deg,transparent_62%,rgba(220,38,38,0.2)_62%,rgba(220,38,38,0.2)_70%,transparent_70%)] text-white">
                    <div className="container mx-auto px-4 pb-14 pt-10 md:pb-20 md:pt-14">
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
                                        href="/about-us"
                                        className="transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500"
                                    >
                                        About us
                                    </a>
                                </li>
                                <li aria-hidden="true">/</li>
                                <li aria-current="page" className="text-white">
                                    Mission &amp; Vision
                                </li>
                            </ol>
                        </nav>

                        <h1 className="mt-8 text-4xl font-bold uppercase leading-none md:text-6xl">
                            Mission &amp; Vision
                        </h1>
                    </div>
                </section>

                {/* The three images (click one to open it in the image viewer) */}
                <section
                    aria-label="Mission and vision, core values and ethics statement"
                    className="bg-neutral-50 py-14 md:py-20"
                >
                    <ul className="container mx-auto grid gap-8 px-4 lg:grid-cols-3">
                        {PANELS.map((panel) => (
                            <li key={panel.name} className="min-w-0">
                                <ImageViewer
                                    src={panel.image}
                                    alt={panel.alt}
                                    caption={panel.name}
                                    className="rounded-md bg-white p-3 shadow-lg ring-1 ring-neutral-200"
                                />
                            </li>
                        ))}
                    </ul>
                </section>
            </main>
            <Footer />
        </>
    );
}
