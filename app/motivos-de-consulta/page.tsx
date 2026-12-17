import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  CloudRain,
  Compass,
  Feather,
  Flame,
  MessageCircle,
  Moon,
  Scale,
  ShieldAlert,
  ShieldCheck,
  Waves,
  type LucideIcon,
} from "lucide-react";
import Navbar from "@/app/components/ui/Navbar";
import Footer from "@/app/components/sections/Footer";
import AnimatedLineIcon from "@/app/components/ui/AnimatedLineIcon";
import { buildSeoMetadata, SITE_URL } from "@/lib/seo/metadata";

export const metadata: Metadata = buildSeoMetadata({
  title: "Motivos de consulta | Psicoterapia individual para adultos",
  description:
    "Conoce los motivos de consulta en psicoterapia individual para adultos: ansiedad, estrés laboral y burnout, insomnio, depresión, regulación emocional, bloqueo, duelos, autocrítica y límites. Enfoque ACT y DBT online en Colombia y presencial en Manizales.",
  path: "/motivos-de-consulta",
});

type MotivoItem = {
  title: string;
  text: string;
  icon: LucideIcon;
  href: string;
  ctaLabel: string;
  external?: boolean;
};

const WHATSAPP_BASE = "https://api.whatsapp.com/send?phone=573143903651&text=";

const buildWhatsAppHref = (motivo: string) =>
  `${WHATSAPP_BASE}${encodeURIComponent(
    `Hola Jefferson, me gustaría consultar disponibilidad para iniciar psicoterapia individual por ${motivo}.`
  )}`;

const motivos: MotivoItem[] = [
  {
    href: "/servicios/terapia-ansiedad-adultos",
    title: "Ansiedad y Pánico",
    text: "Sensación de alerta permanente, preocupaciones constantes, anticipación catastrófica o episodios de pánico que interfieren con tu vida cotidiana.",
    icon: ShieldAlert,
    ctaLabel: "Ver servicio de ansiedad",
  },
  {
    href: "/servicios/estres-laboral-burnout",
    title: "Estrés Laboral y Burnout",
    text: "Sobrecarga sostenida, agotamiento físico y emocional profundo o desgaste laboral que dificulta desconectarte y sostener tu ritmo diario.",
    icon: Flame,
    ctaLabel: "Ver servicio de burnout",
  },
  {
    href: "/insomnio-manizales",
    title: "Insomnio y Rumiación",
    text: "Dificultad para conciliar o mantener el sueño cuando la mente sigue activa por la noche y los pensamientos repetitivos impiden descansar.",
    icon: Moon,
    ctaLabel: "Explorar tema",
  },
  {
    href: "/depresion-manizales",
    title: "Depresión y Vacío",
    text: "Ánimo bajo persistente, pérdida de vitalidad, desconexión con actividades que antes tenían sentido o una sensación constante de vacío.",
    icon: CloudRain,
    ctaLabel: "Explorar tema",
  },
  {
    href: "/terapia-dialectico-conductual-dbt",
    title: "Desregulación Emocional e Irritabilidad",
    text: "Emociones intensas que escalan con rapidez, impulsividad, frustración difícil de sostener y dificultad para volver a un estado de calma.",
    icon: Waves,
    ctaLabel: "Ver enfoque DBT",
  },
  {
    href: "/terapias-contextuales-act",
    title: "Bloqueo, Claridad y Dirección",
    text: "Estancamiento frente a decisiones importantes, evitación persistente o necesidad de reconectar tus acciones cotidianas con tus valores personales.",
    icon: Compass,
    ctaLabel: "Ver enfoque ACT",
  },
  {
    href: buildWhatsAppHref("duelos, pérdidas y transiciones vitales"),
    title: "Duelos, Pérdidas y Transiciones Vitales",
    text: "Acompañamiento individual para atravesar pérdidas significativas, rupturas, migración o cambios de etapa sin quedar atrapado en la evitación.",
    icon: Feather,
    ctaLabel: "Consultar por WhatsApp",
    external: true,
  },
  {
    href: buildWhatsAppHref("autocrítica severa, culpa y perfeccionismo"),
    title: "Autocrítica Severa, Culpa y Perfeccionismo",
    text: "Autoexigencia rígida, diálogo interno punitivo o culpa persistente que desgastan tu bienestar y te impiden actuar con flexibilidad.",
    icon: Scale,
    ctaLabel: "Consultar por WhatsApp",
    external: true,
  },
  {
    href: buildWhatsAppHref("límites personales y desgaste en relaciones"),
    title: "Límites Personales y Desgaste Relacional",
    text: "Dificultad para decir no, miedo al conflicto o sobrecarga en tus vínculos, abordado estrictamente desde tu proceso individual y habilidades interpersonales.",
    icon: ShieldCheck,
    ctaLabel: "Consultar por WhatsApp",
    external: true,
  },
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${SITE_URL}/motivos-de-consulta#webpage`,
      url: `${SITE_URL}/motivos-de-consulta`,
      name: "Motivos de consulta | Psicoterapia individual para adultos",
      description:
        "Listado de motivos de consulta en psicoterapia individual para adultos con enfoque en terapias contextuales de tercera generación (ACT y DBT).",
      inLanguage: "es-CO",
      mainEntity: {
        "@type": "ItemList",
        itemListElement: motivos.map((motivo, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: motivo.title,
          description: motivo.text,
          ...(motivo.external ? {} : { url: `${SITE_URL}${motivo.href}` }),
        })),
      },
    },
    {
      "@type": "BreadcrumbList",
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
          name: "Motivos de consulta",
          item: `${SITE_URL}/motivos-de-consulta`,
        },
      ],
    },
  ],
};

export default function MotivosDeConsultaPage() {
  return (
    <div className="min-h-screen bg-[#f7f7f5] text-stone-800">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Navbar />

      <main>
        <section className="px-6 pb-14 pt-36 md:pb-18 md:pt-40">
          <div className="mx-auto max-w-6xl">
            <nav aria-label="Migas de pan" className="mb-8 text-sm text-stone-500">
              <Link href="/" className="transition-colors hover:text-teal-700">Inicio</Link>
              <span className="mx-2" aria-hidden="true">/</span>
              <span aria-current="page" className="text-stone-700">Motivos de consulta</span>
            </nav>

            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-12">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-teal-700">
                  Motivos de consulta
                </p>
                <h1 className="mt-4 max-w-4xl font-serif text-4xl leading-[0.98] tracking-[-0.035em] text-stone-950 sm:text-5xl md:text-6xl">
                  Acompañamiento psicológico según lo que estás viviendo
                </h1>
                <p className="mt-7 max-w-3xl text-base leading-8 text-stone-600 md:text-lg">
                  Psicoterapia individual exclusiva para adultos desde terapias de
                  tercera generación (ACT y DBT), regulación emocional y acciones
                  orientadas a valores. Explora los principales motivos de consulta
                  para valorar si este espacio es pertinente para tu momento actual,
                  en modalidad online para toda Colombia o presencial en Manizales.
                </p>
              </div>

              <div className="mx-auto w-full max-w-[260px] lg:max-w-none">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[2rem] border border-white bg-stone-200 shadow-lg">
                  <Image
                    src="/images/motivos-de-consulta-psicologia-manizales.webp"
                    alt="Modelo anatómico de un cerebro sobre el escritorio del consultorio junto a una vela cálida encendida"
                    fill
                    className="object-cover object-[50%_60%]"
                    sizes="(max-width: 1024px) 260px, 280px"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="px-6 pb-24">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-5 md:grid-cols-3">
            {motivos.map((motivo, index) => {
              const Icon = motivo.icon;
              const cardClasses =
                "group relative flex h-full flex-col justify-between overflow-hidden rounded-[2rem] border border-white bg-white/80 p-6 shadow-[0_20px_60px_-42px_rgba(15,23,42,0.38)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-teal-200 hover:shadow-[0_28px_70px_-38px_rgba(13,148,136,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 md:p-7";

              const cardContent = (
                <>
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#D2E5DF] bg-[#EAF4F1] text-[#1C7A6C]">
                        <AnimatedLineIcon delayMs={(index % 3) * 75}>
                          <Icon size={20} strokeWidth={1.7} aria-hidden="true" />
                        </AnimatedLineIcon>
                      </span>
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#DCE8E3] bg-white text-[#4B5D59] transition-all group-hover:border-[#1C7A6C] group-hover:bg-[#1C7A6C] group-hover:text-white">
                        {motivo.external ? (
                          <MessageCircle size={17} aria-hidden="true" />
                        ) : (
                          <ArrowUpRight size={17} aria-hidden="true" />
                        )}
                      </span>
                    </div>

                    <h2 className="mt-10 font-serif text-2xl leading-snug tracking-[-0.02em] text-stone-950">
                      {motivo.title}
                    </h2>
                    <p className="mt-3 text-sm leading-7 text-stone-600 md:text-[15px]">
                      {motivo.text}
                    </p>
                  </div>

                  <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-700 group-hover:text-teal-900">
                    {motivo.ctaLabel}
                  </span>
                </>
              );

              if (motivo.external) {
                return (
                  <a
                    key={motivo.title}
                    href={motivo.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cardClasses}
                  >
                    {cardContent}
                  </a>
                );
              }

              return (
                <Link
                  key={motivo.title}
                  href={motivo.href}
                  className={cardClasses}
                >
                  {cardContent}
                </Link>
              );
            })}
          </div>
          <div className="mx-auto mt-12 max-w-6xl rounded-[2rem] border border-teal-100 bg-white p-7 shadow-sm md:p-10">
            <div className="grid gap-7 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-700">Atención por videollamada</p>
                <h2 className="mt-3 font-serif text-2xl text-stone-950 md:text-3xl">
                  Psicoterapia online para adultos en toda Colombia
                </h2>
                <p className="mt-3 max-w-2xl leading-7 text-stone-600">
                  Si buscas acompañamiento psicológico virtual desde Bogotá, Medellín,
                  Cali, Pereira, Armenia (Quindío), el Eje Cafetero o cualquier otra ciudad de Colombia,
                  conoce cómo funciona la modalidad online y cómo solicitar información.
                  El consultorio presencial se encuentra únicamente en Manizales.
                </p>
              </div>
              <Link
                href="/psicoterapia-online"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-teal-700 px-6 py-3 text-center text-sm font-bold text-white transition hover:bg-teal-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-200"
              >
                Conocer psicoterapia online <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
