import { useState } from "react";
import { useLocation } from "react-router-dom";
import { Clock, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import Header from "../components/Header";
import SEO from "../components/SEO";
import Footer from "../components/Footer";
import HeroBanner from "../components/HeroBanner";
import PromoCarousel from "../components/PromoCarousel";
import NotFound from "./NotFound";
import { automotiveBrands, trucksBuses } from "../assets/data";

export default function AutomotivePage() {
    // The department tab that is open (0 = the first one)
    const [activeDepartment, setActiveDepartment] = useState(0);

    // The path in the address bar: localhost/baic -> "/baic"
    const { pathname } = useLocation();

    // Every car, truck and bus brand
    const AUTOMOTIVE = [...automotiveBrands, ...trucksBuses];

    // This page is either a brand (e.g. /baic, /mitsubishi-motors) ...
    const brand = AUTOMOTIVE.find((item) => item.href === pathname);

    // ... or one branch of a brand (e.g. /carworld-malolos)
    const parentBrand = brand
        ? undefined
        : AUTOMOTIVE.find((item) =>
              item.dealerships?.some((branch) => branch.href === pathname),
          );
    const branch = parentBrand?.dealerships?.find(
        (item) => item.href === pathname,
    );

    // Neither: show the 404 page
    const source = brand ?? branch;
    if (!source) return <NotFound />;

    // What this page shows
    const name = brand ? brand.brandName : (branch?.name ?? "");
    const dealerships = brand?.dealerships ?? []; // branches of a brand
    const departments = source.departments ?? [];
    const formUrl = source.formUrl ?? "";
    const mapEmbed = source.mapEmbed ?? "";

    // The hero banner slides (2 or more = carousel)
    const SLIDES = source.bannerUrls.map((src) => ({
        src,
        alt: `${name} banner`,
    }));

    // The breadcrumb links before the current page
    const CRUMBS = [
        { label: "Home", href: "/" },
        { label: "Automotive", href: "/automotive" },
        ...(parentBrand
            ? [{ label: parentBrand.brandName, href: parentBrand.href }]
            : []),
    ];

    // The department shown in the card (falls back to the first one)
    const department = departments[activeDepartment] ?? departments[0];

    return (
        <>
            <SEO
                title={name}
                description={
                    brand
                        ? `${name} dealerships of LausGroup. Find sales, service and parts contacts, opening hours, promos and directions.`
                        : `${name}, a ${parentBrand?.brandName ?? ""} dealership of LausGroup. Find sales, service and parts contacts, opening hours, promos and directions.`
                }
                image={source.bannerUrls[0] || source.logo || undefined}
            />
            <Header />
            <main className="w-full max-w-full bg-neutral-100 text-neutral-900">
                {/* ===== Hero banner (carousel when there are 2 or more) ===== */}
                {SLIDES.length > 0 && <HeroBanner slides={SLIDES} />}

                {/* ===== Page title ===== */}
                <section className="relative overflow-hidden border-b-4 border-red-600 bg-neutral-950 bg-[linear-gradient(115deg,transparent_62%,rgba(220,38,38,0.2)_62%,rgba(220,38,38,0.2)_70%,transparent_70%)] text-white">
                    <div className="container mx-auto px-4 py-10 md:py-14">
                        <nav aria-label="Breadcrumb">
                            <ol className="flex flex-wrap items-center gap-2 text-sm text-neutral-400">
                                {CRUMBS.map((crumb) => (
                                    <li
                                        key={crumb.href}
                                        className="flex items-center gap-2"
                                    >
                                        <a
                                            href={crumb.href}
                                            className="transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500"
                                        >
                                            {crumb.label}
                                        </a>
                                        <span aria-hidden="true">/</span>
                                    </li>
                                ))}
                                <li aria-current="page" className="text-white">
                                    {name}
                                </li>
                            </ol>
                        </nav>

                        <p className="mt-6 inline-block rounded-full bg-red-600 px-3 py-1 text-xs font-bold uppercase tracking-wide">
                            {parentBrand ? parentBrand.brandName : "Automotive"}
                        </p>
                        <h1 className="mt-4 text-4xl font-bold uppercase leading-none md:text-6xl">
                            {name}
                        </h1>
                    </div>
                </section>

                {dealerships.length > 0 ? (
                    /* ===== A brand with branches: one button per branch ===== */
                    <section className="container mx-auto px-4 py-10 md:py-14">
                        <h2 className="text-2xl font-bold uppercase md:text-3xl">
                            Dealerships
                        </h2>

                        {/* Buttons wrap onto new rows, and a short last row stays centered */}
                        <ul className="mt-6 flex flex-wrap justify-center gap-4">
                            {dealerships.map((item) => (
                                <li
                                    key={item.href}
                                    className="w-full sm:w-[calc(50%_-_0.5rem)] lg:w-[calc(33.333%_-_0.6875rem)]"
                                >
                                    <a
                                        href={item.href}
                                        className="group flex h-full flex-col overflow-hidden rounded-md bg-white shadow-sm ring-1 ring-neutral-200 transition-shadow hover:shadow-xl hover:ring-red-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
                                    >
                                        {/* Branch image (or the name when there's no image) */}
                                        <span className="relative block aspect-[4/3] overflow-hidden bg-neutral-50">
                                            {item.logo ? (
                                                <img
                                                    src={item.logo}
                                                    alt=""
                                                    loading="lazy"
                                                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
                                                />
                                            ) : (
                                                <span className="absolute inset-0 grid place-items-center p-6 text-center text-2xl font-bold uppercase text-neutral-700">
                                                    {item.name}
                                                </span>
                                            )}
                                        </span>

                                        {/* Name under the image */}
                                        <span className="flex flex-1 items-center justify-center border-t border-neutral-200 px-4 py-3 text-center font-semibold text-neutral-700 transition-colors group-hover:bg-red-600 group-hover:text-white">
                                            {item.name}
                                        </span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </section>
                ) : (
                    /* ===== One dealership: contact details and the contact form ===== */
                    <div className="container mx-auto grid gap-8 px-4 py-10 md:py-14 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-12">
                        {/* Sidebar: department details and promos (above the form on phones) */}
                        <aside className="space-y-6 lg:sticky lg:top-20 lg:order-2 lg:self-start">
                            {department && (
                                <div className="overflow-hidden rounded-md bg-white shadow-sm ring-1 ring-neutral-200">
                                    {/* Tabs, only when there's more than one department */}
                                    {departments.length > 1 ? (
                                        <div
                                            role="tablist"
                                            aria-label="Departments"
                                            className="flex bg-neutral-900"
                                        >
                                            {departments.map((item, index) => {
                                                const selected =
                                                    item.name ===
                                                    department.name;
                                                return (
                                                    <button
                                                        key={item.name}
                                                        type="button"
                                                        role="tab"
                                                        aria-selected={selected}
                                                        onClick={() =>
                                                            setActiveDepartment(
                                                                index,
                                                            )
                                                        }
                                                        className={`flex-1 cursor-pointer px-4 py-4 text-sm font-bold uppercase tracking-wide transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-red-500 ${
                                                            selected
                                                                ? "bg-white text-red-600"
                                                                : "text-neutral-300 hover:text-white"
                                                        }`}
                                                    >
                                                        {item.name}
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    ) : (
                                        <p className="bg-neutral-900 px-6 py-4 text-sm font-bold uppercase tracking-wide text-white">
                                            Contact Information
                                        </p>
                                    )}

                                    <div
                                        role={
                                            departments.length > 1
                                                ? "tabpanel"
                                                : undefined
                                        }
                                        className="divide-y divide-neutral-200"
                                    >
                                        {/* Address */}
                                        {department.address && (
                                            <div className="flex gap-4 p-6">
                                                <MapPin
                                                    className="mt-0.5 h-5 w-5 shrink-0 text-red-600"
                                                    aria-hidden="true"
                                                />
                                                <div>
                                                    <h2 className="text-xl font-bold uppercase">
                                                        Address
                                                    </h2>
                                                    <address className="mt-1 text-sm not-italic leading-relaxed text-neutral-700">
                                                        {department.address}
                                                    </address>
                                                    <a
                                                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(department.address)}`}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-red-600 underline underline-offset-4 hover:text-red-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-600"
                                                    >
                                                        Get Directions
                                                        <ExternalLink
                                                            className="h-4 w-4"
                                                            aria-hidden="true"
                                                        />
                                                    </a>
                                                </div>
                                            </div>
                                        )}

                                        {/* Phone numbers: tappable on phones */}
                                        {department.phones.length > 0 && (
                                            <div className="flex gap-4 p-6">
                                                <Phone
                                                    className="mt-0.5 h-5 w-5 shrink-0 text-red-600"
                                                    aria-hidden="true"
                                                />
                                                <div>
                                                    <h2 className="text-xl font-bold uppercase">
                                                        {department.name}
                                                    </h2>
                                                    <ul className="mt-1">
                                                        {department.phones.map(
                                                            (phone) => (
                                                                <li key={phone}>
                                                                    <a
                                                                        href={`tel:${phone.replace(/[^\d+]/g, "")}`}
                                                                        className="text-sm hover:text-red-600"
                                                                    >
                                                                        {phone}
                                                                    </a>
                                                                </li>
                                                            ),
                                                        )}
                                                    </ul>
                                                </div>
                                            </div>
                                        )}

                                        {/* Opening hours */}
                                        {department.hours.length > 0 && (
                                            <div className="flex gap-4 p-6">
                                                <Clock
                                                    className="mt-0.5 h-5 w-5 shrink-0 text-red-600"
                                                    aria-hidden="true"
                                                />
                                                <div>
                                                    <h2 className="text-xl font-bold uppercase">
                                                        Operating Hours
                                                    </h2>
                                                    <ul className="mt-1 text-neutral-700">
                                                        {department.hours.map(
                                                            (line) => (
                                                                <li
                                                                    key={line}
                                                                    className="text-sm"
                                                                >
                                                                    {line}
                                                                </li>
                                                            ),
                                                        )}
                                                    </ul>
                                                </div>
                                            </div>
                                        )}

                                        {/* Email: opens the visitor's mail app */}
                                        {department.email && (
                                            <div className="flex gap-4 p-6">
                                                <Mail
                                                    className="mt-0.5 h-5 w-5 shrink-0 text-red-600"
                                                    aria-hidden="true"
                                                />
                                                <div className="min-w-0">
                                                    <h2 className="text-xl font-bold uppercase">
                                                        Contact Email
                                                    </h2>
                                                    <a
                                                        href={`mailto:${department.email}`}
                                                        className="mt-1 block break-all text-sm text-neutral-700 hover:text-red-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
                                                    >
                                                        {department.email}
                                                    </a>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}

                            {/* Promos for this dealership (from promos.json, hidden when there are none) */}
                            <PromoCarousel place={pathname} />
                        </aside>

                        {/* Contact form (iframe from the CRM) */}
                        <section
                            aria-label="Contact form"
                            className="lg:order-1"
                        >
                            <div className="overflow-hidden rounded-md bg-white shadow-sm ring-1 ring-neutral-200">
                                {formUrl ? (
                                    <div className="relative">
                                        {/* Shown behind the iframe while it loads */}
                                        <p className="absolute inset-x-0 top-10 text-center text-neutral-400">
                                            Loading the contact form…
                                        </p>

                                        {/* The form is on another website, so the iframe has a fixed height: taller on phones, where the fields stack */}
                                        <iframe
                                            src={formUrl}
                                            title={`${name} contact form`}
                                            loading="lazy"
                                            className="relative block h-[2000px] w-full border-0 md:h-[1500px]"
                                        />
                                    </div>
                                ) : (
                                    <div className="p-6 text-lg text-neutral-700 md:p-10">
                                        Send us your inquiry on our{" "}
                                        <a
                                            href="/contact-us"
                                            className="font-semibold text-red-600 underline underline-offset-4 hover:text-red-700"
                                        >
                                            Contact us
                                        </a>{" "}
                                        page.
                                    </div>
                                )}
                            </div>
                        </section>
                    </div>
                )}

                {/* ===== Map ===== */}
                {mapEmbed && (
                    <section className="container mx-auto px-4 pb-10 md:pb-14">
                        <h2 className="text-2xl font-bold uppercase md:text-3xl">
                            {dealerships.length > 0
                                ? "Find a branch near you"
                                : "Visit our showroom"}
                        </h2>
                        <div className="mt-6 overflow-hidden rounded-md bg-white shadow-sm ring-1 ring-neutral-200">
                            <iframe
                                src={mapEmbed}
                                title={`Map of ${name}`}
                                loading="lazy"
                                allowFullScreen
                                referrerPolicy="strict-origin-when-cross-origin"
                                className="block h-[360px] w-full border-0 md:h-[480px]"
                            />
                        </div>
                    </section>
                )}
            </main>
            <Footer />
        </>
    );
}
