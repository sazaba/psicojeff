import type { Metadata } from "next";
import imageJeff from "@/app/assets/Jeffseo.webp";
import ClinicalServicePage, {
  ServiceBulletList,
} from "@/app/components/services/ClinicalServicePage";
import { AUTHOR_NAME, SITE_URL } from "@/lib/seo/metadata";

const CANONICAL_PATH = "/servicios/estres-laboral-burnout";
const CANONICAL_URL = `${SITE_URL}${CANONICAL_PATH}`;
const PAGE_TITLE = "Terapia para Estrés Laboral y Burnout | Psicólogo Online";
const PAGE_DESCRIPTION =
  "Psicoterapia individual para agotamiento crónico y síndrome de burnout. Enfoque clínico ACT/DBT y experiencia en Salud Ocupacional. Sesiones de 90 a 120 min.";

const WHATSAPP_HREF =
  "https://api.whatsapp.com/send?phone=573143903651&text=Hola%20Jefferson%2C%20me%20gustar%C3%ADa%20consultar%20disponibilidad%20para%20iniciar%20psicoterapia%20por%20estr%C3%A9s%20laboral%20y%20s%C3%ADndrome%20de%20burnout.";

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
        url: imageJeff.src,
        width: 800,
        height: 800,
        alt: "Psicólogo Jefferson Bastidas Mejía - Terapia para estrés laboral y burnout",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [imageJeff.src],
  },
};

const faqs = [
  {
    question:
      "¿Necesito renunciar a mi trabajo para superar el síndrome de burnout?",
    answer:
      "No necesariamente. Muchas veces el burnout puede revertirse modificando la relación con la autoexigencia, reestructurando hábitos de descanso y aprendiendo a establecer límites firmes. Si tras el análisis funcional concluyes que el entorno es estructuralmente inviable, la terapia te ayudará a tomar una decisión planificada y no desde el colapso emocional.",
  },
  {
    question:
      "¿Este proceso sirve si tengo un cargo directivo o trabajo de forma independiente?",
    answer:
      "Sí. De hecho, los profesionales independientes y quienes ocupan cargos de alta responsabilidad suelen presentar patrones específicos de hiperresponsabilidad y dificultad para desconectar que requieren un abordaje individualizado y confidencial.",
  },
  {
    question: "¿Cuál es la duración y el costo de las sesiones?",
    answer:
      "Cada sesión dura entre 90 y 120 minutos. El valor de la sesión individual es de $100.000 COP, o puedes optar por un paquete anticipado de 5 sesiones por $350.000 COP.",
  },
  {
    question:
      "¿La información que comparta en consulta es confidencial frente a mi empresa?",
    answer:
      "Absolutamente. Se trata de un proceso de psicoterapia clínica privada regido por el secreto profesional. Ningún empleador tiene acceso a tu historial ni a la existencia de tu proceso.",
  },
];

export default function EstresLaboralBurnoutPage() {
  return (
    <ClinicalServicePage
      canonicalPath={CANONICAL_PATH}
      breadcrumbLabel="Estrés laboral y síndrome de burnout"
      eyebrow="Psicoterapia clínica y Salud Ocupacional · Online y presencial"
      serviceName="Psicoterapia para estrés laboral y síndrome de burnout en adultos"
      serviceType="Psicoterapia individual online y presencial para estrés laboral y síndrome de burnout"
      metaDescription={PAGE_DESCRIPTION}
      h1="Psicoterapia para estrés laboral y síndrome de burnout en adultos"
      introParagraphs={[
        "El síndrome de burnout no se resuelve con un fin de semana libre ni con pausas activas aisladas. Cuando el desgaste laboral se vuelve crónico, el agotamiento deja de ser solo físico y empieza a deteriorar tu capacidad de decisión, tus relaciones y el sentido que le encuentras a tu trabajo.",
        "Ofrezco un proceso de psicoterapia individual diseñado para profesionales, directivos y trabajadores que necesitan recuperar estabilidad emocional, establecer límites funcionales y salir del ciclo de sobrecarga sostenida.",
      ]}
      heroCtaLabel="Agendar consulta por WhatsApp"
      faqsHeading="Preguntas frecuentes sobre estrés laboral y burnout"
      faqs={faqs}
      crossLink={{
        label: "Servicio relacionado de terapia para la ansiedad",
        prefix:
          "¿Sientes que el núcleo principal de tu malestar es ansiedad generalizada, rumiación constante o evitación más allá del ámbito laboral? Conoce también la",
        linkText: "terapia para la ansiedad en adultos",
        suffix: ".",
        href: "/servicios/terapia-ansiedad-adultos",
      }}
      finalCtaHeading="Recupera claridad antes de que el agotamiento decida por ti"
      finalCtaText="Si sientes que el trabajo está consumiendo tu salud y tu vida personal, escríbeme por WhatsApp para revisar horarios disponibles e iniciar tu proceso."
      finalCtaLabel="Agendar sesión por WhatsApp"
      whatsappHref={WHATSAPP_HREF}
    >
      <section>
        <h2 className="font-serif text-3xl font-semibold leading-tight text-stone-950 md:text-4xl">
          Diferencia entre estrés laboral transitorio y síndrome de burnout
        </h2>
        <p className="mt-5 text-base leading-8 text-stone-600 md:text-lg">
          El estrés laboral puntual suele ceder cuando disminuye la carga de
          trabajo. El burnout, en cambio, se instala cuando la exigencia supera
          de manera prolongada tus recursos emocionales y organizacionales,
          manifestándose en tres frentes:
        </p>
        <ServiceBulletList
          items={[
            {
              lead: "Agotamiento emocional persistente:",
              text: "Sensación de levantarte ya cansado, saturación cognitiva y dificultad para desconectar mentalmente fuera del horario laboral.",
            },
            {
              lead: "Distanciamiento o cinismo:",
              text: "Irritabilidad frecuente con compañeros, clientes o superiores, acompañada de una sensación de desconexión o apatía frente a tareas que antes manejabas bien.",
            },
            {
              lead: "Pérdida de eficacia y autoexigencia rígida:",
              text: 'Sensación constante de no dar abasto, perfeccionismo paralizante o culpa intensa cada vez que intentas decir "no" o descansar.',
            },
          ]}
        />
      </section>

      <section>
        <h2 className="font-serif text-3xl font-semibold leading-tight text-stone-950 md:text-4xl">
          Psicología clínica y Salud Ocupacional: una doble perspectiva para tu
          proceso
        </h2>
        <p className="mt-5 text-base leading-8 text-stone-600 md:text-lg">
          Abordar el burnout únicamente como un &ldquo;problema de actitud&rdquo;
          es un error clínico; abordarlo culpando exclusivamente a la empresa te
          deja sin margen de acción. Mi trabajo integra dos áreas
          complementarias:
        </p>

        <div className="mt-8 space-y-6">
          <div className="rounded-2xl border border-stone-200/80 bg-white p-6 shadow-sm md:p-7">
            <h3 className="font-serif text-xl font-semibold text-stone-900 md:text-2xl">
              Comprensión real del entorno organizacional (Salud Ocupacional)
            </h3>
            <p className="mt-3 text-base leading-7 text-stone-600">
              Además de mi trayectoria clínica, soy Especialista en Salud
              Ocupacional, Gerencia y Control de Riesgos, con licencia vigente en
              Seguridad y Salud en el Trabajo (SST) y años de experiencia
              evaluando riesgo psicosocial en empresas. Esto me permite
              comprender de primera mano cómo operan las presiones
              organizacionales, los liderazgos disfuncionales y la sobrecarga
              estructural sin minimizar lo que estás viviendo.
            </p>
          </div>

          <div className="rounded-2xl border border-stone-200/80 bg-white p-6 shadow-sm md:p-7">
            <h3 className="font-serif text-xl font-semibold text-stone-900 md:text-2xl">
              Intervención individual desde ACT y DBT
            </h3>
            <p className="mt-3 text-base leading-7 text-stone-600">
              Sobre esa realidad laboral, trabajamos lo que sí depende de ti
              mediante Terapia de Aceptación y Compromiso (ACT) y habilidades de
              Terapia Dialéctico Conductual (DBT):
            </p>
            <ServiceBulletList
              items={[
                {
                  text: "Identificar las reglas rígidas internas que te llevan a la hiperresponsabilidad y a asumir cargas que no te corresponden.",
                },
                {
                  text: "Entrenar habilidades de efectividad interpersonal para negociar cargas y poner límites claros sin culpa ni agresividad.",
                },
                {
                  text: "Recuperar la regulación fisiológica y reconstruir espacios de vida valiosos fuera del rol laboral.",
                },
              ]}
            />
          </div>
        </div>
      </section>

      <section>
        <h2 className="font-serif text-3xl font-semibold leading-tight text-stone-950 md:text-4xl">
          Sesiones de 90 a 120 minutos: espacio real para analizar y decidir
        </h2>
        <p className="mt-5 text-base leading-8 text-stone-600 md:text-lg">
          Un cuadro de desgaste profesional complejo involucra factores
          emocionales, conductuales y decisiones laborales de alto impacto (como
          renegociar condiciones o evaluar un cambio de trabajo). Las sesiones de
          90 a 120 minutos permiten ir más allá del desahogo puntual para diseñar
          estrategias prácticas que puedas aplicar desde la misma semana en tu
          entorno laboral.
        </p>
      </section>

      <section>
        <h2 className="font-serif text-3xl font-semibold leading-tight text-stone-950 md:text-4xl">
          ¿Para quién es este servicio?
        </h2>
        <div className="mt-6 rounded-2xl border border-teal-200/80 bg-teal-50/40 p-6 md:p-7">
          <ServiceBulletList
            items={[
              {
                lead: "Aplica para:",
                text: "Adultos (empleados, independientes, líderes de equipo o directivos) que buscan psicoterapia individual para abordar su desgaste laboral y recuperar equilibrio.",
              },
              {
                lead: "Aclaración importante:",
                text: "Esta página corresponde a atención psicoterapéutica individual privada. Si representas a una empresa y buscas evaluación de Batería de Riesgo Psicosocial o capacitaciones corporativas, puedes consultarme directamente indicando que se trata de un requerimiento organizacional.",
              },
            ]}
          />
        </div>
      </section>

      <section className="rounded-3xl border border-stone-200/80 bg-white p-7 shadow-sm md:p-9">
        <h2 className="font-serif text-3xl font-semibold leading-tight text-stone-950 md:text-4xl">
          Modalidad y horarios de atención
        </h2>
        <ServiceBulletList
          items={[
            {
              lead: "Psicoterapia online:",
              text: "Disponible para profesionales en toda Colombia y colombianos en el exterior, con flexibilidad horaria para facilitar la conexión sin afectar tu jornada.",
            },
            {
              lead: "Psicoterapia presencial (Manizales):",
              text: "Lunes a viernes de 4:00 p.m. a 8:00 p.m. y sábados de 2:00 p.m. a 8:00 p.m.",
            },
            {
              lead: "Respaldo:",
              text: "Más de 20 años de ejercicio profesional y más de 110 reseñas de 5.0 estrellas en Google.",
            },
          ]}
        />
      </section>
    </ClinicalServicePage>
  );
}
