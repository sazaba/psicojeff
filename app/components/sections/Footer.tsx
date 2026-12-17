import Link from "next/link";
import { MapPin, Video } from "lucide-react";
import AnimatedLineIcon from "@/app/components/ui/AnimatedLineIcon";
import FooterAdminAccess from "@/app/components/sections/FooterAdminAccess";
import { ONLINE_CITY_ROUTES } from "@/lib/seo/onlineCities";

const footerCityOrder = ["pereira"] as const;
const footerCityLinks = footerCityOrder
  .map((key) => ONLINE_CITY_ROUTES.find((city) => city.key === key))
  .filter((city): city is (typeof ONLINE_CITY_ROUTES)[number] => Boolean(city));

const exploreLinks = [
  { name: "Inicio", href: "/#inicio" },
  { name: "Psicoterapia online en Colombia", href: "/psicoterapia-online" },
  { name: "Terapia para la ansiedad", href: "/servicios/terapia-ansiedad-adultos" },
  { name: "Estrés laboral y burnout", href: "/servicios/estres-laboral-burnout" },
  { name: "Terapias ACT", href: "/terapias-contextuales-act" },
  { name: "Glosario", href: "/glosario" },
  { name: "Perfil profesional", href: "/sobre-jefferson-bastidas" },
  { name: "Blog", href: "/blog" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#FAF7F2] text-[#4B5D59] pt-24 pb-12 overflow-hidden border-t border-[#E2ECE8] relative">
      <div className="w-full max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-20">
          <div className="md:col-span-5 flex flex-col justify-between">
            <div>
              <h2 className="text-4xl md:text-6xl font-serif font-bold tracking-tight text-[#1F2E2B] mb-2">
                Jefferson <br /> Bastidas
              </h2>
              <p className="text-[#4B5D59] text-lg md:text-xl font-light mt-4 max-w-sm leading-relaxed">
                Psicoterapia para adultos en Manizales y online, con un enfoque contextual orientado a significado, propósito y acción.
              </p>
            </div>
          </div>

          <div className="md:col-span-3 md:pl-8">
            <h3 className="text-xs font-bold text-[#1C7A6C] uppercase tracking-widest mb-8">
              Explorar
            </h3>
            <ul className="space-y-3">
              {exploreLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="group flex items-center gap-2 text-[#4B5D59] hover:text-[#1C7A6C] transition-colors duration-300 text-base"
                  >
                    <span className="w-0 group-hover:w-2 h-px bg-[#1C7A6C] transition-all duration-300" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-bold text-[#1C7A6C] uppercase tracking-widest mb-8">
              Contacto
            </h3>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-white rounded-lg border border-[#DCE8E3] text-[#1C7A6C] shadow-sm">
                  <AnimatedLineIcon>
                    <MapPin size={20} aria-hidden="true" />
                  </AnimatedLineIcon>
                </div>
                <div>
                  <p className="text-[#1F2E2B] font-medium">Atención presencial</p>
                  <p className="text-[#4B5D59] text-sm mt-1 leading-6">
                    Centro Médico Santa Elena<br />
                    Avenida Paralela #49-46<br />
                    Manizales, Caldas, Colombia
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-2 bg-white rounded-lg border border-[#DCE8E3] text-[#1C7A6C] shadow-sm">
                  <AnimatedLineIcon delayMs={80}>
                    <Video size={20} aria-hidden="true" />
                  </AnimatedLineIcon>
                </div>
                <div>
                  <p className="text-[#1F2E2B] font-medium">Psicoterapia online en toda Colombia</p>
                  <p className="mt-2 text-sm leading-7 text-[#4B5D59]">
                    Atención psicológica virtual para adultos desde Manizales,
                    Chinchiná (Caldas), La Dorada (Caldas),{" "}
                    {footerCityLinks.map((city) => (
                      <span key={city.key}>
                        <Link
                          href={city.path}
                          className="text-[#1F2E2B] underline decoration-[#B8D5CC] underline-offset-4 transition-colors hover:text-[#1C7A6C] hover:decoration-[#1C7A6C]"
                        >
                          {city.name}
                        </Link>
                        ,{" "}
                      </span>
                    ))}
                    Armenia (Quindío), Bogotá, Medellín, Cali, Barranquilla, Bucaramanga y otras ciudades del país.
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[#4B5D59]">
                    Atención presencial únicamente en Manizales. En las demás
                    ciudades, la atención es exclusivamente por videollamada.
                  </p>
                  <a
                    href="https://wa.link/2x3i8s"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-block text-sm font-bold text-[#1C7A6C] hover:text-[#156357] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C7A6C]"
                  >
                    Consultar disponibilidad por WhatsApp →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-[#E2ECE8] pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-[#4B5D59] font-medium">
          <p>&copy; {currentYear} Jefferson Bastidas Mejía. Todos los derechos reservados.</p>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <Link href="/privacidad" className="text-[#4B5D59] hover:text-[#1C7A6C] transition-colors">
              Privacidad
            </Link>
            <Link href="/terminos" className="text-[#4B5D59] hover:text-[#1C7A6C] transition-colors">
              Términos de uso
            </Link>
            <FooterAdminAccess />
          </div>
        </div>
      </div>

      <div className="absolute -bottom-20 right-0 translate-x-1/3 text-[12rem] font-serif font-black text-[#1C7A6C]/[0.06] pointer-events-none select-none leading-none whitespace-nowrap">
        JB
      </div>
    </footer>
  );
}
