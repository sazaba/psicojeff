import type { Metadata } from "next";
import CityOnlineServicePage from "@/app/components/landing/CityOnlineServicePage";
import { AUTHOR_NAME, SITE_URL } from "@/lib/seo/metadata";

const CANONICAL_PATH = "/psicologo-online-medellin";
const CANONICAL_URL = `${SITE_URL}${CANONICAL_PATH}`;
const PAGE_TITLE = "Psicólogo online en Medellín | Desgaste laboral, ansiedad y valores";
const PAGE_DESCRIPTION =
  "Aborda desgaste laboral, autoexigencia y ansiedad en Medellín mediante ACT y DBT. Consulta online para adultos desde Manizales: 90 a 120 min, $100.000 COP.";

const WHATSAPP_HREF =
  "https://api.whatsapp.com/send?phone=573143903651&text=Hola%20Jefferson%2C%20vivo%20en%20Medell%C3%ADn%20y%20quiero%20informaci%C3%B3n%20sobre%20psicoterapia%20individual%20online.";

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
        alt: "Jefferson Bastidas Mejía en sesión de psicoterapia online para adultos en Medellín",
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

export default function PsicologoOnlineMedellinPage() {
  return (
    <CityOnlineServicePage
      canonicalPath={CANONICAL_PATH}
      cityName="Medellín"
      department="Antioquia"
      breadcrumbLabel="Psicólogo online en Medellín"
      eyebrow="Psicoterapia virtual para Medellín · Desde Manizales"
      serviceName="Psicoterapia individual online para desgaste laboral y ansiedad en Medellín"
      serviceType="Psicoterapia individual virtual desde ACT y DBT"
      serviceDescription="Atención psicológica individual 100 % online para adultos en Medellín, conducida desde Manizales. Enfoque clínico en terapias de tercera generación (ACT y DBT) para autoexigencia, desgaste laboral, ansiedad y decisiones basadas en valores. Sesiones de 90 a 120 minutos por $100.000 COP."
      h1="Psicólogo online en Medellín: ansiedad, autoexigencia y valores"
      subtitle="Psicoterapia individual por videollamada para adultos que sostienen un alto rendimiento externo mientras cargan con ansiedad y agotamiento silencioso."
      introParagraphs={[
        "Cumplir cada meta, responder rápido y sostener estándares elevados suele premiarse en el entorno profesional, pero cuando la autoexigencia se vuelve rígida aparecen el insomnio, la irritabilidad, la ansiedad sostenida y la sensación de operar en piloto automático.",
        "Ofrezco psicoterapia individual 100 % online para adultos comprometidos en Medellín, atendida desde mi práctica clínica en Manizales. Mediante terapias de tercera generación —Terapia de Aceptación y Compromiso (ACT) y habilidades de Terapia Dialéctico Conductual (DBT)— trabajamos la flexibilidad psicológica para salir del ciclo de sobrecarga y tomar decisiones guiadas por tus valores.",
      ]}
      heroCtaLabel="Consultar disponibilidad desde Medellín"
      heroMetaNote="Atención 100 % online desde Manizales · Bloques de 90 a 120 min · $100.000 COP"
      photoAlt="Jefferson Bastidas Mejía, psicólogo online para adultos en Medellín con enfoque ACT y DBT"
      whatsappHref={WHATSAPP_HREF}
      focusSection={{
        heading: "Intervención clínica frente a la autoexigencia y el agotamiento",
        lead: "Reducir el desgaste no consiste en renunciar a tus metas ni en aplicar consejos genéricos de descanso, sino en transformar la relación que mantienes con la presión, el error y el malestar.",
        cards: [
          {
            title: "Desmontar la trampa del perfeccionismo rígido",
            body: "Cuando el valor personal depende exclusivamente del desempeño, cada pausa genera culpa y cada contratiempo activa alarma. Desde ACT revisamos las reglas verbales que alimentan esa exigencia y abrimos margen para respuestas más flexibles.",
          },
          {
            title: "Manejo funcional de la ansiedad sostenida",
            body: "Abordamos la hiperactivación, la anticipación catastrófica y la rumiación nocturna con herramientas prácticas de DBT y contextualismo funcional, reduciendo la lucha improductiva contra los síntomas.",
          },
          {
            title: "Decisiones profesionales y personales basadas en valores",
            body: "Clarificamos qué dirección de vida quieres construir a mediano plazo para que tus límites, cambios laborales o elecciones cotidianas respondan a criterios propios y no únicamente a la urgencia o al miedo a fallar.",
          },
        ],
      }}
      reasonsSection={{
        heading: "Autoexigencia, desgaste laboral y ansiedad persistente",
        lead: "Aunque cada historia se evalúa de manera individual, estos son cuatro patrones recurrentes en personas adultas que inician acompañamiento virtual:",
        bullets: [
          {
            lead: "Desgaste laboral y síndrome de burnout:",
            text: "Agotamiento físico y mental acumulado, cinismo creciente frente al trabajo y pérdida de energía para actividades fuera de la oficina.",
          },
          {
            lead: "Autoexigencia y culpa constante:",
            text: "Dificultad para disfrutar logros, sensación persistente de insuficiencia y miedo intenso a decepcionar expectativas.",
          },
          {
            lead: "Ansiedad con foco en el rendimiento:",
            text: "Tensión somática, dificultad para concentrarse y pensamientos repetitivos sobre posibles errores o pérdidas de control.",
          },
          {
            lead: "Dilemas de cambio o límites personales:",
            text: "Necesidad de redefinir prioridades, decir que no con firmeza y sostener decisiones incómodas sin paralizarse.",
          },
        ],
      }}
      clinicalFramingSection={{
        heading: "Alcance, transparencia geográfica y condiciones vigentes",
        paragraphs: [
          "Mi consulta presencial funciona únicamente en Manizales; no atiendo de forma presencial en Medellín ni dispongo de dirección física en Antioquia. Toda la atención para personas en Medellín se realiza 100 % online por videollamada.",
          "El espacio está reservado exclusivamente para psicoterapia individual de adultos comprometidos con su proceso. Cada sesión dura entre 90 y 120 minutos y tiene un valor de $100.000 COP, ofreciendo profundidad suficiente para evaluar y trabajar sin interrupciones.",
        ],
        details: [
          {
            label: "Origen y modalidad",
            value:
              "100 % online para Medellín, atendido desde Manizales sin consultorio físico local.",
          },
          {
            label: "Tipo de acompañamiento",
            value:
              "Psicoterapia individual exclusiva para personas adultas.",
          },
          {
            label: "Corriente clínica",
            value:
              "Terapias de tercera generación (ACT y DBT) orientadas a flexibilidad psicológica y valores.",
          },
          {
            label: "Duración y valor",
            value: "Sesión individual de 90 a 120 minutos · $100.000 COP.",
          },
        ],
      }}
      faqsHeading="Preguntas frecuentes de consultantes en Medellín"
      faqs={[
        {
          question: "¿Cómo ayuda ACT cuando el problema principal es el desgaste laboral?",
          answer:
            "ACT permite distinguir entre el estrés inevitable de ciertos retos y el sufrimiento añadido por la evitación o la autoexigencia rígida. Así puedes establecer límites realistas y tomar decisiones acordes con tus valores.",
        },
        {
          question: "¿Trabajar la autoexigencia implica bajar mis estándares profesionales?",
          answer:
            "No. El propósito no es renunciar a tus metas ni a la excelencia, sino diferenciar el compromiso saludable con tu trabajo de la rigidez perfeccionista que te mantiene en alerta constante y erosiona tu bienestar.",
        },
        {
          question: "¿Es necesario estar en crisis aguda para iniciar terapia?",
          answer:
            "No. De hecho, consultar cuando notas señales tempranas de agotamiento, ansiedad persistente o desconexión con tus prioridades permite intervenir con mayor margen de acción.",
        },
        {
          question: "¿Las citas para Medellín se atienden exclusivamente por videollamada?",
          answer:
            "Sí. Toda la atención para residentes en Medellín es 100 % online desde Manizales, lo que facilita sostener el proceso sin interrumpir tu jornada con desplazamientos.",
        },
      ]}
      crossLink={{
        ariaLabel: "Servicio especializado en estrés laboral y burnout",
        prefix:
          "¿El agotamiento profesional es el eje principal de tu malestar actual? Puedes leer también nuestra página dedicada a",
        linkText: "terapia para estrés laboral y síndrome de burnout",
        suffix: ".",
        href: "/servicios/estres-laboral-burnout",
      }}
      finalCta={{
        heading: "Recupera criterio y margen de decisión",
        text: "Si estás en Medellín y buscas psicoterapia individual 100 % online para abordar desgaste laboral, autoexigencia o ansiedad con fundamento clínico, escríbeme por WhatsApp.",
        buttonLabel: "Agendar conversación inicial",
      }}
    />
  );
}
