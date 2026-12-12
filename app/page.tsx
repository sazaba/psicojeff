import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import Navbar from "@/app/components/ui/Navbar";
import Hero from "@/app/components/sections/Hero";
import PainPoints from "@/app/components/sections/PainPoints";
import CalmaVitalizadaSolar from "@/components/CalmaVitalizadaSolar";
import ProfessionalProfile from "@/app/components/sections/ProfessionalProfile";
import ValueProposition from "@/app/components/sections/ValueProposition";
import TargetAudience from "@/app/components/sections/TargetAudience";
import FAQ from "@/app/components/sections/Faq";
import Footer from "@/app/components/sections/Footer";
import dynamic from "next/dynamic";

const siteUrl = "https://psicologojeffersonbastidas.com";
const personImage = `${siteUrl}/images/jefferson-bastidas-psicologo-manizales.webp`;
const homeSocialImage = `${siteUrl}/Logo.webp`;

export const metadata: Metadata = {
  title: {
    absolute: "Psicólogo en Manizales | Jefferson Bastidas",
  },
  description:
    "Psicólogo en Manizales y psicoterapia online para adultos en Colombia. Acompañamiento en ansiedad, estrés y regulación emocional con enfoque ACT y DBT.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Psicólogo en Manizales | Jefferson Bastidas",
    description:
      "Atención psicológica para adultos en Manizales y online, con enfoque en terapias contextuales, ACT y DBT.",
    url: "/",
    siteName: "Jefferson Bastidas Psicólogo",
    locale: "es_CO",
    type: "website",
    images: [
      {
        url: homeSocialImage,
        type: "image/webp",
        alt: "Logo de Jefferson Bastidas Psicólogo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Psicólogo en Manizales | Jefferson Bastidas",
    description:
      "Atención psicológica para adultos en Manizales y online, con enfoque en terapias contextuales, ACT y DBT.",
    images: [homeSocialImage],
  },
};

const BlogCarousel = dynamic(() => import("@/app/components/sections/BlogCarousel"));
const Testimonials = dynamic(() => import("@/app/components/sections/Testimonials"));
const Location = dynamic(() => import("@/app/components/sections/Location"), {
  loading: () => <div className="min-h-[680px] w-full bg-stone-50 animate-pulse rounded-3xl" />,
});

export const revalidate = 86400;

async function getReviewCount() {
  try {
    const config = await prisma.siteConfig.findFirst();
    return config?.reviewCount ?? 88;
  } catch (error) {
    console.error("Error cargando reseñas:", error);
    return 88;
  }
}

export default async function Home() {
  const reviewCount = await getReviewCount();

  const personId = `${siteUrl}/#person`;
  const websiteId = `${siteUrl}/#website`;
  const santaElenaId = `${siteUrl}/#sede-santa-elena`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: "Jefferson Bastidas Mejía",
        jobTitle: "Psicólogo",
        image: personImage,
        url: siteUrl,
        knowsAbout: [
          "Terapia de Aceptación y Compromiso (ACT)",
          "Terapia Dialéctico Conductual (DBT)",
          "Terapias Contextuales de Tercera Generación",
          "Psicología Clínica Basada en la Evidencia",
          "Riesgo psicosocial laboral",
          "Bienestar emocional en el trabajo",
        ],
        worksFor: { "@id": santaElenaId },
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: siteUrl,
        name: "Jefferson Bastidas Psicólogo",
        inLanguage: "es-CO",
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfessionalService",
        "@id": santaElenaId,
        name: "Consulta psicológica Jefferson Bastidas Mejía - Centro Médico Santa Elena",
        url: siteUrl,
        image: personImage,
        priceRange: "$100.000 COP",
        founder: { "@id": personId },
        address: {
          "@type": "PostalAddress",
          streetAddress: "Avenida Paralela # 49-46",
          addressLocality: "Manizales",
          addressRegion: "Caldas",
          addressCountry: "CO",
        },
        areaServed: [
          {
            "@type": "City",
            name: "Manizales",
          },
          {
            "@type": "Country",
            name: "Colombia",
          },
        ],
      },
    ],
  };

  return (
    <div className="relative flex flex-col gap-0 scroll-smooth">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Navbar />

      <main className="flex-1">
        <section id="inicio">
          <Hero />
        </section>

        <section id="motivos">
          <PainPoints />
        </section>

        <CalmaVitalizadaSolar />

        <section>
          <TargetAudience />
        </section>

        <section id="sobre-mi">
          <ProfessionalProfile />
        </section>

        <section id="diferencial">
          <ValueProposition />
        </section>

        <section id="ubicacion">
          <Location />
        </section>

        <section id="testimonios">
          <Testimonials dbReviewCount={reviewCount} />
        </section>

        <section id="faq">
          <FAQ />
        </section>

        <section id="blog">
          <BlogCarousel />
        </section>
      </main>

      <section id="contacto">
        <Footer />
      </section>
    </div>
  );
}
