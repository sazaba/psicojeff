"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Globe, Loader2, MapPin, Navigation, Video } from "lucide-react";
import AnimatedLineIcon from "@/app/components/ui/AnimatedLineIcon";
import { ONLINE_CITY_ROUTES } from "@/lib/seo/onlineCities";

const LOCATION = {
  name: "Centro Médico Santa Elena",
  address: "Avenida Paralela # 49-46",
  description:
    "Consultorio presencial en un punto de fácil acceso en Manizales, pensado para acompañar tu proceso con privacidad y tranquilidad.",
  mapSrc:
    "https://maps.google.com/maps?q=Centro+Medico+Santa+Elena,+Avenida+Paralela+%2349-46,+Manizales,+Caldas&z=17&output=embed",
  mapsUrl: "https://maps.app.goo.gl/ogSuojssZWGu4KhW9",
};

export default function Location() {
  const [shouldLoadMap, setShouldLoadMap] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoadMap(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-20 md:py-24 px-6 relative overflow-hidden bg-[#fffcf8]"
      aria-labelledby="como-y-donde-te-atiendo"
    >
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-12">
          <span className="text-teal-700 font-bold tracking-widest text-xs uppercase mb-3 block">
            Modalidades de atención
          </span>
          <h2
            id="como-y-donde-te-atiendo"
            className="text-3xl md:text-5xl font-serif text-stone-800 leading-tight"
          >
            Cómo y dónde te atiendo
          </h2>
          <p className="mt-4 text-stone-600 text-base md:text-lg leading-relaxed">
            Consulta presencial en Manizales y psicoterapia por videollamada para adultos en Colombia y el exterior.
          </p>
        </div>

        {/* Presencial en Manizales */}
        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[460px] rounded-3xl overflow-hidden shadow-xl shadow-stone-200/70 border border-stone-200/70 bg-white">
          <div className="lg:col-span-5 p-8 md:p-10 flex flex-col justify-center">
            <span className="inline-flex items-center gap-2 text-teal-700 font-bold tracking-widest text-xs uppercase mb-4">
              <AnimatedLineIcon>
                <MapPin size={15} aria-hidden="true" />
              </AnimatedLineIcon>
              Presencial en Manizales
            </span>

            <h3 className="text-2xl md:text-4xl font-serif text-stone-800 leading-tight mb-6">
              {LOCATION.name}
            </h3>

            <div className="space-y-6">
              <div>
                <p className="text-lg font-bold text-stone-800">{LOCATION.address}</p>
                <p className="text-teal-700 font-medium text-sm">Manizales, Caldas, Colombia</p>
              </div>

              <p className="text-stone-600 leading-relaxed pt-5 border-t border-stone-100">
                {LOCATION.description}
              </p>

              <div className="pt-1">
                <a
                  href={LOCATION.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 text-teal-700 font-bold hover:text-teal-900 transition-colors"
                >
                  <Navigation size={17} aria-hidden="true" />
                  <span>Cómo llegar en Google Maps</span>
                  <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3 relative aspect-[3/4] sm:aspect-[4/3] lg:aspect-auto lg:min-h-[460px] bg-stone-100 overflow-hidden">
            <Image
              src="/images/sesion-presencial-psicoterapia-manizales.webp"
              alt="Sesión presencial de psicoterapia en Manizales con Jefferson Bastidas utilizando la Matriz ACT"
              fill
              className="object-cover object-[50%_20%]"
              sizes="(max-width: 1024px) 100vw, 25vw"
            />
          </div>

          <div className="lg:col-span-4 relative h-[320px] lg:h-auto lg:min-h-[460px] bg-stone-100 overflow-hidden flex items-center justify-center">
            {shouldLoadMap ? (
              <iframe
                src={LOCATION.mapSrc}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`Mapa de ${LOCATION.name}`}
                className="absolute inset-0 w-full h-full"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center bg-stone-200">
                <div className="flex flex-col items-center gap-2 text-stone-500">
                  <Loader2 className="animate-spin" aria-hidden="true" />
                  <span className="text-xs">Cargando mapa...</span>
                </div>
              </div>
            )}

            <a
              href={LOCATION.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-6 right-6 bg-white/95 backdrop-blur-md px-4 py-2.5 rounded-xl shadow-lg border border-stone-200 flex items-center gap-2.5 z-30 hover:bg-white transition-colors"
            >
              <span className="text-xs font-bold text-stone-700 uppercase tracking-wider">Ubicación exacta</span>
              <Navigation size={15} className="text-teal-600" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Psicoterapia online en Colombia y exterior */}
        <div
          id="ciudades-online"
          className="mt-8 rounded-3xl border border-teal-100 bg-gradient-to-b from-[#f6fcf9] to-white p-6 md:p-10 shadow-sm"
        >
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_220px] gap-8 items-center">
            <div className="flex flex-col gap-6">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 text-teal-700 font-bold tracking-widest text-xs uppercase mb-2">
                  <AnimatedLineIcon>
                    <Video size={15} aria-hidden="true" />
                  </AnimatedLineIcon>
                  Online en Colombia y exterior
                </span>
                <h3 className="text-2xl md:text-3xl font-serif text-stone-800">
                  Psicoterapia virtual desde cualquier ciudad
                </h3>
                <p className="mt-3 text-sm md:text-base text-stone-600 leading-relaxed">
                  Atención psicológica por videollamada para adultos desde Bogotá, Medellín, Cali, Pereira, Armenia (Quindío) y cualquier otra ciudad de Colombia o el exterior.
                </p>
                <p className="mt-2 inline-flex items-center gap-2 text-xs font-medium text-stone-500">
                  <AnimatedLineIcon delayMs={80}>
                    <Globe size={15} className="text-teal-700 shrink-0" aria-hidden="true" />
                  </AnimatedLineIcon>
                  Consulta presencial únicamente en Manizales · Modalidad 100 % online para el resto del país y el exterior.
                </p>
              </div>

              <div className="shrink-0">
                <Link
                  href="/psicoterapia-online"
                  className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-teal-700 px-6 py-3 text-sm font-bold !text-white hover:!text-white visited:!text-white shadow-sm transition hover:bg-teal-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-200"
                >
                  Conoce la psicoterapia online
                  <ArrowRight
                    size={17}
                    className="text-white group-hover:translate-x-1 transition-transform"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[240px] lg:max-w-none aspect-[3/4] overflow-hidden rounded-2xl border border-teal-100 bg-stone-100 shadow-md">
              <Image
                src="/images/psicoterapia-online-jefferson-bastidas.webp"
                alt="Jefferson Bastidas Mejía en una sesión de psicoterapia online por videollamada"
                fill
                className="object-cover object-[50%_20%]"
                sizes="(max-width: 1024px) 240px, 220px"
              />
            </div>
          </div>

          <nav
            aria-label="Psicoterapia online por ciudad"
            className="mt-6 pt-5 border-t border-teal-100/80 flex flex-wrap items-center gap-2.5"
          >
            <span className="w-full sm:w-auto text-xs font-semibold uppercase tracking-[0.14em] text-stone-500 mr-1">
              Atención 100 % online en:
            </span>
            {ONLINE_CITY_ROUTES.map((city) => (
              <Link
                key={city.key}
                href={city.path}
                className="group inline-flex max-w-full items-center gap-1.5 rounded-full border border-teal-200/80 bg-white px-3.5 py-1.5 text-xs font-semibold text-stone-700 transition hover:border-teal-400 hover:bg-teal-50/70 hover:text-teal-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
              >
                <span>Psicólogo online en {city.name}</span>
                <ArrowUpRight
                  size={13}
                  className="shrink-0 text-teal-700/70 group-hover:text-teal-800 transition-colors"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
}
