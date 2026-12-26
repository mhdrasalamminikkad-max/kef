import { cn } from "@/lib/utils";

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  background?: "default" | "muted" | "gradient";
  compact?: boolean;
}

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  description?: string;
  align?: "center" | "left";
  className?: string;
}

export function Section({
  children,
  className,
  id,
  background = "default",
  compact = false,
}: SectionProps) {
  const bgClass = {
    default: "bg-[var(--kef-paper)]",
    muted: "bg-[var(--kef-soft)]",
    gradient: "bg-[var(--kef-soft)]",
  };

  return (
    <section
      id={id}
      className={cn(
        compact ? "py-8 md:py-10" : "py-10 md:py-14",
        bgClass[background],
        className
      )}
    >
      <div className="kef-wrap">{children}</div>
    </section>
  );
}

export function SectionHeader({
  title,
  subtitle,
  description,
  align = "left",
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "mb-6 md:mb-8",
        align === "center" ? "text-center max-w-3xl mx-auto" : "max-w-2xl",
        className
      )}
    >
      {subtitle && (
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-[var(--kef-soft)] border border-[var(--kef-line)] text-[var(--kef-ink)] mb-3">
          {subtitle}
        </span>
      )}
      <h2 className="kef-heading text-[clamp(28px,3vw,44px)] font-extrabold text-[var(--kef-ink)]">
        {title}
      </h2>
      {description && (
        <p className="mt-2.5 text-base md:text-[17px] text-[var(--kef-muted)] leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}

export const containerVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
    },
  },
};

export const itemVariants = {
  hidden: { opacity: 0.85, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: [0.18, 0.75, 0.25, 1],
    },
  },
};
