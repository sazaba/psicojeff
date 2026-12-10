import Link from "next/link";
import AnimatedPsychologistPhoto from "@/app/components/ui/AnimatedPsychologistPhoto";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-32 md:pt-20 overflow-hidden w-full">
      <div className="absolute top-1/2 right-0 md:right-20 -translate-y-1/2 w-[80vw] md:w-[600px] h-[600px] bg-teal-50/40 rounded-full blur-[120px] -z-10 pointer-events-none transform-gpu" />

      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 items-center">
          <div className="relative order-last md:order-first flex flex-col items-center md:items-end">
            <div className="absolute top-10 left-1/2 -translate-x-1/2 w-3/4 h-3/4 bg-teal-200/30 rounded-full blur-[60px] -z-10 transform-gpu" />

            <AnimatedPsychologistPhoto
              src="/images/jefferson-bastidas-psicologo-manizales.webp"
              alt="Jefferson Bastidas Mejía, psicólogo en Manizales, en su consultorio junto a un modelo anatómico del cerebro"
              priority
              sizes="(max-width: 768px) 90vw, (max-width: 1200px) 45vw, 440px"
              className="max-w-[420px] lg:max-w-[440px]"
              aspectClassName="aspect-[3/4]"
            />
            <p className="relative z-10 mt-4 w-full max-w-[500px] px-4 text-center font-serif text-lg font-semibold italic leading-relaxed text-teal-800 md:text-xl">
              Impactar vidas a través del bienestar mental con significado y propósito
            </p>
          </div>

          <div className="text-center md:text-left z-10 relative">
            <div className="inline-block mb-8 mt-4 md:mt-0 px-5 py-2 rounded-full border border-teal-100 bg-white/50 backdrop-blur-sm">
              <span className="text-xs md:text-sm font-bold text-teal-700 tracking-widest uppercase font-sans">
                Presencial en Manizales · Online en Colombia
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-5xl xl:text-6xl font-medium tracking-tight text-stone-800 mb-8 leading-[1.1] font-serif">
              Psicólogo en Manizales y <br className="hidden lg:block" />
              <span className="relative inline-block text-teal-700/90 italic mt-2 md:mt-0">
                psicoterapia online en Colombia
                <svg
                  className="absolute w-full h-3 md:h-4 -bottom-1 left-0 text-teal-200 -z-10 opacity-70"
                  viewBox="0 0 100 10"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path d="M0 5 Q 50 12 100 5" stroke="currentColor" strokeWidth="6" fill="none" />
                </svg>
              </span>
            </h1>

            <p className="text-lg md:text-xl text-stone-600 mb-10 max-w-lg mx-auto md:mx-0 leading-relaxed font-sans font-medium">
              Psicoterapia individual para adultos que atraviesan ansiedad, estrés laboral, agotamiento emocional o dificultades para encontrar claridad y dirección. Atención por videollamada desde cualquier ciudad de Colombia.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start items-center">
              <a
                href="https://wa.link/2x3i8s"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 rounded-full bg-teal-600 hover:bg-teal-700 text-white font-bold text-lg transition-all hover:-translate-y-1 shadow-lg shadow-teal-600/20 w-full sm:w-auto text-center cursor-pointer"
              >
                Consultar disponibilidad
              </a>

              <Link
                href="/psicoterapia-online"
                className="cursor-pointer px-8 py-4 rounded-full border border-stone-300 hover:border-teal-400 bg-transparent text-stone-600 hover:text-teal-700 font-medium transition-all w-full sm:w-auto text-center"
              >
                Conocer la terapia online
              </Link>
            </div>

            <p className="mt-4 text-sm text-stone-500 text-center md:text-left">
              Sesiones de 90 a 120 minutos · Tarifa publicada en Colombia: $100.000 COP. Confirma las condiciones al contactar.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
