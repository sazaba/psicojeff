import Image from "next/image";
import styles from "@/app/components/sections/HeroOrbit.module.css";

const DEFAULT_HERO_IMAGE = "/images/jefferson-bastidas-psicologo-manizales.webp";

export interface AnimatedPsychologistPhotoProps {
  src?: string;
  alt: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
  aspectClassName?: string;
  showBackdropGlow?: boolean;
}

export default function AnimatedPsychologistPhoto({
  src = DEFAULT_HERO_IMAGE,
  alt,
  priority = true,
  sizes = "(max-width: 640px) 280px, (max-width: 1024px) 340px, 420px",
  className = "max-w-[500px]",
  aspectClassName = "aspect-[2/3]",
  showBackdropGlow = false,
}: AnimatedPsychologistPhotoProps) {
  return (
    <div className={`relative isolate w-full ${className}`}>
      {showBackdropGlow && (
        <div
          className="pointer-events-none absolute top-10 left-1/2 -z-10 h-3/4 w-3/4 -translate-x-1/2 rounded-full bg-teal-200/30 blur-[60px] transform-gpu"
          aria-hidden="true"
        />
      )}

      {/* Decoración orbital: CSS únicamente, sin JS ni bloqueo del primer render. */}
      <div className={styles.orbitStage} aria-hidden="true">
        <span className={styles.orbitAura} />
        <span className={styles.orbitOuter}>
          <span className={styles.orbitDotOuter} />
          <span className={styles.orbitDotSecondary} />
        </span>
        <span className={styles.orbitInner}>
          <span className={styles.orbitDotInner} />
        </span>
      </div>

      <div
        className={`relative z-10 w-full ${aspectClassName} overflow-hidden rounded-[2rem] border border-white/70 bg-stone-100 shadow-2xl`}
      >
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover object-[50%_20%]"
          priority={priority}
          sizes={sizes}
        />
      </div>
    </div>
  );
}
