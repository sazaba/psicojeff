import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin, Video } from "lucide-react";
import AnimatedLineIcon from "@/app/components/ui/AnimatedLineIcon";
import { ONLINE_CITY_ROUTES } from "@/lib/seo/onlineCities";

type HomeOnlineCitiesProps = {
  showExploreLink?: boolean;
};

export default function HomeOnlineCities({ showExploreLink = true }: HomeOnlineCitiesProps) {
  return (
    <section id="ciudades-online" aria-labelledby="online-cities-heading" className="relative isolate overflow-hidden border-y border-teal-100/80 bg-gradient-to-b from-[#f6fcf9] via-white to-[#fffdfa] px-5 py-16 sm:px-8 sm:py-20">
      <div className="pointer-events-none absolute -left-24 top-12 -z-10 h-56 w-56 rounded-full bg-teal-100/50 blur-3xl" aria-hidden="true" />
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-teal-800 shadow-sm">
            <AnimatedLineIcon>
              <Video size={15} aria-hidden="true" />
            </AnimatedLineIcon>
            Psicoterapia 100 % online
          </span>
          <h2 id="online-cities-heading" className="mt-6 font-serif text-3xl font-semibold leading-tight tracking-tight text-stone-900 sm:text-4xl md:text-5xl">
            Psicoterapia virtual desde tu ciudad
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-stone-600 sm:text-lg sm:leading-8">
            Atención online para adultos en Pereira, Chinchiná, La Dorada, Armenia (Quindío), Medellín, Bogotá, Cali, Barranquilla, Bucaramanga y otras ciudades de Colombia. El consultorio presencial de Jefferson está en Manizales.
          </p>
        </div>
        <div className="mx-auto mt-10 grid max-w-md grid-cols-1 gap-4">
          {ONLINE_CITY_ROUTES.map((city, index) => (
              <Link
                key={city.key}
                href={city.path}
                className="group relative flex min-h-[158px] flex-col justify-between overflow-hidden rounded-[1.75rem] border border-teal-100 bg-white/95 p-6 shadow-[0_16px_46px_-34px_rgba(15,23,42,0.32)] transition hover:border-teal-300 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
              >
                <div className="pointer-events-none absolute -right-8 -top-12 h-36 w-36 rounded-full bg-teal-50 opacity-70 blur-2xl" aria-hidden="true" />
                <div className="relative flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
                    <AnimatedLineIcon delayMs={index * 75}>
                      <MapPin size={21} aria-hidden="true" />
                    </AnimatedLineIcon>
                  </span>
                  <ArrowUpRight
                    size={18}
                    className="text-stone-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-teal-700"
                    aria-hidden="true"
                  />
                </div>
                <div className="relative mt-5">
                  <h3 className="font-serif text-[1.55rem] font-semibold leading-tight text-stone-900 group-hover:text-teal-800 transition-colors">
                    {city.name}
                  </h3>
                  <p className="mt-1 text-sm text-stone-500">{city.department} · Modalidad virtual</p>
                </div>
              </Link>
          ))}
        </div>
        {showExploreLink ? (
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/psicoterapia-online"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-teal-700 px-6 py-3 text-center text-sm font-bold text-white shadow-sm transition hover:bg-teal-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-200"
            >
              Conoce la psicoterapia online en Colombia <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <a
              href="https://wa.link/2x3i8s"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-teal-300 bg-white px-6 py-3 text-center text-sm font-bold text-teal-800 transition hover:bg-teal-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-200"
            >
              Consultar disponibilidad
            </a>
          </div>
        ) : (
          <p className="mx-auto mt-8 max-w-2xl text-center text-sm leading-7 text-stone-600">
            La modalidad online se ofrece desde Pereira y otras ciudades de Colombia. Los horarios, condiciones y pertinencia del acompañamiento se revisan de manera individual.
          </p>
        )}
        <p className="mx-auto mt-6 max-w-2xl text-center text-xs leading-6 text-stone-500">
          Manizales: atención presencial y online. Otras ciudades: atención exclusivamente virtual.
        </p>
      </div>
    </section>
  );
}
