import Link from "next/link";
import SeoPillarPage from "@/app/components/seo/SeoPillarPage";
import { buildSeoMetadata } from "@/lib/seo/metadata";

export const metadata = buildSeoMetadata({
  title: "Psicólogo online en Colombia",
  description:
    "Psicólogo online en Colombia: psicoterapia virtual para adultos con Jefferson Bastidas. Atención por videollamada en todo el país y en el exterior.",
  path: "/psicoterapia-online",
});

export default function PsicoterapiaOnlinePage() {
  return (
    <SeoPillarPage
      heroImage={{
        src: "/images/psicoterapia-online-jefferson-bastidas.webp",
        alt: "Jefferson Bastidas Mejía atendiendo una sesión de psicoterapia online por videollamada",
      }}
      eyebrow="Psicoterapia virtual · Atención en Colombia"
      title="Psicólogo online en Colombia: psicoterapia virtual para adultos"
      lead="Atención psicológica por videollamada con Jefferson Bastidas Mejía para personas adultas en toda Colombia y colombianos en el exterior. En Manizales también se ofrece consulta presencial."
      canonicalPath="/psicoterapia-online"
      areaServed="Colombia"
      areaServedType="Country"
      showOnlineCities
      highlights={[
        "Atención virtual desde cualquier ciudad de Colombia",
        "Ansiedad, depresión, estrés y burnout",
        "ACT y terapias contextuales",
        "Consulta presencial en Manizales",
      ]}
      sections={[
        {
          heading: "¿Cómo funciona una consulta con un psicólogo online?",
          paragraphs: [
            "La psicoterapia online se realiza por videollamada, en un espacio privado elegido por la persona consultante. No necesitas desplazarte a Manizales para solicitar información o valorar el inicio de un proceso virtual.",
            "Antes de comenzar puedes consultar la disponibilidad, el valor de la sesión y las condiciones de atención. En el primer acercamiento se revisa el motivo de consulta y si la modalidad a distancia es apropiada para tus necesidades. Los objetivos del proceso se construyen a partir de esa valoración individual.",
          ],
        },
        {
          heading: "¿En qué situaciones puedes buscar psicoterapia virtual?",
          paragraphs: [
            "No es necesario llegar con un diagnóstico ni tener una explicación completa de lo que ocurre. La conversación inicial permite explorar tus dificultades, el contexto en el que aparecen y los cambios que deseas trabajar.",
            "Entre los motivos de consulta que pueden abordarse están:",
          ],
          bullets: [
            "Ansiedad, preocupación persistente y dificultades para manejar situaciones de incertidumbre.",
            "Depresión, desánimo y pérdida de interés por actividades importantes.",
            "Estrés laboral, sobrecarga cotidiana y agotamiento o síndrome de burnout.",
            "Dificultades de regulación emocional, cambios vitales y decisiones significativas.",
          ],
        },
        {
          heading: "¿Qué enfoque utiliza Jefferson Bastidas en psicoterapia?",
          paragraphs: [
            "Jefferson trabaja desde las terapias contextuales, incluyendo la Terapia de Aceptación y Compromiso (ACT) y recursos de la Terapia Dialéctico Conductual (DBT). El proceso busca comprender cómo se relacionan tus pensamientos, emociones, acciones y circunstancias, sin aplicar una respuesta idéntica a todas las personas.",
            "ACT permite explorar la relación con las experiencias difíciles, la flexibilidad psicológica y las acciones orientadas hacia lo que cada persona considera valioso. Las herramientas de DBT pueden incorporarse cuando resulta pertinente trabajar habilidades de regulación emocional y tolerancia al malestar. La elección de estrategias depende de la evaluación clínica.",
          ],
        },
        {
          heading: "Psicoterapia por videollamada en toda Colombia y el exterior",
          paragraphs: [
            "El servicio de psicoterapia online está dirigido a personas adultas en todo el territorio colombiano —incluidas ciudades como Bogotá, Medellín, Cali, Barranquilla y Bucaramanga— y a colombianos que residen en el exterior. La atención presencial existe únicamente en Manizales; para el resto del país y fuera de Colombia el acompañamiento se realiza exclusivamente por videollamada.",
            "Si buscas información específica para consultar desde Pereira, puedes revisar la página dedicada incluida en esta misma página. La disponibilidad y la pertinencia clínica de cada proceso se confirman siempre antes de agendar.",
          ],
        },
        {
          heading: "Psicoterapia online en el Eje Cafetero: Caldas, Risaralda y Quindío",
          paragraphs: [
            "Jefferson ofrece psicoterapia online para adultos del Eje Cafetero, incluidas personas que viven en Pereira, Armenia (Quindío), Manizales, Chinchiná, La Dorada y otros municipios de Caldas, Risaralda y Quindío. La videollamada permite solicitar acompañamiento sin desplazamientos intermunicipales.",
            "El vínculo con esta región forma parte de la identidad profesional del sitio, pero cada proceso se orienta por la historia particular de quien consulta. Vivir en una ciudad u otra no determina automáticamente el motivo de consulta ni las necesidades terapéuticas.",
          ],
        },
        {
          heading: "Psicólogo en Manizales: atención presencial y online",
          paragraphs: [
            "Si te encuentras en Manizales, también puedes consultar por la atención psicológica presencial. Esta es la única ciudad en la que el sitio anuncia consultorio físico; para el resto de Colombia se ofrece la modalidad virtual.",
            "Si buscas psicólogo en Manizales, la página principal del sitio contiene la información sobre la consulta local. Si prefieres conectarte por videollamada, puedes preguntar por la modalidad online y valorar cuál opción es pertinente para ti.",
          ],
        },
        {
          heading: "Psicoterapia en español para personas del Eje Cafetero que emigraron",
          paragraphs: [
            "Quienes han emigrado desde el Eje Cafetero pueden atravesar cambios en sus relaciones, rutinas, sentido de pertenencia y adaptación. Para algunas personas, hablar en español con un profesional familiarizado con su contexto cultural es un aspecto importante al buscar acompañamiento.",
            <>
              Si resides fuera de Colombia, puedes consultar si es posible recibir atención virtual en tu caso. Antes de iniciar es necesario revisar las condiciones profesionales y normativas aplicables según el país en el que te encuentres; la disponibilidad internacional no se presume. Para orientarte mejor antes de consultar, puedes revisar esta{" "}
              <Link
                href="/blog/como-elegir-un-psicologo-online-en-espanol-si-vives-en-ee-uu-o-europa"
                className="text-teal-700 underline decoration-teal-700/40 underline-offset-4 hover:text-teal-800 transition-colors"
              >
                guía para elegir un psicólogo online en español desde EE. UU. o Europa
              </Link>
              .
            </>,
          ],
        },
        {
          heading: "¿Qué necesitas para una sesión de terapia online?",
          paragraphs: [
            "Necesitas un dispositivo con cámara y micrófono, conexión estable a internet y un lugar privado en el que puedas conversar sin interrupciones. Las condiciones de confidencialidad, el manejo de información y los límites de la atención se aclaran antes de comenzar.",
            <>
              No todas las situaciones clínicas son adecuadas para una modalidad exclusivamente virtual. La pertinencia del servicio se evalúa de forma individual y, cuando corresponda, se orienta sobre otras alternativas de atención. Si estás evaluando opciones antes de agendar, puedes revisar estos{" "}
              <Link
                href="/blog/como-elegir-un-psicologo-online-en-colombia-5-criterios-clinicos-para-evitar-improvisaciones"
                className="text-teal-700 underline decoration-teal-700/40 underline-offset-4 hover:text-teal-800 transition-colors"
              >
                criterios clínicos para elegir un psicólogo online en Colombia
              </Link>
              .
            </>,
          ],
        },
        {
          heading: "¿Cuánto cuesta la psicoterapia online y cómo puedo comenzar?",
          paragraphs: [
            "La tarifa publicada para residentes en Colombia es de $100.000 COP por sesión, con una duración aproximada de 90 a 120 minutos. Puedes confirmar el valor vigente, los horarios disponibles y las condiciones de atención antes de agendar.",
            "Para comenzar, escribe por WhatsApp y comenta que estás interesado en psicoterapia online. Podrás consultar disponibilidad y resolver dudas sobre el proceso. Antes de iniciar se valora si la atención virtual es apropiada para tu situación; solicitar información no implica compromiso de empezar.",
          ],
        },
      ]}
      relatedLinks={[
        {
          href: "/motivos-de-consulta",
          label: "Motivos de consulta",
          description: "Información sobre ansiedad, depresión, estrés y burnout, entre otras razones para buscar acompañamiento.",
        },
        {
          href: "/terapias-contextuales-act",
          label: "Terapias contextuales y ACT",
          description: "Conoce el enfoque clínico que orienta el trabajo terapéutico.",
        },
        {
          href: "/terapia-dialectico-conductual-dbt",
          label: "Recursos de terapia DBT",
          description: "Explora las habilidades y herramientas de regulación emocional vinculadas a DBT.",
        },
        {
          href: "/sobre-jefferson-bastidas",
          label: "Sobre Jefferson Bastidas",
          description: "Consulta su perfil, formación y trayectoria profesional.",
        },
      ]}
    />
  );
}
