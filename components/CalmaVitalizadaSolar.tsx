"use client";

import React, { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import styles from "./CalmaVitalizadaSolar.module.css";

type NodeId =
  | "nucleo"
  | "tranquilidad"
  | "energia"
  | "eleccion"
  | "valioso";

type RhythmMode = "muy-serena" | "serena";

interface ClinicalNode {
  id: NodeId;
  tabLabel: string;
  formulaLabel: string;
  title: string;
  badge: string;
  text: string;
  note: string;
}

interface OrbitNodeConfig extends ClinicalNode {
  radius: number;
  slowPeriod: number;
  serenePeriod: number;
  initialAngleDeg: number;
}

const CENTER_NODE: ClinicalNode = {
  id: "nucleo",
  tabLabel: "Núcleo",
  formulaLabel: "Calma Vitalizada",
  title: "Calma Vitalizada",
  badge: "NÚCLEO DEL PROCESO TERAPÉUTICO",
  text: "No es pasividad ni ausencia de malestar; es habitar el presente con serenidad, impulso y dirección propia. Un estado en el que tu sistema nervioso baja la guardia sin desconectarse de la vida.",
  note: "En psicoterapia contextual trabajamos para que estos pilares se sostengan mutuamente en tu cotidianidad.",
};

const ORBIT_NODES: readonly OrbitNodeConfig[] = [
  {
    id: "tranquilidad",
    tabLabel: "Tranquilidad",
    formulaLabel: "Tranquilidad subjetiva",
    title: "Tranquilidad subjetiva",
    badge: "REGULACIÓN Y SEGURIDAD INTERNA",
    text: "Salir del estado de alerta constante y recuperar una sensación interna de seguridad, incluso cuando hay incertidumbre afuera.",
    note: "Permite bajar el ruido fisiológico de la ansiedad para volver a habitar el cuerpo con mayor estabilidad.",
    radius: 118,
    slowPeriod: 54,
    serenePeriod: 34,
    initialAngleDeg: -36,
  },
  {
    id: "energia",
    tabLabel: "Energía",
    formulaLabel: "Energía disponible",
    title: "Energía disponible",
    badge: "VITALIDAD SIN SOBRECARGA",
    text: "Dejar de gastar tus recursos en la rumiación, el control rígido o la sobrecarga para volver a tener vitalidad real en el día a día.",
    note: "Cuando cesa la lucha interna improductiva, esa misma energía queda libre para trabajar, descansar y disfrutar.",
    radius: 166,
    slowPeriod: 64,
    serenePeriod: 42,
    initialAngleDeg: 52,
  },
  {
    id: "eleccion",
    tabLabel: "Elección",
    formulaLabel: "Capacidad de elección",
    title: "Capacidad de elección",
    badge: "FLEXIBILIDAD PSICOLÓGICA",
    text: "Crear espacio entre lo que sientes y lo que haces, pasando de reaccionar en piloto automático a responder con flexibilidad.",
    note: "Fortalece la pausa consciente frente a impulsos, evitación o exigencias externas.",
    radius: 214,
    slowPeriod: 72,
    serenePeriod: 48,
    initialAngleDeg: 146,
  },
  {
    id: "valioso",
    tabLabel: "Lo valioso",
    formulaLabel: "Contacto con lo valioso",
    title: "Contacto con lo valioso",
    badge: "DIRECCIÓN CON SENTIDO",
    text: "Orientar tus decisiones cotidianas hacia los vínculos, proyectos y principios que le dan sentido a tu vida.",
    note: "Da dirección sostenida al cambio terapéutico más allá del alivio momentáneo de los síntomas.",
    radius: 260,
    slowPeriod: 82,
    serenePeriod: 56,
    initialAngleDeg: -132,
  },
] as const;

const ALL_NODES: readonly ClinicalNode[] = [CENTER_NODE, ...ORBIT_NODES];

const NODE_MAP: Record<NodeId, ClinicalNode> = {
  nucleo: CENTER_NODE,
  tranquilidad: ORBIT_NODES[0],
  energia: ORBIT_NODES[1],
  eleccion: ORBIT_NODES[2],
  valioso: ORBIT_NODES[3],
};

const DEG_TO_RAD = Math.PI / 180;
const INITIAL_ANGLES = ORBIT_NODES.map((node) => node.initialAngleDeg * DEG_TO_RAD);

function subscribeReducedMotion(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function computePosition(radius: number, angleRad: number) {
  const cos = Math.cos(angleRad);
  const sin = Math.sin(angleRad);
  const xPct = 50 + (radius / 300) * 50 * cos;
  const yPct = 50 + (radius / 300) * 50 * sin;
  // Keeps pill labels inside the viewport bounds on narrow mobile screens (360px-390px)
  const labelShiftPct = -50 - 44 * cos;
  const placeAbove = sin > 0.72;
  return { xPct, yPct, labelShiftPct, placeAbove };
}

export default function CalmaVitalizadaSolar() {
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false
  );

  const [selectedId, setSelectedId] = useState<NodeId>("nucleo");
  const [previewId, setPreviewId] = useState<NodeId | null>(null);
  const [rhythm, setRhythm] = useState<RhythmMode>("muy-serena");
  const [pauseOverride, setPauseOverride] = useState<boolean | null>(null);
  const [isHoverPaused, setIsHoverPaused] = useState(false);

  const isPaused = pauseOverride ?? prefersReducedMotion;
  const effectivePaused = isPaused || isHoverPaused;
  const activeId: NodeId = previewId ?? selectedId;
  const activeNode = NODE_MAP[activeId];

  const anglesRef = useRef<number[]>([...INITIAL_ANGLES]);
  const speedFactorRef = useRef<number>(effectivePaused ? 0 : 1);
  const rhythmRef = useRef<RhythmMode>(rhythm);
  const effectivePausedRef = useRef<boolean>(effectivePaused);
  const planetRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const pillRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    rhythmRef.current = rhythm;
  }, [rhythm]);

  useEffect(() => {
    effectivePausedRef.current = effectivePaused;
  }, [effectivePaused]);

  const applyPositions = useCallback(() => {
    ORBIT_NODES.forEach((node, idx) => {
      const btn = planetRefs.current[idx];
      if (!btn) return;
      const { xPct, yPct, labelShiftPct, placeAbove } = computePosition(
        node.radius,
        anglesRef.current[idx]
      );
      btn.style.left = `${xPct.toFixed(3)}%`;
      btn.style.top = `${yPct.toFixed(3)}%`;

      const pill = pillRefs.current[idx];
      if (pill) {
        pill.style.transform = `translate(${labelShiftPct.toFixed(2)}%, ${
          placeAbove ? "-145%" : "16px"
        })`;
      }
    });
  }, []);

  useEffect(() => {
    applyPositions();
  }, [applyPositions]);

  useEffect(() => {
    let rafId: number | null = null;
    let lastTime: number | null = null;

    const tick = (now: number) => {
      if (lastTime === null) {
        lastTime = now;
      }
      const rawDt = (now - lastTime) / 1000;
      const dt = Math.min(Math.max(rawDt, 0), 0.1);
      lastTime = now;

      const targetSpeed = effectivePausedRef.current ? 0 : 1;
      const currentSpeed = speedFactorRef.current;
      const blendRate = 6; // smooth deceleration/acceleration over ~0.25s
      const nextSpeed =
        Math.abs(targetSpeed - currentSpeed) < 0.004
          ? targetSpeed
          : currentSpeed + (targetSpeed - currentSpeed) * Math.min(1, dt * blendRate);

      speedFactorRef.current = nextSpeed;

      if (nextSpeed > 0.001) {
        const isSerene = rhythmRef.current === "serena";
        for (let i = 0; i < ORBIT_NODES.length; i += 1) {
          const period = isSerene
            ? ORBIT_NODES[i].serenePeriod
            : ORBIT_NODES[i].slowPeriod;
          const omega = (Math.PI * 2) / period;
          anglesRef.current[i] =
            (anglesRef.current[i] + omega * nextSpeed * dt) % (Math.PI * 2);
        }
        applyPositions();
      }

      if (targetSpeed > 0 || nextSpeed > 0.001) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    if (!effectivePaused || speedFactorRef.current > 0.001) {
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [effectivePaused, applyPositions]);

  const handleNodeEnter = (id: NodeId) => {
    setIsHoverPaused(true);
    setPreviewId(id);
  };

  const handleNodeLeave = () => {
    setIsHoverPaused(false);
    setPreviewId(null);
  };

  const handleNodeSelect = (id: NodeId) => {
    setSelectedId(id);
    setPreviewId(null);
  };

  return (
    <section
      id="calma-vitalizada"
      aria-labelledby="calma-vitalizada-heading"
      className="relative py-20 md:py-24 px-4 sm:px-6 overflow-x-clip bg-gradient-to-b from-[#F7FBF9] via-[#fffcf8] to-[#F7FBF9] border-y border-[#0F6E61]/10"
    >
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 left-1/2 -translate-x-1/2 w-[540px] h-[540px] rounded-full bg-[radial-gradient(circle,rgba(156,226,213,0.22)_0%,rgba(233,168,91,0.08)_45%,transparent_72%)] blur-2xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-10 md:mb-12">
          <span className="inline-block text-[#0F6E61] font-bold tracking-[0.18em] text-xs uppercase mb-3">
            Enfoque Clínico · Horizonte Terapéutico
          </span>

          <h2
            id="calma-vitalizada-heading"
            className="text-3xl sm:text-4xl md:text-5xl font-serif font-medium text-stone-800 tracking-tight leading-tight"
          >
            Hacia una{" "}
            <span className="relative inline-block italic text-[#0F6E61]">
              Calma Vitalizada
              <svg
                className="absolute left-0 -bottom-1.5 w-full h-3 text-[#9CE2D5] -z-10"
                viewBox="0 0 180 12"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M2 8 Q 90 14 178 6"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
            </span>
          </h2>

          {/* Interactive formula bar */}
          <div
            role="group"
            aria-label="Fórmula interactiva de Calma Vitalizada"
            className="mt-7 inline-flex flex-wrap items-center justify-center gap-x-1.5 gap-y-2 rounded-2xl border border-[#0F6E61]/15 bg-white/85 backdrop-blur-sm px-4 py-3 shadow-sm"
          >
            {ALL_NODES.map((node, index) => {
              const isActive = activeId === node.id;
              const isCenter = node.id === "nucleo";
              return (
                <React.Fragment key={node.id}>
                  {index === 1 && (
                    <span
                      aria-hidden="true"
                      className="px-1 font-serif text-base font-semibold text-[#D88532]"
                    >
                      =
                    </span>
                  )}
                  {index > 1 && (
                    <span
                      aria-hidden="true"
                      className="px-0.5 font-sans text-sm font-semibold text-[#0F6E61]/55"
                    >
                      +
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => handleNodeSelect(node.id)}
                    onMouseEnter={() => handleNodeEnter(node.id)}
                    onMouseLeave={handleNodeLeave}
                    onFocus={() => handleNodeEnter(node.id)}
                    onBlur={handleNodeLeave}
                    aria-pressed={selectedId === node.id}
                    className={`rounded-full px-3 py-1 text-xs sm:text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F6E61] ${
                      isActive
                        ? isCenter
                          ? "bg-[#D88532]/15 text-[#9C5714] ring-1 ring-[#D88532]/45 shadow-sm"
                          : "bg-[#0F6E61] text-white shadow-sm"
                        : isCenter
                          ? "bg-[#FDF6EC] text-[#9C5714] hover:bg-[#FBEBD4]"
                          : "bg-[#F7FBF9] text-stone-700 hover:bg-[#E8F7F4] hover:text-[#0F6E61]"
                    }`}
                  >
                    {node.formulaLabel}
                  </button>
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* 2-column responsive layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left column: Interactive Solar System (7 cols) */}
          <div className="lg:col-span-7 flex flex-col items-center">
            <div className="relative w-full max-w-[540px] mx-auto px-1 sm:px-3">
              <div className="relative w-full aspect-square">
                {/* Concentric Orbits SVG */}
                <svg
                  viewBox="0 0 600 600"
                  className="w-full h-full block overflow-visible select-none"
                  aria-hidden="true"
                >
                  <defs>
                    <radialGradient id="solarAmbient" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#E9A85B" stopOpacity="0.16" />
                      <stop offset="42%" stopColor="#9CE2D5" stopOpacity="0.10" />
                      <stop offset="100%" stopColor="#F7FBF9" stopOpacity="0" />
                    </radialGradient>
                  </defs>

                  <circle cx="300" cy="300" r="286" fill="url(#solarAmbient)" />

                  {ORBIT_NODES.map((orbit) => {
                    const isOrbitActive = activeId === orbit.id;
                    return (
                      <circle
                        key={orbit.id}
                        cx="300"
                        cy="300"
                        r={orbit.radius}
                        fill="none"
                        stroke={isOrbitActive ? "#D88532" : "#0F6E61"}
                        strokeOpacity={isOrbitActive ? 0.85 : 0.24}
                        strokeWidth={isOrbitActive ? 2 : 1.15}
                        strokeDasharray={isOrbitActive ? undefined : "3 5"}
                        className="transition-all duration-300"
                      />
                    );
                  })}
                </svg>

                {/* Central Sun Button */}
                <button
                  type="button"
                  onClick={() => handleNodeSelect("nucleo")}
                  onMouseEnter={() => handleNodeEnter("nucleo")}
                  onMouseLeave={handleNodeLeave}
                  onFocus={() => handleNodeEnter("nucleo")}
                  onBlur={handleNodeLeave}
                  aria-pressed={selectedId === "nucleo"}
                  aria-label="Calma Vitalizada — Núcleo del proceso terapéutico"
                  style={{
                    background:
                      "radial-gradient(circle at 34% 30%, #F7D494 0%, #E9A85B 46%, #D88532 100%)",
                  }}
                  className={`absolute left-1/2 top-1/2 z-20 flex flex-col items-center justify-center text-center w-[108px] h-[108px] sm:w-[136px] sm:h-[136px] rounded-full cursor-pointer transition-all duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0F6E61]/40 ${
                    styles.sunPulse
                  } ${effectivePaused ? styles.sunPulsePaused : ""} ${
                    activeId === "nucleo"
                      ? "ring-4 ring-[#D88532]/35"
                      : "ring-2 ring-white/80"
                  }`}
                >
                  <span className="font-serif text-[13px] sm:text-base font-semibold leading-tight text-white drop-shadow-sm px-2">
                    Calma
                    <br />
                    Vitalizada
                  </span>
                </button>

                {/* 4 Orbiting Planet Nodes */}
                {ORBIT_NODES.map((node, idx) => {
                  const isActive = activeId === node.id;
                  const initialPos = computePosition(
                    node.radius,
                    INITIAL_ANGLES[idx]
                  );

                  return (
                    <button
                      key={node.id}
                      ref={(el) => {
                        planetRefs.current[idx] = el;
                      }}
                      type="button"
                      onClick={() => handleNodeSelect(node.id)}
                      onMouseEnter={() => handleNodeEnter(node.id)}
                      onMouseLeave={handleNodeLeave}
                      onFocus={() => handleNodeEnter(node.id)}
                      onBlur={handleNodeLeave}
                      aria-pressed={selectedId === node.id}
                      aria-label={`${node.title} — ${node.badge}`}
                      style={{
                        left: `${initialPos.xPct.toFixed(3)}%`,
                        top: `${initialPos.yPct.toFixed(3)}%`,
                      }}
                      className={`group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer focus-visible:outline-none ${
                        isActive ? "z-30" : "z-20"
                      }`}
                    >
                      {/* Organic planet circle with inner dot (no numbers) */}
                      <span
                        className={`relative flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7 rounded-full border-2 transition-all duration-300 group-focus-visible:ring-4 group-focus-visible:ring-[#0F6E61]/35 ${
                          isActive
                            ? "bg-[#FDF6EC] border-[#D88532] scale-[1.15] shadow-[0_0_0_5px_rgba(216,133,50,0.22)]"
                            : "bg-white border-[#0F6E61] shadow-[0_2px_10px_rgba(15,110,97,0.18)] group-hover:border-[#D88532] group-hover:scale-110"
                        }`}
                      >
                        <span
                          className={`block w-2.5 h-2.5 rounded-full transition-colors duration-300 ${
                            isActive
                              ? "bg-[#D88532]"
                              : "bg-[#157F70] group-hover:bg-[#D88532]"
                          }`}
                        />
                      </span>

                      {/* Always-horizontal pill label */}
                      <span
                        ref={(el) => {
                          pillRefs.current[idx] = el;
                        }}
                        style={{
                          transform: `translate(${initialPos.labelShiftPct.toFixed(
                            2
                          )}%, ${initialPos.placeAbove ? "-145%" : "16px"})`,
                        }}
                        className={`pointer-events-none absolute left-1/2 top-1/2 whitespace-nowrap rounded-full px-2.5 py-1 text-[10.5px] sm:text-xs font-semibold leading-none tracking-tight border transition-colors duration-200 shadow-sm ${
                          isActive
                            ? "bg-[#0F6E61] text-white border-[#0F6E61] shadow-md"
                            : "bg-white/95 text-stone-700 border-[#0F6E61]/20 group-hover:border-[#D88532]/60 group-hover:text-[#0F6E61]"
                        }`}
                      >
                        {node.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Subtle bottom control bar */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setPauseOverride(!isPaused)}
                aria-pressed={isPaused}
                className="inline-flex items-center gap-2 rounded-full border border-[#0F6E61]/20 bg-white/90 px-4 py-2 text-xs font-semibold text-stone-700 shadow-sm transition-colors hover:border-[#0F6E61]/50 hover:text-[#0F6E61] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F6E61]"
              >
                {isPaused ? (
                  <svg
                    viewBox="0 0 16 16"
                    className="w-3.5 h-3.5 text-[#0F6E61]"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M4.5 3.25a.75.75 0 0 1 1.13-.65l7.25 4.75a.75.75 0 0 1 0 1.3l-7.25 4.75a.75.75 0 0 1-1.13-.65V3.25Z" />
                  </svg>
                ) : (
                  <svg
                    viewBox="0 0 16 16"
                    className="w-3.5 h-3.5 text-[#0F6E61]"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <rect x="3.5" y="3" width="3" height="10" rx="1" />
                    <rect x="9.5" y="3" width="3" height="10" rx="1" />
                  </svg>
                )}
                <span>{isPaused ? "Reanudar movimiento" : "Pausar movimiento"}</span>
              </button>

              <div
                role="group"
                aria-label="Ritmo de las órbitas"
                className="inline-flex items-center rounded-full border border-[#0F6E61]/20 bg-white/90 p-1 shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => setRhythm("muy-serena")}
                  aria-pressed={rhythm === "muy-serena"}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F6E61] ${
                    rhythm === "muy-serena"
                      ? "bg-[#0F6E61] text-white"
                      : "text-stone-600 hover:text-[#0F6E61]"
                  }`}
                >
                  Muy serena
                </button>
                <button
                  type="button"
                  onClick={() => setRhythm("serena")}
                  aria-pressed={rhythm === "serena"}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F6E61] ${
                    rhythm === "serena"
                      ? "bg-[#0F6E61] text-white"
                      : "text-stone-600 hover:text-[#0F6E61]"
                  }`}
                >
                  Serena
                </button>
              </div>
            </div>
          </div>

          {/* Right column: Clinical Detail Card (5 cols) */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-[#0F6E61]/15 bg-white/95 backdrop-blur-sm p-6 sm:p-8 shadow-xl shadow-[#0F6E61]/5">
              {/* 5 compact tabs without numbers */}
              <div
                role="tablist"
                aria-label="Pilares de Calma Vitalizada"
                className="flex flex-wrap gap-1.5 pb-5 border-b border-stone-200/80"
              >
                {ALL_NODES.map((node) => {
                  const isActive = activeId === node.id;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      role="tab"
                      id={`calma-tab-${node.id}`}
                      aria-selected={isActive}
                      aria-controls="calma-detail-panel"
                      onClick={() => handleNodeSelect(node.id)}
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F6E61] ${
                        isActive
                          ? node.id === "nucleo"
                            ? "bg-[#D88532] text-white shadow-sm"
                            : "bg-[#0F6E61] text-white shadow-sm"
                          : "bg-[#F7FBF9] text-stone-600 hover:bg-[#E8F7F4] hover:text-[#0F6E61]"
                      }`}
                    >
                      {node.tabLabel}
                    </button>
                  );
                })}
              </div>

              {/* Active detail panel */}
              <div
                id="calma-detail-panel"
                role="tabpanel"
                aria-labelledby={`calma-tab-${activeNode.id}`}
                aria-live="polite"
                className="pt-6 min-h-[250px] flex flex-col justify-between"
              >
                <div>
                  <span
                    className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] ${
                      activeNode.id === "nucleo"
                        ? "bg-[#FDF6EC] text-[#B3661A] border border-[#E9A85B]/45"
                        : "bg-[#E8F7F4] text-[#0F6E61] border border-[#9CE2D5]/70"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`w-1.5 h-1.5 rounded-full ${
                        activeNode.id === "nucleo"
                          ? "bg-[#D88532]"
                          : "bg-[#0F6E61]"
                      }`}
                    />
                    {activeNode.badge}
                  </span>

                  <h3 className="mt-4 text-2xl sm:text-3xl font-serif font-medium text-stone-800 leading-snug">
                    {activeNode.title}
                  </h3>

                  <p className="mt-4 text-stone-700 text-base leading-relaxed font-sans">
                    {activeNode.text}
                  </p>

                  <div className="mt-5 rounded-2xl bg-[#F7FBF9] border border-[#0F6E61]/12 px-4 py-3.5">
                    <p className="text-sm text-stone-600 leading-relaxed font-sans">
                      {activeNode.note}
                    </p>
                  </div>
                </div>

                {/* Card footer */}
                <div className="mt-7 pt-5 border-t border-stone-200/80 flex flex-col gap-4">
                  <p className="text-xs text-stone-500 font-sans">
                    Explora cada órbita haciendo clic o pasando el cursor
                  </p>

                  <a
                    href="https://wa.link/2x3i8s"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0F6E61] hover:bg-[#157F70] px-6 py-3.5 text-sm sm:text-base font-bold !text-white hover:!text-white visited:!text-white shadow-md shadow-[#0F6E61]/20 transition-all hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#9CE2D5]"
                  >
                    Consultar disponibilidad →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
