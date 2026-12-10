import type { Metadata } from "next";
import CityOnlineServicePage from "@/app/components/landing/CityOnlineServicePage";
import { AUTHOR_NAME, SITE_URL } from "@/lib/seo/metadata";

const CANONICAL_PATH = "/psicologo-online-pereira";
const CANONICAL_URL = `${SITE_URL}${CANONICAL_PATH}`;
const PAGE_TITLE = "Psicólogo online en Pereira | Continuidad clínica ACT y DBT";
const PAGE_DESCRIPTION =
  "Sostén tu proceso terapéutico en Pereira con sesiones online desde Manizales: 90 a 120 min, enfoque ACT y DBT para adultos y tarifa de $100.000 COP.";

const WHATSAPP_HREF =
  "https://api.whatsapp.com/send?phone=573143903651&text=Hola%20Jefferson%2C%20vivo%20en%20Pereira%20y%20quiero%20consultar%20horarios%20para%20psicoterapia%20individual%20online.";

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
        alt: "Jefferson Bastidas Mejía en sesión de psicoterapia online para adultos en Pereira",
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

export default function PsicologoOnlinePereiraPage() {
  return (
    <CityOnlineServicePage
      canonicalPath={CANONICAL_PATH}
      cityName="Pereira"
      department="Risaralda"
      breadcrumbLabel="Psicólogo online en Pereira"
      eyebrow="Atención virtual para Pereira · Atendida desde Manizales"
      serviceName="Psicoterapia individual online para adultos en Pereira"
      serviceType="Psicoterapia individual virtual con enfoque ACT y DBT"
      serviceDescription="Servicio de psicoterapia individual 100 % online dirigido a adultos en Pereira que buscan continuidad terapéutica y claridad práctica. Atendido desde Manizales mediante terapias de tercera generación (ACT y DBT) en sesiones de 90 a 120 minutos con tarifa de $100.000 COP."
      h1="Psicólogo online en Pereira: continuidad terapéutica y claridad práctica"
      subtitle="Psicoterapia individual por videollamada para adultos con agendas exigentes que necesitan sostener un proceso clínico sin interrupciones."
      introParagraphs={[
        "Cuando la semana se reparte entre responsabilidades profesionales, entregas urgentes y decisiones constantes, muchos procesos psicológicos fracasan por un motivo logístico: se posponen hasta perder el ritmo. La consulta virtual permite sostener la regularidad terapéutica sin sumar traslados a un calendario ya apretado.",
        "Ofrezco psicoterapia individual exclusivamente para adultos comprometidos con su proceso, con atención 100 % online para Pereira desde mi práctica clínica en Manizales. El trabajo se apoya en terapias de tercera generación —Terapia de Aceptación y Compromiso (ACT) y habilidades de Terapia Dialéctico Conductual (DBT)— con el propósito de cultivar flexibilidad psicológica y acciones coherentes con tus valores.",
      ]}
      heroCtaLabel="Consultar horarios para Pereira"
      heroMetaNote="100 % online desde Manizales · Sesiones de 90 a 120 min · $100.000 COP"
      photoAlt="Jefferson Bastidas Mejía, psicólogo online que atiende adultos en Pereira desde Manizales"
      whatsappHref={WHATSAPP_HREF}
      focusSection={{
        heading: "Cómo sostener un proceso terapéutico con una agenda exigente",
        lead: "La consistencia clínica importa más que la intensidad ocasional. Un encuadre virtual bien organizado convierte la psicoterapia en un espacio predecible, estructurado y aplicable al día a día.",
        cards: [
          {
            title: "Continuidad real sin fricción de traslados",
            body: "Conectarte desde tu vivienda u oficina privada en Pereira elimina los tiempos muertos de desplazamiento y reduce las cancelaciones de último minuto. Mantener la cadencia acordada facilita observar avances concretos entre una sesión y la siguiente.",
          },
          {
            title: "Claridad práctica en cada encuentro",
            body: "En lugar de conversaciones abiertas sin dirección, trabajamos con análisis funcional: identificamos qué detona el malestar, qué respuestas lo perpetúan y qué ajustes conductuales concretos puedes ensayar durante la semana.",
          },
          {
            title: "ACT y DBT al servicio de decisiones concretas",
            body: "Desde la Terapia de Aceptación y Compromiso entrenamos la distancia frente a pensamientos intrusivos y la orientación hacia valores personales; desde la Terapia Dialéctico Conductual incorporamos recursos de regulación emocional para momentos de alta presión.",
          },
        ],
      }}
      reasonsSection={{
        heading: "Qué trabajamos con mayor frecuencia en consulta virtual",
        lead: "Este espacio está diseñado para personas adultas que ya sostienen múltiples roles, pero perciben que el desgaste interno o la rigidez mental están cobrando factura.",
        bullets: [
          {
            lead: "Sobrecarga mental y dificultad para desconectar:",
            text: "Sensación de permanecer en modo operativo incluso fuera del horario laboral, con fatiga sostenida y escasa recuperación.",
          },
          {
            lead: "Bloqueos en la toma de decisiones:",
            text: "Postergación de conversaciones clave o cambios necesarios por miedo a equivocarte o a tolerar incomodidad.",
          },
          {
            lead: "Ansiedad persistente y rumiación anticipatoria:",
            text: "Repaso constante de escenarios futuros que consume atención y limita el desempeño cotidiano.",
          },
          {
            lead: "Desajuste entre rutina y valores:",
            text: "Cumplir metas externas mientras crece la sensación de desconexión frente a lo que realmente consideras valioso.",
          },
        ],
      }}
      clinicalFramingSection={{
        heading: "Transparencia sobre la modalidad y condiciones del proceso",
        paragraphs: [
          "Es importante ser directo desde el primer contacto: mi consultorio presencial funciona exclusivamente en Manizales y no tengo sede física en Pereira. Toda consulta para residentes en Pereira se realiza 100 % online por videollamada privada.",
          "Cada sesión individual tiene una duración de 90 a 120 minutos y una tarifa de $100.000 COP. Este bloque amplio evita cortes abruptos, permite profundizar en el motivo de consulta y deja tiempo suficiente para acordar pasos prácticos antes de cerrar.",
        ],
        details: [
          {
            label: "Población atendida",
            value:
              "Psicoterapia individual únicamente para adultos dispuestos a asumir un trabajo activo.",
          },
          {
            label: "Modalidad para Pereira",
            value:
              "Atención 100 % online por videollamada, dirigida clínicamente desde Manizales.",
          },
          {
            label: "Enfoque terapéutico",
            value:
              "Terapias de tercera generación: ACT y DBT orientadas a flexibilidad psicológica y valores.",
          },
          {
            label: "Duración y tarifa",
            value: "Entre 90 y 120 minutos por encuentro · $100.000 COP por sesión.",
          },
        ],
      }}
      faqsHeading="Preguntas frecuentes de consultantes en Pereira"
      faqs={[
        {
          question: "¿Cómo funciona la atención para Pereira si el consultorio presencial está en Manizales?",
          answer:
            "Toda consulta para residentes en Pereira se desarrolla 100 % online por videollamada desde Manizales, con agenda estable y seguimiento estructurado sin necesidad de traslados.",
        },
        {
          question: "¿Cómo se aprovecha una sesión de 90 a 120 minutos dentro de una agenda exigente?",
          answer:
            "Al eliminar los desplazamientos, el tiempo invertido se dedica por completo al trabajo clínico. Un bloque amplio permite profundizar en el motivo de consulta, practicar herramientas en vivo y cerrar con acuerdos claros sin interrumpir el proceso a mitad de sesión.",
        },
        {
          question: "¿Qué pasa si mi semana laboral impide cumplir tareas complejas entre citas?",
          answer:
            "Los acuerdos entre sesiones no son tareas rígidas, sino ajustes conductuales realistas pensados para integrarse en tu rutina cotidiana. En el siguiente encuentro revisamos qué funcionó y qué obstáculos aparecieron.",
        },
        {
          question: "¿Cómo se evalúa el avance cuando el foco es la claridad práctica?",
          answer:
            "Más allá de cómo te sientes un día puntual, observamos indicadores concretos: menor evitación ante decisiones difíciles, mayor flexibilidad frente a la presión y acciones sostenidas en dirección a tus valores.",
        },
      ]}
      crossLink={{
        ariaLabel: "Información general sobre psicoterapia online",
        prefix:
          "¿Deseas conocer la cobertura general y el funcionamiento completo del servicio virtual? Revisa la guía de",
        linkText: "psicoterapia online en Colombia",
        suffix: ".",
        href: "/psicoterapia-online",
      }}
      finalCta={{
        heading: "Ordena tu proceso con horarios previsibles",
        text: "Si vives en Pereira y buscas psicoterapia individual seria, sin desplazamientos y con metas prácticas, escríbeme por WhatsApp para revisar disponibilidad de agenda.",
        buttonLabel: "Escribir por WhatsApp",
      }}
    />
  );
}
