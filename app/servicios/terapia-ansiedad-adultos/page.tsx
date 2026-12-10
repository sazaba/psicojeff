import type { Metadata } from "next";
import ClinicalServicePage, {
  ServiceBulletList,
} from "@/app/components/services/ClinicalServicePage";
import { AUTHOR_NAME, SITE_URL } from "@/lib/seo/metadata";

const CANONICAL_PATH = "/servicios/terapia-ansiedad-adultos";
const CANONICAL_URL = `${SITE_URL}${CANONICAL_PATH}`;
const PAGE_TITLE = "Terapia para la Ansiedad en Adultos | Enfoque ACT Online";
const PAGE_DESCRIPTION =
  "Psicoterapia individual online para adultos con ansiedad y rumiación. Enfoque ACT y DBT en sesiones de 90 a 120 min. Atención en Colombia, exterior y Manizales.";

const WHATSAPP_HREF =
  "https://api.whatsapp.com/send?phone=573143903651&text=Hola%20Jefferson%2C%20me%20gustar%C3%ADa%20consultar%20disponibilidad%20para%20iniciar%20terapia%20para%20la%20ansiedad%20en%20adultos.";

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
        url: "/images/terapia-ansiedad-adultos-manizales.webp",
        width: 1200,
        height: 1800,
        alt: "Sesión de psicoterapia para la ansiedad en adultos con ejercicio de regulación somática junto al psicólogo Jefferson Bastidas",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: ["/images/terapia-ansiedad-adultos-manizales.webp"],
  },
};

const faqs = [
  {
    question: "¿La terapia online es igual de efectiva para tratar la ansiedad?",
    answer:
      "Sí. Las terapias contextuales como ACT y DBT tienen amplia evidencia de eficacia en modalidad virtual. El formato online te permite mantener continuidad sin desplazamientos y trabajar directamente en tu entorno habitual, siempre que cuentes con un espacio privado y conexión estable.",
  },
  {
    question: "¿El objetivo de la terapia es eliminar por completo la ansiedad?",
    answer:
      "No. La ansiedad es una respuesta biológica natural de alerta; intentar erradicarla por completo suele intensificarla. El objetivo clínico es reducir su impacto limitante, desactivar la lucha improductiva contra los pensamientos y desarrollar flexibilidad psicológica para que la ansiedad deje de controlar tus decisiones.",
  },
  {
    question: "¿Cuál es el valor de la sesión?",
    answer:
      "La sesión individual (de 90 a 120 minutos) tiene un valor de $100.000 COP. También está disponible un paquete de 5 sesiones por $350.000 COP con pago anticipado, ideal para dar continuidad al proceso.",
  },
  {
    question: "¿Puedo iniciar psicoterapia si ya estoy tomando medicación psiquiátrica?",
    answer:
      "Sí. La psicoterapia individual basada en ACT y DBT es completamente compatible con el tratamiento farmacológico. Si tomas medicación, trabajaremos de forma complementaria respetando siempre las indicaciones de tu médico psiquiatra.",
  },
];

export default function TerapiaAnsiedadAdultosPage() {
  return (
    <ClinicalServicePage
      canonicalPath={CANONICAL_PATH}
      breadcrumbLabel="Terapia para la ansiedad en adultos"
      eyebrow="Psicoterapia individual para adultos · Online y presencial"
      heroImage={{
        src: "/images/terapia-ansiedad-adultos-manizales.webp",
        alt: "Sesión de psicoterapia para la ansiedad en adultos con ejercicio de regulación somática y respiración guiada junto al psicólogo Jefferson Bastidas",
      }}
      serviceName="Terapia para la ansiedad en adultos"
      serviceType="Psicoterapia individual online y presencial para ansiedad en adultos"
      metaDescription={PAGE_DESCRIPTION}
      h1="Terapia para la ansiedad en adultos: un enfoque clínico basado en evidencia"
      introParagraphs={[
        "La ansiedad persistente rara vez desaparece intentando pensar en positivo o buscando distraerte. En la mayoría de los casos, el problema no es la presencia de pensamientos incómodos o activación física, sino el desgaste extremo que produce intentar controlarlos o evitarlos a toda costa.",
        "Este es un espacio de psicoterapia individual para adultos que buscan comprender qué mantiene activo su ciclo de ansiedad y aprender herramientas concretas para retomar el rumbo de su vida, sin fórmulas genéricas ni consejos superficiales.",
      ]}
      heroCtaLabel="Agendar consulta por WhatsApp"
      faqsHeading="Preguntas frecuentes sobre la terapia para la ansiedad"
      faqs={faqs}
      crossLink={{
        label: "Servicio relacionado de estrés laboral y burnout",
        prefix:
          "¿Tu malestar está asociado principalmente a sobrecarga profesional, agotamiento crónico o exigencias del trabajo? Conoce también el proceso especializado en",
        linkText: "terapia para estrés laboral y síndrome de burnout",
        suffix: ".",
        href: "/servicios/estres-laboral-burnout",
      }}
      finalCtaHeading="Da el primer paso con claridad"
      finalCtaText="Si buscas un proceso serio, sin afanes y enfocado en resultados sostenibles, escríbeme para consultar disponibilidad de agenda y resolver tus dudas iniciales."
      finalCtaLabel="Consultar disponibilidad por WhatsApp"
      whatsappHref={WHATSAPP_HREF}
    >
      <section>
        <h2 className="font-serif text-3xl font-semibold leading-tight text-stone-950 md:text-4xl">
          Cuando intentar controlar la ansiedad se convierte en el problema
        </h2>
        <p className="mt-5 text-base leading-8 text-stone-600 md:text-lg">
          Muchos adultos funcionales llegan a consulta después de años cumpliendo
          con sus responsabilidades mientras cargan con un nivel de alerta
          constante. Suelen describir patrones como:
        </p>
        <ServiceBulletList
          items={[
            {
              lead: "Rumiación y anticipación crónica:",
              text: "La mente evalúa escenarios catastróficos de forma repetitiva, dificultando el descanso y la concentración.",
            },
            {
              lead: "Evitación experiencial:",
              text: "Postergar decisiones, conversaciones o proyectos importantes para no sentir incomodidad emocional o física.",
            },
            {
              lead: "Hipervigilancia somática:",
              text: "Tensión muscular sostenida, opresión en el pecho, fatiga o dificultad para desconectar al final del día.",
            },
            {
              lead: "Desgaste por procesos previos sin rumbo:",
              text: 'Sensación de haber entendido "el porqué" de la ansiedad en terapias anteriores, pero sin lograr cambios observables en la conducta cotidiana.',
            },
          ]}
        />
      </section>

      <section>
        <h2 className="font-serif text-3xl font-semibold leading-tight text-stone-950 md:text-4xl">
          Cómo abordamos la ansiedad desde las terapias de tercera generación
        </h2>
        <p className="mt-5 text-base leading-8 text-stone-600 md:text-lg">
          En lugar de centrarnos únicamente en suprimir el síntoma a corto plazo,
          trabajamos desde el contextualismo funcional, integrando la Terapia de
          Aceptación y Compromiso (ACT) y habilidades de la Terapia Dialéctico
          Conductual (DBT).
        </p>

        <div className="mt-8 space-y-6">
          <div className="rounded-2xl border border-stone-200/80 bg-white p-6 shadow-sm md:p-7">
            <h3 className="font-serif text-xl font-semibold text-stone-900 md:text-2xl">
              Análisis funcional en lugar de etiquetas genéricas
            </h3>
            <p className="mt-3 text-base leading-7 text-stone-600">
              Evaluamos qué dispara tu ansiedad en tu contexto real, qué haces
              automáticamente cuando aparece y qué costo tiene esa respuesta a
              mediano plazo. El objetivo no es analizar tu pasado de forma
              interminable, sino identificar los mecanismos exactos que sostienen
              el bloqueo hoy.
            </p>
          </div>

          <div className="rounded-2xl border border-stone-200/80 bg-white p-6 shadow-sm md:p-7">
            <h3 className="font-serif text-xl font-semibold text-stone-900 md:text-2xl">
              Flexibilidad psicológica y regulación somática
            </h3>
            <p className="mt-3 text-base leading-7 text-stone-600">
              Trabajamos en desactivar la fusión con pensamientos anticipatorios
              y en ampliar tu capacidad para tolerar el malestar sin que este
              dicte tus decisiones. Integramos herramientas de regulación
              emocional y conciencia corporal para que el cambio no se quede solo
              en lo intelectual.
            </p>
          </div>

          <div className="rounded-2xl border border-stone-200/80 bg-white p-6 shadow-sm md:p-7">
            <h3 className="font-serif text-xl font-semibold text-stone-900 md:text-2xl">
              Sesiones de 90 a 120 minutos para trabajar con profundidad
            </h3>
            <p className="mt-3 text-base leading-7 text-stone-600">
              Las sesiones estándar de 45 minutos suelen cortarse justo cuando el
              paciente logra identificar el núcleo del problema. Trabajar en
              bloques de hora y media a dos horas permite realizar el análisis
              funcional, practicar ejercicios experienciales dentro de la sesión
              y cerrar con acuerdos claros aplicables a tu semana.
            </p>
          </div>
        </div>
      </section>

      <section>
        <h2 className="font-serif text-3xl font-semibold leading-tight text-stone-950 md:text-4xl">
          ¿Para quién es (y para quién no es) este proceso?
        </h2>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-teal-200/80 bg-teal-50/40 p-6 md:p-7">
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-teal-800">
              Este proceso es para ti si:
            </p>
            <ServiceBulletList
              variant="positive"
              items={[
                {
                  text: "Eres un adulto dispuesto a asumir un rol activo y comprometido con tu proceso psicoterapéutico.",
                },
                {
                  text: "Buscas un abordaje estructurado, riguroso y basado en evidencia científica.",
                },
                {
                  text: "Quieres dejar de organizar tu vida alrededor de evitar la ansiedad y empezar a actuar en coherencia con tus valores.",
                },
              ]}
            />
          </div>

          <div className="rounded-2xl border border-stone-200 bg-white p-6 md:p-7">
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-stone-600">
              Este proceso no es para ti si:
            </p>
            <ServiceBulletList
              variant="negative"
              items={[
                {
                  text: "Buscas terapia de pareja, terapia familiar o atención infantil/adolescente (la atención es exclusivamente individual para adultos).",
                },
                {
                  text: 'Esperas soluciones rápidas, frases motivacionales o recetas para "eliminar la ansiedad para siempre".',
                },
                {
                  text: "Requieres atención de urgencias psiquiátricas o manejo de crisis agudas inmediatas.",
                },
              ]}
            />
          </div>
        </div>
      </section>

      <section className="rounded-3xl border border-stone-200/80 bg-white p-7 shadow-sm md:p-9">
        <h2 className="font-serif text-3xl font-semibold leading-tight text-stone-950 md:text-4xl">
          Modalidad, horarios y experiencia clínica
        </h2>
        <p className="mt-5 text-base leading-8 text-stone-600 md:text-lg">
          Soy Jefferson Bastidas Mejía, psicólogo egresado de la Universidad de
          Manizales con más de 20 años de experiencia clínica continua, formación
          en Psicología Clínica Basada en la Evidencia y Terapias de Tercera
          Generación, y más de 110 reseñas verificadas de 5.0 estrellas en
          Google.
        </p>
        <ServiceBulletList
          items={[
            {
              lead: "Modalidad online:",
              text: "Atención por videollamada para adultos en toda Colombia y colombianos residentes en el exterior.",
            },
            {
              lead: "Modalidad presencial (Manizales):",
              text: "Lunes a viernes de 4:00 p.m. a 8:00 p.m. y sábados de 2:00 p.m. a 8:00 p.m.",
            },
            {
              lead: "Duración por sesión:",
              text: "Entre 90 y 120 minutos.",
            },
          ]}
        />
      </section>
    </ClinicalServicePage>
  );
}
