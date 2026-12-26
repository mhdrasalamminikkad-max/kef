import { Link } from "wouter";
import { Instagram, Facebook } from "lucide-react";

const mainLinks = [
  { label: "Home", href: "/" },
  { label: "Programs", href: "/programs" },
  { label: "Membership", href: "/membership" },
  { label: "Partners", href: "/partners" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const legalLinks = [
  { label: "Terms", href: "/terms" },
  { label: "Privacy", href: "/privacy" },
  { label: "Refund Policy", href: "/refund-policy" },
  { label: "Shipping Policy", href: "/shipping-policy" },
];

export function Footer() {
  return (
    <footer className="bg-[#121212] text-white border-t border-white/10 mt-8">
      <div className="kef-wrap py-10">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          {/* Brand + Copyright */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
            <Link href="/" className="flex items-center gap-3 shrink-0">
              <img
                src="/logo.png"
                alt="Kerala Economic Forum logo"
                className="w-10 h-10 object-contain rounded-md bg-white/5 p-0.5"
              />
              <span className="font-extrabold text-sm leading-[0.98] tracking-[-0.04em] text-white">
                Kerala
                <br />
                Economic
                <br />
                Forum
              </span>
            </Link>

            <span className="hidden sm:block h-8 w-px bg-white/20" aria-hidden="true" />

            <div>
              <p className="text-sm text-neutral-300">
                © {new Date().getFullYear()} Kerala Economic Forum. All rights reserved.
              </p>
              <p className="text-xs text-neutral-400 mt-0.5">
                Venture Arcade, Mavoor Rd, Thondayad, Kozhikode · +91 9072344431
              </p>
            </div>
          </div>

          {/* Nav + Legal + Social */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-7">
            <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {mainLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  data-testid={`footer-link-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                  className="text-neutral-300 hover:text-[var(--kef-yellow)] transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <a
                href="https://www.instagram.com/kerala.economic.forum?igsh=MThoMXFqdXEzdnM2cA=="
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                data-testid="social-instagram"
                className="w-9 h-9 rounded-lg border border-white/15 flex items-center justify-center text-neutral-300 hover:text-[var(--kef-yellow)] hover:border-[var(--kef-yellow)] transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://www.facebook.com/share/17kPGZQci3/?mibextid=wwXIfr"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                data-testid="social-facebook"
                className="w-9 h-9 rounded-lg border border-white/15 flex items-center justify-center text-neutral-300 hover:text-[var(--kef-yellow)] hover:border-[var(--kef-yellow)] transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Legal Row */}
        <div className="mt-7 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs text-neutral-400">
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {legalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                data-testid={`footer-link-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                className="hover:text-white transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <span>Empowering Kerala&apos;s entrepreneurs.</span>
        </div>
      </div>
    </footer>
  );
}
