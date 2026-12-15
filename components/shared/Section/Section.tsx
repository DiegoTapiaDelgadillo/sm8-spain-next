import { SectionProps } from "@/types/shared/section/section";

const variants = {
  default: " py-24 sm:py-48 border-t border-t-neutral-900",
  // Arriba deja sitio a la navbar fija (≈ 74 px en móvil, píldora con `pt-4` desde `lg`).
  page: " pt-28 pb-16 sm:pt-32 sm:pb-24 lg:pt-40",
} as const;

export const Section = ({ children, id, variant = "default" }: SectionProps) => {
  return (
    <section
      id={id}
      className={`${variants[variant]} px-4 lg:px-24 scroll-mt-20 lg:scroll-mt-28`}
    >
      {children}
    </section>
  );
};
