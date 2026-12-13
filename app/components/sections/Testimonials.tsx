import Image from "next/image";
import { Star, CheckCircle2, ArrowRight } from "lucide-react";
import google from "@/app/assets/logo.svg";

export const reviews = [
  {
    id: 1,
    name: "Johana Fernández Restrepo",
    date: "Hace 2 semanas",
    text: "Excelente su trabajo 👌 trabajando no solo la mente sino también las emociones y lo que esto genera en el cuerpo, ayudando a llegar a un propósito de vida.",
    rating: 5,
    color: "bg-red-500",
  },
  {
    id: 2,
    name: "Pilar Gutierrez Tabares",
    date: "Hace 3 meses",
    text: "En varias ocasiones que he requerido los servicios profesionales del Dr. Jefferson, mis clientes han quedado satisfechos con los resultados de su trabajo.",
    rating: 5,
    color: "bg-green-600",
  },
  {
    id: 3,
    name: "Gladis Toro L",
    date: "Hace 2 meses",
    text: "Excelente profesional, sus técnicas son maravillosas, me ayudó mucho durante todo mi proceso. Lo recomiendo.",
    rating: 5,
    color: "bg-purple-600",
  },
  {
    id: 4,
    name: "Edwin Gaviria Cárdenas",
    date: "Hace 2 meses",
    text: "Una experiencia grata y útil para mi bienestar integral con el profesional Jefferson!",
    rating: 5,
    color: "bg-orange-500",
  },
  {
    id: 5,
    name: "Mauricio",
    date: "Hace 3 semanas",
    text: "Un servicio que puede ayudar a mejorar tu vida para el presente y futuro. Gracias.",
    rating: 5,
    color: "bg-blue-500",
  },
  {
    id: 6,
    name: "Nathaly Gil",
    date: "Hace 3 meses",
    text: "Súper recomendado, muy buen profesional.",
    rating: 5,
    color: "bg-pink-600",
  },
];

interface TestimonialsProps {
  dbReviewCount?: number;
}

export default function Testimonials({ dbReviewCount = 88 }: TestimonialsProps) {
  return (
    <section
      className="py-20 md:py-24 relative w-full overflow-hidden border-t border-stone-200/60 bg-transparent"
      aria-labelledby="testimonios-heading"
    >
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <h2 id="testimonios-heading" className="sr-only">
          Reseñas de pacientes en Google
        </h2>
        <div className="mb-14 flex flex-col items-center">
          <div className="bg-white/80 backdrop-blur-md border border-stone-200/80 p-8 md:p-9 rounded-3xl shadow-sm flex flex-col items-center text-center max-w-md w-full">
            <div className="mb-3 relative w-24 h-8">
              <Image src={google} alt="Google Logo" fill sizes="96px" className="object-contain" />
            </div>

            <div className="flex flex-col items-center gap-2 mb-5">
              <span className="text-4xl md:text-5xl font-serif font-bold text-stone-800 tracking-tight">
                Excelente
              </span>
              <div className="flex gap-1" aria-label="Calificación de 5 estrellas">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={24} className="text-[#FFB400] fill-[#FFB400]" aria-hidden="true" />
                ))}
              </div>
              <p className="text-stone-600 font-medium mt-1">
                Basado en{" "}
                <strong className="text-stone-900 underline decoration-stone-300 underline-offset-4">
                  {dbReviewCount} reseñas
                </strong>{" "}
                verificadas
              </p>
            </div>

            <a
              href="https://share.google/5gs2judHeh0di1b4W"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 bg-white border border-[#B8D5CC] hover:bg-[#F4F9F7] text-[#174D44] text-sm font-semibold py-3.5 px-8 rounded-xl transition-colors"
            >
              Ver reseñas en Google
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <article
              key={review.id}
              className="bg-white/85 p-6 md:p-7 rounded-3xl border border-stone-200/70 shadow-sm hover:shadow-md transition-shadow flex flex-col"
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="flex gap-0.5" aria-label={`${review.rating} estrellas`}>
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={15} className="text-yellow-400 fill-yellow-400" aria-hidden="true" />
                  ))}
                </div>
                <CheckCircle2 size={14} className="text-blue-500 ml-1 opacity-70" aria-hidden="true" />
              </div>

              <p className="text-stone-700 leading-relaxed mb-6 font-medium text-sm md:text-[15px] flex-1">
                “{review.text}”
              </p>

              <div className="flex items-center gap-3 mt-auto border-t border-stone-200/60 pt-4">
                <div
                  className={`w-10 h-10 rounded-full ${review.color} flex items-center justify-center text-white font-bold text-base shrink-0`}
                  aria-hidden="true"
                >
                  {review.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-bold text-stone-800 leading-tight line-clamp-1">{review.name}</p>
                  <p className="text-xs text-stone-500 mt-0.5">{review.date}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
