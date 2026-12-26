import { Link } from "wouter";
import { ArrowRight, CheckCircle2, Users } from "lucide-react";
import { AboutKeralaArt } from "@/components/kef-artwork";
import { MagneticButton, RevealCard } from "@/components/animations";

const coreObjectives = [
  {
    number: "1",
    title: "Create a Statewide Entrepreneur Network",
    points: [
      "Bring together entrepreneurs, founders, business owners, and investors into one community",
      "Facilitate collaborations, partnerships, and mutual business support",
      "Build Kerala's largest business networking circle",
    ],
  },
  {
    number: "2",
    title: "Empower Startups at Every Stage",
    points: [
      "Idea validation",
      "Prototype building",
      "Market entry",
      "Scaling",
      "Investor readiness",
    ],
  },
  {
    number: "3",
    title: "Strengthen Student Entrepreneurship",
    points: [
      "College workshops",
      "Entrepreneurship clubs",
      "Innovation challenges",
      "Boot camps",
      "Real business exposure",
    ],
  },
  {
    number: "4",
    title: "Conduct High-Impact Events & Conclaves",
    points: [
      "State-level business conclaves",
      "District-level networking meets",
      "Sector-based roundtables",
      "Startup festivals",
      "Leadership summits",
    ],
  },
  {
    number: "5",
    title: "Offer Expert Business Advisory",
    points: [
      "Business planning",
      "Financial modelling",
      "Branding strategies",
      "Market research",
      "Legal structuring and compliance",
    ],
  },
  {
    number: "6",
    title: "Bridge Entrepreneurs and Investors",
    points: [
      "Angel investment opportunities",
      "Pitch days",
      "Connect with VCs and investor circles",
      "Investment-readiness mentoring",
    ],
  },
  {
    number: "7",
    title: "Industry–Academia Integration",
    points: [
      "Partner with schools, colleges, and universities",
      "Help institutions run entrepreneurship programs",
      "Train commerce/management faculty to enhance startup coaching",
      "Support management fests with judges, speakers, and workshops",
    ],
  },
  {
    number: "8",
    title: "Promote Kerala's Local Entrepreneurs",
    points: [
      "Support village-based and district-based talents",
      "Marketing and branding assistance",
      "Digital transformation programs",
    ],
  },
  {
    number: "9",
    title: "Build a Culture of Mutual Growth",
    points: [
      "Member-to-member discounts",
      "Joint ventures",
      "Knowledge sharing",
      "Talent exchange",
    ],
  },
  {
    number: "10",
    title: "Support Management Fests & Business Competitions",
    points: [
      "Provide expert judges and sponsor event categories",
      "Prepare rounds, masterclasses, and keynote sessions",
      "Bring industry leaders as speakers",
    ],
  },
  {
    number: "11",
    title: "Campus-to-Market Pathways",
    points: [
      "Validate ideas, find early customers, build prototypes",
      "Prepare pitch decks and connect with real investors",
    ],
  },
  {
    number: "12",
    title: "Internship & Industry Exposure Programs",
    points: [
      "Internships at startups and real-life business assignments",
      "Market research projects with SMEs across Kerala",
    ],
  },
];

const whyKeralaNeeds = [
  "Kerala's youth talent",
  "Lack of unified ecosystem",
  "Difficulty accessing investors",
  "Campus ideas not converting to startups",
  "Need for networks and mentoring",
  "Economic upliftment potential",
];

const leaders = [
  {
    name: "Founder / Board",
    role: "Leadership",
    bio: "Leading Kerala Economic Forum's vision to transform the state's entrepreneurial landscape.",
  },
  {
    name: "Advisors",
    role: "Advisory Board",
    bio: "Industry experts providing strategic guidance and mentorship to the community.",
  },
  {
    name: "Mentors",
    role: "Mentor Network",
    bio: "Experienced entrepreneurs and professionals supporting the next generation.",
  },
];

export default function About() {
  return (
    <>
      {/* EDITORIAL HERO WITH KERALA GRAPHIC */}
      <section className="bg-[var(--kef-soft)] py-9 md:py-12 border-b border-[var(--kef-line)]">
        <div className="kef-wrap grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] items-center gap-8">
          <div>
            <h1
              className="kef-heading text-[clamp(34px,4vw,56px)] font-extrabold text-[var(--kef-ink)]"
              data-testid="text-about-title"
            >
              Building a more{" "}
              <span className="text-[var(--kef-red)]">entrepreneurial</span>{" "}
              Kerala.
            </h1>
            <p className="mt-4 mb-6 text-base md:text-lg text-[var(--kef-muted)] leading-relaxed max-w-xl">
              A statewide, collaborative platform that connects people, ideas, and institutions to strengthen Kerala’s entrepreneurship ecosystem.
            </p>
            <MagneticButton>
              <Link href="/partners" className="kef-btn kef-btn-yellow">
                Partner with us
              </Link>
            </MagneticButton>
          </div>
          <AboutKeralaArt />
        </div>
      </section>

      {/* OUR STORY + VISION & MISSION */}
      <section className="py-10 md:py-12 bg-[var(--kef-paper)]">
        <div className="kef-wrap">
          <div className="grid grid-cols-1 md:grid-cols-[1fr_2.4fr] gap-6 md:gap-10 items-center pb-8 border-b border-[var(--kef-line)]">
            <h2 className="kef-heading text-[clamp(28px,3vw,42px)] font-extrabold text-[var(--kef-ink)]">
              Our story
            </h2>
            <div className="md:pl-8 md:border-l border-[var(--kef-line)] space-y-3">
              <p
                className="text-base md:text-lg text-[var(--kef-ink)] leading-relaxed"
                data-testid="text-about-body-1"
              >
                Kerala Economic Forum (KEF) is a statewide non-profit movement formed with a single mission: to uplift Kerala&apos;s entrepreneurial landscape by building a powerful, interconnected ecosystem where entrepreneurs, students, professionals, institutions, and investors can grow together.
              </p>
              <p
                className="text-base text-[var(--kef-muted)] leading-relaxed"
                data-testid="text-about-body-2"
              >
                We exist to help Kerala move forward—economically, socially, and technologically—through innovation, entrepreneurship, collaboration, and opportunities for all.
              </p>
            </div>
          </div>

          {/* VISION & MISSION CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            <RevealCard>
              <article className="relative overflow-hidden rounded-2xl p-7 md:p-8 bg-[var(--kef-red-deep)] text-white min-h-[220px] flex flex-col justify-center">
                <h2
                  className="kef-heading text-2xl md:text-3xl font-extrabold text-white"
                  data-testid="text-vision-title"
                >
                  Our vision
                </h2>
                <p
                  className="mt-4 text-base text-white/95 leading-relaxed max-w-[78%]"
                  data-testid="text-vision-body"
                >
                  To build Kerala as a globally recognised entrepreneurial state by supporting, nurturing, and scaling new-age startups and business leaders, while creating an interconnected network of founders, institutions, investors, and innovators.
                </p>
                {/* Flat geometric arc accents */}
                <span
                  aria-hidden="true"
                  className="absolute -right-12 -top-16 w-44 h-44 rounded-full border-[28px] border-[var(--kef-cyan)] pointer-events-none"
                />
                <span
                  aria-hidden="true"
                  className="absolute -right-8 -bottom-20 w-44 h-44 rounded-full border-[28px] border-[var(--kef-yellow)] pointer-events-none"
                />
              </article>
            </RevealCard>

            <RevealCard delay={0.05}>
              <article className="relative overflow-hidden rounded-2xl p-7 md:p-8 bg-[var(--kef-paper)] border border-[var(--kef-line)] min-h-[220px] flex flex-col justify-center">
                <h2
                  className="kef-heading text-2xl md:text-3xl font-extrabold text-[var(--kef-ink)]"
                  data-testid="text-mission-title"
                >
                  Our mission
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm md:text-[15px] text-[var(--kef-muted)] max-w-[82%]">
                  <li data-testid="text-mission-1">
                    • Equip individuals and institutions with skills, support, networks, and opportunities to build sustainable businesses.
                  </li>
                  <li data-testid="text-mission-2">
                    • Bridge the gap between students, ideas, businesses, growth, and investors.
                  </li>
                  <li data-testid="text-mission-3">
                    • Become Kerala&apos;s most trusted platform for entrepreneurial guidance, collaborations, and economic upliftment.
                  </li>
                </ul>
                <span
                  aria-hidden="true"
                  className="absolute -right-12 -top-16 w-44 h-44 rounded-full border-[28px] border-[var(--kef-cyan)] opacity-90 pointer-events-none"
                />
                <span
                  aria-hidden="true"
                  className="absolute -right-8 -bottom-20 w-44 h-44 rounded-full border-[28px] border-[var(--kef-yellow)] opacity-90 pointer-events-none"
                />
              </article>
            </RevealCard>
          </div>
        </div>
      </section>

      {/* CORE OBJECTIVES */}
      <section className="py-10 md:py-12 bg-[var(--kef-soft)] border-t border-[var(--kef-line)]">
        <div className="kef-wrap">
          <div className="mb-7">
            <h2 className="kef-heading text-[clamp(26px,2.8vw,40px)] font-extrabold text-[var(--kef-ink)]">
              Core objectives
            </h2>
            <p className="mt-2 text-base text-[var(--kef-muted)]">
              The principles and action pillars that guide our work and shape our impact.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {coreObjectives.map((obj, index) => (
              <RevealCard key={obj.number} delay={(index % 3) * 0.04}>
                <article
                  className="kef-card p-6 h-full border-t-[4px]"
                  style={{
                    borderTopColor:
                      index % 3 === 0
                        ? "var(--kef-red)"
                        : index % 3 === 1
                        ? "var(--kef-yellow-deep)"
                        : "var(--kef-cyan-deep)",
                  }}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span className="w-8 h-8 rounded-lg bg-[var(--kef-soft)] border border-[var(--kef-line)] inline-grid place-items-center text-sm font-extrabold text-[var(--kef-ink)]">
                      {obj.number}
                    </span>
                    <h3
                      className="font-bold text-base text-[var(--kef-ink)]"
                      data-testid={`text-objective-title-${index}`}
                    >
                      {obj.title}
                    </h3>
                  </div>
                  <ul className="space-y-1.5">
                    {obj.points.map((pt, i) => (
                      <li
                        key={i}
                        className="text-sm text-[var(--kef-muted)] flex items-start gap-2"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-[var(--kef-cyan-deep)] mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </RevealCard>
            ))}
          </div>
        </div>
      </section>

      {/* WHY KERALA NEEDS KEF & LEADERS */}
      <section className="py-10 md:py-12 bg-[var(--kef-paper)]">
        <div className="kef-wrap space-y-12">
          <div>
            <h2 className="kef-heading text-[clamp(26px,2.8vw,40px)] font-extrabold text-[var(--kef-ink)] mb-6">
              Why Kerala needs KEF
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {whyKeralaNeeds.map((reason, index) => (
                <div
                  key={reason}
                  className="kef-card p-4 flex items-center gap-3"
                >
                  <CheckCircle2
                    className="w-5 h-5 text-[var(--kef-red)] shrink-0"
                    aria-hidden="true"
                  />
                  <span
                    className="font-semibold text-sm text-[var(--kef-ink)]"
                    data-testid={`text-why-${index}`}
                  >
                    {reason}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="kef-heading text-[clamp(26px,2.8vw,40px)] font-extrabold text-[var(--kef-ink)] mb-6">
              Leaders of KEF
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {leaders.map((leader, index) => (
                <article
                  key={leader.name}
                  className="kef-card p-6 border-t-[4px]"
                  style={{
                    borderTopColor:
                      index === 0
                        ? "var(--kef-red)"
                        : index === 1
                        ? "var(--kef-yellow-deep)"
                        : "var(--kef-cyan-deep)",
                  }}
                >
                  <span
                    className="w-11 h-11 rounded-full bg-[var(--kef-soft)] border border-[var(--kef-line)] inline-grid place-items-center mb-4 text-[var(--kef-ink)]"
                    aria-hidden="true"
                  >
                    <Users className="w-5 h-5" />
                  </span>
                  <h3
                    className="text-lg font-bold text-[var(--kef-ink)]"
                    data-testid={`text-leader-name-${index}`}
                  >
                    {leader.name}
                  </h3>
                  <p className="text-xs font-bold uppercase tracking-wide text-[var(--kef-red)] mt-0.5 mb-2.5">
                    {leader.role}
                  </p>
                  <p
                    className="text-sm text-[var(--kef-muted)] leading-relaxed"
                    data-testid={`text-leader-bio-${index}`}
                  >
                    {leader.bio}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="py-8 md:py-12">
        <div className="kef-wrap">
          <div className="bg-[var(--kef-yellow)] text-[#131416] rounded-2xl p-7 md:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h2 className="kef-heading text-[clamp(26px,2.8vw,38px)] font-extrabold text-[#131416]">
                Join the movement.
              </h2>
              <p className="mt-2 text-base text-[#252525] max-w-xl">
                Be part of Kerala&apos;s entrepreneurial transformation. Connect with founders, mentors, and innovators.
              </p>
            </div>
            <Link
              href="/apply-for-membership"
              className="kef-btn bg-[#131416] text-white hover:opacity-90"
              data-testid="button-cta-join"
            >
              Become a member
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
