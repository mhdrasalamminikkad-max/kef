import { Link } from "wouter";
import {
  Rocket,
  GraduationCap,
  Briefcase,
  BarChart3,
  Landmark,
  CheckCircle2,
  ArrowRight,
  Users,
  Lightbulb,
  TrendingUp,
} from "lucide-react";
import { MembershipHeroArt } from "@/components/kef-artwork";
import { MagneticButton, RevealCard } from "@/components/animations";

const membershipCategories = [
  {
    icon: Rocket,
    title: "Entrepreneur",
    applyType: "individual",
    fee: "₹1,500",
    description:
      "For founders and early-stage builders growing innovative ventures from Kerala.",
    accent: "var(--kef-red)",
  },
  {
    icon: GraduationCap,
    title: "Student",
    applyType: "student",
    fee: "₹750",
    description:
      "For students and early talent passionate about entrepreneurship and innovation.",
    accent: "var(--kef-yellow-deep)",
  },
  {
    icon: Briefcase,
    title: "Business",
    applyType: "corporate",
    fee: "₹5,000",
    description:
      "For established businesses and industry leaders who want to engage, collaborate and give back to the ecosystem.",
    accent: "var(--kef-cyan-deep)",
  },
  {
    icon: BarChart3,
    title: "Investor",
    applyType: "individual",
    fee: "₹1,500",
    description:
      "For investors and capital partners looking to connect with high-potential ventures in Kerala.",
    accent: "var(--kef-red)",
  },
  {
    icon: Landmark,
    title: "Institutional",
    applyType: "institutional",
    fee: "₹3,750",
    description:
      "For academic, government and ecosystem institutions that support entrepreneurship and innovation in the state.",
    accent: "var(--kef-cyan-deep)",
  },
];

const membershipPillars = [
  {
    icon: Users,
    title: "Connect",
    description: "Access to all events, networking circles, and peer communities across Kerala.",
    accent: "var(--kef-red)",
  },
  {
    icon: Lightbulb,
    title: "Learn",
    description: "Mentorship, business advisory, startup resources, and campus opportunities.",
    accent: "var(--kef-yellow-deep)",
  },
  {
    icon: TrendingUp,
    title: "Grow",
    description: "Funding support, recognition badges, and pathways to scale across markets.",
    accent: "var(--kef-cyan-deep)",
  },
];

const membershipBenefits = [
  "Access to all events",
  "Mentorship & advisory",
  "Funding support",
  "Networking circles",
  "Startup resources",
  "Campus opportunities",
  "Recognition badges",
];

export default function Membership() {
  return (
    <>
      {/* EDITORIAL HERO */}
      <section className="bg-[var(--kef-soft)] py-9 md:py-12 border-b border-[var(--kef-line)]">
        <div className="kef-wrap grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] items-center gap-8">
          <div>
            <h1
              className="kef-heading text-[clamp(34px,4vw,56px)] font-extrabold text-[var(--kef-ink)]"
              data-testid="text-membership-title"
            >
              Find your place in Kerala’s entrepreneurial community.
            </h1>
            <p
              className="mt-4 mb-6 text-base md:text-lg text-[var(--kef-muted)] leading-relaxed max-w-xl"
              data-testid="text-membership-subtitle"
            >
              Join a diverse network of founders, investors, business leaders and ecosystem enablers building a more entrepreneurial Kerala.
            </p>
            <MagneticButton>
              <Link
                href="/apply-for-membership"
                className="kef-btn kef-btn-yellow"
                data-testid="button-apply-membership"
              >
                Apply for membership
              </Link>
            </MagneticButton>
          </div>
          <MembershipHeroArt />
        </div>
      </section>

      {/* CHOOSE YOUR MEMBERSHIP (3 + 2 GRID) */}
      <section className="py-10 md:py-12 bg-[var(--kef-paper)]">
        <div className="kef-wrap">
          <div className="mb-7">
            <h2 className="kef-heading text-[clamp(28px,3vw,42px)] font-extrabold text-[var(--kef-ink)]">
              Choose your membership
            </h2>
            <p className="mt-2 text-base text-[var(--kef-muted)]">
              Become part of KEF and access a network, opportunities and programs tailored to your journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {membershipCategories.slice(0, 3).map((item, index) => (
              <RevealCard key={item.title} delay={index * 0.05}>
                <article
                  className="kef-card kef-card-interactive h-full p-6 border-t-[4px] flex flex-col"
                  style={{ borderTopColor: item.accent }}
                >
                  <div className="flex items-start gap-4">
                    <span
                      className="pr-4 border-r border-[var(--kef-line)] text-[var(--kef-ink)] shrink-0 py-1"
                      aria-hidden="true"
                    >
                      <item.icon className="w-8 h-8" strokeWidth={1.6} />
                    </span>
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3
                          className="text-xl font-bold text-[var(--kef-ink)]"
                          data-testid={`text-type-title-${index}`}
                        >
                          {item.title}
                        </h3>
                        <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[var(--kef-soft)] text-[var(--kef-ink)] border border-[var(--kef-line)]">
                          {item.fee}
                        </span>
                      </div>
                      <p
                        className="mt-2 text-sm text-[var(--kef-muted)] leading-relaxed"
                        data-testid={`text-type-desc-${index}`}
                      >
                        {item.description}
                      </p>
                    </div>
                  </div>
                  <Link
                    href={`/apply-for-membership?type=${item.applyType}`}
                    className="mt-auto pt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[var(--kef-ink)] hover:underline"
                  >
                    Explore membership
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </article>
              </RevealCard>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-5">
            {membershipCategories.slice(3).map((item, idx) => {
              const index = idx + 3;
              return (
                <RevealCard key={item.title} delay={index * 0.05}>
                  <article
                    className="kef-card kef-card-interactive h-full p-6 border-t-[4px] flex flex-col"
                    style={{ borderTopColor: item.accent }}
                  >
                    <div className="flex items-start gap-4">
                      <span
                        className="pr-4 border-r border-[var(--kef-line)] text-[var(--kef-ink)] shrink-0 py-1"
                        aria-hidden="true"
                      >
                        <item.icon className="w-8 h-8" strokeWidth={1.6} />
                      </span>
                      <div className="flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <h3
                            className="text-xl font-bold text-[var(--kef-ink)]"
                            data-testid={`text-type-title-${index}`}
                          >
                            {item.title}
                          </h3>
                          <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[var(--kef-soft)] text-[var(--kef-ink)] border border-[var(--kef-line)]">
                            {item.fee}
                          </span>
                        </div>
                        <p
                          className="mt-2 text-sm text-[var(--kef-muted)] leading-relaxed"
                          data-testid={`text-type-desc-${index}`}
                        >
                          {item.description}
                        </p>
                      </div>
                    </div>
                    <Link
                      href={`/apply-for-membership?type=${item.applyType}`}
                      className="mt-auto pt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[var(--kef-ink)] hover:underline"
                    >
                      Explore membership
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </article>
                </RevealCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* MEMBERSHIP BENEFITS */}
      <section className="py-10 md:py-12 bg-[var(--kef-soft)] border-t border-[var(--kef-line)]">
        <div className="kef-wrap">
          <h2 className="kef-heading text-[clamp(28px,3vw,42px)] font-extrabold text-[var(--kef-ink)] mb-6">
            Membership benefits
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-7">
            {membershipPillars.map((pillar, i) => (
              <RevealCard key={pillar.title} delay={i * 0.05}>
                <article
                  className="kef-card p-6 h-full border-t-[4px]"
                  style={{ borderTopColor: pillar.accent }}
                >
                  <pillar.icon
                    className="w-7 h-7 mb-3"
                    style={{ color: pillar.accent }}
                    aria-hidden="true"
                  />
                  <h3 className="text-xl font-bold text-[var(--kef-ink)]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm text-[var(--kef-muted)] leading-relaxed">
                    {pillar.description}
                  </p>
                </article>
              </RevealCard>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {membershipBenefits.map((benefit, index) => (
              <div
                key={benefit}
                className="kef-card px-4 py-3.5 flex items-center gap-3"
              >
                <CheckCircle2
                  className="w-4 h-4 text-[var(--kef-cyan-deep)] shrink-0"
                  aria-hidden="true"
                />
                <span
                  className="text-sm font-semibold text-[var(--kef-ink)]"
                  data-testid={`text-benefit-${index}`}
                >
                  {benefit}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="py-10">
        <div className="kef-wrap">
          <div className="bg-[var(--kef-yellow)] text-[#131416] rounded-2xl p-7 md:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h2 className="kef-heading text-[clamp(26px,2.8vw,38px)] font-extrabold text-[#131416]">
                Ready to become a KEF member?
              </h2>
              <p className="mt-2 text-base text-[#252525]">
                Complete your membership application in a few minutes.
              </p>
            </div>
            <Link
              href="/apply-for-membership"
              className="kef-btn bg-[#131416] text-white hover:opacity-90"
            >
              Apply now
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
