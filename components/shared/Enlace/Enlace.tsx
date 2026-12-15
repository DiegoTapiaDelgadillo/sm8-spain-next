import { EnlaceProps } from "@/types/shared/links/links";
import { enlaceClasses } from "./enlaceClasses";

export const Enlance = ({ href, text, external, ariaLabel }: EnlaceProps) => {
  return (
    <div className=" mt-1">
      <a
        href={href}
        aria-label={ariaLabel}
        {...(external && { target: "_blank", rel: "noopener noreferrer" })}
        className={`${enlaceClasses} text-sm`}
      >
        {text}
      </a>
    </div>
  );
};
