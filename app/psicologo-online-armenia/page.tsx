import type { Metadata } from "next";
import CityOnlineServicePage from "@/app/components/landing/CityOnlineServicePage";
import { AUTHOR_NAME, SITE_URL } from "@/lib/seo/metadata";

const CANONICAL_PATH = "/psicologo-online-armenia";
const CANONICAL_URL = `${SITE_URL}${CANONICAL_PATH}`;
const PAGE_TITLE = "Psicólogo online en Armenia | Sesiones extendidas de 90 a 120 min";
const PAGE_DESCRIPTION =
  "Sesiones extendidas de 90 a 120 min en Armenia sin desplazarte: consulta virtual desde Manizales en ACT y DBT para adultos por $100.000 COP.";

const WHATSAPP_HREF =
  "https://api.whatsapp.com/send?phone=573143903651&text=Hola%20Jefferson%2C%20estoy%20en%20Armenia%20y%20me%20interesa%20iniciar%20psicoterapia%20individual%20online.";

export const metadata: Metadata = {
  title: {
    absolute: PAGE_TITLE,
  },
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: CANONICAL_URL,
  },
  authors: [{ name: AUTHOR_NAME }],
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: CANONICAL_URL,
    siteName: "Jefferson Bastidas Psicólogo",
    locale: "es_CO",
    type: "website",
    images: [
      {
        url: "/images/psicoterapia-online-jefferson-bastidas.webp",
        width: 1200,
        height: 1600,
        alt: "Jefferson Bastidas Mejía en sesión de psicoterapia online para adultos en Armenia",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: ["/images/psicoterapia-online-jefferson-bastidas.webp"],
  },
};

export default function PsicologoOnlineArmeniaPage() {
  return (
    <CityOnlineServicePage
      canonicalPath={CANONICAL_PATH}
      cityName="Armenia"
      department="Quindío"
      breadcrumbLabel="Psicólogo online en Armenia"
      eyebrow="Sesiones extendidas virtuales · Atención para Armenia desde Manizales"
      serviceName="Psicoterapia individual online con sesión extendida para Armenia"
      serviceType="Psicoterapia individual virtual de 90 a 120 minutos en ACT y DBT"
      serviceDescription="Psicoterapia individual 100 % online para adultos en Armenia, prestada desde Manizales. Enfoque en terapias de tercera generación (ACT y DBT) con sesiones extendidas de 90 a 120 minutos por $100.000 COP sin necesidad de desplazamientos."
      h1="Psicólogo online en Armenia: sesiones de 90 a 120 minutos"
      subtitle="Encuentros individuales de 90 a 120 minutos por videollamada para abordar lo esencial con calma, rigor y continuidad."
      introParagraphs={[
        "Una queja habitual entre adultos que han intentado procesos psicológicos previos es que la consulta de 45 minutos se termina justo cuando empiezan a expresar el núcleo del problema. El reloj apremia, la intervención queda a medias y el cierre se vuelve apresurado.",
        "Para quienes consultan desde Armenia, ofrezco psicoterapia individual 100 % online atendida desde Manizales, con sesiones extendidas de 90 a 120 minutos. El proceso está dirigido exclusivamente a adultos comprometidos con su cambio, integrando Terapia de Aceptación y Compromiso (ACT) y herramientas de Terapia Dialéctico Conductual (DBT) para fortalecer la flexibilidad psicológica y la acción basada en valores.",
      ]}
      heroCtaLabel="Solicitar espacio de 90 a 120 min"
      heroMetaNote="Modalidad 100 % virtual desde Manizales · Tarifa $100.000 COP por sesión"
      photoAlt="Jefferson Bastidas Mejía, psicólogo clínico en modalidad online para adultos en Armenia"
      whatsappHref={WHATSAPP_HREF}
      focusSection={{
        heading: "Por qué 90 a 120 minutos cambian la calidad del trabajo clínico",
        lead: "Más tiempo en consulta no significa relleno conversacional; significa margen clínico real para evaluar, intervenir y cerrar con precisión sin salir de tu espacio en Armenia.",
        cards: [
          {
            title: "Exploración profunda sin cortes prematuros",
            body: "Disponer de hora y media a dos horas permite contextualizar lo ocurrido en tu semana, analizar patrones emocionales complejos y llegar a la raíz funcional de la conducta sin interrumpir el hilo terapéutico por falta de minutos.",
          },
          {
            title: "Práctica experiencial dentro de la misma sesión",
            body: "Las terapias de tercera generación no se limitan a hablar sobre los problemas. En un bloque extendido hay espacio para ejercitar habilidades de defusión cognitiva (ACT) y regulación del malestar (DBT) en vivo, verificando que resulten útiles para ti.",
          },
          {
            title: "Cierre sereno y transición cuidada hacia tu rutina",
            body: "Al conectarte desde Armenia sin desplazarte por carretera ni tráfico urbano, terminas la sesión con tiempo para procesar lo trabajado y traducirlo en compromisos concretos para los días siguientes.",
          },
        ],
      }}
      reasonsSection={{
        heading: "Beneficios concretos de esta estructura para consultantes en Armenia",
        lead: "Combinar duración extendida con modalidad virtual ofrece ventajas medibles para adultos que valoran un acompañamiento detenido y bien fundamentado.",
        bullets: [
          {
            lead: "Sin traslados intermunicipales ni esperas:",
            text: "Accedes a un psicólogo clínico con base en Manizales directamente desde tu lugar privado en Armenia.",
          },
          {
            lead: "Menos fragmentación entre sesiones:",
            text: "Cada encuentro abarca evaluación, ejercicio clínico y acuerdos de cierre dentro de una misma unidad de trabajo.",
          },
          {
            lead: "Foco en flexibilidad psicológica:",
            text: "Aprendes a relacionarte de otra forma con pensamientos difíciles y estados emocionales intensos sin quedar atrapado en la evitación.",
          },
          {
            lead: "Avance alineado con tus valores:",
            text: "El proceso prioriza decisiones observables que devuelvan sentido y coherencia a tu vida cotidiana.",
          },
        ],
      }}
      clinicalFramingSection={{
        heading: "Encuadre del servicio para personas en Armenia",
        paragraphs: [
          "Para total claridad geográfica: no atiendo de forma presencial en Armenia ni cuento con consultorio físico en esa ciudad. La atención presencial existe únicamente en Manizales; para Armenia el servicio se desarrolla 100 % online.",
          "Trabajo exclusivamente en psicoterapia individual con adultos dispuestos a implicarse activamente en el proceso. La tarifa vigente es de $100.000 COP por sesión extendida de 90 a 120 minutos.",
        ],
        details: [
          {
            label: "Ubicación del profesional",
            value:
              "Práctica clínica ubicada en Manizales; cobertura 100 % virtual para Armenia.",
          },
          {
            label: "Duración del encuentro",
            value:
              "Sesiones extendidas de 90 a 120 minutos, sin afanes ni cierres precipitados.",
          },
          {
            label: "Inversión vigente",
            value: "$100.000 COP por sesión individual.",
          },
          {
            label: "Modelo clínico",
            value:
              "Terapias de tercera generación (ACT y DBT) enfocadas en adultos comprometidos.",
          },
        ],
      }}
      faqsHeading="Dudas habituales sobre la consulta extendida desde Armenia"
      faqs={[
        {
          question: "¿La sesión de 90 a 120 minutos resulta demasiado extensa por videollamada?",
          answer:
            "Al contrario: cuando el encuentro está estructurado entre análisis clínico, ejercicios prácticos y acuerdos de cierre, el tiempo fluye con naturalidad y evita la frustración de quedar a mitad de un tema sensible.",
        },
        {
          question: "¿Qué se trabaja en una sesión extendida que no suele caber en 45 minutos?",
          answer:
            "Además de contextualizar lo ocurrido en tu semana, queda margen real para ejercitar herramientas de defusión cognitiva (ACT) y regulación emocional (DBT) en vivo, asegurando que salgas con criterios claros de aplicación.",
        },
        {
          question: "¿Qué tipo de dificultades se abordan en este formato individual?",
          answer:
            "Se atienden motivos de consulta de adultos como ansiedad, bajo estado de ánimo, agotamiento emocional, rumiación, dificultad para regular emociones y bloqueos en decisiones vitales, siempre desde ACT y DBT.",
        },
        {
          question: "¿El valor de $100.000 COP cubre el bloque completo de 90 a 120 minutos?",
          answer:
            "Sí. La tarifa vigente de $100.000 COP incluye la sesión individual completa —atendida 100 % online desde Manizales— cuya duración oscila entre 90 y 120 minutos según la dinámica clínica de cada encuentro.",
        },
      ]}
      crossLink={{
        ariaLabel: "Conoce el enfoque de terapias contextuales ACT",
        prefix:
          "¿Quieres profundizar en los fundamentos clínicos que guían estas sesiones extendidas? Consulta la página sobre",
        linkText: "terapias contextuales y ACT",
        suffix: ".",
        href: "/terapias-contextuales-act",
      }}
      finalCta={{
        heading: "Reserva el tiempo que tu proceso realmente necesita",
        text: "Si estás en Armenia y prefieres sesiones sin prisas, 100 % online y con un enfoque clínico claro, escríbeme por WhatsApp para consultar agenda disponible.",
        buttonLabel: "Consultar agenda por WhatsApp",
      }}
    />
  );
}
