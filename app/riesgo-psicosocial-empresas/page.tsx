import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  GraduationCap,
  Lock,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import Headerpsicojeff from "@/app/assets/Headerpsicojeff.webp";
import orbitStyles from "@/app/components/sections/HeroOrbit.module.css";
import Navbar from "@/app/components/ui/Navbar";
import Footer from "@/app/components/sections/Footer";
import AnimatedLineIcon from "@/app/components/ui/AnimatedLineIcon";
import { buildSeoMetadata, SITE_URL } from "@/lib/seo/metadata";

const WHATSAPP_URL = `https://api.whatsapp.com/send?phone=573143903651&text=${encodeURIComponent(
  "Hola Jefferson, te escribo en nombre de mi empresa para solicitar diagnóstico o cotización sobre servicios corporativos (intervención post-batería de riesgo psicosocial, talleres de entrenamiento práctico o paquetes B2B de psicoterapia)."
)}`;

export const metadata = buildSeoMetadata({
  title: "Gestión e intervención de riesgo psicosocial para empresas",
  description:
    "Intervención post-batería de riesgo psicosocial, entrenamiento práctico para equipos y paquetes B2B de psicoterapia clínica para empresas en Colombia.",
  path: "/riesgo-psicosocial-empresas",
});

const b2bServiceItems = [
  {
    icon: ClipboardCheck,
    number: "01",
    category: "Ejecución de hallazgos",
    title: "Intervención post-batería y aplicación diagnóstica",
    text: "Dirigida a empresas que ya aplicaron la batería de riesgo psicosocial con su ARL o un proveedor externo, pero necesitan ejecutar planes de intervención conductual reales sobre áreas y dominios con riesgo alto o muy alto, más allá de archivar un informe. También se realiza la aplicación técnica de la batería cuando se requiere diagnóstico inicial o actualización.",
    detail: "Soluciona el vacío post-diagnóstico con acciones focalizadas en los hallazgos.",
  },
  {
    icon: GraduationCap,
    number: "02",
    category: "Entrenamiento aplicado",
    title: "Programas corporativos de entrenamiento práctico",
    text: "Ciclos y talleres técnicos diseñados para resolver problemas operativos concretos: manejo del estrés bajo presión, autorregulación emocional, comunicación asertiva para mandos medios, resolución de conflictos y primeros auxilios psicológicos. A diferencia de las charlas masivas genéricas de una hora, se enfocan en cambios medibles en equipos específicos.",
    detail: "Intervención por grupos focalizados orientada a resultados observables en la operación.",
  },
  {
    icon: Lock,
    number: "03",
    category: "Acompañamiento clínico B2B",
    title: "Paquetes B2B de psicoterapia para colaboradores",
    text: "Paquetes cerrados de psicoterapia individual para adultos financiados por la empresa, orientados a líderes, coordinadores o colaboradores clave que atraviesan desgaste laboral o crisis con impacto directo en la operación. Respaldados por terapias contextuales de tercera generación (ACT y DBT) bajo estricta confidencialidad clínica.",
    detail: "Reserva clínica absoluta: la empresa administra el paquete, nunca accede al contenido de las sesiones.",
  },
];

const trainingTopics = [
  "Manejo del estrés bajo presión en áreas de alta demanda operativa.",
  "Autorregulación emocional aplicada a la toma de decisiones y jornadas críticas.",
  "Comunicación asertiva y gestión de conversaciones difíciles para mandos medios.",
  "Resolución de conflictos en equipos con fricción operativa recurrente.",
  "Primeros auxilios psicológicos y pautas de contención ante incidentes laborales.",
];

const steps = [
  "Revisión del punto de partida: lectura de resultados previos de batería (ARL o proveedor externo) o definición del alcance para una nueva aplicación.",
  "Priorización técnica de áreas, cargos y dominios con exposición en riesgo alto o muy alto.",
  "Diseño del plan según necesidad operativa: intervención post-batería, entrenamiento práctico o paquetes B2B de psicoterapia.",
  "Ejecución focalizada con equipos, mandos medios o colaboradores clave, resguardando siempre la confidencialidad clínica.",
  "Seguimiento de indicadores de participación, transferencia práctica y ajuste frente a barreras reales del entorno laboral.",
  "Entrega de informe ejecutivo de gestión y recomendaciones de monitoreo continuo para el SG-SST.",
];

const faqs = [
  {
    question: "¿Podemos contratar la intervención si ya aplicamos la batería con la ARL u otro proveedor?",
    answer:
      "Sí. La línea de intervención post-batería está pensada específicamente para organizaciones que ya cuentan con un diagnóstico y necesitan ejecutar planes de intervención conductual reales sobre las áreas y dominios con riesgo alto o muy alto, en lugar de dejar el informe archivado.",
  },
  {
    question: "¿En qué se diferencian los programas de entrenamiento práctico de una charla tradicional?",
    answer:
      "A diferencia de las charlas masivas genéricas de una hora, los programas se estructuran como ciclos o talleres prácticos para equipos específicos alrededor de problemas operativos concretos —estrés bajo presión, autorregulación emocional, comunicación asertiva para mandos medios, resolución de conflictos y primeros auxilios psicológicos—, con foco en cambios medibles.",
  },
  {
    question: "¿Cómo se garantiza la confidencialidad en los paquetes B2B de psicoterapia?",
    answer:
      "La empresa financia paquetes cerrados de psicoterapia individual para adultos dirigidos a líderes, coordinadores o colaboradores clave. El proceso se rige por el secreto profesional clínico: la organización recibe únicamente información administrativa sobre el uso del paquete, nunca datos clínicos ni contenido de las sesiones.",
  },
  {
    question: "¿Qué enfoque clínico respalda la psicoterapia B2B y la consulta privada?",
    answer:
      "El acompañamiento clínico se apoya en terapias contextuales de tercera generación basadas en la evidencia, principalmente Terapia de Aceptación y Compromiso (ACT) y herramientas de Terapia Dialéctico Conductual (DBT). La atención corresponde exclusivamente a psicoterapia individual para adultos; no se realiza terapia de pareja ni de familia.",
  },
  {
    question: "¿También realizan la aplicación de la batería de riesgo psicosocial?",
    answer:
      "Sí. Cuando la organización requiere levantar su diagnóstico por primera vez o actualizar la medición vigente, se acompaña la planeación, aplicación, procesamiento e interpretación técnica de la batería de riesgo psicosocial según el alcance acordado.",
  },
  {
    question: "¿Qué relación tienen estos servicios con las Resoluciones 2646 de 2008 y 2764 de 2022?",
    answer:
      "La Resolución 2646 de 2008 define las responsabilidades de identificación, evaluación, prevención, intervención y monitoreo permanente del riesgo psicosocial en el trabajo. La Resolución 2764 de 2022 adopta la batería de instrumentos, la guía técnica general y los protocolos específicos que orientan tanto la evaluación como la ejecución posterior.",
  },
];

export default function RiesgoPsicosocialEmpresasPage() {
  const pageUrl = `${SITE_URL}/riesgo-psicosocial-empresas`;
  const personId = `${SITE_URL}/#person`;

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: "Gestión e intervención de riesgo psicosocial para empresas",
        description:
          "Intervención post-batería de riesgo psicosocial, entrenamiento práctico para equipos y paquetes B2B de psicoterapia clínica para empresas en Colombia.",
        inLanguage: "es-CO",
        about: {
          "@type": "Thing",
          name: "Gestión e intervención de factores de riesgo psicosocial en el trabajo",
        },
      },
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: "Gestión e intervención de riesgo psicosocial y programas clínicos para empresas",
        description:
          "Intervención post-batería de riesgo psicosocial, programas corporativos de entrenamiento práctico, paquetes B2B de psicoterapia individual (ACT/DBT) y aplicación de batería de riesgo psicosocial en Colombia.",
        serviceType: [
          "Intervención post-batería de riesgo psicosocial",
          "Aplicación de batería de riesgo psicosocial",
          "Programas corporativos de entrenamiento práctico",
          "Paquetes B2B de psicoterapia individual para colaboradores",
        ],
        provider: {
          "@type": "Person",
          "@id": personId,
          name: "Jefferson Bastidas Mejía",
          jobTitle: "Psicólogo y especialista en Salud Ocupacional",
          url: `${SITE_URL}/sobre-jefferson-bastidas`,
        },
        areaServed: {
          "@type": "Country",
          name: "Colombia",
        },
        audience: {
          "@type": "BusinessAudience",
          audienceType: "Empresas, áreas de talento humano y equipos de SG-SST",
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Líneas de servicio para empresas",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Intervención post-batería y aplicación de batería de riesgo psicosocial",
                description:
                  "Ejecución de planes de intervención conductual sobre hallazgos de riesgo alto o muy alto tras evaluaciones realizadas con ARL o proveedor externo, y aplicación técnica de la batería bajo Resoluciones 2646 de 2008 y 2764 de 2022.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Programas corporativos de entrenamiento práctico",
                description:
                  "Ciclos y talleres focalizados en manejo del estrés bajo presión, autorregulación emocional, comunicación asertiva para mandos medios, resolución de conflictos y primeros auxilios psicológicos.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Paquetes B2B de psicoterapia para colaboradores",
                description:
                  "Paquetes cerrados de psicoterapia individual para adultos financiados por la empresa para líderes, coordinadores y colaboradores clave, con confidencialidad clínica y enfoque en terapias de tercera generación (ACT y DBT).",
              },
            },
          ],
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
            name: "Riesgo psicosocial para empresas",
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#fffcf8] text-stone-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Navbar />

      <main>
        <section className="relative overflow-hidden px-5 sm:px-6 pt-28 sm:pt-32 md:pt-36 pb-16 md:pb-24 bg-[radial-gradient(circle_at_top_left,_rgba(20,184,166,0.12),_transparent_38%),linear-gradient(180deg,#fffcf8_0%,#f5f2ec_100%)]">
          <div className="max-w-7xl mx-auto">
            <nav aria-label="Breadcrumb" className="text-sm text-stone-500 mb-8 md:mb-10">
              <Link href="/" className="hover:text-teal-700 transition-colors">Inicio</Link>
              <span className="mx-2">/</span>
              <span>Riesgo psicosocial para empresas</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] gap-10 lg:gap-14 items-center">
              <div className="min-w-0 text-left">
                <span className="inline-flex items-center gap-2 text-teal-700 font-bold tracking-[0.18em] text-xs uppercase mb-4 md:mb-5">
                  <AnimatedLineIcon>
                    <Building2 size={17} aria-hidden="true" />
                  </AnimatedLineIcon>
                  Servicios para empresas
                </span>
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif leading-[1.04] tracking-tight text-stone-900 break-words">
                  Gestión e intervención de riesgo psicosocial para empresas
                </h1>
                <p className="mt-5 md:mt-6 text-base sm:text-lg md:text-xl leading-7 sm:leading-8 text-stone-600 max-w-2xl">
                  Acompañamiento técnico y clínico para organizaciones en Colombia que necesitan pasar del diagnóstico a la ejecución real: intervención post-batería, entrenamiento práctico para equipos, paquetes B2B de psicoterapia y aplicación de la batería de riesgo psicosocial.
                </p>

                <div className="mt-7 flex flex-col sm:flex-row gap-3.5 sm:items-center">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-teal-700 px-7 py-3.5 text-base font-bold !text-white shadow-lg shadow-teal-900/15 transition-all hover:-translate-y-0.5 hover:bg-teal-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-300"
                  >
                    Solicitar diagnóstico o cotización
                    <ArrowRight size={18} aria-hidden="true" />
                  </a>
                  <a
                    href="#servicios-empresas"
                    className="inline-flex w-full sm:w-auto items-center justify-center rounded-full border border-stone-300 bg-white/80 px-7 py-3.5 text-base font-semibold text-stone-700 transition-colors hover:border-teal-400 hover:bg-white hover:text-teal-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-200"
                  >
                    Ver líneas de servicio
                  </a>
                </div>

                <div className="mt-7 flex flex-wrap gap-2.5 text-xs sm:text-sm font-semibold text-stone-700">
                  <span className="rounded-full border border-stone-200/90 bg-white/90 px-4 py-1.5">Intervención post-batería</span>
                  <span className="rounded-full border border-stone-200/90 bg-white/90 px-4 py-1.5">Entrenamiento práctico</span>
                  <span className="rounded-full border border-stone-200/90 bg-white/90 px-4 py-1.5">Psicoterapia B2B (ACT/DBT)</span>
                  <span className="rounded-full border border-stone-200/90 bg-white/90 px-4 py-1.5">Batería y SG-SST</span>
                </div>
              </div>

              <div className="relative flex flex-col items-center lg:items-end">
                <div
                  className="pointer-events-none absolute top-10 left-1/2 -translate-x-1/2 w-3/4 h-3/4 bg-teal-200/30 rounded-full blur-[60px] -z-10 transform-gpu"
                  aria-hidden="true"
                />

                <div className="relative isolate w-full max-w-[340px] sm:max-w-[420px] lg:max-w-[460px]">
                  <div className={orbitStyles.orbitStage} aria-hidden="true">
                    <span className={orbitStyles.orbitAura} />
                    <span className={orbitStyles.orbitOuter}>
                      <span className={orbitStyles.orbitDotOuter} />
                      <span className={orbitStyles.orbitDotSecondary} />
                    </span>
                    <span className={orbitStyles.orbitInner}>
                      <span className={orbitStyles.orbitDotInner} />
                    </span>
                  </div>
                  <Image
                    src={Headerpsicojeff}
                    alt="Jefferson Bastidas Mejía, psicólogo especialista en Salud Ocupacional y riesgo psicosocial en Manizales y Eje Cafetero"
                    width={Headerpsicojeff.width}
                    height={Headerpsicojeff.height}
                    className="relative z-10 w-full h-auto object-contain drop-shadow-2xl [mask-image:linear-gradient(to_bottom,black_85%,transparent_100%)]"
                    priority
                    placeholder="blur"
                    sizes="(max-width: 640px) 340px, (max-width: 1024px) 420px, 460px"
                  />
                </div>
                <p className="relative z-10 mt-3 w-full max-w-[460px] px-4 text-center font-serif text-base sm:text-lg font-semibold italic leading-relaxed text-teal-800">
                  Jefferson Bastidas Mejía · Psicólogo y Especialista en Salud Ocupacional
                </p>
              </div>
            </div>

            <div className="mt-14 lg:mt-16 rounded-[1.75rem] md:rounded-[2rem] bg-[linear-gradient(145deg,#155e56_0%,#0f4f49_100%)] text-white p-6 sm:p-8 md:p-10 shadow-2xl shadow-teal-900/10 ring-1 ring-white/10">
              <div className="grid gap-6 lg:grid-cols-[auto_1fr] lg:items-start lg:gap-8">
                <div className="flex items-center gap-4 lg:flex-col lg:items-start">
                  <AnimatedLineIcon>
                    <ShieldCheck size={34} className="shrink-0 text-teal-200" aria-hidden="true" />
                  </AnimatedLineIcon>
                  <h2 className="text-2xl sm:text-3xl font-serif !text-white leading-tight lg:max-w-[240px]">
                    Marco técnico y normativo
                  </h2>
                </div>
                <div className="grid gap-4 md:grid-cols-2 md:gap-8">
                  <p className="!text-stone-100/90 leading-7 md:leading-8">
                    El trabajo se estructura con referencia a la Resolución 2646 de 2008, que establece responsabilidades no solo en la evaluación, sino en la intervención y el monitoreo permanente de la exposición a factores de riesgo psicosocial.
                  </p>
                  <p className="!text-stone-100/90 leading-7 md:leading-8">
                    La Resolución 2764 de 2022 adopta la batería de instrumentos, la guía técnica general y protocolos específicos para traducir los hallazgos en acciones concretas dentro del SG-SST.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="servicios-empresas" className="px-5 sm:px-6 py-20 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-3xl">
              <span className="text-xs uppercase tracking-[0.18em] font-bold text-teal-700">Líneas de servicio</span>
              <h2 id="servicios-empresas" className="mt-4 text-3xl md:text-5xl font-serif leading-tight">
                Del informe diagnóstico a la intervención conductual real
              </h2>
              <p className="mt-5 text-lg leading-8 text-stone-600">
                Cada línea corporativa atiende una brecha operativa específica y puede contratarse de forma independiente o articulada según el estado actual de tu organización. A estas se suma una línea clínica privada complementaria para referenciación o acceso directo.
              </p>
            </div>

            <div className="mt-12 overflow-hidden rounded-[1.75rem] bg-[linear-gradient(145deg,#173d38_0%,#102c29_100%)] p-4 shadow-[0_30px_80px_-50px_rgba(13,55,50,0.65)] sm:p-6 md:rounded-[2rem] md:p-8">
              <div className="grid gap-4 lg:grid-cols-3 lg:gap-5">
                {b2bServiceItems.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <article key={item.title} className="flex h-full flex-col rounded-[1.4rem] border border-white/15 bg-white/[0.045] p-6 sm:p-7">
                      <div className="flex items-center justify-between gap-4">
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-teal-200/20 bg-teal-200/10 text-teal-200">
                          <AnimatedLineIcon delayMs={index * 80}>
                            <Icon size={23} aria-hidden="true" />
                          </AnimatedLineIcon>
                        </span>
                        <span className="text-sm font-bold tracking-widest text-teal-200/75">{item.number}</span>
                      </div>
                      <p className="mt-7 text-xs font-bold uppercase tracking-[0.15em] !text-teal-200">{item.category}</p>
                      <h3 className="mt-2 font-serif text-2xl leading-tight !text-white">{item.title}</h3>
                      <p className="mt-4 text-base leading-7 !text-stone-100">{item.text}</p>
                      <p className="mt-auto border-t border-white/15 pt-5 text-sm leading-6 !text-teal-100 sm:mt-8">
                        {item.detail}
                      </p>
                    </article>
                  );
                })}
              </div>
            </div>

            <article className="mt-6 rounded-[1.75rem] md:rounded-[2rem] border border-stone-200 bg-[#fffcf8] p-6 sm:p-8 md:p-10">
              <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-10">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-teal-200 bg-teal-50 text-teal-800">
                      <AnimatedLineIcon delayMs={200}>
                        <UserRound size={20} aria-hidden="true" />
                      </AnimatedLineIcon>
                    </span>
                    <span className="text-xs font-bold uppercase tracking-[0.16em] text-teal-700">
                      04 · Línea clínica complementaria · Acceso directo o referenciación
                    </span>
                  </div>
                  <h3 className="mt-4 font-serif text-2xl sm:text-3xl leading-tight text-stone-900">
                    Psicoterapia individual privada (presencial en Manizales y online)
                  </h3>
                  <p className="mt-3 text-base leading-7 text-stone-600 max-w-3xl">
                    Para adultos que buscan acompañamiento psicológico por cuenta propia —o colaboradores que talento humano prefiere referenciar fuera de un paquete corporativo—, está disponible la consulta clínica privada presencial en Manizales y online para toda Colombia. Se atiende exclusivamente psicoterapia individual para adultos (no se presta terapia de pareja ni terapia de familia), desde terapias contextuales de tercera generación (ACT y DBT).
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
                  <Link
                    href="/psicoterapia-online"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-teal-700 bg-teal-700 px-6 py-3 text-sm font-bold !text-white transition-all hover:-translate-y-0.5 hover:bg-teal-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-200"
                  >
                    Ver psicoterapia individual
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                  <Link
                    href="/motivos-de-consulta"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-stone-300 bg-white px-6 py-3 text-sm font-semibold text-stone-700 transition-colors hover:border-teal-400 hover:text-teal-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-200"
                  >
                    Motivos de consulta
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section className="px-5 sm:px-6 py-20 md:py-24 bg-[#f4f1eb]">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-[0.8fr_1.2fr] gap-12 lg:gap-16">
            <div>
              <span className="text-xs uppercase tracking-[0.18em] font-bold text-teal-700">Proceso de trabajo</span>
              <h2 className="mt-4 text-3xl md:text-5xl font-serif leading-tight">De los resultados de la batería a la ejecución medible</h2>
              <p className="mt-5 text-stone-600 text-lg leading-8">
                Tanto si tu empresa ya cuenta con la medición de su ARL como si necesita aplicar la batería desde cero, el alcance se define antes de iniciar según población, áreas críticas y prioridades operativas.
              </p>
            </div>

            <ol className="rounded-[2rem] border border-stone-200 bg-white overflow-hidden">
              {steps.map((step, index) => (
                <li key={step} className="grid grid-cols-[auto_1fr] gap-5 p-6 md:p-7 border-b border-stone-100 last:border-b-0">
                  <span className="h-9 w-9 rounded-full bg-[#124c46] text-white flex items-center justify-center text-sm font-bold">{index + 1}</span>
                  <p className="text-stone-700 leading-7 pt-1">{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="px-5 sm:px-6 py-20 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            <div>
              <span className="text-xs uppercase tracking-[0.18em] font-bold text-teal-700">Entrenamiento práctico</span>
              <h2 className="mt-4 text-3xl md:text-5xl font-serif leading-tight">Programas aplicados a problemas operativos, no charlas genéricas</h2>
              <p className="mt-5 text-lg leading-8 text-stone-600">
                En lugar de conferencias masivas de una hora con bajo impacto en el puesto de trabajo, los ciclos de entrenamiento se trabajan con grupos acotados y escenarios reales del equipo para consolidar habilidades transferibles.
              </p>
              <ul className="mt-7 space-y-4">
                {trainingTopics.map((item, index) => (
                  <li key={item} className="flex items-start gap-3 text-stone-700 leading-7">
                    <AnimatedLineIcon delayMs={Math.min(index, 4) * 70} className="mt-1 shrink-0">
                      <CheckCircle2 size={20} className="text-teal-700" aria-hidden="true" />
                    </AnimatedLineIcon>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[1.75rem] md:rounded-[2rem] bg-[linear-gradient(145deg,#11100f_0%,#070706_100%)] text-white p-6 sm:p-8 md:p-10 ring-1 ring-white/10 shadow-xl shadow-stone-300/20">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-teal-300">
                Dirección técnica y reserva clínica
              </span>
              <h3 className="mt-3 text-2xl sm:text-3xl font-serif text-white leading-tight">
                Respaldo clínico basado en evidencia y confidencialidad garantizada
              </h3>
              <p className="mt-5 text-stone-200 leading-8">
                Las intervenciones son dirigidas por Jefferson Bastidas Mejía, psicólogo y especialista en Salud Ocupacional, con formación en psicología clínica basada en la evidencia y terapias contextuales de tercera generación (ACT y DBT).
              </p>
              <p className="mt-4 text-stone-300 leading-7 text-sm sm:text-base border-t border-white/10 pt-4">
                En los paquetes B2B de psicoterapia para colaboradores, la empresa financia un cupo cerrado de sesiones para líderes o cargos clave, mientras el contenido terapéutico y la historia clínica permanecen bajo estricto secreto profesional.
              </p>
              <Link
                href="/sobre-jefferson-bastidas"
                className="mt-7 inline-flex items-center gap-2 text-teal-300 font-bold hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300/70 rounded-md"
              >
                Conocer perfil profesional <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </section>

        <section className="px-5 sm:px-6 py-20 md:py-24 bg-[#fffcf8]">
          <div className="max-w-4xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs uppercase tracking-[0.18em] font-bold text-teal-700">Preguntas frecuentes</span>
              <h2 className="mt-4 text-3xl md:text-5xl font-serif">Criterios técnicos antes de iniciar</h2>
            </div>

            <div className="space-y-4">
              {faqs.map((faq) => (
                <details key={faq.question} className="group rounded-2xl border border-stone-200 bg-white p-6 md:p-7 open:border-teal-200">
                  <summary className="cursor-pointer list-none flex items-center justify-between gap-6 [&::-webkit-details-marker]:hidden">
                    <h3 className="font-serif text-xl md:text-2xl">{faq.question}</h3>
                    <span className="text-2xl text-stone-400 group-open:rotate-45 transition-transform" aria-hidden="true">+</span>
                  </summary>
                  <p className="mt-5 pt-5 border-t border-stone-100 text-stone-600 leading-8">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="px-5 sm:px-6 pb-24 bg-[#fffcf8]">
          <div className="max-w-5xl mx-auto rounded-[1.75rem] md:rounded-[2rem] bg-[linear-gradient(145deg,#155e56_0%,#0f4f49_100%)] text-white p-7 sm:p-9 md:p-12 text-center ring-1 ring-white/10 shadow-2xl shadow-teal-900/10">
            <span className="text-teal-100 text-xs font-bold uppercase tracking-[0.18em]">Diagnóstico y cotización</span>
            <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-serif text-white leading-tight max-w-3xl mx-auto">
              Definamos el alcance que necesita tu operación
            </h2>
            <p className="mt-5 text-stone-100/90 text-base sm:text-lg leading-8 max-w-2xl mx-auto">
              Solicita un diagnóstico inicial o cotización para intervención post-batería, programas de entrenamiento práctico, paquetes B2B de psicoterapia o aplicación de batería de riesgo psicosocial.
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex w-full sm:w-auto items-center justify-center gap-3 rounded-full bg-white px-7 py-3.5 font-bold text-[#124c46] hover:bg-teal-50 transition-all hover:-translate-y-0.5 shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
            >
              Solicitar diagnóstico o cotización <ArrowRight size={18} />
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
