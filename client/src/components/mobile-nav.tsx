import { Link, useLocation } from "wouter";
import { Home, Layers, Users, Info, Phone } from "lucide-react";

const navItems = [
  { label: "Home", href: "/", icon: Home },
  { label: "Programs", href: "/programs", icon: Layers },
  { label: "Members", href: "/membership", icon: Users },
  { label: "About", href: "/about", icon: Info },
  { label: "Contact", href: "/contact", icon: Phone },
];

export function MobileNav() {
  const [location] = useLocation();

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

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[var(--kef-paper)]/95 backdrop-blur-md border-t border-[var(--kef-line)] pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_20px_rgba(19,20,22,0.08)] dark:shadow-[0_-4px_20px_rgba(0,0,0,0.4)]"
      data-testid="mobile-bottom-nav"
    >
      <div className="grid grid-cols-5 items-center h-16 px-1">
        {navItems.map((item) => {
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              data-testid={`mobile-bottom-nav-${item.label.toLowerCase()}`}
              className={`relative flex flex-col items-center justify-center gap-1 py-2 rounded-xl transition-colors ${
                active
                  ? "text-[var(--kef-ink)]"
                  : "text-[var(--kef-muted)] hover:text-[var(--kef-ink)]"
              }`}
            >
              {active && (
                <span
                  aria-hidden="true"
                  className="absolute top-0 w-8 h-[3px] rounded-full bg-[var(--kef-red)]"
                />
              )}
              <item.icon
                className="w-5 h-5"
                style={active ? { color: "var(--kef-red)" } : undefined}
                strokeWidth={active ? 2.3 : 1.9}
                aria-hidden="true"
              />
              <span
                className={`text-[11px] leading-none ${
                  active ? "font-bold" : "font-medium"
                }`}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
