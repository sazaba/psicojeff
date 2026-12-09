import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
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
  "Hola Jefferson, te escribo en nombre de mi empresa para solicitar información y cotización sobre los talleres corporativos experienciales de 2 horas o el paquete de 5 sesiones de psicoterapia para trabajadores."
)}`;

export const metadata = buildSeoMetadata({
  title: "Talleres corporativos y psicoterapia para empresas",
  description:
    "Prevención práctica del estrés laboral y el desgaste para empresas en Colombia: talleres corporativos prácticos y experienciales de 2 horas y paquetes de 5 sesiones de psicoterapia individual para trabajadores con precio preferencial por pago anticipado.",
  path: "/riesgo-psicosocial-empresas",
});

const corporateLines = [
  {
    icon: GraduationCap,
    number: "01",
    category: "Línea 1 · Equipos y líderes",
    title: "Talleres corporativos prácticos y experienciales de 2 horas",
    text: "Espacios enfocados de 2 horas —presenciales en Manizales o virtuales para empresas en Colombia— donde el equipo practica herramientas concretas para manejar el estrés laboral y tomar mejores decisiones bajo presión, sin teoría pasiva ni clichés motivacionales.",
    detail: "Grupos enfocados, ejercicios en vivo y guía práctica de una página aplicable desde el mismo día.",
  },
  {
    icon: Lock,
    number: "02",
    category: "Línea 2 · Acompañamiento individual",
    title: "Paquete corporativo de 5 sesiones de psicoterapia individual",
    text: "Paquete cerrado de 5 sesiones individuales de psicoterapia para adultos (presencial en Manizales u online), pagado por la empresa para líderes, mandos medios o colaboradores que atraviesan desgaste laboral, estrés agudo o dificultades personales que afectan su desempeño.",
    detail: "Precio preferencial por pago anticipado y confidencialidad absoluta protegida por secreto profesional.",
  },
];

const workshopSteps = [
  {
    title: "Entender por qué fallan las salidas habituales",
    description:
      "Revisamos de forma clara por qué intentar «calmarse a la fuerza» o «pensar en positivo» suele aumentar la tensión cuando hay presión real en el trabajo.",
  },
  {
    title: "Ejercicio individual en hoja de trabajo",
    description:
      "Cada asistente identifica qué situaciones laborales lo detonan, qué reacciones automáticas le generan desgaste y qué acciones concretas sí le funcionan, sin tener que exponer asuntos personales frente a sus compañeros.",
  },
  {
    title: "Práctica guiada en vivo",
    description:
      "Realizamos ejercicios experienciales breves de respiración y control físico del estrés para bajar la tensión en minutos.",
  },
  {
    title: "Aplicación al día a día del equipo",
    description:
      "Llevamos las herramientas a situaciones reales de la operación y entregamos una guía práctica de una página para usar durante la semana.",
  },
];

const workshopTopics = [
  "Manejo del estrés bajo presión y prevención del desgaste.",
  "Manejo de emociones difíciles y toma de decisiones.",
  "Comunicación clara y límites para líderes, coordinadores y equipos.",
  "Primeros auxilios psicológicos en el entorno laboral.",
];

const psychotherapyHighlights = [
  "Paquete cerrado de 5 sesiones individuales de psicoterapia para adultos, en modalidad presencial en Manizales u online.",
  "Cuenta con precio preferencial por pago anticipado para la empresa (cotización según número de paquetes requeridos).",
  "Enfoque de psicología clínica basada en evidencia, orientada a cambios prácticos y medibles en el bienestar y el desempeño.",
  "Atención exclusivamente individual para adultos (no se ofrece terapia de pareja ni de familia).",
  "Confidencialidad absoluta (secreto profesional): la empresa paga el paquete y, si se acuerda, recibe únicamente constancia administrativa de asistencia, nunca información privada, diagnósticos ni detalles de lo hablado en sesión.",
];

const faqs = [
  {
    question: "¿Qué incluye un taller práctico y experiencial de 2 horas?",
    answer:
      "Incluye la sesión facilitada de 2 horas en modalidad presencial en Manizales o virtual para empresas en Colombia, hoja de trabajo individual para cada asistente, práctica guiada en vivo, guía práctica de una página (impresa o digital) para aplicar durante la semana, listado de asistencia y un acta breve de realización.",
  },
  {
    question: "¿En qué se diferencia de las charlas tradicionales o de las ARL?",
    answer:
      "A diferencia de las charlas masivas genéricas de las ARL, donde el público escucha de forma pasiva frases motivacionales difíciles de sostener al día siguiente, estos talleres trabajan con grupos enfocados, ejercicios experienciales en vivo y situaciones reales del equipo para aplicar herramientas concretas desde el mismo día.",
  },
  {
    question: "¿Cómo funciona el paquete de 5 sesiones de psicoterapia pagado por la empresa?",
    answer:
      "La empresa adquiere uno o varios paquetes cerrados de 5 sesiones individuales de psicoterapia para adultos (presencial en Manizales u online) dirigidos a líderes, mandos medios o colaboradores que lo necesiten. El paquete cuenta con precio preferencial por pago anticipado y se coordina directamente la agenda con cada persona.",
  },
  {
    question: "¿Cómo se protege la privacidad del trabajador frente a la empresa?",
    answer:
      "La atención se rige por confidencialidad absoluta y secreto profesional. La empresa financia el paquete y, si se acuerda previamente, puede recibir únicamente una constancia administrativa de asistencia a las sesiones, pero nunca información privada, diagnósticos ni detalles de lo conversado en consulta.",
  },
  {
    question: "¿Cómo puedo solicitar una cotización para mi empresa?",
    answer:
      "Puedes escribir directamente por WhatsApp indicando si buscas un taller práctico de 2 horas (tamaño aproximado del grupo, modalidad presencial o virtual y tema de interés) o cuántos paquetes de 5 sesiones de psicoterapia necesitas. Con esos datos te envío una propuesta clara y ajustada a tu equipo.",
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
        name: "Talleres corporativos y psicoterapia para empresas",
        description:
          "Prevención y manejo práctico del estrés laboral y el desgaste para empresas en Colombia mediante talleres prácticos y experienciales de 2 horas y paquetes corporativos de 5 sesiones de psicoterapia individual para trabajadores.",
        inLanguage: "es-CO",
        about: {
          "@type": "Thing",
          name: "Prevención del estrés laboral, desgaste y riesgo psicosocial en empresas",
        },
      },
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: "Talleres corporativos experienciales y paquetes de psicoterapia para empresas",
        description:
          "Dos líneas corporativas concretas para Gerencia y Talento Humano: talleres prácticos y experienciales de 2 horas y paquetes cerrados de 5 sesiones de psicoterapia individual para trabajadores con precio preferencial por pago anticipado.",
        serviceType: [
          "Talleres corporativos prácticos y experienciales de 2 horas",
          "Paquete corporativo de 5 sesiones de psicoterapia individual para trabajadores",
        ],
        provider: {
          "@type": "Person",
          "@id": personId,
          name: "Jefferson Bastidas Mejía",
          jobTitle: "Psicólogo clínico y especialista en Seguridad y Salud en el Trabajo",
          url: `${SITE_URL}/sobre-jefferson-bastidas`,
        },
        areaServed: {
          "@type": "Country",
          name: "Colombia",
        },
        audience: {
          "@type": "BusinessAudience",
          audienceType: "Gerencia, áreas de Talento Humano y equipos de Seguridad y Salud en el Trabajo",
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Servicios corporativos",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Talleres corporativos prácticos y experienciales de 2 horas",
                description:
                  "Talleres de 2 horas presenciales en Manizales o virtuales para empresas en Colombia, con ejercicios prácticos en vivo, hoja de trabajo individual y guía práctica aplicable desde el mismo día sobre manejo del estrés bajo presión, emociones difíciles, comunicación y límites para líderes y primeros auxilios psicológicos.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Paquete corporativo de 5 sesiones de psicoterapia individual para trabajadores",
                description:
                  "Paquete cerrado de 5 sesiones individuales de psicoterapia para adultos (presencial en Manizales u online), financiado por la empresa con precio preferencial por pago anticipado, enfoque basado en evidencia orientado a cambios prácticos y confidencialidad absoluta bajo secreto profesional.",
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
            name: "Servicios para empresas",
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
              <span>Servicios para empresas</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] gap-10 lg:gap-14 items-center">
              <div className="min-w-0 text-left">
                <span className="inline-flex items-center gap-2 text-teal-700 font-bold tracking-[0.18em] text-xs uppercase mb-4 md:mb-5">
                  <AnimatedLineIcon>
                    <Building2 size={17} aria-hidden="true" />
                  </AnimatedLineIcon>
                  Gerencia y Talento Humano
                </span>
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif leading-[1.04] tracking-tight text-stone-900 break-words">
                  Manejo práctico del estrés laboral y acompañamiento psicológico para empresas
                </h1>
                <p className="mt-5 md:mt-6 text-base sm:text-lg md:text-xl leading-7 sm:leading-8 text-stone-600 max-w-2xl">
                  Dos soluciones concretas para prevenir el desgaste y cuidar el rendimiento de tu equipo: talleres corporativos prácticos y experienciales de 2 horas, y paquetes cerrados de 5 sesiones de psicoterapia individual para colaboradores con precio preferencial por pago anticipado.
                </p>

                <div className="mt-7 flex flex-col sm:flex-row gap-3.5 sm:items-center">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-teal-700 px-7 py-3.5 text-base font-bold !text-white shadow-lg shadow-teal-900/15 transition-all hover:-translate-y-0.5 hover:bg-teal-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-300"
                  >
                    Solicitar información o cotización
                    <ArrowRight size={18} aria-hidden="true" />
                  </a>
                  <a
                    href="#servicios-empresas"
                    className="inline-flex w-full sm:w-auto items-center justify-center rounded-full border border-stone-300 bg-white/80 px-7 py-3.5 text-base font-semibold text-stone-700 transition-colors hover:border-teal-400 hover:bg-white hover:text-teal-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-200"
                  >
                    Ver los dos servicios
                  </a>
                </div>

                <div className="mt-7 flex flex-wrap gap-2.5 text-xs sm:text-sm font-semibold text-stone-700">
                  <span className="rounded-full border border-stone-200/90 bg-white/90 px-4 py-1.5">Talleres experienciales de 2 horas</span>
                  <span className="rounded-full border border-stone-200/90 bg-white/90 px-4 py-1.5">Paquete de 5 sesiones de psicoterapia</span>
                  <span className="rounded-full border border-stone-200/90 bg-white/90 px-4 py-1.5">Precio preferencial por pago anticipado</span>
                  <span className="rounded-full border border-stone-200/90 bg-white/90 px-4 py-1.5">Presencial en Manizales y virtual</span>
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
                    alt="Jefferson Bastidas Mejía, psicólogo clínico y especialista en Seguridad y Salud en el Trabajo en Manizales"
                    width={Headerpsicojeff.width}
                    height={Headerpsicojeff.height}
                    className="relative z-10 w-full h-auto object-contain drop-shadow-2xl [mask-image:linear-gradient(to_bottom,black_85%,transparent_100%)]"
                    priority
                    placeholder="blur"
                    sizes="(max-width: 640px) 340px, (max-width: 1024px) 420px, 460px"
                  />
                </div>
                <p className="relative z-10 mt-3 w-full max-w-[460px] px-4 text-center font-serif text-base sm:text-lg font-semibold italic leading-relaxed text-teal-800">
                  Jefferson Bastidas Mejía · Psicólogo Clínico y Especialista en SST
                </p>
              </div>
            </div>

            <div className="mt-14 lg:mt-16 rounded-[1.75rem] md:rounded-[2rem] bg-[linear-gradient(145deg,#155e56_0%,#0f4f49_100%)] text-white p-6 sm:p-8 md:p-10 shadow-2xl shadow-teal-900/10 ring-1 ring-white/10">
              <div className="grid gap-6 lg:grid-cols-[auto_1fr] lg:items-start lg:gap-8">
                <div className="flex items-center gap-4 lg:flex-col lg:items-start">
                  <AnimatedLineIcon>
                    <ShieldCheck size={34} className="shrink-0 text-teal-200" aria-hidden="true" />
                  </AnimatedLineIcon>
                  <h2 className="text-2xl sm:text-3xl font-serif !text-white leading-tight lg:max-w-[260px]">
                    Prevención de riesgo psicosocial
                  </h2>
                </div>
                <div className="grid gap-4 md:grid-cols-2 md:gap-8">
                  <p className="!text-stone-100/90 leading-7 md:leading-8">
                    Tanto los talleres prácticos de 2 horas como los paquetes de psicoterapia individual se alinean con las acciones de prevención y cuidado de la salud mental en el trabajo previstas en las Resoluciones 2646 de 2008 y 2764 de 2022.
                  </p>
                  <p className="!text-stone-100/90 leading-7 md:leading-8">
                    El objetivo es entregar acciones claras, útiles y documentables para tu equipo y el SG-SST, enfocadas en el manejo real del estrés y el desgaste laboral.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="servicios-empresas" className="px-5 sm:px-6 py-20 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-3xl">
              <span className="text-xs uppercase tracking-[0.18em] font-bold text-teal-700">Servicios corporativos</span>
              <h2 id="servicios-empresas" className="mt-4 text-3xl md:text-5xl font-serif leading-tight">
                Dos líneas concretas, directas y sin rodeos
              </h2>
              <p className="mt-5 text-lg leading-8 text-stone-600">
                Puedes contratar cualquiera de las dos líneas de forma independiente o combinarlas según las necesidades actuales de tus equipos y colaboradores.
              </p>
            </div>

            <div className="mt-12 overflow-hidden rounded-[1.75rem] bg-[linear-gradient(145deg,#173d38_0%,#102c29_100%)] p-4 shadow-[0_30px_80px_-50px_rgba(13,55,50,0.65)] sm:p-6 md:rounded-[2rem] md:p-8">
              <div className="grid gap-5 lg:grid-cols-2 lg:gap-6">
                {corporateLines.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <article key={item.title} className="flex h-full flex-col rounded-[1.4rem] border border-white/15 bg-white/[0.045] p-6 sm:p-8">
                      <div className="flex items-center justify-between gap-4">
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-teal-200/20 bg-teal-200/10 text-teal-200">
                          <AnimatedLineIcon delayMs={index * 80}>
                            <Icon size={23} aria-hidden="true" />
                          </AnimatedLineIcon>
                        </span>
                        <span className="text-sm font-bold tracking-widest text-teal-200/75">{item.number}</span>
                      </div>
                      <p className="mt-7 text-xs font-bold uppercase tracking-[0.15em] !text-teal-200">{item.category}</p>
                      <h3 className="mt-2 font-serif text-2xl sm:text-3xl leading-tight !text-white">{item.title}</h3>
                      <p className="mt-4 text-base leading-7 !text-stone-100">{item.text}</p>
                      <p className="mt-auto border-t border-white/15 pt-5 text-sm leading-6 !text-teal-100 sm:mt-8">
                        {item.detail}
                      </p>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section className="px-5 sm:px-6 py-20 md:py-24 bg-[#f4f1eb]">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-12 lg:gap-16 items-start">
              <div>
                <span className="text-xs uppercase tracking-[0.18em] font-bold text-teal-700">
                  Línea 1 · Taller principal de 2 horas
                </span>
                <h2 className="mt-4 text-3xl md:text-5xl font-serif leading-tight">
                  Criterio bajo presión: taller práctico y experiencial para manejar el estrés y tomar mejores decisiones en el trabajo
                </h2>
                <p className="mt-5 text-stone-600 text-lg leading-8">
                  Duración estándar de 2 horas, en modalidad presencial en Manizales o virtual para empresas en Colombia. A diferencia de las charlas masivas genéricas de las ARL, este formato trabaja con grupos enfocados, ejercicios prácticos en vivo y herramientas aplicables desde el mismo día, sin clichés motivacionales.
                </p>

                <div className="mt-8 rounded-2xl border border-stone-200 bg-white p-6">
                  <h3 className="font-serif text-xl sm:text-2xl text-stone-900">
                    Temas disponibles en el mismo formato (2 horas o ciclos cortos)
                  </h3>
                  <ul className="mt-5 space-y-3.5">
                    {workshopTopics.map((topic, index) => (
                      <li key={topic} className="flex items-start gap-3 text-stone-700 leading-7">
                        <AnimatedLineIcon delayMs={Math.min(index, 3) * 70} className="mt-1 shrink-0">
                          <CheckCircle2 size={19} className="text-teal-700" aria-hidden="true" />
                        </AnimatedLineIcon>
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.18em] font-bold text-teal-700 mb-4">
                  Cómo se desarrolla la sesión de 2 horas
                </p>
                <ol className="rounded-[2rem] border border-stone-200 bg-white overflow-hidden">
                  {workshopSteps.map((step, index) => (
                    <li key={step.title} className="grid grid-cols-[auto_1fr] gap-5 p-6 md:p-7 border-b border-stone-100 last:border-b-0">
                      <span className="h-9 w-9 rounded-full bg-[#124c46] text-white flex items-center justify-center text-sm font-bold shrink-0">
                        {index + 1}
                      </span>
                      <div>
                        <h3 className="font-serif text-xl text-stone-900 leading-snug">{step.title}</h3>
                        <p className="mt-2 text-stone-600 leading-7">{step.description}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>

        <section className="px-5 sm:px-6 py-20 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            <div>
              <span className="text-xs uppercase tracking-[0.18em] font-bold text-teal-700">
                Línea 2 · Psicoterapia individual para trabajadores
              </span>
              <h2 className="mt-4 text-3xl md:text-5xl font-serif leading-tight">
                Paquete corporativo de 5 sesiones con precio preferencial por pago anticipado
              </h2>
              <p className="mt-5 text-lg leading-8 text-stone-600">
                Pensado para empresas que desean respaldar de forma oportuna y confidencial a líderes, mandos medios o colaboradores que atraviesan desgaste laboral, estrés agudo o dificultades personales que están afectando su desempeño.
              </p>
              <ul className="mt-7 space-y-4">
                {psychotherapyHighlights.map((item, index) => (
                  <li key={item} className="flex items-start gap-3 text-stone-700 leading-7">
                    <AnimatedLineIcon delayMs={Math.min(index, 4) * 70} className="mt-1 shrink-0">
                      <CheckCircle2 size={20} className="text-teal-700" aria-hidden="true" />
                    </AnimatedLineIcon>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full bg-teal-700 px-6 py-3 text-sm font-bold !text-white shadow-md shadow-teal-900/10 transition-all hover:-translate-y-0.5 hover:bg-teal-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-200"
                >
                  Solicitar cotización de paquetes por WhatsApp
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="rounded-[1.75rem] md:rounded-[2rem] bg-[linear-gradient(145deg,#11100f_0%,#070706_100%)] text-white p-6 sm:p-8 md:p-10 ring-1 ring-white/10 shadow-xl shadow-stone-300/20">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-teal-300">
                Quién dirige los talleres y la atención
              </span>
              <h3 className="mt-3 text-2xl sm:text-3xl font-serif text-white leading-tight">
                Jefferson Bastidas Mejía
              </h3>
              <p className="mt-5 text-stone-200 leading-8">
                Psicólogo clínico y especialista en Seguridad y Salud en el Trabajo. Combina experiencia en entorno organizacional con práctica clínica basada en evidencia, orientada a resultados concretos y aplicables en el día a día.
              </p>
              <p className="mt-4 text-stone-300 leading-7 text-sm sm:text-base border-t border-white/10 pt-4">
                Tanto en los talleres de 2 horas como en los paquetes de 5 sesiones individuales, el trato es directo, sin intermediarios y bajo estricto respeto por el secreto profesional.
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
              <h2 className="mt-4 text-3xl md:text-5xl font-serif">Respuestas claras antes de cotizar</h2>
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

        <section className="px-5 sm:px-6 pb-16 bg-[#fffcf8]">
          <div className="max-w-5xl mx-auto rounded-[1.75rem] md:rounded-[2rem] bg-[linear-gradient(145deg,#155e56_0%,#0f4f49_100%)] text-white p-7 sm:p-9 md:p-12 text-center ring-1 ring-white/10 shadow-2xl shadow-teal-900/10">
            <span className="text-teal-100 text-xs font-bold uppercase tracking-[0.18em]">Cotización para empresas</span>
            <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-serif text-white leading-tight max-w-3xl mx-auto">
              Solicita una propuesta para tu equipo
            </h2>
            <p className="mt-5 text-stone-100/90 text-base sm:text-lg leading-8 max-w-2xl mx-auto">
              Cuéntame si necesitas un taller práctico y experiencial de 2 horas o paquetes corporativos de 5 sesiones de psicoterapia con precio preferencial por pago anticipado.
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex w-full sm:w-auto items-center justify-center gap-3 rounded-full bg-white px-7 py-3.5 font-bold text-[#124c46] hover:bg-teal-50 transition-all hover:-translate-y-0.5 shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
            >
              Solicitar información y cotización <ArrowRight size={18} />
            </a>
          </div>
        </section>

        <section className="px-5 sm:px-6 pb-24 bg-[#fffcf8]" aria-label="Atención privada individual">
          <div className="max-w-5xl mx-auto">
            <article className="rounded-[1.5rem] border border-stone-200 bg-white p-6 sm:p-8">
              <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-10">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-teal-200 bg-teal-50 text-teal-800">
                      <AnimatedLineIcon delayMs={120}>
                        <UserRound size={18} aria-hidden="true" />
                      </AnimatedLineIcon>
                    </span>
                    <span className="text-xs font-bold uppercase tracking-[0.16em] text-teal-700">
                      Consulta privada independiente
                    </span>
                  </div>
                  <h2 className="mt-3 font-serif text-2xl leading-tight text-stone-900">
                    ¿Buscas psicoterapia individual por cuenta propia?
                  </h2>
                  <p className="mt-2.5 text-sm sm:text-base leading-7 text-stone-600 max-w-3xl">
                    Fuera de los convenios con empresas, también ofrezco psicoterapia individual privada para adultos en modalidad presencial en Manizales y online.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
                  <Link
                    href="/psicoterapia-online"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-teal-700 bg-teal-700 px-5 py-2.5 text-sm font-bold !text-white transition-all hover:-translate-y-0.5 hover:bg-teal-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-200"
                  >
                    Ver psicoterapia online
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                  <Link
                    href="/motivos-de-consulta"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-stone-300 bg-white px-5 py-2.5 text-sm font-semibold text-stone-700 transition-colors hover:border-teal-400 hover:text-teal-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-200"
                  >
                    Motivos de consulta
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
