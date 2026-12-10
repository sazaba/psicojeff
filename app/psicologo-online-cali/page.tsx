import type { Metadata } from "next";
import CityOnlineServicePage from "@/app/components/landing/CityOnlineServicePage";
import { AUTHOR_NAME, SITE_URL } from "@/lib/seo/metadata";

const CANONICAL_PATH = "/psicologo-online-cali";
const CANONICAL_URL = `${SITE_URL}${CANONICAL_PATH}`;
const PAGE_TITLE = "Psicólogo online en Cali | Proceso individual y cambio conductual";
const PAGE_DESCRIPTION =
  "Criterios clínicos claros y cambio conductual para adultos en Cali. Atención 100 % online desde Manizales en ACT y DBT, 90 a 120 min ($100.000 COP).";

const WHATSAPP_HREF =
  "https://api.whatsapp.com/send?phone=573143903651&text=Hola%20Jefferson%2C%20te%20escribo%20desde%20Cali%20para%20consultar%20por%20psicoterapia%20individual%20online.";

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
        alt: "Jefferson Bastidas Mejía en sesión de psicoterapia individual online para Cali",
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

export default function PsicologoOnlineCaliPage() {
  return (
    <CityOnlineServicePage
      canonicalPath={CANONICAL_PATH}
      cityName="Cali"
      department="Valle del Cauca"
      breadcrumbLabel="Psicólogo online en Cali"
      eyebrow="Psicoterapia individual para adultos · Cali 100 % virtual"
      serviceName="Psicoterapia individual online orientada al cambio conductual en Cali"
      serviceType="Psicoterapia individual virtual para adultos desde ACT y DBT"
      serviceDescription="Psicoterapia individual 100 % online para adultos comprometidos en Cali, atendida desde Manizales. Proceso basado en criterios claros, cambio conductual y terapias de tercera generación (ACT y DBT) en sesiones de 90 a 120 minutos por $100.000 COP."
      h1="Psicólogo online en Cali: criterios claros y compromiso con el cambio conductual"
      subtitle="Acompañamiento individual para adultos que desean pasar de la reflexión repetitiva a transformaciones verificables en su comportamiento."
      introParagraphs={[
        "Entender intelectualmente por qué se repite un problema no basta para modificarlo. Muchas personas llegan a psicoterapia tras años analizando sus emociones sin haber consolidado hábitos distintos ni respuestas más útiles frente a la presión diaria.",
        "Brindo psicoterapia individual 100 % online para adultos en Cali, conducida desde mi consultorio en Manizales. El trabajo se fundamenta en terapias de tercera generación —Terapia de Aceptación y Compromiso (ACT) y Terapia Dialéctico Conductual (DBT)— con reglas claras de proceso, orientación a la flexibilidad psicológica y compromiso con acciones coherentes con tus valores.",
      ]}
      heroCtaLabel="Iniciar valoración online desde Cali"
      heroMetaNote="Atención 100 % virtual desde Manizales · 90 a 120 min · $100.000 COP"
      photoAlt="Jefferson Bastidas Mejía, psicólogo online para procesos individuales con adultos en Cali"
      whatsappHref={WHATSAPP_HREF}
      focusSection={{
        heading: "Pilares de un proceso individual orientado a resultados conductuales",
        lead: "La psicoterapia funciona mejor cuando ambas partes conocen el objetivo, el método y el grado de implicación requerido desde el inicio.",
        cards: [
          {
            title: "Criterios explícitos desde la primera sesión",
            body: "Definimos el motivo de consulta en términos observables: qué está ocurriendo hoy, qué mantiene el ciclo de malestar y qué señales concretas mostrarán que el proceso avanza en la dirección deseada.",
          },
          {
            title: "De la evitación al movimiento alineado con valores",
            body: "Mediante ACT identificamos las estrategias de control o escape que ofrecen alivio breve pero estrechan tu vida. A partir de ahí diseñamos acciones comprometidas que sostengan tus valores incluso cuando aparece incomodidad emocional.",
          },
          {
            title: "Habilidades prácticas de regulación y tolerancia",
            body: "Integramos herramientas de DBT para responder con mayor estabilidad ante picos emocionales, impulsividad o conflictos interpersonales, fortaleciendo la autonomía fuera de la pantalla.",
          },
        ],
      }}
      reasonsSection={{
        heading: "Señales de que este encuadre individual es adecuado para ti",
        lead: "Este acompañamiento está pensado específicamente para adultos que asumen responsabilidad sobre su proceso y buscan un espacio directo, sin rodeos ni frases motivacionales.",
        bullets: [
          {
            lead: "Disposición a experimentar cambios entre sesiones:",
            text: "Comprendes que la consulta marca el rumbo, pero la transformación real se consolida en tus decisiones cotidianas.",
          },
          {
            lead: "Búsqueda de dirección clara:",
            text: "Prefieres un plan terapéutico comprensible antes que conversaciones indefinidas que se alargan sin objetivos.",
          },
          {
            lead: "Necesidad de romper patrones repetitivos:",
            text: "Notas ciclos recurrentes de ansiedad, desmotivación, reactividad o estancamiento que deseas intervenir de raíz.",
          },
          {
            lead: "Compromiso con la constancia individual:",
            text: "Buscas un proceso personal exclusivo para adultos, sostenido con puntualidad y honestidad clínica.",
          },
        ],
      }}
      clinicalFramingSection={{
        heading: "Condiciones claras de atención para Cali",
        paragraphs: [
          "La atención para Cali es estrictamente 100 % online y se presta desde Manizales. No cuento con consultorio físico en Cali ni ofrezco citas presenciales en el Valle del Cauca.",
          "Cada sesión individual dura entre 90 y 120 minutos y tiene un valor de $100.000 COP. Ese tiempo extendido permite revisar lo practicado durante la semana, trabajar los obstáculos del momento y definir pasos conductuales medibles.",
        ],
        details: [
          {
            label: "Cobertura geográfica",
            value:
              "Atención 100 % online para Cali, dirigida desde Manizales sin sede física local.",
          },
          {
            label: "Perfil del proceso",
            value:
              "Exclusivamente psicoterapia individual para adultos comprometidos con el cambio.",
          },
          {
            label: "Metodología clínica",
            value:
              "Terapias de tercera generación (ACT y DBT) centradas en flexibilidad psicológica y valores.",
          },
          {
            label: "Tiempo y tarifa",
            value: "Sesiones de 90 a 120 minutos · $100.000 COP por encuentro.",
          },
        ],
      }}
      faqsHeading="Preguntas frecuentes de consultantes en Cali"
      faqs={[
        {
          question: "¿Qué diferencia este proceso de una charla de desahogo convencional?",
          answer:
            "Aunque la escucha respetuosa es indispensable, el proceso no se queda en relatar la semana. Utilizamos análisis funcional, ejercicios de ACT y habilidades de DBT para traducir cada sesión en ajustes concretos de conducta.",
        },
        {
          question: "¿Qué nivel de compromiso implica una psicoterapia orientada al cambio conductual?",
          answer:
            "Requiere disposición para observar tus propios patrones con honestidad, ensayar nuevas respuestas en tu entorno cotidiano y sostener la continuidad del proceso incluso cuando el cambio genera incomodidad inicial.",
        },
        {
          question: "¿Cómo se definen los objetivos si aún no tengo claro por dónde empezar?",
          answer:
            "No necesitas llegar con un plan cerrado. En las primeras sesiones construimos una formulación conjunta que traduce el malestar difuso en conductas concretas a intervenir y metas alineadas con tus valores.",
        },
        {
          question: "¿Con qué frecuencia se programan las sesiones virtuales desde Cali?",
          answer:
            "La periodicidad se acuerda según la valoración clínica inicial y tus objetivos; al comenzar suele convenir una cadencia semanal o quincenal para dar tracción al cambio conductual, siempre 100 % online desde Manizales.",
        },
      ]}
      crossLink={{
        ariaLabel: "Explora los motivos de consulta para adultos",
        prefix:
          "¿Quieres revisar qué problemáticas individuales se abordan con mayor frecuencia en este espacio? Visita la sección de",
        linkText: "motivos de consulta para adultos",
        suffix: ".",
        href: "/motivos-de-consulta",
      }}
      finalCta={{
        heading: "Empieza un proceso con reglas claras",
        text: "Si resides en Cali y buscas psicoterapia individual 100 % online enfocada en acciones verificables y compromiso real, escríbeme por WhatsApp para revisar disponibilidad.",
        buttonLabel: "Solicitar información por WhatsApp",
      }}
    />
  );
}
