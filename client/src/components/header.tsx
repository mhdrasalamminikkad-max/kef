import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, ChevronDown } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { useMotionPreference } from "@/contexts/motion-context";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Programs", href: "/programs", hasChevron: true },
  { label: "Membership", href: "/membership" },
  { label: "Partners", href: "/partners" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [location] = useLocation();
  const { motionDisabled, reducedByOS, toggleMotion } = useMotionPreference();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const isActive = (href: string) => {
    if (href === "/") return location === "/";
    if (href === "/programs") {
      return (
        location === "/programs" ||
        location.startsWith("/programs/") ||
        location === "/register"
      );
    }
    if (href === "/membership") {
      return (
        location === "/membership" || location === "/apply-for-membership"
      );
    }
    return location === href;
  };

  const motionTitle = reducedByOS
    ? "Motion reduced by system setting"
    : motionDisabled
    ? "Enable animations"
    : "Pause animations";

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-[var(--kef-paper)]/95 backdrop-blur-md border-b border-[var(--kef-line)] transition-shadow duration-200 ${
        isScrolled ? "shadow-[0_5px_22px_rgba(19,20,22,0.08)] dark:shadow-[0_5px_22px_rgba(0,0,0,0.4)]" : ""
      }`}
    >
      <div className="kef-wrap flex items-center justify-between gap-4 h-[72px] lg:h-[86px]">
        {/* Official Brand Logo + Stacked Name */}
        <Link
          href="/"
          data-testid="link-logo"
          aria-label="Kerala Economic Forum home"
          className="flex items-center gap-3 shrink-0 group"
        >
          <img
            src="/logo.png"
            alt="Kerala Economic Forum logo"
            className="h-11 w-11 lg:h-12 lg:w-12 object-contain"
          />
          <span className="font-extrabold text-[15px] lg:text-[18px] leading-[0.95] tracking-[-0.05em] text-[var(--kef-ink)]">
            Kerala
            <br />
            Economic
            <br />
            Forum
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 xl:gap-8 h-full"
        >
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                data-testid={`nav-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
                className={`relative h-full inline-flex items-center gap-1 text-[14px] font-semibold whitespace-nowrap transition-colors ${
                  active
                    ? "text-[var(--kef-ink)]"
                    : "text-[var(--kef-muted)] hover:text-[var(--kef-ink)]"
                }`}
              >
                {item.label}
                {item.hasChevron && (
                  <ChevronDown className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
                )}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-3 left-0 right-0 h-[3px] rounded-full bg-[var(--kef-red)]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={toggleMotion}
            aria-pressed={motionDisabled}
            aria-label={motionTitle}
            title={motionTitle}
            disabled={reducedByOS}
            data-testid="button-motion-toggle"
            className={`w-10 h-10 rounded-lg border border-[var(--kef-line)] bg-[var(--kef-paper)] text-[var(--kef-ink)] inline-grid place-items-center text-sm font-bold transition-colors ${
              motionDisabled
                ? "border-[var(--kef-cyan-deep)] bg-[var(--kef-soft)]"
                : "hover:border-[var(--kef-cyan-deep)]"
            } ${reducedByOS ? "opacity-60 cursor-not-allowed" : ""}`}
          >
            {motionDisabled ? "▶" : "Ⅱ"}
          </button>

          <ThemeToggle />

          <Link
            href="/apply-for-membership"
            className="hidden sm:inline-flex kef-btn kef-btn-dark text-sm px-5 min-h-[42px]"
            data-testid="button-join-now"
          >
            Join KEF
          </Link>

          <button
            type="button"
            onClick={() => setIsOpen((v) => !v)}
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            data-testid="button-mobile-menu"
            className="lg:hidden w-10 h-10 rounded-lg border border-[var(--kef-line)] bg-[var(--kef-paper)] text-[var(--kef-ink)] inline-grid place-items-center"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile & Tablet Drawer */}
      {isOpen && (
        <div className="lg:hidden border-t border-[var(--kef-line)] bg-[var(--kef-paper)]">
          <nav
            aria-label="Mobile navigation"
            className="kef-wrap py-4 flex flex-col gap-1"
          >
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  data-testid={`mobile-nav-${item.label
                    .toLowerCase()
                    .replace(/\s+/g, "-")}`}
                  className={`relative py-3 px-2 text-base font-semibold rounded-md transition-colors ${
                    active
                      ? "text-[var(--kef-ink)] bg-[var(--kef-soft)]"
                      : "text-[var(--kef-muted)] hover:text-[var(--kef-ink)]"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="block mt-1 w-10 h-[3px] rounded-full bg-[var(--kef-red)]"
                    />
                  )}
                </Link>
              );
            })}
            <div className="pt-3 mt-2 border-t border-[var(--kef-line)]">
              <Link
                href="/apply-for-membership"
                onClick={() => setIsOpen(false)}
                className="kef-btn kef-btn-yellow w-full text-center"
                data-testid="mobile-button-join"
              >
                Join KEF
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
