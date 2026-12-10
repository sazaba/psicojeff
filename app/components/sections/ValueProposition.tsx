import { Compass, Gem, Sparkles, Target, Waves, Wind } from "lucide-react";
import AnimatedLineIcon from "@/app/components/ui/AnimatedLineIcon";
import bilateralStyles from "./CalmaBilateral.module.css";

const approachPillars = [
  {
    icon: Target,
    title: "Psicología de Precisión",
    subtitle: 'Del "¿por qué?" al "¿cómo?"',
    text: "Comprender tu historia es un punto de partida, pero no basta. Trabajamos con estrategias concretas para destrabar patrones actuales y actuar con claridad.",
    accent: "text-teal-400",
  },
  {
    icon: Gem,
    title: "Atención Personalizada",
    subtitle: "Máximo 4 consultantes al día",
    text: "Un espacio de dedicación real, lejos del ritmo acelerado de las consultas masivas, para profundizar con calma en lo que estás viviendo.",
    accent: "text-cyan-300",
  },
  {
    icon: Sparkles,
    title: "Síntesis Integral",
    subtitle: "Ciencia, valores y propósito",
    text: "Integración de terapias contextuales de tercera generación (ACT y DBT) con una mirada humana orientada a lo que realmente importa para ti.",
    accent: "text-emerald-300",
  },
] as const;

const calmPillars = [
  {
    icon: Compass,
    title: "Enfocarte",
    subtitle: "Claridad y valores",
    description:
      "Dejar atrás el ruido mental para reconocer tu norte y avanzar en coherencia con tus valores.",
  },
  {
    icon: Waves,
    title: "Centrarte",
    subtitle: "Presencia y gestión",
    description:
      "Desarrollar herramientas para regular emociones y pensamientos difíciles sin quedar atrapado en la reactividad.",
  },
  {
    icon: Wind,
    title: "Tranquilizarte",
    subtitle: "Estabilidad y confianza",
    description:
      "Recuperar una serenidad práctica que te permita decidir y actuar desde la calma, no desde la urgencia.",
  },
] as const;

export default function ValueProposition() {
  return (
    <section className="relative bg-stone-950 text-stone-200 py-20 md:py-28 overflow-x-clip">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(13,148,136,0.16),transparent_48%)] pointer-events-none"
      />

      <div className="px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3 mb-5">
            <span className="h-px w-10 bg-teal-500" aria-hidden="true" />
            <span className="text-teal-400 font-bold tracking-[0.2em] text-xs uppercase">
              Enfoque y proceso
            </span>
          </div>

          <h2 className="text-3xl md:text-5xl font-serif text-white leading-tight mb-5">
            Más que alivio momentáneo: herramientas claras para tu vida cotidiana
          </h2>

          <p className="text-base md:text-lg text-stone-400 leading-relaxed max-w-2xl">
            No vienes solo a ser escuchado; vienes a entrenar estrategias prácticas y sostenibles que te permitan avanzar con calma y dirección.
          </p>
        </div>

        {/* Cómo trabajamos */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {approachPillars.map((item, index) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="p-7 rounded-3xl bg-stone-900/75 border border-white/10 hover:border-teal-500/30 transition-colors"
              >
                <div className="mb-5 inline-flex p-3 rounded-2xl bg-white/5 border border-white/10">
                  <AnimatedLineIcon delayMs={index * 80}>
                    <Icon className={`w-6 h-6 ${item.accent}`} aria-hidden="true" />
                  </AnimatedLineIcon>
                </div>
                <h3 className="text-xl md:text-2xl font-serif text-white mb-1.5">
                  {item.title}
                </h3>
                <p className="text-teal-400 font-semibold text-xs uppercase tracking-wider mb-4">
                  {item.subtitle}
                </p>
                <p className="text-stone-400 leading-relaxed text-sm md:text-base">
                  {item.text}
                </p>
              </article>
            );
          })}
        </div>

        {/* Calma Vitalizada */}
        <div
          id="proceso"
          className="mt-12 pt-10 border-t border-white/10"
        >
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal-400">
                Calma Vitalizada
              </p>
              <h3 className="mt-1.5 text-2xl md:text-3xl font-serif text-white">
                Tres ejes que trabajamos en cada proceso
              </h3>
            </div>
            <p className="text-sm text-stone-400 max-w-md">
              Arquitectura interna para pasar de la sobrecarga a una vida más enfocada, centrada y tranquila.
            </p>
          </div>
        </div>
        </div>
      </div>

      <div aria-hidden="true" className="relative z-10 w-full my-7">
        <div className={bilateralStyles.track}>
          <span className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-px w-full bg-teal-400/20" />
          <span
            className={`${bilateralStyles.dot} block w-4 h-4 rounded-full bg-teal-400 ring-4 ring-teal-400/25 motion-reduce:animate-none motion-reduce:mx-auto`}
          />
        </div>
      </div>

      <div className="px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {calmPillars.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl bg-white/[0.03] border border-white/10 p-6"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span className="p-2 rounded-xl bg-teal-500/10 text-teal-300">
                      <AnimatedLineIcon delayMs={index * 80}>
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </AnimatedLineIcon>
                    </span>
                    <div>
                      <h4 className="font-serif text-xl text-white leading-tight">
                        {pillar.title}
                      </h4>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-stone-400">
                        {pillar.subtitle}
                      </p>
                    </div>
                  </div>
                  <p className="text-sm text-stone-300 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
