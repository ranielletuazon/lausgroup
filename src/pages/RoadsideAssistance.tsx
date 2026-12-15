import { Clock, Mail, Phone, ShieldCheck } from "lucide-react";
import Header from "../components/Header";
import SEO from "../components/SEO";
import Footer from "../components/Footer";
import HeroBanner from "../components/HeroBanner";
import ImageViewer from "../components/ImageViewer";

// Replace these with your own image files.
import caresBanner from "../assets/images/lausgroup-cares.jpg";
import claimForm from "../assets/images/claim-form.png";
import participatingDealerships from "../assets/images/website-cares-updated-latest.jpg";

export default function RoadsideAssistance() {
    // Banner image(s) at the top of the page
    const SLIDES = [
        { src: caresBanner, alt: "LausGroup CARES 24/7 Roadside Assistance" },
    ];

    // Benefits summary: one card per group
    const BENEFITS = [
        {
            title: "Towing, Crane, & Minor Onsite Repairs",
            items: [
                {
                    name: "Emergency Towing Assistance",
                    amount: "₱5,500",
                    detail: "per event (12 to 16 kms.)",
                },
                {
                    name: "Minor Onsite Repairs",
                    amount: "₱5,500",
                    detail: "per event, i.e., change of flat tires, battery boosting/jumpstart, car locksmith services, emergency fuel delivery (except fuel cost)",
                },
                {
                    name: "Assistance at Member's residence or zero kilometer",
                    amount: "₱5,500",
                    detail: "per event; Maximum of one event per year, towing only",
                },
                {
                    name: "Crane Services",
                    amount: "₱10,000",
                    detail: "once per year",
                },
            ],
            note: "Aggregate of 3 events per year for 1 to 3. Covers Towing & Labor Cost only.",
        },
        {
            title: "Personal Auto Related Services",
            items: [
                {
                    name: "Continuation of Journey",
                    amount: "₱3,000",
                    detail: "once per year",
                },
                {
                    name: "Hotel Accommodation",
                    amount: "₱3,000",
                    detail: "once per year",
                },
                {
                    name: "Hospital Admission Assistance",
                    amount: "",
                    detail: "",
                },
                {
                    name: "Ambulance Arrangement Assistance",
                    amount: "",
                    detail: "in key cities nationwide",
                },
                {
                    name: "Emergency Message Relay Assistance",
                    amount: "",
                    detail: "",
                },
                { name: "Program/Benefits Inquiry", amount: "", detail: "" },
            ],
            note: "",
        },
        {
            title: "Concierge Services",
            items: [
                {
                    name: "Hotel, Resort, Restaurant & Special Events Reservation or Booking Assistance",
                    amount: "",
                    detail: "",
                },
            ],
            note: "",
        },
    ];

    // Terms and conditions: one block per group
    const TERMS = [
        {
            title: "Towing, Crane, & Minor Onsite Repairs",
            items: [
                {
                    name: "Emergency Towing Assistance",
                    text: "₱5,500 per event (12 to 16 kms.)",
                    conditions: [],
                },
                {
                    name: "Minor Onsite Repairs",
                    text: "₱5,500.00 per event, i.e., change of flat tires, battery boosting/jumpstart, car locksmith services, emergency fuel delivery (except fuel cost).",
                    conditions: [],
                },
                {
                    name: "Assistance at Member's residence or zero kilometer",
                    text: "₱5,500 per event; Maximum of one event per year, towing only.",
                    conditions: [],
                },
                {
                    name: "Crane Services",
                    text: "₱10,000.00 once per year",
                    conditions: [],
                },
            ],
            note: "Aggregate of 3 events per year for 1 to 3. Covers Towing & Labor Cost only.",
            extras: [
                {
                    title: "Vehicle Towed by MMDA or Other Local Traffic Authority",
                    paragraphs: [
                        "In case the Named Vehicle was towed by tow trucks under or designated by the Metro Manila Development Authority (MMDA) or any other local traffic authority, AACI shall coordinate with MMDA/local traffic authority and tow the Named Vehicle from MMDA/impounding facility to the nearest or designated Workshop/Service Center.",
                        "If the Member paid for the MMDA/traffic authority towing service, the Member shall be reimbursed of the cost to the extent of the coverage limit.",
                    ],
                },
                {
                    title: "Towing for SLEX and NLEX and Other Toll Expressways",
                    paragraphs: [
                        "For the distressed Named Vehicle in expressways, the tollways exclusive towing provider will tow the Vehicle to the nearest exit.",
                        "At the exit, AACI accredited tow truck will tow the Vehicle and tow it to the nearest or designated Workshop/Service Center.",
                        "If the member paid for the toll expressway towing service, the Member shall be reimbursed of the cost to the extent of the coverage limit.",
                    ],
                },
            ],
        },
        {
            title: "Personal Auto Related Services",
            items: [
                {
                    name: "Continuation of Journey",
                    text: "₱3,000.00 once per year subject to any of the following conditions:",
                    conditions: [
                        "A Breakdown or Accident occurs at least forty-five (45) kilometers away from the Member's usual place of residence or business;",
                        "The Vehicle requires towing service to the nearest authorized Workshop/Service Center or",
                        "The Vehicle cannot be repaired within forty-eight (48) hours.",
                    ],
                },
                {
                    name: "Hotel Accommodation",
                    text: "₱3,000.00 once per year subject to any of the following conditions:",
                    conditions: [
                        "A Breakdown or Accident occurs at least forty-five (45) kilometers away from the Member's usual place of residence or business;",
                        "As a result of the Breakdown or Accident, the Vehicle requires towing service to the nearest authorized Workshop/Service Center;",
                        "The Named Vehicle cannot be repaired within twenty-four (24) hours; or",
                        "AACI is unable to dispatch a tow truck vehicle within six (6) hours from time of advice of Breakdown or Accident.",
                    ],
                },
                {
                    name: "Hospital Admission Assistance",
                    text: "In case that the Member requires to be hospitalized due to accident involving the Named Vehicle, AACI will assist the Member in arranging for his hospital admission.",
                    conditions: [],
                },
                {
                    name: "Ambulance Arrangement Assistance",
                    text: "The Member may request AACI to assist in dispatching an ambulance in the event of a vehicular accident involving the Named Vehicle on best effort basis subject to availability, geographical limitations, weather, and traffic conditions. Cost of ambulance assistance shall be borne by the Member.",
                    conditions: [],
                },
                {
                    name: "Emergency Message Relay Assistance",
                    text: "In the event of a Breakdown or Accident of the Named Vehicle, AACI shall endeavor to keep the Member's next of kin, or such person as selected by the Member, informed through the most effective means of communication available.",
                    conditions: [],
                },
                {
                    name: "Program/Benefits Inquiry",
                    text: "The Member may contact AACI to inquire about his membership benefits and availment procedures.",
                    conditions: [],
                },
            ],
            note: "",
            extras: [],
        },
        {
            title: "Concierge Services",
            items: [
                {
                    name: "Hotel, Resort, Restaurant & Special Events Reservation or Booking Assistance",
                    text: "",
                    conditions: [],
                },
            ],
            note: "",
            extras: [],
        },
    ];

    // Cases where the member may ask for reimbursement
    const REIMBURSEMENT_CASES = [
        "AACI cannot arrange to send an accredited towing provider to the breakdown site within a maximum of six (6) hours.",
        "AACI does not have an accredited provider in a covered territory, but Member was able to source out a non-accredited towing Provider.",
        "Members are within an MMDA area of responsibility and AACI has no way of beating the MMDA Tow Truck to the location.",
        "In the event of accident cases where the vehicle is towed by government-authorized Towing Providers.",
    ];

    // Reimbursement steps (the email is shown as a link in step 2)
    const STEPS = [
        {
            title: "Fill up the claim form",
            text: "Client fills up the claim form (refer to sample below).",
        },
        {
            title: "Submit your claim",
            text: "Client to submit Claim Form with Original Receipt (OR) and Member's bank details to AACI operation's email address. The submission time frame is within 90 days period from the incident date.",
        },
        {
            title: "AACI processes the request",
            text: "AACI to process approved requests for reimbursement with complete requirements within 15-30 days from date of receipt.",
        },
        {
            title: "Get reimbursed",
            text: "AACI deposits the reimbursement to Member's bank and sends proof of payment to Client's email or FAX address.",
        },
    ];

    // Words of "CARES", the first letter is shown in red
    const CARES_WORDS = [
        "Customer",
        "Assistance for",
        "Roadside",
        "Emergency",
        "Services",
    ];

    return (
        <>
            <SEO
                title="LGCECE Roadside Assistance"
                description="LausGroup LGCECE roadside assistance: help on the road when you need it. Learn what is covered and how to reach us."
            />
            <Header />
            <main className="w-full max-w-full bg-neutral-100 text-neutral-900">
                {/* ===== Hero banner ===== */}
                <HeroBanner slides={SLIDES} />

                {/* ===== Page title ===== */}
                <section className="relative overflow-hidden border-b-4 border-red-600 bg-neutral-950 bg-[linear-gradient(115deg,transparent_62%,rgba(220,38,38,0.2)_62%,rgba(220,38,38,0.2)_70%,transparent_70%)] text-white">
                    <div className="container mx-auto px-4 pb-14 pt-10 md:pb-20 md:pt-14">
                        <nav aria-label="Breadcrumb">
                            <ol className="flex flex-wrap items-center gap-2 text-sm text-neutral-400">
                                <li className="flex items-center gap-2">
                                    <a
                                        href="/"
                                        className="transition-colors hover:text-white"
                                    >
                                        Home
                                    </a>
                                    <span aria-hidden="true">/</span>
                                </li>
                                <li aria-current="page" className="text-white">
                                    Roadside Assistance
                                </li>
                            </ol>
                        </nav>

                        <h1 className="mt-8 text-4xl font-bold uppercase leading-none md:text-6xl">
                            LausGroup{" "}
                            <span className="text-red-600">CARES</span>
                        </h1>
                        <p className="mt-4 text-lg font-semibold text-neutral-300 md:text-2xl">
                            {CARES_WORDS.map((word) => (
                                <span key={word}>
                                    <span className="text-red-500">
                                        {word[0]}
                                    </span>
                                    {word.slice(1)}{" "}
                                </span>
                            ))}
                        </p>

                        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                            <a
                                href="tel:+63253188455"
                                className="inline-flex items-center justify-center gap-2 rounded-md bg-red-600 px-5 py-3 font-bold text-white shadow-lg transition-colors hover:bg-red-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                            >
                                <Phone className="h-5 w-5" aria-hidden="true" />
                                Call (02) 5318 8455
                            </a>
                            <p className="inline-flex items-center justify-center gap-2 rounded-md border border-white/20 bg-white/5 px-5 py-3 font-semibold">
                                <ShieldCheck
                                    className="h-5 w-5 text-red-500"
                                    aria-hidden="true"
                                />
                                Up to ₱32,500 worth of benefits
                            </p>
                        </div>
                    </div>
                </section>

                <div className="container mx-auto space-y-10 px-4 py-10 md:space-y-14 md:py-14">
                    {/* ===== Intro + hotline ===== */}
                    <section className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
                        <div className="min-w-0 rounded-md bg-white p-6 shadow-sm ring-1 ring-neutral-200 md:p-8">
                            <p className="text-sm font-bold uppercase tracking-wide text-red-600">
                                Great news!
                            </p>
                            <p className="mt-3 leading-relaxed text-neutral-700 md:text-lg">
                                As we remain committed to providing the best
                                customer experience even beyond every sale, the
                                LausGroup has launched the LausGroup CARES
                                (Customer Assistance for Roadside Emergency
                                Services) program to provide our customers with
                                peace of mind, convenience, and safety through
                                our 24/7 roadside assistance benefits, worth as
                                much as{" "}
                                <strong className="text-neutral-900">
                                    Php. 32,500.00
                                </strong>{" "}
                                for one (1) whole year in partnership with
                                Assist &amp; Assistance Concept, Inc. or AACI.
                            </p>
                            <p className="mt-4 leading-relaxed text-neutral-700 md:text-lg">
                                Customers who purchased a vehicle from any
                                participating{" "}
                                <a
                                    href="/automotive"
                                    className="font-semibold text-red-600 underline-offset-2 hover:underline"
                                >
                                    LausAutoGroup
                                </a>{" "}
                                dealership or secure a car insurance policy from{" "}
                                <a
                                    href="https://corporateguarantee.com.ph"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="font-semibold text-red-600 underline-offset-2 hover:underline"
                                >
                                    Corporate Guarantee
                                </a>{" "}
                                starting{" "}
                                <strong className="text-neutral-900">
                                    June 01, 2024
                                </strong>
                                , will be entitled to these benefits.
                            </p>
                        </div>

                        <aside className="min-w-0 rounded-md bg-neutral-900 p-6 text-white shadow-sm md:p-8">
                            <p className="text-sm font-bold uppercase tracking-wide text-red-500">
                                Need help on the road?
                            </p>
                            <a
                                href="tel:+63253188455"
                                className="mt-3 block text-3xl font-bold tracking-tight transition-colors hover:text-red-500"
                            >
                                (02) 5318 8455
                            </a>
                            <p className="mt-3 flex items-center gap-2 text-sm text-neutral-300">
                                <Clock
                                    className="h-4 w-4 shrink-0 text-red-500"
                                    aria-hidden="true"
                                />
                                Available 24 hours a day, 7 days a week
                            </p>
                            <p className="mt-6 border-t border-white/10 pt-4 text-sm text-neutral-400">
                                In partnership with Assist &amp; Assistance
                                Concept, Inc. (AACI)
                            </p>
                        </aside>
                    </section>

                    {/* ===== Benefits ===== */}
                    <section>
                        <h2 className="text-2xl font-bold uppercase md:text-3xl">
                            What Are The Benefits You Can Get?
                        </h2>
                        <p className="mt-2 max-w-prose text-neutral-600">
                            Having the LausGroup 24/7 emergency roadside
                            assistance can be incredibly beneficial, providing
                            peace of mind and practical support in unexpected
                            situations. Here is a summary of the benefits you
                            can get.
                        </p>

                        <div className="mt-6 grid gap-6 lg:grid-cols-3">
                            {BENEFITS.map((group, index) => (
                                <article
                                    key={group.title}
                                    className="flex min-w-0 flex-col overflow-hidden rounded-md bg-white shadow-sm ring-1 ring-neutral-200"
                                >
                                    <header className="flex items-center gap-3 bg-neutral-900 px-5 py-4 text-white">
                                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-red-600 text-sm font-bold">
                                            {["I", "II", "III"][index]}
                                        </span>
                                        <h3 className="font-bold leading-tight">
                                            {group.title}
                                        </h3>
                                    </header>

                                    <ul className="flex-1 divide-y divide-neutral-100 px-5">
                                        {group.items.map((item) => (
                                            <li
                                                key={item.name}
                                                className="py-4"
                                            >
                                                <div className="flex items-start justify-between gap-3">
                                                    <p className="font-semibold">
                                                        {item.name}
                                                    </p>
                                                    {item.amount && (
                                                        <p className="shrink-0 rounded-full bg-red-50 px-2.5 py-0.5 text-sm font-bold text-red-600">
                                                            {item.amount}
                                                        </p>
                                                    )}
                                                </div>
                                                {item.detail && (
                                                    <p className="mt-1 text-sm text-neutral-500">
                                                        {item.detail}
                                                    </p>
                                                )}
                                            </li>
                                        ))}
                                    </ul>

                                    {group.note && (
                                        <p className="border-t border-neutral-200 bg-neutral-50 px-5 py-3 text-xs italic text-neutral-500">
                                            Note: {group.note}
                                        </p>
                                    )}
                                </article>
                            ))}
                        </div>
                    </section>

                    {/* ===== Terms and conditions ===== */}
                    <section className="rounded-md bg-white p-6 shadow-sm ring-1 ring-neutral-200 md:p-8">
                        <h2 className="text-2xl font-bold uppercase md:text-3xl">
                            Terms and Conditions in Availing of the Benefits
                        </h2>

                        <div className="mt-6 space-y-10">
                            {TERMS.map((group, index) => (
                                <div key={group.title}>
                                    <h3 className="text-xl font-bold">
                                        {["I", "II", "III"][index]}.{" "}
                                        {group.title}
                                    </h3>

                                    <ol className="mt-4 space-y-4">
                                        {group.items.map((item, itemIndex) => (
                                            <li
                                                key={item.name}
                                                className="flex gap-3"
                                            >
                                                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-neutral-900 text-xs font-bold text-white">
                                                    {itemIndex + 1}
                                                </span>
                                                <div className="min-w-0 pt-0.5 leading-relaxed text-neutral-700">
                                                    <p>
                                                        <strong className="text-neutral-900">
                                                            {item.name}
                                                        </strong>
                                                        {item.text && (
                                                            <> – {item.text}</>
                                                        )}
                                                    </p>
                                                    {item.conditions.length >
                                                        0 && (
                                                        <ol className="mt-2 list-[lower-alpha] space-y-1 pl-5 marker:font-semibold marker:text-red-600">
                                                            {item.conditions.map(
                                                                (condition) => (
                                                                    <li
                                                                        key={
                                                                            condition
                                                                        }
                                                                    >
                                                                        {
                                                                            condition
                                                                        }
                                                                    </li>
                                                                ),
                                                            )}
                                                        </ol>
                                                    )}
                                                </div>
                                            </li>
                                        ))}
                                    </ol>

                                    {group.note && (
                                        <p className="mt-4 text-sm italic text-neutral-500">
                                            (Note: {group.note})
                                        </p>
                                    )}

                                    {group.extras.length > 0 && (
                                        <div className="mt-6 grid gap-4 md:grid-cols-2">
                                            {group.extras.map((extra) => (
                                                <div
                                                    key={extra.title}
                                                    className="min-w-0 rounded-md bg-neutral-50 p-5 ring-1 ring-neutral-200"
                                                >
                                                    <h4 className="font-bold text-neutral-900">
                                                        {extra.title}
                                                    </h4>
                                                    {extra.paragraphs.map(
                                                        (paragraph) => (
                                                            <p
                                                                key={paragraph}
                                                                className="mt-3 text-sm leading-relaxed text-neutral-700"
                                                            >
                                                                {paragraph}
                                                            </p>
                                                        ),
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* ===== When to request for reimbursement ===== */}
                    <section>
                        <h2 className="text-2xl font-bold uppercase md:text-3xl">
                            When to Request for Reimbursement?
                        </h2>
                        <p className="mt-2 text-neutral-600">
                            Member may request for reimbursement in case member{" "}
                            <strong className="text-neutral-900">CALLS</strong>{" "}
                            the Alarm Center to request assistance but:
                        </p>

                        <ol className="mt-6 grid gap-4 sm:grid-cols-2">
                            {REIMBURSEMENT_CASES.map((text, index) => (
                                <li
                                    key={text}
                                    className="flex min-w-0 gap-4 rounded-md bg-white p-5 shadow-sm ring-1 ring-neutral-200"
                                >
                                    <span className="text-3xl font-bold leading-none text-red-600">
                                        {index + 1}
                                    </span>
                                    <p className="leading-relaxed text-neutral-700">
                                        {text}
                                    </p>
                                </li>
                            ))}
                        </ol>
                    </section>

                    {/* ===== Reimbursement process ===== */}
                    <section>
                        <h2 className="text-2xl font-bold uppercase md:text-3xl">
                            Reimbursement Process
                        </h2>

                        <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                            {STEPS.map((step, index) => (
                                <li
                                    key={step.title}
                                    className="min-w-0 rounded-md border-t-4 border-red-600 bg-white p-5 shadow-sm ring-1 ring-neutral-200"
                                >
                                    <p className="text-xs font-bold uppercase tracking-wide text-red-600">
                                        Step {index + 1}
                                    </p>
                                    <h3 className="mt-1 text-lg font-bold">
                                        {step.title}
                                    </h3>
                                    <p className="mt-2 text-sm leading-relaxed text-neutral-700">
                                        {step.text}
                                    </p>
                                    {index === 1 && (
                                        <a
                                            href="mailto:ops_tech@aac.com.ph"
                                            className="mt-3 inline-flex max-w-full items-center gap-2 break-all text-sm font-semibold text-red-600 hover:underline"
                                        >
                                            <Mail
                                                className="h-4 w-4 shrink-0"
                                                aria-hidden="true"
                                            />
                                            ops_tech@aac.com.ph
                                        </a>
                                    )}
                                </li>
                            ))}
                        </ol>

                        <p className="mt-4 text-sm italic text-neutral-500">
                            Note: The above benefits are subject to the other
                            terms and conditions as agreed upon by Laus Group of
                            Companies and Assist and Assistance Concept, Inc.
                        </p>
                    </section>

                    {/* ===== Claim form + participating dealerships (images) ===== */}
                    <section className="grid gap-6 lg:grid-cols-2">
                        <div className="min-w-0 rounded-md bg-white p-5 shadow-sm ring-1 ring-neutral-200 md:p-6">
                            <h2 className="mb-4 text-xl font-bold uppercase md:text-2xl">
                                Claim Form
                            </h2>
                            <ImageViewer
                                src={claimForm}
                                alt="Claim Form (Roadside Assistance)"
                                caption="Sample claim form. Click the image to view it in full size."
                            />
                        </div>
                        <div className="min-w-0 rounded-md bg-white p-5 shadow-sm ring-1 ring-neutral-200 md:p-6">
                            <h2 className="mb-4 text-xl font-bold uppercase md:text-2xl">
                                Participating Dealerships
                            </h2>
                            <ImageViewer
                                src={participatingDealerships}
                                alt="Participating Dealerships"
                                caption="Click the image to view it in full size."
                            />
                        </div>
                    </section>
                </div>
            </main>
            <Footer />
        </>
    );
}
