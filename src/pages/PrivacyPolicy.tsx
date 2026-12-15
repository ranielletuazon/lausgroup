import { Mail } from "lucide-react";
import Header from "../components/Header";
import SEO from "../components/SEO";
import Footer from "../components/Footer";

// One part of a policy: a heading, its paragraphs, and an optional bullet list
type Section = {
    heading: string;
    paragraphs: string[];
    list?: string[]; // shown after the first paragraph
};

// One policy: a title, an intro, and its sections
type Policy = {
    title: string;
    intro: string[];
    sections: Section[];
};

export default function PrivacyPolicy() {
    // The three policies on this page, in order
    const POLICIES: Policy[] = [
        {
            title: "Main Data Protection Policy",
            intro: [
                "This data protection policy applies to LausGroup of Companies (LGC) which are established in San Fernando, Pampanga. This policy governs the collection, use and disclosure of personal data submitted to LGC pages of lausgroup.com.ph, and explains how we collect and handle personal data of individuals and comply with the requirements of the Data Privacy Act 2012 of Philippines and its regulation(s) (“DPA”). In this policy, “personal data” shall have the meaning ascribed to it in the DPA.",
                "For more information about our recruitment data protection policy or our marketing data protection policy, please refer to the respective sections below.",
            ],
            sections: [
                {
                    heading: "Summary",
                    paragraphs: [
                        "We will collect, use or disclose personal information for reasonable business purposes only if there is consent or deemed consent from the individual and information on such purposes have been notified. We may also collect, use or disclose personal information if it is required or authorized under applicable laws.",
                    ],
                },
                {
                    heading: "Collection of Personal Information",
                    paragraphs: [
                        "We collect personal information from clients, customers, business contacts, partners, personnel, contractors and other individuals. Such personal information may be provided to us in forms filled out by individuals, face to face meetings, email messages, telephone conversations, through our websites or provided by third parties. If you contact us, we may keep a record of that contact.",
                        "We collect this personal information when it is necessary for business purposes or to meet the purposes for which you have submitted the information.",
                        "We will only collect, hold, process, use, communicate and/or disclose such personal information in accordance with this policy. If you are acting as an intermediary or otherwise on behalf of a third party or supply us with information regarding a third party (such as a friend, a colleague, an employee, etc.), you undertake that you are an authorized representative or agent of such third party and that you have obtained all necessary consents from such third party to the collection, processing, use and disclosure by us of their personal information. Because we are collecting the third party’s data from you, you undertake to make the third party aware of all matters listed in this policy, preferably by distributing a copy of this policy to them or by referring them to our website.",
                    ],
                },
                {
                    heading: "Use of Personal Information",
                    paragraphs: [
                        "We use personal information for the following purposes:",
                        "You may choose to unsubscribe from mailing lists, registrations, or elect not to receive further marketing information from us by contacting our Data Protection Officer (webinquiry@lausgroup.com.ph), or if we have contacted you by email, you may use the unsubscribe function in that email to notify us.",
                    ],
                    list: [
                        "to provide our services",
                        "to respond to the individual’s request or for the purposes for which it was provided to us as stated at the time of the collection (or as is obvious from the context of collection)",
                        "to maintain contact with clients and other contacts",
                        "to keep clients and other contacts informed of the services we offer, industry developments, service offerings, seminars and other events we are holding, that may be of interest to them",
                        "for general management and reporting purposes, such as invoicing and account management",
                        "for recruitment purposes",
                        "for purposes related to the employment of our personnel and providing internal services to our personnel",
                        "all other purposes related to our business",
                    ],
                },
                {
                    heading:
                        "Disclosure of Personal Information to Third Parties",
                    paragraphs: [
                        "We do not disclose personal information to third parties except when required by law, when we have your consent or deemed consent or in cases where we have engaged the third party such as data intermediaries or subcontractors specifically to assist with our affiliate’s activities. Any such third parties whom we engage will be bound contractually to keep all information confidential.",
                    ],
                },
                {
                    heading: "Access to and Correction of Personal Information",
                    paragraphs: [
                        "Upon request, we will provide the individual with access to their personal information or other appropriate information on their personal information in accordance with the requirements of the DPA.",
                        "Upon request, we will correct an error or omission in the individual’s personal information that is in our possession or control in accordance with the requirements of the DPA.",
                        "We may charge for a request for access in accordance with the requirements of the DPA.",
                    ],
                },
                {
                    heading: "Withdrawal of Consent",
                    paragraphs: [
                        "Upon reasonable notice being given by an individual of his withdrawal of any consent given or deemed to have been given in respect of our collection, use or disclosure of his personal information, we will inform the individual of the likely consequences of withdrawing his consent. We will cease (and cause any of our data intermediaries and agents to cease) collecting, using or disclosing the personal information unless it is required or authorized under applicable laws.",
                    ],
                },
                {
                    heading: "Accuracy of Personal Information",
                    paragraphs: [
                        "We will make a reasonable effort to ensure that personal information collected by us or on our behalf is accurate and complete.",
                    ],
                },
                {
                    heading: "Security and Protection of Personal Information",
                    paragraphs: [
                        "We have implemented generally accepted standards of technology and operational security to protect the personal information in our possession or under our control and to prevent unauthorized access, collection, use, disclosure, copying, modification, disposal or similar risks. All LGC personnel follow a network-wide security policy. Only authorized LGC personnel are provided access to personally identifiable information and these personnel have agreed to ensure confidentiality of this information.",
                    ],
                },
                {
                    heading: "Retention of Personal Information",
                    paragraphs: [
                        "We will cease to retain personal information as soon as it is reasonable to assume that the purpose for collection of such personal information is no longer being served by such retention, and such retention is no longer necessary for legal or business purposes.",
                    ],
                },
                {
                    heading:
                        "Transfer of Personal Information outside of the Philippines",
                    paragraphs: [
                        "We will ensure that any transfers of personal information to a territory outside of the Philippines will be in accordance with the DPA so as to ensure a standard of protection to personal information so transferred that is comparable to the protection under the DPA.",
                    ],
                },
                {
                    heading: "Privacy on Our Websites",
                    paragraphs: [
                        "This Policy also applies to any personal data we collect via our websites. Cookies may be used on some pages of our websites. “Cookies” are small text files placed on your hard drive that assist us in providing a more customized website experience. Cookies are now used as a standard by many websites to improve users’ navigational experience. If you are concerned about cookies, most browsers permit individuals to decline cookies. In most cases, a visitor may refuse a cookie and still fully navigate our websites, however other functionality in the site may be impaired. After termination of the visit to our site, you can always delete the cookie from your system if you wish.",
                        "Because we want your website experience to be as informative and resourceful as possible, we may provide a number of links to third party websites. We assume no responsibility for the information practices of these third party websites that you are able to access through ours. When a visitor to our website links to these third party websites, our privacy practices no longer apply. We encourage you to review each website’s privacy policy before disclosing any data.",
                    ],
                },
                {
                    heading: "Data Protection Officer",
                    paragraphs: [
                        "If you believe that information we hold about you is incorrect or out of date, or if you have concerns or further queries about how we are handling your personal data, or any problem or complaint about such matters, please contact our Data Protection Officer at webinquiry@lausgroup.com.ph.",
                    ],
                },
                {
                    heading: "Modifications",
                    paragraphs: [
                        "We reserve the right to modify or amend this Policy at any time.",
                    ],
                },
            ],
        },
        {
            title: "Marketing Data Protection Policy",
            intro: [
                "The privacy of information you provide in this form is important to us. The following privacy statement governs the collection, use and disclosure of personal data submitted to member affiliates of LGC which are established in the Philippines. The affiliates’ information handling practices are in accordance with current privacy and data protection legislation in the Philippines.",
            ],
            sections: [
                {
                    heading:
                        "Why do we collect personal data and how do we use it?",
                    paragraphs: [
                        "The personal data submitted in this form will be used by the affiliates for the purposes of any relevant promotional activities organized by the affiliates such as, but not limited to, seminars, company events and alerts on publications. We may also send you communications from time to time, for example, to advise you of technical updates or ask you to participate in surveys which may be of interest to you. By submitting the information in this form, you acknowledge that you have consented to our processing data in accordance with the privacy statement for the purposes described.",
                    ],
                },
                {
                    heading: "Retention of Personal Information",
                    paragraphs: [
                        "Personal data that is kept by us will be destroyed after a reasonable period from the time when it becomes outdated or is no longer required for the purpose for which it was collected or when we receive your request to delete it.",
                    ],
                },
                {
                    heading: "How is this personal information secured?",
                    paragraphs: [
                        "The personal information submitted to us is stored in our contacts database or similar system and is available to only authorized partners and staff, and contractors.",
                        "If you wish to access, delete or correct your personal data provided to us or if you have any concerns about how we handle information about you, please send your request to our Data Protection Officer at webinquiry@lausgroup.com.ph.",
                    ],
                },
                {
                    heading: "Disclosure of Data to Third Parties",
                    paragraphs: [
                        "Personal data collected may be transferred and shared internationally between the member firms of the LausGroup network, in order to meet the purpose for which you have submitted the information and activities directly related to it. By submitting personal data in this form, you are providing explicit consent to trans-border transmission of such data as described above.",
                        "The personal data submitted will not be disclosed to third parties except when required by law, when we have your explicit consent or in cases where the third party is a contractor or supplier whom we have engaged specifically to assist with the Firm’s activities. All such contractors will be bound contractually to keep all information confidential.",
                    ],
                },
            ],
        },
        {
            title: "Recruitment Data Protection Policy",
            intro: [
                "LGC affiliates which are established in the Philippines believe that privacy is an important individual right and this policy provides information regarding our use and disclosure of personal data collected from individuals including via our websites for recruitment purposes. LGC’s information handling practices are in accordance with current privacy and data protection legislation in the Philippines.",
            ],
            sections: [
                {
                    heading: "Why do we collect personal data?",
                    paragraphs: [
                        "As part of our recruitment process, we collect necessary personal data about you to consider you for employment with our affiliates. During the course of the recruitment and selection process, we may request further information about you to assess your suitability for positions with our affiliates. In doing so, we only collect personal data that is necessary for recruitment decisions. The procedures used by the firm to gather further information about you might include:",
                        "References from your current or former employer(s) or other sources will only be obtained with your written consent. In some cases, pre-employment checking may be necessary. Any checking is “tailor-made” and the extent and nature of information sought is no more than is justified by the particular position being filled. Failure to provide requested information may influence the processing and outcome of your application.",
                    ],
                    list: [
                        "selection interviews",
                        "assessment centres",
                        "written skills tests",
                        "referee reports",
                        "security vetting",
                        "necessary pre-employment activities",
                    ],
                },
                {
                    heading: "How do we use personal data?",
                    paragraphs: [
                        "We use the personal data for the primary purpose of considering your suitability for positions with us. Only that information which is relevant to the purpose of assessing your suitability is collected and used. We will not collect or use personal data in ways other than as described in this policy unless we have obtained your consent. In some cases we may specifically request a consent form to be signed. In other cases consent may be implied (for instance, you give us information after being fully advised of how it will be used).",
                    ],
                },
                {
                    heading: "Cookies and log files",
                    paragraphs: [
                        "This policy also applies to any personal data we collect via our websites. Cookies may be used on some areas of our website. “Cookies” are small text files placed on your hard drive that assist us in providing a more customized website experience. Cookies are now used as a standard by many websites to improve users’ navigational experience. If you are concerned about cookies, most browsers permit individuals to decline cookies. In most cases, a visitor may refuse a cookie and still fully navigate our websites, however other functionality in the site may be impaired. After termination of the visit to our site, you can always delete the cookie from your system if you wish.",
                        "In order to properly manage our website and related email services, we may anonymously log information on our operating systems about the number and duration of visits to our website and identify categories of visitors by items such as domains and browser types, and to track document identification number by way of email acknowledgement or return receipt. These statistics are reported in the aggregate to our webmaster and system administrators. In addition, site statistics are compiled by third parties, and therefore your IP address will be passed to third parties for statistical reporting only. This is to ensure that our website presents the best web experience for visitors and is an effective information resource.",
                        "Whenever a registered member visits our website, they may be required to identify themselves in order to gain entry. This data is logged by LGC primarily to measure website performance and in assisting to resolve any website technical difficulties.",
                    ],
                },
                {
                    heading: "Disclosure of personal data",
                    paragraphs: [
                        "Your personal data will be used only by partners and staff directly involved in the recruitment process. Information will not be disclosed to third parties except when required by law, when we have your explicit consent or in cases where the third party is a contractor or supplier whom we have engaged specifically to assist with our firm’s activities. All such contractors will be bound contractually to keep all information confidential.",
                    ],
                },
                {
                    heading: "How is this information secured?",
                    paragraphs: [
                        "We keep your personal data secure and make it accessible to partners and staff on a need to know basis. The information you provide in your online application is stored in our recruitment database. LGC has implemented generally accepted standards of technology and operational security in order to protect personal data from loss, misuse, alteration or destruction. Only authorized LGC personnel are provided access to personal data and these employees have agreed to ensure confidentiality of this information.",
                    ],
                },
                {
                    heading: "Access to your information",
                    paragraphs: [
                        "Access to your personal data can be made by request to us unless granting access would infringe another person’s privacy. If you wish to gain access to your personal data, please send your request to hrmd@lausgroup.com.ph.",
                    ],
                },
                {
                    heading: "Correction and Concerns",
                    paragraphs: [
                        "If you believe that information we hold about you is incorrect, if you have concerns about how we are handling your personal data, or if you changed your mind about our usage of your data, please email us at hrmd@lausgroup.com.ph and we will try to resolve those concerns.",
                    ],
                },
                {
                    heading:
                        "Changes to the Recruitment Data Protection Policy",
                    paragraphs: [
                        "LGC reserves the right to modify or amend this policy at any time and for any reason. However, LGC commits to ensure that the privacy rights of individuals are maintained.",
                    ],
                },
                {
                    heading: "Contact our Privacy Office",
                    paragraphs: [
                        "We welcome your enquiries or comments about our Recruitment Data Protection Policy and any queries or concerns that you may have about this website.",
                    ],
                },
            ],
        },
    ];

    // Who to email, shown in the contact box at the bottom
    const CONTACTS = [
        {
            label: "Data Protection Officer",
            description:
                "Personal data, marketing and general privacy concerns",
            email: "webinquiry@lausgroup.com.ph",
        },
        {
            label: "Human Resources",
            description: "Personal data shared through job applications",
            email: "hrmd@lausgroup.com.ph",
        },
    ];

    return (
        <>
            <SEO
                title="Privacy Policy"
                description="Read the LausGroup privacy policy: how we collect, use and protect your personal information."
            />
            <Header />
            <main className="w-full max-w-full bg-neutral-100 text-neutral-900">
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
                                <li aria-current="page" className="text-white">
                                    Privacy policy
                                </li>
                            </ol>
                        </nav>

                        <h1 className="mt-8 text-4xl font-bold uppercase leading-none md:text-6xl">
                            Privacy policy
                        </h1>
                        <p className="mt-4 max-w-2xl text-lg text-neutral-300">
                            How LausGroup of Companies collects, uses and
                            protects your personal data under the Data Privacy
                            Act of 2012.
                        </p>
                    </div>
                </section>

                <div className="container mx-auto space-y-8 px-4 py-10 md:py-14">
                    {/* One card per policy */}
                    {POLICIES.map((policy) => (
                        <section
                            key={policy.title}
                            className="rounded-md bg-white p-6 shadow-sm ring-1 ring-neutral-200 md:p-10"
                        >
                            <h2 className="border-b-2 border-red-600 pb-3 text-2xl font-bold uppercase md:text-3xl">
                                {policy.title}
                            </h2>

                            {/* Intro */}
                            <div className="mt-6 max-w-4xl space-y-4 leading-relaxed text-neutral-700">
                                {policy.intro.map((paragraph) => (
                                    <p key={paragraph}>{paragraph}</p>
                                ))}
                            </div>

                            {/* Sections */}
                            <div className="mt-8 max-w-4xl space-y-8">
                                {policy.sections.map((section) => (
                                    <div key={section.heading}>
                                        <h3 className="text-lg font-bold text-neutral-900">
                                            {section.heading}
                                        </h3>

                                        <div className="mt-2 space-y-4 leading-relaxed text-neutral-700">
                                            {/* First paragraph */}
                                            <p>{section.paragraphs[0]}</p>

                                            {/* Bullet list, if this section has one */}
                                            {section.list && (
                                                <ul className="space-y-2">
                                                    {section.list.map(
                                                        (item) => (
                                                            <li
                                                                key={item}
                                                                className="flex items-start gap-3"
                                                            >
                                                                <span
                                                                    aria-hidden="true"
                                                                    className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-red-600"
                                                                />
                                                                {item}
                                                            </li>
                                                        ),
                                                    )}
                                                </ul>
                                            )}

                                            {/* The other paragraphs */}
                                            {section.paragraphs
                                                .slice(1)
                                                .map((paragraph) => (
                                                    <p key={paragraph}>
                                                        {paragraph}
                                                    </p>
                                                ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    ))}

                    {/* Contact box */}
                    <section className="rounded-md bg-neutral-900 p-6 text-white md:p-10">
                        <h2 className="text-2xl font-bold uppercase md:text-3xl">
                            Questions about your data?
                        </h2>
                        <ul className="mt-6 grid gap-4 md:grid-cols-2">
                            {CONTACTS.map((contact) => (
                                <li
                                    key={contact.email}
                                    className="flex gap-4 rounded-md bg-white/5 p-5 ring-1 ring-white/10"
                                >
                                    <Mail
                                        className="mt-0.5 h-5 w-5 shrink-0 text-red-500"
                                        aria-hidden="true"
                                    />
                                    <div className="min-w-0">
                                        <p className="font-bold">
                                            {contact.label}
                                        </p>
                                        <p className="mt-1 text-sm text-neutral-400">
                                            {contact.description}
                                        </p>
                                        <a
                                            href={`mailto:${contact.email}`}
                                            className="mt-2 inline-block break-all font-semibold text-red-400 underline underline-offset-4 hover:text-red-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500"
                                        >
                                            {contact.email}
                                        </a>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </section>
                </div>
            </main>
            <Footer />
        </>
    );
}
