import { Gem, Sparkles, Target } from "lucide-react";
import AnimatedLineIcon from "@/app/components/ui/AnimatedLineIcon";
import bilateralStyles from "./CalmaBilateral.module.css";

const approachPillars = [
  {
    icon: Target,
    title: "Psicología de Precisión",
    subtitle: 'Del "¿por qué?" al "¿cómo?"',
    text: "Comprender tu historia es un punto de partida, pero no basta. Trabajamos con estrategias concretas para destrabar patrones actuales y actuar con claridad.",
    accent: "text-[#1C7A6C]",
  },
  {
    icon: Gem,
    title: "Atención Personalizada",
    subtitle: "Máximo 4 consultantes al día",
    text: "Un espacio de dedicación real, lejos del ritmo acelerado de las consultas masivas, para profundizar con calma en lo que estás viviendo.",
    accent: "text-[#1C7A6C]",
  },
  {
    icon: Sparkles,
    title: "Síntesis Integral",
    subtitle: "Ciencia, valores y propósito",
    text: "Integración de terapias contextuales de tercera generación (ACT y DBT) con una mirada humana orientada a lo que realmente importa para ti.",
    accent: "text-[#1C7A6C]",
  },
] as const;

export default function ValueProposition() {
  return (
    <>
      <section className="relative bg-[#FAF7F2] text-[#4B5D59] py-20 md:py-28 border-t border-[#E2ECE8] overflow-x-clip">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(28,122,108,0.08),transparent_48%)] pointer-events-none"
        />

        <div className="px-6 relative z-10">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3 mb-5">
                <span className="h-px w-10 bg-[#1C7A6C]" aria-hidden="true" />
                <span className="text-[#1C7A6C] font-bold tracking-[0.2em] text-xs uppercase">
                  Enfoque y proceso
                </span>
              </div>

              <h2 className="text-3xl md:text-5xl font-serif text-[#1F2E2B] leading-tight mb-5">
                Más que alivio momentáneo: herramientas claras para tu vida cotidiana
              </h2>

              <p className="text-base md:text-lg text-[#4B5D59] leading-relaxed max-w-2xl">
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
                    className="p-7 rounded-3xl bg-white border border-[#DCE8E3] shadow-sm hover:border-[#B8D5CC] transition-colors"
                  >
                    <div className="mb-5 inline-flex p-3 rounded-2xl bg-[#F4F9F7] border border-[#DCE8E3]">
                      <AnimatedLineIcon delayMs={index * 80}>
                        <Icon className={`w-6 h-6 ${item.accent}`} aria-hidden="true" />
                      </AnimatedLineIcon>
                    </div>
                    <h3 className="text-xl md:text-2xl font-serif text-[#1F2E2B] mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-[#1C7A6C] font-semibold text-xs uppercase tracking-wider mb-4">
                      {item.subtitle}
                    </p>
                    <p className="text-[#4B5D59] leading-relaxed text-sm md:text-base">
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
