import { useMemo, useState } from "react";
import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import {
  Factory,
  Landmark,
  Rocket,
  Users,
  Handshake,
  Lightbulb,
  BarChart3,
  ArrowRight,
  ExternalLink,
} from "lucide-react";
import { PartnersHeroArt } from "@/components/kef-artwork";
import { MagneticButton, RevealCard } from "@/components/animations";
import type { Partner } from "@shared/schema";

type PartnerTab = "all" | "industry" | "institutions" | "ecosystem";

const filterTabs: Array<{ id: PartnerTab; label: string }> = [
  { id: "all", label: "All partners" },
  { id: "industry", label: "Industry" },
  { id: "institutions", label: "Institutions" },
  { id: "ecosystem", label: "Ecosystem" },
];

const partnerCategories = [
  {
    icon: Factory,
    title: "Industry partners",
    description:
      "Leading businesses and industry players that drive economic growth and innovation.",
    group: "industry" as const,
    accent: "var(--kef-red)",
  },
  {
    icon: Landmark,
    title: "Academic institutions",
    description:
      "Universities and research institutions advancing knowledge and talent.",
    group: "institutions" as const,
    accent: "var(--kef-yellow-deep)",
  },
  {
    icon: Rocket,
    title: "Startup ecosystem",
    description:
      "Incubators, accelerators, and ecosystem enablers that support founders.",
    group: "ecosystem" as const,
    accent: "var(--kef-cyan-deep)",
  },
  {
    icon: Users,
    title: "Community partners",
    description:
      "Networks and organisations that strengthen Kerala’s entrepreneurial community.",
    group: "ecosystem" as const,
    accent: "var(--kef-red)",
  },
];

const collabPillars = [
  {
    icon: Handshake,
    title: "Collaboration",
    description:
      "Co-create initiatives, programs, and opportunities with a shared vision for Kerala.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "Drive new ideas, nurture talent, and accelerate solutions for real-world impact.",
  },
  {
    icon: BarChart3,
    title: "Shared impact",
    description:
      "Create lasting value for entrepreneurs, industries, and the broader Kerala ecosystem.",
  },
];

function matchPartnerCategory(category: string, tab: PartnerTab): boolean {
  if (tab === "all") return true;
  const norm = (category || "").toLowerCase();
  if (tab === "industry") {
    return norm.includes("industry") || norm.includes("corporate") || norm.includes("business");
  }
  if (tab === "institutions") {
    return norm.includes("institution") || norm.includes("academic") || norm.includes("college");
  }
  if (tab === "ecosystem") {
    return (
      norm.includes("ecosystem") ||
      norm.includes("incubator") ||
      norm.includes("accelerator") ||
      norm.includes("community") ||
      norm.includes("startup")
    );
  }
  return true;
}

export default function Partners() {
  const [selectedTab, setSelectedTab] = useState<PartnerTab>("all");

  const { data: partnersList } = useQuery<Partner[]>({
    queryKey: ["/api/partners"],
  });

  const visibleCategories = useMemo(
    () =>
      partnerCategories.filter(
        (cat) => selectedTab === "all" || cat.group === selectedTab
      ),
    [selectedTab]
  );

  const visibleRealPartners = useMemo(() => {
    const list = partnersList || [];
    return list.filter((p) => matchPartnerCategory(p.category, selectedTab));
  }, [partnersList, selectedTab]);

  return (
    <>
      {/* EDITORIAL HERO */}
      <section className="bg-[var(--kef-soft)] py-9 md:py-12 border-b border-[var(--kef-line)]">
        <div className="kef-wrap grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] items-center gap-8">
          <div>
            <h1
              className="kef-heading text-[clamp(34px,4vw,56px)] font-extrabold text-[var(--kef-ink)]"
              data-testid="text-partners-title"
            >
              Better together.
              <br />
              Stronger for Kerala.
            </h1>
            <p
              className="mt-4 mb-6 text-base md:text-lg text-[var(--kef-muted)] leading-relaxed max-w-xl"
              data-testid="text-partners-subtitle"
            >
              Building meaningful partnerships that strengthen Kerala’s entrepreneurial ecosystem.
            </p>
            <MagneticButton>
              <Link
                href="/contact"
                className="kef-btn kef-btn-yellow"
                data-testid="button-become-partner"
              >
                Partner with us
              </Link>
            </MagneticButton>
          </div>
          <PartnersHeroArt />
        </div>
      </section>

      {/* OUR PARTNER ECOSYSTEM */}
      <section className="py-10 md:py-12 bg-[var(--kef-paper)]">
        <div className="kef-wrap">
          <h2 className="kef-heading text-[clamp(28px,3vw,42px)] font-extrabold text-[var(--kef-ink)]">
            Our partner ecosystem
          </h2>
          <p className="mt-2.5 text-base text-[var(--kef-muted)] max-w-3xl">
            A diverse network of partners contributing expertise, resources, and opportunities to Kerala’s entrepreneurial journey.
          </p>

          {/* Underline Filter Tabs */}
          <div
            className="flex flex-wrap gap-6 mt-6 mb-7 border-b border-[var(--kef-line)]"
            role="tablist"
            aria-label="Filter partner categories"
          >
            {filterTabs.map((tab) => {
              const active = selectedTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedTab(tab.id)}
                  data-testid={`filter-partners-${tab.id}`}
                  className={`relative pb-3 text-sm font-semibold transition-colors ${
                    active
                      ? "text-[var(--kef-ink)]"
                      : "text-[var(--kef-muted)] hover:text-[var(--kef-ink)]"
                  }`}
                >
                  {tab.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 right-0 h-[3px] rounded-full bg-[var(--kef-red)]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* 4 Partner Category Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {visibleCategories.map((cat, index) => (
              <RevealCard key={cat.title} delay={index * 0.04}>
                <article
                  className="kef-card kef-card-interactive h-full p-5 border-t-[4px]"
                  style={{ borderTopColor: cat.accent }}
                >
                  <div className="flex items-start gap-3.5">
                    <span
                      className="pr-3.5 border-r border-[var(--kef-line)] text-[var(--kef-ink)] shrink-0 py-0.5"
                      aria-hidden="true"
                    >
                      <cat.icon className="w-7 h-7" strokeWidth={1.6} />
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-[var(--kef-ink)] leading-snug">
                        {cat.title}
                      </h3>
                      <p className="mt-2 text-sm text-[var(--kef-muted)] leading-relaxed">
                        {cat.description}
                      </p>
                    </div>
                  </div>
                </article>
              </RevealCard>
            ))}
          </div>

          {/* Live Partners Directory from Backend */}
          {visibleRealPartners.length > 0 && (
            <div className="mt-10 pt-8 border-t border-[var(--kef-line)]">
              <h3 className="text-xl font-bold text-[var(--kef-ink)] mb-5">
                Featured Partners
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {visibleRealPartners.map((partner) => (
                  <article
                    key={partner.id}
                    className="kef-card kef-card-interactive p-5 flex items-start gap-4"
                    data-testid={`card-partner-${partner.id}`}
                  >
                    <img
                      src={partner.logo}
                      alt={`${partner.name} logo`}
                      className="w-14 h-14 object-contain rounded-lg border border-[var(--kef-line)] bg-white p-1.5 shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <h4 className="font-bold text-base text-[var(--kef-ink)] truncate">
                        {partner.name}
                      </h4>
                      {partner.category && (
                        <span className="inline-block text-[11px] font-semibold uppercase tracking-wide text-[var(--kef-muted)] mt-0.5">
                          {partner.category}
                        </span>
                      )}
                      {partner.description && (
                        <p className="mt-1.5 text-sm text-[var(--kef-muted)] line-clamp-2">
                          {partner.description}
                        </p>
                      )}
                      {partner.website && (
                        <a
                          href={partner.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-[var(--kef-cyan-deep)] hover:underline"
                        >
                          Visit website
                          <ExternalLink className="w-3 h-3" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* BUILD SOMETHING MEANINGFUL WITH US */}
      <section className="py-10 md:py-12 bg-[var(--kef-paper)] border-t border-[var(--kef-line)]">
        <div className="kef-wrap">
          <h2 className="kef-heading text-[clamp(26px,2.8vw,40px)] font-extrabold text-[var(--kef-ink)] mb-7">
            Build something meaningful with us
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:divide-x divide-[var(--kef-line)]">
            {collabPillars.map((item, idx) => (
              <div
                key={item.title}
                className={`flex items-start gap-4 ${
                  idx > 0 ? "md:pl-6" : ""
                }`}
              >
                <span
                  className="w-11 h-11 rounded-lg bg-[var(--kef-soft)] border border-[var(--kef-line)] inline-grid place-items-center shrink-0 text-[var(--kef-ink)]"
                  aria-hidden="true"
                >
                  <item.icon className="w-6 h-6" strokeWidth={1.6} />
                </span>
                <div>
                  <h3 className="text-lg font-bold text-[var(--kef-ink)]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[var(--kef-muted)] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PARTNER CTA BANNER */}
      <section className="py-8 md:py-12">
        <div className="kef-wrap">
          <div className="bg-[var(--kef-yellow)] text-[#131416] rounded-2xl p-7 md:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h2
                className="kef-heading text-[clamp(26px,2.8vw,38px)] font-extrabold text-[#131416]"
                data-testid="text-partners-cta-title"
              >
                Partner with us.
              </h2>
              <p
                className="mt-2 text-base text-[#252525] max-w-xl"
                data-testid="text-partners-cta-desc"
              >
                We collaborate with institutions, corporates, incubators, accelerators, and industry leaders to build Kerala’s entrepreneurial ecosystem.
              </p>
            </div>
            <Link
              href="/contact"
              className="kef-btn bg-[#131416] text-white hover:opacity-90"
            >
              Become a partner
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
