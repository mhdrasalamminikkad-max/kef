import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import {
  Rocket,
  Share2,
  Handshake,
  Coins,
  Users,
  Layers,
  Building2,
  Briefcase,
  ArrowRight,
  GraduationCap,
} from "lucide-react";
import type { Program } from "@shared/schema";
import { CrystalSpheres3D } from "@/components/crystal-spheres-3d";
import { ProgramCardArtwork } from "@/components/kef-artwork";
import { CountUp, MagneticButton, RevealCard } from "@/components/animations";

const impactMetrics = [
  { end: 1000, prefix: "", suffix: "+", label: "Startups", icon: Rocket, color: "var(--kef-red)" },
  { end: 1000, prefix: "", suffix: "+", label: "Network", icon: Share2, color: "var(--kef-cyan-deep)" },
  { end: 100, prefix: "", suffix: "+", label: "Partners", icon: Handshake, color: "var(--kef-yellow-deep)" },
  { end: 100, prefix: "₹", suffix: "Cr", label: "Funding", icon: Coins, color: "var(--kef-red)" },
];

const services = [
  {
    icon: Rocket,
    title: "Grow",
    subtitle: "Startup Support",
    description: "Programs and resources to help founders validate, launch, and scale.",
    accent: "var(--kef-red)",
  },
  {
    icon: Users,
    title: "Connect",
    subtitle: "Network & Community",
    description: "Access a high-impact network of founders, mentors, and local entrepreneurs.",
    accent: "var(--kef-yellow-deep)",
  },
  {
    icon: Layers,
    title: "Scale",
    subtitle: "Funding & Market Access",
    description: "Partnerships, capital connections, and market access across Kerala.",
    accent: "var(--kef-cyan-deep)",
  },
  {
    icon: GraduationCap,
    title: "Campus Programs",
    subtitle: "Student Innovation",
    description: "Innovation labs, boot camps, and entrepreneurship clubs across campuses.",
    accent: "var(--kef-red)",
  },
  {
    icon: Building2,
    title: "Business Events",
    subtitle: "Conclaves & Summits",
    description: "Statewide conclaves, founder circles, and curated leadership roundtables.",
    accent: "var(--kef-yellow-deep)",
  },
  {
    icon: Briefcase,
    title: "Advisory Clinics",
    subtitle: "Expert Mentoring",
    description: "One-on-one mentoring across finance, branding, legal, and operations.",
    accent: "var(--kef-cyan-deep)",
  },
];

const fallbackPrograms: Array<Pick<Program, "id" | "title" | "description" | "programStatus" | "bannerImage">> = [
  {
    id: "startup-fest",
    title: "Kerala Startup Fest",
    description: "A flagship platform that brings together startups, investors, ecosystem leaders and enablers from Kerala and beyond.",
    programStatus: "live",
    bannerImage: null,
  },
  {
    id: "boot-camp",
    title: "Startup Boot Camp",
    description: "A focused, high-impact program that helps founders refine their ideas, build scalable models and get ecosystem ready.",
    programStatus: "upcoming",
    bannerImage: null,
  },
  {
    id: "conclaves",
    title: "Business Conclaves",
    description: "Curated leadership forums that spark dialogue, partnerships and new opportunities for Kerala’s entrepreneurial growth.",
    programStatus: "upcoming",
    bannerImage: null,
  },
];

const statusLabelMap: Record<string, { label: string; dot: string; bg: string }> = {
  live: {
    label: "Live",
    dot: "bg-[var(--kef-cyan-deep)]",
    bg: "bg-[var(--kef-cyan)]/20 text-[var(--kef-ink)]",
  },
  upcoming: {
    label: "Upcoming",
    dot: "bg-[var(--kef-yellow-deep)]",
    bg: "bg-[var(--kef-yellow)]/30 text-[var(--kef-ink)]",
  },
  past: {
    label: "Completed",
    dot: "bg-[var(--kef-muted)]",
    bg: "bg-[var(--kef-soft)] text-[var(--kef-muted)]",
  },
};

export default function Home() {
  const { data: programsList } = useQuery<Program[]>({
    queryKey: ["/api/programs"],
  });

  const featuredPrograms =
    programsList && programsList.length > 0
      ? programsList.slice(0, 3)
      : fallbackPrograms;

  return (
    <>
      {/* HERO SECTION WITH REAL-TIME 3D CRYSTAL SPHERES */}
      <section className="bg-[var(--kef-soft)] pt-8 pb-6 md:pt-12 md:pb-8 border-b border-[var(--kef-line)]">
        <div className="kef-wrap">
          <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] items-center gap-8 lg:gap-10 lg:min-h-[420px]">
            <div className="py-2">
              <h1
                className="kef-heading text-[clamp(36px,4.8vw,74px)] font-extrabold text-[var(--kef-ink)]"
                data-testid="text-hero-headline"
              >
                Where Kerala’s entrepreneurs rise{" "}
                <span className="text-[var(--kef-red)]">together.</span>
              </h1>
              <p
                className="mt-5 mb-7 text-[clamp(17px,1.5vw,22px)] text-[var(--kef-muted)] leading-relaxed max-w-[600px]"
                data-testid="text-hero-subheadline"
              >
                A collaborative platform to connect, support, and elevate Kerala’s entrepreneurial ecosystem.
              </p>
              <div className="flex flex-wrap gap-3.5">
                <MagneticButton>
                  <Link
                    href="/programs"
                    className="kef-btn kef-btn-yellow"
                    data-testid="button-upcoming-programs"
                  >
                    Explore programs
                  </Link>
                </MagneticButton>
                <MagneticButton>
                  <Link
                    href="/membership"
                    className="kef-btn kef-btn-outline"
                    data-testid="button-apply-membership-hero"
                  >
                    Membership
                  </Link>
                </MagneticButton>
              </div>
            </div>

            <div>
              <CrystalSpheres3D />
            </div>
          </div>

          {/* 4-COLUMN IMPACT STATS BAR */}
          <div className="mt-6 md:mt-8 bg-[var(--kef-paper)] border border-[var(--kef-line)] rounded-2xl grid grid-cols-2 lg:grid-cols-4 py-5 px-2 lg:divide-x divide-[var(--kef-line)]">
            {impactMetrics.map((metric, index) => (
              <div
                key={metric.label}
                className="flex items-center justify-start lg:justify-center gap-3.5 px-4 py-2.5"
                data-testid={`stat-card-${index}`}
              >
                <metric.icon
                  className="w-7 h-7 sm:w-8 sm:h-8 shrink-0"
                  style={{ color: metric.color }}
                  strokeWidth={1.9}
                  aria-hidden="true"
                />
                <div>
                  <strong className="block text-[clamp(22px,2.4vw,34px)] font-extrabold tracking-tight leading-tight text-[var(--kef-ink)]">
                    <CountUp
                      end={metric.end}
                      prefix={metric.prefix}
                      suffix={metric.suffix}
                    />
                  </strong>
                  <p className="text-sm font-semibold text-[var(--kef-muted)]">
                    {metric.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BUILT FOR ENTREPRENEURS */}
      <section className="py-12 md:py-14 bg-[var(--kef-paper)]">
        <div className="kef-wrap">
          <div className="mb-7">
            <h2 className="kef-heading text-[clamp(28px,3vw,44px)] font-extrabold text-[var(--kef-ink)]">
              Built for entrepreneurs
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((item, index) => (
              <RevealCard key={item.title} delay={index * 0.04}>
                <article
                  className="kef-card kef-card-interactive h-full p-6 border-t-[4px]"
                  style={{ borderTopColor: item.accent }}
                >
                  <div className="flex items-start gap-4">
                    <span
                      className="w-12 h-12 rounded-full border border-[var(--kef-line)] bg-[var(--kef-soft)] inline-grid place-items-center shrink-0"
                      aria-hidden="true"
                    >
                      <item.icon
                        className="w-6 h-6"
                        style={{ color: item.accent }}
                        strokeWidth={1.85}
                      />
                    </span>
                    <div>
                      <h3
                        className="text-xl font-bold text-[var(--kef-ink)] tracking-tight"
                        data-testid={`text-whatwedo-${index}`}
                      >
                        {item.title}
                      </h3>
                      <p className="text-xs font-semibold text-[var(--kef-muted)] mt-0.5">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                  <p className="mt-3.5 text-[15px] text-[var(--kef-muted)] leading-relaxed">
                    {item.description}
                  </p>
                </article>
              </RevealCard>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PROGRAMS (LIVE DATA FROM /api/programs) */}
      <section className="py-10 md:py-12 bg-[var(--kef-paper)]">
        <div className="kef-wrap">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
            <h2 className="kef-heading text-[clamp(28px,3vw,44px)] font-extrabold text-[var(--kef-ink)]">
              Featured programs
            </h2>
            <Link
              href="/programs"
              className="kef-btn kef-btn-outline self-start sm:self-auto text-sm"
              data-testid="button-view-all-programs"
            >
              View all programs
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {featuredPrograms.map((program, index) => {
              const statusInfo =
                statusLabelMap[program.programStatus] || statusLabelMap.upcoming;
              const isFallback = !programsList || programsList.length === 0;
              const detailHref = isFallback
                ? "/programs"
                : `/programs/${program.id}`;

              return (
                <RevealCard key={program.id} delay={index * 0.05}>
                  <article className="kef-card kef-card-interactive h-full flex flex-col overflow-hidden">
                    <div className="aspect-[2/1] w-full overflow-hidden bg-[var(--kef-soft)] border-b border-[var(--kef-line)]">
                      {program.bannerImage ? (
                        <img
                          src={program.bannerImage}
                          alt={program.title}
                          className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.04]"
                        />
                      ) : (
                        <ProgramCardArtwork index={index} />
                      )}
                    </div>

                    <div className="p-5 flex-1 flex flex-col">
                      <h3
                        className="text-xl font-bold text-[var(--kef-ink)] tracking-tight"
                        data-testid={`text-program-title-${index}`}
                      >
                        {program.title}
                      </h3>
                      <span
                        className={`mt-2 inline-flex items-center gap-1.5 w-max text-xs font-bold px-2.5 py-1 rounded-full ${statusInfo.bg}`}
                      >
                        <span
                          className={`w-2 h-2 rounded-full ${statusInfo.dot}`}
                          aria-hidden="true"
                        />
                        {statusInfo.label}
                      </span>
                      <p
                        className="mt-3 text-[15px] text-[var(--kef-muted)] leading-relaxed line-clamp-3"
                        data-testid={`text-program-desc-${index}`}
                      >
                        {program.description}
                      </p>
                      <Link
                        href={detailHref}
                        className="mt-auto pt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[var(--kef-ink)] hover:underline"
                      >
                        View details
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                </RevealCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* BECOME A KEF MEMBER CTA (CLOSED NOTICE) */}
      <section className="py-8 md:py-12">
        <div className="kef-wrap">
          <div className="bg-[var(--kef-yellow)] text-[#131416] rounded-2xl p-7 md:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h2 className="kef-heading text-[clamp(26px,2.8vw,38px)] font-extrabold text-[#131416]">
                KEF Membership
              </h2>
              <p className="mt-2 text-base text-[#252525] font-medium">
                Note: Membership applications are currently closed. Explore our programs or contact us for updates.
              </p>
            </div>
            <MagneticButton>
              <Link
                href="/membership"
                className="kef-btn bg-[#131416] text-white hover:opacity-90"
                data-testid="button-cta-register"
              >
                Membership status
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </MagneticButton>
          </div>
        </div>
      </section>
    </>
  );
}
