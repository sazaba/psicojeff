import {
  CalendarClock,
  MessageSquareHeart,
  SunMedium,
  Video,
  Wallet,
} from "lucide-react";

const faqData = [
  {
    id: "costo",
    question: "¿Cuál es el valor de la consulta?",
    answerText:
      "La consulta tiene un valor de 100.000 COP para residentes en Colombia y 30 USD o EUR para residentes en el exterior. Puedes confirmar las condiciones y medios de pago antes de agendar.",
    icon: Wallet,
    answer: (
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-xl border border-stone-200 bg-stone-50/70 p-4 text-center">
            <p className="text-xs uppercase tracking-wide text-stone-500">Residentes en Colombia</p>
            <p className="mt-1 text-2xl font-bold text-stone-800">$100.000 COP</p>
          </div>
          <div className="rounded-xl border border-stone-200 bg-stone-50/70 p-4 text-center">
            <p className="text-xs uppercase tracking-wide text-stone-500">Residentes en el exterior</p>
            <p className="mt-1 text-2xl font-bold text-stone-800">$30 USD/EUR</p>
          </div>
        </div>
        <p className="text-sm text-stone-500">
          Los medios de pago y condiciones vigentes se confirman antes de agendar tu sesión.
        </p>
      </div>
    ),
  },
  {
    id: "primera-sesion",
    question: "¿Qué pasa en la primera sesión?",
    answerText:
      "Es un espacio inicial para escuchar lo que estás atravesando, comprender el contexto actual de tus dificultades y valorar si la modalidad elegida es pertinente para ti. No necesitas llegar con un diagnóstico previo; a partir de ese encuentro se acuerdan los objetivos y la frecuencia sugerida.",
    icon: MessageSquareHeart,
    answer: (
      <p>
        Es un espacio inicial para escuchar lo que estás atravesando, comprender el contexto actual de tus dificultades y valorar si la modalidad elegida es pertinente para ti. <strong>No necesitas llegar con un diagnóstico previo</strong>; a partir de ese encuentro acordamos los objetivos y la frecuencia sugerida del proceso.
      </p>
    ),
  },
  {
    id: "videollamada",
    question: "¿Cómo funciona la videollamada y qué necesito?",
    answerText:
      "Las sesiones online se realizan por videollamada con el enlace enviado previamente al confirmar tu cita. Solo necesitas conexión estable a internet, un dispositivo con cámara y micrófono y un lugar privado donde puedas hablar con tranquilidad.",
    icon: Video,
    answer: (
      <p>
        Las sesiones online se realizan por videollamada a través del enlace que recibes al confirmar tu cita. Solo necesitas <strong>conexión estable a internet</strong>, un dispositivo con cámara y micrófono y un <strong>espacio privado</strong> donde puedas hablar sin interrupciones.
      </p>
    ),
  },
  {
    id: "horarios-cancelaciones",
    question: "¿Cómo funcionan los horarios, reprogramaciones o cancelaciones?",
    answerText:
      "Los horarios se coordinan directamente según disponibilidad antes de confirmar la cita. Si necesitas reprogramar o cancelar un encuentro, puedes avisar con anticipación por WhatsApp para reorganizar tu espacio de forma ordenada.",
    icon: CalendarClock,
    answer: (
      <p>
        Los horarios se coordinan según disponibilidad antes de confirmar la cita. Si surge algún imprevisto y necesitas <strong>reprogramar o cancelar</strong>, puedes avisar con anticipación por WhatsApp para revisar las condiciones y reorganizar tu espacio.
      </p>
    ),
  },
  {
    id: "resultados",
    question: "¿Qué puedo esperar del proceso?",
    answerText:
      "El proceso busca favorecer claridad, regulación emocional y acciones más coherentes con tus valores personales. La evolución depende de múltiples factores individuales y los resultados no pueden garantizarse de antemano.",
    icon: SunMedium,
    answer: (
      <p>
        El proceso busca favorecer <strong>claridad, regulación emocional y acciones más coherentes con tus valores personales</strong>. La evolución depende de múltiples factores y los resultados varían entre personas, por lo que no pueden garantizarse de antemano.
      </p>
    ),
  },
];

export default function FAQ() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqData.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answerText,
      },
    })),
  };

  return (
    <section className="py-20 md:py-24 px-6 relative overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-12 md:mb-14">
          <span className="text-teal-700 font-bold tracking-widest text-xs uppercase mb-3 block">
            Resuelve tus dudas
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-stone-800 leading-tight mb-4">
            Preguntas frecuentes
          </h2>
          <p className="text-stone-500 text-base md:text-lg font-light max-w-2xl mx-auto">
            Aspectos prácticos sobre tarifas, la primera sesión y la modalidad de atención antes de agendar.
          </p>
        </div>

        <div className="grid gap-4">
          {faqData.map((item) => {
            const Icon = item.icon;

            return (
              <details
                key={item.id}
                className="group rounded-2xl border border-stone-200 bg-white shadow-sm open:border-teal-200 open:shadow-md transition-shadow"
              >
                <summary className="cursor-pointer list-none p-5 md:p-7 flex items-center gap-4 md:gap-5 [&::-webkit-details-marker]:hidden">
                  <span className="shrink-0 w-10 h-10 md:w-11 md:h-11 rounded-xl bg-stone-100 text-teal-700 flex items-center justify-center">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <h3 className="flex-1 font-serif text-lg md:text-xl font-medium text-stone-800 text-left">
                    {item.question}
                  </h3>
                  <span className="text-2xl text-stone-400 transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <div className="px-5 pb-6 md:px-20 md:pb-8 text-stone-600 leading-7 border-t border-stone-100 pt-5">
                  {item.answer}
                </div>
              </details>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <p className="text-stone-500 mb-4">¿Tienes una pregunta específica antes de agendar?</p>
          <a
            href="https://wa.link/2x3i8s"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-3.5 rounded-full bg-stone-800 text-white font-bold hover:bg-stone-700 transition-colors shadow-md"
          >
            Consultar disponibilidad
          </a>
        </div>
      </div>
    </section>
  );
}
