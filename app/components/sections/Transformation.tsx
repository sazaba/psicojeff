"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

// --- IMPORT DE IMAGEN ---
import handshake from "@/app/assets/handshake.webp"; 

// --- ANIMACIÓN SVG (Sin cambios) ---
const svgTransition = {
  duration: 4,
  ease: "easeInOut" as const, 
  repeat: Infinity,
  repeatType: "reverse" as const
};

// --- ICONOS (Sin cambios) ---
const FocusIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
     <motion.circle cx="12" cy="12" r="10" animate={{ scale: [1, 0.9, 1], opacity: [0.5, 1, 0.5] }} transition={svgTransition} />
     <motion.circle cx="12" cy="12" r="4" animate={{ scale: [1, 1.2, 1], opacity: [1, 0.6, 1] }} transition={svgTransition} />
  </svg>
);

const CenterIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
     <motion.path d="M12 2v20" animate={{ pathLength: [0.6, 1, 0.6] }} transition={svgTransition} />
     <motion.path d="M2 12h20" animate={{ pathLength: [0.6, 1, 0.6] }} transition={svgTransition} />
     <motion.rect x="9" y="9" width="6" height="6" rx="1" animate={{ rotate: [0, 90, 0] }} transition={{ ...svgTransition, duration: 8 }} />
  </svg>
);

const CalmIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
     <motion.path d="M2 12c.6.5 1.7 1 2.5 1s2.5-.5 3.5-1c1-.5 2.6-.5 3.5 0s2 1 2.5 1c.5 0 1.5-.5 2.5-1s2-1 3.5-.5" animate={{ y: [0, -2, 0] }} transition={svgTransition} />
     <motion.path d="M2 16c.6.5 1.7 1 2.5 1s2.5-.5 3.5-1c1-.5 2.6-.5 3.5 0s2 1 2.5 1c.5 0 1.5-.5 2.5-1s2-1 3.5-.5" animate={{ y: [0, -2, 0] }} transition={{ ...svgTransition, delay: 0.5 }} />
  </svg>
);

// --- DATOS ---
const pillars = [
  {
    id: "focus",
    title: "Enfocarte",
    subtitle: "Claridad & Valores",
    icon: <FocusIcon />,
    description: "Dejamos de lado las distracciones y preocupaciones que te alejan de tus objetivos. Logras claridad sobre tu norte y cómo avanzar en función de tus valores.",
    color: "bg-[#EAF4F1] border-[#D2E5DF] text-[#1F2E2B]", 
    gradient: "from-[#EDF6F3] to-[#FAF7F2]"
  },
  {
    id: "center",
    title: "Centrarte",
    subtitle: "Presencia & Gestión",
    icon: <CenterIcon />,
    description: "Desarrollamos herramientas para gestionar tus emociones y pensamientos sin que te controlen. Aprendes a no perderte en la reactividad o el caos interno.",
    color: "bg-[#EAF4F1] border-[#D2E5DF] text-[#1F2E2B]",
    gradient: "from-[#EDF6F3] to-[#FAF7F2]"
  },
  {
    id: "calm",
    title: "Tranquilizarte",
    subtitle: "Estabilidad & Confianza",
    icon: <CalmIcon />,
    description: "Logrando una sensación de estabilidad que te permita tomar mejores decisiones y actuar con confianza real, no desde el miedo o la urgencia.",
    color: "bg-[#EAF4F1] border-[#D2E5DF] text-[#1F2E2B]",
    gradient: "from-[#EDF6F3] to-[#FAF7F2]"
  }
];

// --- ANIMACIÓN DE FONDO ---
const nebulaAnimation = {
  scale: [1, 1.1, 1],
  opacity: [0.2, 0.4, 0.2],
  transition: { 
    duration: 10, 
    repeat: Infinity, 
    ease: "easeInOut" as const 
  }
};

export default function Transformation() {
  const [activePillar, setActivePillar] = useState<string | null>("center");

  return (
    <section className="relative py-24 px-6 bg-[#F4F9F7] border-t border-[#E2ECE8] overflow-hidden text-[#4B5D59]">
      
      {/* FONDO ANIMADO SUAVE */}
      <div className="absolute inset-0 pointer-events-none">
          <motion.div 
             animate={nebulaAnimation}
             className="absolute top-0 left-0 w-[600px] h-[600px] bg-[#1C7A6C]/10 rounded-full blur-[120px]"
          />
          <motion.div 
             animate={nebulaAnimation}
             transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 5 }}
             className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#E9A85B]/15 rounded-full blur-[120px]"
          />
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        
        {/* --- COLUMNA 1: INTRO + IMAGEN --- */}
        <div className="flex flex-col gap-10">
            <div>
                <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-3 mb-6"
                >
                    <Sparkles size={16} className="text-[#1C7A6C]" />
                    <span className="text-[#1C7A6C] font-bold tracking-[0.2em] text-xs uppercase">
                        Resultados Tangibles
                    </span>
                </motion.div>
                
                <motion.h2 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-5xl lg:text-6xl font-serif text-[#1F2E2B] mb-6 leading-tight"
                >
                    Calma <span className="text-[#1C7A6C]">Vitalizada</span>
                </motion.h2>
                
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="text-[#4B5D59] text-lg leading-relaxed max-w-lg"
                >
                    Cuando mis pacientes describen cómo se sienten después de cada sesión, tres palabras se repiten: <span className="text-[#1F2E2B] font-medium italic">enfocados, centrados y tranquilos.</span>
                </motion.p>
            </div>

            <motion.div 
                className="relative rounded-3xl overflow-hidden border border-[#DCE8E3] shadow-sm group aspect-video lg:aspect-[4/3] bg-gradient-to-br from-[#E8DCCA] via-[#D6C0B0] to-[#BFA08E]"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
            >
                <Image 
                    src={handshake} 
                    alt="Alianza Terapéutica"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/75 via-stone-900/15 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 z-10">
                    <p className="text-white font-serif text-xl md:text-2xl leading-snug drop-shadow-md">
                        &ldquo;No es solo alivio momentáneo. Es arquitectura interna para la vida.&rdquo;
                    </p>
                </div>
            </motion.div>
        </div>

        {/* --- COLUMNA 2: ACORDEÓN OPTIMIZADO PARA MÓVIL --- */}
        <div className="flex flex-col gap-4 h-auto lg:h-[600px]">
            {pillars.map((pillar) => {
                const isActive = activePillar === pillar.id;
                
                return (
                    <motion.div
                        key={pillar.id}
                        layout="position" // OPTIMIZACIÓN: Solo animamos posición, no el layout completo en móvil
                        onClick={() => setActivePillar(isActive ? null : pillar.id)}
                        onHoverStart={() => setActivePillar(pillar.id)}
                        className={`relative rounded-3xl overflow-hidden cursor-pointer border transition-all duration-500 ease-out
                            ${isActive 
                                ? `lg:flex-[3] ${pillar.color} shadow-sm` // En móvil eliminamos el flex-[3]
                                : 'lg:flex-[1] bg-white border-[#DCE8E3] hover:border-[#B8D5CC] hover:bg-[#FAF7F2] shadow-sm'}
                            flex flex-col w-full
                        `}
                    >
                        {/* Gradiente de Fondo */}
                        <div className={`absolute inset-0 bg-gradient-to-br ${pillar.gradient} opacity-0 transition-opacity duration-500 ${isActive ? 'opacity-60' : ''}`} />

                        {/* Cabecera de la Card */}
                        <div className="relative z-10 p-6 md:p-8 flex flex-row items-center gap-6 h-full min-h-[100px] lg:min-h-0">
                             
                             <div className="flex items-center gap-4 min-w-max">
                                 <div className={`p-3 rounded-2xl bg-white border border-[#DCE8E3] transition-transform duration-500 ${isActive ? 'scale-110 text-[#1C7A6C]' : 'scale-100 text-[#4B5D59]'}`}>
                                     {pillar.icon}
                                 </div>
                                 
                                 <h3 className={`font-serif text-xl md:text-2xl transition-colors duration-300 ${isActive ? 'text-[#1F2E2B]' : 'text-[#4B5D59]'}`}>
                                     {pillar.title}
                                 </h3>
                             </div>

                             {!isActive && (
                                 <div className="ml-auto text-[#1C7A6C]">
                                     <ArrowRight size={20} />
                                 </div>
                             )}

                            {/* Contenido Desktop (Mantenemos como estaba) */}
                            <AnimatePresence mode="wait">
                                {isActive && (
                                    <motion.div 
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: 10 }}
                                        transition={{ duration: 0.4, delay: 0.1 }}
                                        className="hidden lg:block pl-6 border-l border-[#D2E5DF] ml-4"
                                    >
                                        <h4 className="text-xs font-bold uppercase tracking-widest text-[#1C7A6C] mb-2">
                                            {pillar.subtitle}
                                        </h4>
                                        <p className="text-lg text-[#4B5D59] leading-relaxed font-normal">
                                            {pillar.description}
                                        </p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                        
                        {/* --- CONTENIDO MÓVIL OPTIMIZADO --- */}
                        {/* Usamos un AnimatePresence separado con transición suavizada para height */}
                        <AnimatePresence>
                             {isActive && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    // OPTIMIZACIÓN: Transición suave sin rebote (spring) para evitar el salto
                                    transition={{ duration: 0.3, ease: "easeOut" }}
                                    className="lg:hidden px-6 pb-6 pt-0 relative z-10"
                                >
                                     <h4 className="text-xs font-bold uppercase tracking-widest text-[#1C7A6C] mb-2 block">
                                            {pillar.subtitle}
                                     </h4>
                                     <p className="text-[#4B5D59] leading-relaxed text-sm">
                                         {pillar.description}
                                     </p>
                                </motion.div>
                             )}
                        </AnimatePresence>

                    </motion.div>
                );
            })}
        </div>

      </div>
    </section>
  );
}