import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

interface HeroProps {
  title: string;
  subtitle?: string;
  description?: string;
  primaryCta?: {
    label: string;
    href: string;
  };
  secondaryCta?: {
    label: string;
    href: string;
  };
  size?: "default" | "small";
  align?: "center" | "left";
  gradient?: string;
}

export function Hero({
  title,
  subtitle,
  description,
  primaryCta,
  secondaryCta,
  size = "default",
  align = "left",
}: HeroProps) {
  return (
    <section
      className={`bg-[var(--kef-soft)] border-b border-[var(--kef-line)] ${
        size === "default" ? "py-14 lg:py-20" : "py-10 lg:py-14"
      }`}
    >
      <div
        className={`kef-wrap ${
          align === "center" ? "text-center max-w-3xl mx-auto" : "max-w-3xl"
        }`}
      >
        {subtitle && (
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-[var(--kef-paper)] border border-[var(--kef-line)] text-[var(--kef-ink)] mb-4">
            {subtitle}
          </span>
        )}

        <h1
          className={`kef-heading font-extrabold text-[var(--kef-ink)] ${
            size === "default"
              ? "text-[clamp(36px,4.5vw,64px)]"
              : "text-[clamp(30px,3.8vw,50px)]"
          }`}
        >
          {title}
        </h1>

        {description && (
          <p className="mt-4 text-base sm:text-lg text-[var(--kef-muted)] leading-relaxed">
            {description}
          </p>
        )}

        {(primaryCta || secondaryCta) && (
          <div
            className={`mt-6 flex flex-wrap gap-3.5 ${
              align === "center" ? "justify-center" : "justify-start"
            }`}
          >
            {primaryCta && (
              <Link
                href={primaryCta.href}
                className="kef-btn kef-btn-yellow"
                data-testid="button-hero-primary"
              >
                {primaryCta.label}
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
            {secondaryCta && (
              <Link
                href={secondaryCta.href}
                className="kef-btn kef-btn-outline"
                data-testid="button-hero-secondary"
              >
                {secondaryCta.label}
              </Link>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
