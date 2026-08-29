import { cn } from "../../utils/cn";

/** SectionLabel — the small gold uppercase label above headings */
export function SectionLabel({ children, className = "" }) {
  return (
    <p
      className={cn(
        "font-label-caps text-label-caps uppercase tracking-[0.2em] text-champagne-gold mb-6",
        className
      )}
    >
      {children}
    </p>
  );
}

/** SectionHeading — editorial section titles */
export function SectionHeading({ children, className = "", as: Tag = "h2" }) {
  return (
    <Tag
      className={cn(
        "font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary",
        className
      )}
    >
      {children}
    </Tag>
  );
}

/** DisplayHeading — the large display-scale hero/page titles */
export function DisplayHeading({ children, className = "", as: Tag = "h1" }) {
  return (
    <Tag
      className={cn(
        "font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-primary",
        className
      )}
    >
      {children}
    </Tag>
  );
}

/** BodyLg — 18px body text */
export function BodyLg({ children, className = "", as: Tag = "p" }) {
  return (
    <Tag className={cn("font-body-lg text-body-lg text-on-surface-variant", className)}>
      {children}
    </Tag>
  );
}
