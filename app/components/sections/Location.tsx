"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Globe, Loader2, MapPin, Navigation, Video } from "lucide-react";
import { cityLandings, onlineCityOrder } from "@/lib/seo/onlineCityLandings";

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
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[460px] rounded-3xl overflow-hidden shadow-xl shadow-stone-200/70 border border-stone-200/70 bg-white">
          <div className="p-8 md:p-12 flex flex-col justify-center">
            <span className="inline-flex items-center gap-2 text-teal-700 font-bold tracking-widest text-xs uppercase mb-4">
              <MapPin size={15} aria-hidden="true" />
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

          <div className="relative h-[360px] lg:h-auto bg-stone-100 overflow-hidden flex items-center justify-center">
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
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6">
            <div>
              <span className="inline-flex items-center gap-2 text-teal-700 font-bold tracking-widest text-xs uppercase mb-2">
                <Video size={15} aria-hidden="true" />
                Online en Colombia y exterior
              </span>
              <h3 className="text-2xl md:text-3xl font-serif text-stone-800">
                Psicoterapia virtual desde tu ciudad
              </h3>
            </div>
            <p className="inline-flex items-center gap-2 text-sm text-stone-600">
              <Globe size={16} className="text-teal-700 shrink-0" aria-hidden="true" />
              Atención por videollamada en todo el país y en el exterior.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {onlineCityOrder.map((key) => {
              const city = cityLandings[key];
              return (
                <Link
                  key={key}
                  href={city.path}
                  className="group flex flex-col justify-between rounded-2xl border border-teal-100/90 bg-white p-4 shadow-sm hover:border-teal-300 hover:shadow-md transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-serif text-xl font-semibold text-stone-900 group-hover:text-teal-800 transition-colors">
                      {city.name}
                    </h4>
                    <ArrowUpRight
                      size={16}
                      className="text-stone-400 group-hover:text-teal-700 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-2 text-xs font-medium text-stone-500">
                    {city.department} · Videollamada
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
