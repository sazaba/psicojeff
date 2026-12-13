import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  MessageCircle,
} from "lucide-react";
import Navbar from "@/app/components/ui/Navbar";
import Footer from "@/app/components/sections/Footer";
import AnimatedPsychologistPhoto from "@/app/components/ui/AnimatedPsychologistPhoto";
import AnimatedLineIcon from "@/app/components/ui/AnimatedLineIcon";
import { AUTHOR_NAME, SITE_URL } from "@/lib/seo/metadata";

export interface CityFocusCard {
  title: string;
  body: string;
}

export interface CityBulletItem {
  lead: string;
  text: string;
}

export interface CityFramingDetail {
  label: string;
  value: string;
}

export interface CityFaqItem {
  question: string;
  answer: string;
}

export interface CityCrossLink {
  ariaLabel: string;
  prefix: string;
  linkText: string;
  suffix?: string;
  href: string;
}

export interface CityOnlineServicePageProps {
  canonicalPath: string;
  cityName: string;
  department: string;
  breadcrumbLabel: string;
  eyebrow: string;
  serviceName: string;
  serviceType: string;
  serviceDescription: string;
  h1: string;
  subtitle: string;
  introParagraphs: string[];
  heroCtaLabel: string;
  heroMetaNote: string;
  photoAlt: string;
  whatsappHref: string;
  focusSection: {
    heading: string;
    lead: string;
    cards: CityFocusCard[];
  };
  reasonsSection: {
    heading: string;
    lead: string;
    bullets: CityBulletItem[];
  };
  clinicalFramingSection: {
    heading: string;
    paragraphs: string[];
    details: CityFramingDetail[];
  };
  faqsHeading: string;
  faqs: CityFaqItem[];
  crossLink: CityCrossLink;
  finalCta: {
    heading: string;
    text: string;
    buttonLabel: string;
  };
}

export default function CityOnlineServicePage({
  canonicalPath,
  cityName,
  department,
  breadcrumbLabel,
  eyebrow,
  serviceName,
  serviceType,
  serviceDescription,
  h1,
  subtitle,
  introParagraphs,
  heroCtaLabel,
  heroMetaNote,
  photoAlt,
  whatsappHref,
  focusSection,
  reasonsSection,
  clinicalFramingSection,
  faqsHeading,
  faqs,
  crossLink,
  finalCta,
}: CityOnlineServicePageProps) {
  const canonicalUrl = `${SITE_URL}${canonicalPath}`;
  const personId = `${SITE_URL}/#person`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${canonicalUrl}#service`,
        url: canonicalUrl,
        name: serviceName,
        serviceType,
        description: serviceDescription,
        inLanguage: "es-CO",
        provider: {
          "@type": "Person",
          "@id": personId,
          name: AUTHOR_NAME,
          jobTitle: "Psicólogo",
          url: SITE_URL,
        },
        areaServed: {
          "@type": "City",
          name: cityName,
          containedInPlace: {
            "@type": "AdministrativeArea",
            name: department,
            containedInPlace: {
              "@type": "Country",
              name: "Colombia",
            },
          },
        },
        availableChannel: {
          "@type": "ServiceChannel",
          serviceUrl: canonicalUrl,
          availableLanguage: {
            "@type": "Language",
            name: "Spanish",
          },
        },
        offers: {
          "@type": "Offer",
          price: "100000",
          priceCurrency: "COP",
          availability: "https://schema.org/InStock",
          url: canonicalUrl,
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${canonicalUrl}#faq`,
        url: canonicalUrl,
        inLanguage: "es-CO",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${canonicalUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Inicio",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Psicoterapia online",
            item: `${SITE_URL}/psicoterapia-online`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: breadcrumbLabel,
            item: canonicalUrl,
          },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#fffcf8] text-stone-700">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Navbar />

      <main>
        <section className="overflow-x-clip border-b border-stone-200/70 bg-gradient-to-b from-teal-50/60 to-[#fffcf8] px-6 pb-16 pt-32 md:pb-20 md:pt-40">
          <div className="mx-auto max-w-6xl">
            <nav
              aria-label="Migas de pan"
              className="mb-8 text-sm text-stone-500"
            >
              <Link href="/" className="transition-colors hover:text-teal-700">
                Inicio
              </Link>
              <span className="mx-2" aria-hidden="true">
                /
              </span>
              <Link
                href="/psicoterapia-online"
                className="transition-colors hover:text-teal-700"
              >
                Psicoterapia online
              </Link>
              <span className="mx-2" aria-hidden="true">
                /
              </span>
              <span aria-current="page" className="text-stone-700">
                {breadcrumbLabel}
              </span>
            </nav>

            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-7">
                <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-teal-700">
                  {eyebrow}
                </p>

                <h1 className="font-serif text-4xl font-semibold leading-[1.12] tracking-[-0.02em] text-stone-950 md:text-5xl">
                  {h1}
                </h1>

                <p className="mt-5 text-lg font-medium leading-8 text-stone-800 md:text-xl">
                  {subtitle}
                </p>

                <div className="mt-6 space-y-4 text-base leading-8 text-stone-600 md:text-lg">
                  {introParagraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-teal-700 px-7 py-3.5 text-sm font-bold !text-white shadow-[0_12px_30px_-14px_rgba(15,118,110,0.65)] transition hover:-translate-y-0.5 hover:bg-teal-800 hover:!text-white visited:!text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-300"
                  >
                    <MessageCircle size={18} aria-hidden="true" />
                    {heroCtaLabel}
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>

                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-stone-500">
                    {heroMetaNote}
                  </span>
                </div>
              </div>

              <div className="flex justify-center lg:col-span-5 lg:justify-end">
                <AnimatedPsychologistPhoto
                  src="/images/psicoterapia-online-jefferson-bastidas.webp"
                  alt={photoAlt}
                  priority
                  showBackdropGlow
                  aspectClassName="aspect-[3/4]"
                  sizes="(max-width: 640px) 260px, (max-width: 1024px) 320px, 380px"
                  className="mx-auto max-w-[260px] sm:max-w-[320px] lg:mx-0 lg:max-w-[380px]"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="px-6 py-16 md:py-20">
          <div className="mx-auto max-w-4xl space-y-16">
            <section>
              <h2 className="font-serif text-3xl font-semibold leading-tight text-stone-950 md:text-4xl">
                {focusSection.heading}
              </h2>
              <p className="mt-5 text-base leading-8 text-stone-600 md:text-lg">
                {focusSection.lead}
              </p>

              <div className="mt-8 space-y-6">
                {focusSection.cards.map((card) => (
                  <div
                    key={card.title}
                    className="rounded-2xl border border-stone-200/80 bg-white p-6 shadow-sm md:p-7"
                  >
                    <h3 className="font-serif text-xl font-semibold text-stone-900 md:text-2xl">
                      {card.title}
                    </h3>
                    <p className="mt-3 text-base leading-7 text-stone-600">
                      {card.body}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="font-serif text-3xl font-semibold leading-tight text-stone-950 md:text-4xl">
                {reasonsSection.heading}
              </h2>
              <p className="mt-5 text-base leading-8 text-stone-600 md:text-lg">
                {reasonsSection.lead}
              </p>

              <ul className="mt-6 space-y-4 text-base leading-7 text-stone-700 md:text-[17px]">
                {reasonsSection.bullets.map((item, index) => (
                  <li key={item.lead} className="flex items-start gap-3">
                    <AnimatedLineIcon delayMs={Math.min(index, 4) * 70} className="mt-1 shrink-0">
                      <CheckCircle2
                        size={20}
                        className="text-teal-700"
                        aria-hidden="true"
                      />
                    </AnimatedLineIcon>
                    <span>
                      <strong className="font-bold text-stone-900">
                        {item.lead}{" "}
                      </strong>
                      {item.text}
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-3xl border border-stone-200/80 bg-white p-7 shadow-sm md:p-9">
              <h2 className="font-serif text-3xl font-semibold leading-tight text-stone-950 md:text-4xl">
                {clinicalFramingSection.heading}
              </h2>

              <div className="mt-5 space-y-4 text-base leading-8 text-stone-600 md:text-lg">
                {clinicalFramingSection.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <dl className="mt-8 grid gap-4 sm:grid-cols-2">
                {clinicalFramingSection.details.map((detail) => (
                  <div
                    key={detail.label}
                    className="rounded-2xl border border-teal-100/90 bg-teal-50/40 p-5"
                  >
                    <dt className="text-xs font-bold uppercase tracking-[0.14em] text-teal-800">
                      {detail.label}
                    </dt>
                    <dd className="mt-2 text-base font-medium leading-7 text-stone-800">
                      {detail.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          </div>
        </section>

        <section className="border-t border-stone-200/70 bg-stone-50/70 px-6 py-16 md:py-20">
          <div className="mx-auto max-w-4xl">
            <h2 className="font-serif text-3xl font-semibold leading-tight text-stone-950 md:text-4xl">
              {faqsHeading}
            </h2>

            <div className="mt-8 space-y-4">
              {faqs.map((faq) => (
                <article
                  key={faq.question}
                  className="rounded-2xl border border-stone-200/80 bg-white p-6 shadow-sm md:p-7"
                >
                  <h3 className="font-serif text-xl font-semibold leading-snug text-stone-900">
                    {faq.question}
                  </h3>
                  <p className="mt-3 text-base leading-7 text-stone-600">
                    {faq.answer}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 py-16 md:py-20">
          <div className="mx-auto max-w-4xl space-y-10">
            <aside
              aria-label={crossLink.ariaLabel}
              className="rounded-2xl border border-teal-100 bg-teal-50/50 px-6 py-5 text-sm leading-7 text-stone-700 md:px-7"
            >
              <p>
                {crossLink.prefix}{" "}
                <Link
                  href={crossLink.href}
                  className="inline-flex items-center gap-1 font-bold text-teal-800 underline decoration-teal-300 underline-offset-4 transition-colors hover:text-teal-950"
                >
                  {crossLink.linkText}
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
                {crossLink.suffix ? ` ${crossLink.suffix}` : ""}
              </p>
            </aside>

            <div className="relative overflow-hidden rounded-[2rem] border border-[#D2E5DF] bg-gradient-to-br from-[#EDF6F3] to-[#FAF7F2] px-7 py-12 text-center text-[#1F2E2B] shadow-sm md:px-12 md:py-16">
              <div
                className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#1C7A6C]/10 blur-3xl"
                aria-hidden="true"
              />
              <div className="relative mx-auto max-w-2xl">
                <h2 className="font-serif text-3xl font-semibold leading-tight text-[#1F2E2B] md:text-4xl">
                  {finalCta.heading}
                </h2>
                <p className="mt-4 text-base leading-8 text-[#4B5D59] md:text-lg">
                  {finalCta.text}
                </p>
                <div className="mt-8">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-[#1C7A6C] px-7 py-3.5 text-sm font-bold !text-white shadow-md shadow-[#1C7A6C]/20 transition hover:-translate-y-0.5 hover:bg-[#156357] hover:!text-white visited:!text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#B8D5CC]"
                  >
                    <MessageCircle size={18} aria-hidden="true" />
                    {finalCta.buttonLabel}
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
