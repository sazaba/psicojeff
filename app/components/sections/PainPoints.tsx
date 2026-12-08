import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CloudRain,
  Compass,
  Flame,
  Moon,
  ShieldAlert,
  Waves,
} from "lucide-react";
import AnimatedLineIcon from "@/app/components/ui/AnimatedLineIcon";

const painPoints = [
  {
    icon: ShieldAlert,
    title: "Ansiedad y Pánico",
    desc: "Sensación de alerta permanente, preocupaciones constantes o una opresión en el pecho que aparece sin aviso previo.",
    href: "/ansiedad-manizales",
  },
  {
    icon: Flame,
    title: "Estrés Laboral y Burnout",
    desc: "Sobrecarga que no termina al salir del trabajo, agotamiento físico y emocional profundo o síndrome de burnout que te mantiene en modo supervivencia.",
    href: "/estres-burnout-manizales",
  },
  {
    icon: Moon,
    title: "Insomnio y Rumiación",
    desc: "La mente no se apaga de noche: das vueltas a los mismos pensamientos una y otra vez, impidiendo un sueño reparador.",
    href: "/insomnio-manizales",
  },
  {
    icon: CloudRain,
    title: "Depresión y Vacío",
    desc: "Falta de vitalidad, desconexión con lo que antes disfrutabas o una tristeza persistente que cuesta explicar.",
    href: "/depresion-manizales",
  },
  {
    icon: Waves,
    title: "Desregulación Emocional e Irritabilidad",
    desc: "Emociones intensas que toman el control con rapidez, frustración difícil de manejar y dificultad para volver a la calma.",
    href: "/terapia-dialectico-conductual-dbt",
  },
  {
    icon: Compass,
    title: "Bloqueo, Claridad y Dirección",
    desc: "Neblina mental, dificultad para enfocarte o la sensación de estar estancado y necesitar claridad para actuar con sentido.",
    href: "/terapias-contextuales-act",
  },
] as const;

export default function PainPoints() {
  return (
    <section className="py-20 md:py-24 px-4 md:px-6 relative z-10 overflow-hidden w-full">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 md:mb-14 max-w-2xl mx-auto">
          <span className="block text-teal-700 font-bold tracking-widest text-xs uppercase mb-3">
            Motivos de consulta
          </span>
          <h2 className="text-3xl md:text-5xl font-medium font-serif text-stone-800 tracking-tight leading-tight">
            ¿Te identificas con esto?
          </h2>
          <p className="mt-4 text-stone-600 text-base md:text-lg leading-relaxed">
            Explora el motivo que más se acerca a lo que estás atravesando.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {painPoints.map((item, index) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.title}
                href={item.href}
                className="group relative flex flex-col justify-between p-6 md:p-8 rounded-2xl bg-white/80 border border-stone-200/70 shadow-sm hover:border-teal-300 hover:bg-white hover:shadow-lg hover:shadow-teal-900/5 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center group-hover:bg-teal-100/80 transition-colors">
                      <AnimatedLineIcon delayMs={(index % 3) * 75}>
                        <Icon size={24} strokeWidth={1.7} aria-hidden="true" />
                      </AnimatedLineIcon>
                    </div>
                    <ArrowUpRight
                      size={18}
                      className="text-stone-400 group-hover:text-teal-700 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="text-xl font-bold font-serif text-stone-800 mb-2.5 group-hover:text-teal-800 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-stone-600 text-sm md:text-base leading-relaxed font-sans">
                    {item.desc}
                  </p>
                </div>

                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-700">
                  Explorar tema
                </span>
              </Link>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/motivos-de-consulta"
            className="inline-flex items-center gap-2 text-sm md:text-base font-bold text-teal-700 hover:text-teal-900 transition-colors"
          >
            Ver todos los motivos de consulta
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
