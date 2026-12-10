import type { Metadata } from "next";
import CityOnlineServicePage from "@/app/components/landing/CityOnlineServicePage";
import { AUTHOR_NAME, SITE_URL } from "@/lib/seo/metadata";

const CANONICAL_PATH = "/psicologo-online-bogota";
const CANONICAL_URL = `${SITE_URL}${CANONICAL_PATH}`;
const PAGE_TITLE = "Psicólogo online en Bogotá | Rigor clínico, privacidad y eficacia";
const PAGE_DESCRIPTION =
  "Rigor clínico ACT y DBT, privacidad y eficacia 100 % virtual para adultos en Bogotá, atendidos desde Manizales. Sesiones de 90 a 120 min ($100.000 COP).";

const WHATSAPP_HREF =
  "https://api.whatsapp.com/send?phone=573143903651&text=Hola%20Jefferson%2C%20me%20comunico%20desde%20Bogot%C3%A1%20para%20consultar%20disponibilidad%20de%20psicoterapia%20individual%20online.";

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
        alt: "Jefferson Bastidas Mejía en sesión de psicoterapia online con rigor clínico para Bogotá",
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

export default function PsicologoOnlineBogotaPage() {
  return (
    <CityOnlineServicePage
      canonicalPath={CANONICAL_PATH}
      cityName="Bogotá"
      department="Bogotá D. C."
      breadcrumbLabel="Psicólogo online en Bogotá"
      eyebrow="Psicoterapia 100 % virtual · Atención para Bogotá desde Manizales"
      serviceName="Psicoterapia individual online con rigor metodológico para Bogotá"
      serviceType="Psicoterapia individual virtual basada en evidencia (ACT y DBT)"
      serviceDescription="Psicoterapia individual 100 % online para adultos en Bogotá, prestada desde Manizales. Rigor metodológico en terapias de tercera generación (ACT y DBT), confidencialidad y eficacia clínica en sesiones de 90 a 120 minutos por $100.000 COP."
      h1="Psicólogo online en Bogotá: rigor metodológico, privacidad y eficacia virtual"
      subtitle="Atención psicológica individual basada en evidencia para adultos que exigen seriedad clínica, confidencialidad y aprovechamiento real de su tiempo."
      introParagraphs={[
        "Elegir psicoterapia virtual no implica rebajar el estándar clínico. La evidencia contemporánea en terapias contextuales muestra que la intervención por videollamada alcanza resultados equivalentes a la presencial cuando existe formulación precisa, alianza terapéutica sólida y un encuadre respetado.",
        "Para consultantes adultos en Bogotá ofrezco psicoterapia individual 100 % online desde Manizales. El proceso se sustenta en terapias de tercera generación —Terapia de Aceptación y Compromiso (ACT) y Terapia Dialéctico Conductual (DBT)— con foco en flexibilidad psicológica, conducta guiada por valores y confidencialidad estricta.",
      ]}
      heroCtaLabel="Consultar agenda para Bogotá"
      heroMetaNote="100 % virtual desde Manizales · Sesiones de 90 a 120 min · $100.000 COP"
      photoAlt="Jefferson Bastidas Mejía, psicólogo online para psicoterapia individual de adultos en Bogotá"
      whatsappHref={WHATSAPP_HREF}
      focusSection={{
        heading: "Estándares que sostienen la eficacia de la psicoterapia 100 % virtual",
        lead: "La calidad del acompañamiento depende del método clínico y del encuadre profesional, no de compartir una sala física tras largos recorridos por la ciudad.",
        cards: [
          {
            title: "Rigor metodológico basado en evidencia",
            body: "Cada caso se aborda mediante formulación clínica individualizada desde el contextualismo funcional. Integramos ACT y DBT con objetivos revisables, evitando improvisaciones o discursos de autoayuda.",
          },
          {
            title: "Privacidad y resguardo ético del espacio terapéutico",
            body: "La sesión se realiza por videollamada privada bajo reserva profesional y pautas explícitas de confidencialidad. Conectarte desde un entorno controlado en Bogotá te permite hablar con libertad sin salas de espera ni exposición innecesaria.",
          },
          {
            title: "Eficacia clínica respaldada por sesiones de 90 a 120 minutos",
            body: "Al eliminar horas perdidas en trayectos urbanos y trabajar en bloques extendidos, cada encuentro ofrece margen real para análisis funcional, ejercicios experienciales y cierre estructurado.",
          },
        ],
      }}
      reasonsSection={{
        heading: "Qué puedes esperar de un proceso individual en modalidad virtual",
        lead: "El acompañamiento está orientado exclusivamente a adultos comprometidos que valoran la precisión conceptual y la aplicación concreta en su vida diaria:",
        bullets: [
          {
            lead: "Evaluación clínica clara desde el comienzo:",
            text: "Analizamos qué mantiene tu malestar actual —ansiedad, desánimo, rumiación, insomnio o bloqueo decisional— y acordamos metas concretas.",
          },
          {
            lead: "Entrenamiento en flexibilidad psicológica:",
            text: "Aprendes a observar pensamientos y emociones intensas sin fusionarte con ellos ni organizarte alrededor de evitarlos.",
          },
          {
            lead: "Recursos verificables de regulación emocional:",
            text: "Incorporamos habilidades prácticas de DBT cuando se requiere mayor estabilidad ante episodios de estrés o desbordamiento.",
          },
          {
            lead: "Seguimiento coherente con tus valores:",
            text: "Cada paso del proceso busca ampliar tu repertorio de acciones valiosas, medibles fuera de la consulta.",
          },
        ],
      }}
      clinicalFramingSection={{
        heading: "Claridad geográfica y encuadre profesional para Bogotá",
        paragraphs: [
          "Informo de manera explícita que mi consultorio físico opera exclusivamente en Manizales y no tengo sede presencial en Bogotá. Toda atención para residentes en Bogotá se realiza 100 % online por videollamada.",
          "Atiendo únicamente en psicoterapia individual a personas adultas comprometidas con su proceso. Cada sesión tiene una duración de 90 a 120 minutos y una tarifa vigente de $100.000 COP.",
        ],
        details: [
          {
            label: "Modalidad para Bogotá",
            value:
              "Atención 100 % online desde Manizales, sin consultorio presencial en Bogotá.",
          },
          {
            label: "Enfoque basado en evidencia",
            value:
              "Terapias de tercera generación (ACT y DBT) para flexibilidad psicológica y acciones alineadas con valores.",
          },
          {
            label: "Población del servicio",
            value:
              "Exclusivamente psicoterapia individual para adultos con compromiso activo.",
          },
          {
            label: "Duración y honorarios",
            value: "De 90 a 120 minutos por sesión · $100.000 COP.",
          },
        ],
      }}
      faqsHeading="Preguntas frecuentes sobre terapia online desde Bogotá"
      faqs={[
        {
          question: "¿La psicoterapia 100 % virtual ofrece el mismo rigor que una consulta presencial?",
          answer:
            "Sí. En psicoterapia individual para adultos basada en ACT y DBT, el formato virtual mantiene la misma estructura de evaluación, intervención experiencial y seguimiento, siempre que cuentes con privacidad y conexión estable.",
        },
        {
          question: "¿En qué se diferencia el enfoque de tercera generación (ACT y DBT) de otras corrientes?",
          answer:
            "En lugar de centrarse solo en debatir pensamientos o buscar alivio momentáneo, analiza la función de la conducta en tu contexto actual, entrenando flexibilidad psicológica, tolerancia al malestar y acciones guiadas por valores.",
        },
        {
          question: "¿Es compatible este proceso si ya recibo acompañamiento médico o psiquiátrico?",
          answer:
            "Sí. La psicoterapia individual basada en ACT y DBT se articula de forma complementaria con el seguimiento médico o farmacológico, respetando siempre las indicaciones de tu profesional tratante.",
        },
        {
          question: "¿Cómo se resguarda la privacidad durante una sesión online desde Bogotá?",
          answer:
            "Cada encuentro se atiende desde un espacio cerrado en Manizales bajo secreto profesional y lineamientos éticos vigentes en Colombia; antes de iniciar acordamos también pautas prácticas de privacidad en tu lugar de conexión.",
        },
      ]}
      crossLink={{
        ariaLabel: "Perfil profesional y credenciales de Jefferson Bastidas",
        prefix:
          "¿Deseas verificar mi formación académica, registro profesional y trayectoria clínica antes de agendar? Consulta la página",
        linkText: "sobre Jefferson Bastidas Mejía",
        suffix: ".",
        href: "/sobre-jefferson-bastidas",
      }}
      finalCta={{
        heading: "Inicia un proceso virtual con respaldo metodológico",
        text: "Si buscas psicoterapia individual 100 % online desde Bogotá con seriedad clínica, confidencialidad y sesiones de 90 a 120 minutos, escríbeme por WhatsApp para revisar horarios.",
        buttonLabel: "Consultar disponibilidad en WhatsApp",
      }}
    />
  );
}
