import Image from "next/image";
import Headerpsicojeff from "@/app/assets/Headerpsicojeff.webp";
import styles from "@/app/components/sections/HeroOrbit.module.css";

export interface AnimatedPsychologistPhotoProps {
  alt: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
  showBackdropGlow?: boolean;
}

export default function AnimatedPsychologistPhoto({
  alt,
  priority = true,
  sizes = "(max-width: 640px) 280px, (max-width: 1024px) 340px, 420px",
  className = "max-w-[500px]",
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

      <Image
        src={Headerpsicojeff}
        alt={alt}
        className="relative z-10 h-auto w-full object-contain drop-shadow-2xl [mask-image:linear-gradient(to_bottom,black_85%,transparent_100%)]"
        priority={priority}
        placeholder="blur"
        sizes={sizes}
      />
    </div>
  );
}
