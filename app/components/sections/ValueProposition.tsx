import { Gem, Sparkles, Target } from "lucide-react";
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

export default function ValueProposition() {
  return (
    <>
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
          </div>
        </div>
      </section>

      <div
        id="proceso"
        aria-hidden="true"
        className="relative z-10 w-full bg-[#F7FBF9] border-y border-[#0F6E61]/15 py-7 md:py-9 overflow-x-clip"
      >
        <div className={bilateralStyles.track}>
          <span className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-px w-full bg-gradient-to-r from-[#0F6E61]/15 via-[#9CE2D5] to-[#0F6E61]/15" />
          <span
            style={{
              background:
                "radial-gradient(circle at 34% 30%, #F7D494 0%, #E9A85B 46%, #D88532 100%)",
            }}
            className={`${bilateralStyles.dot} block w-4 h-4 rounded-full ring-4 ring-[#E9A85B]/35 shadow-[0_0_16px_rgba(216,133,50,0.48),0_0_6px_rgba(233,168,91,0.55)] motion-reduce:animate-none motion-reduce:mx-auto`}
          />
        </div>
      </div>
    </>
  );
}
