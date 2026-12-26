import { useMemo, useState } from "react";
import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, CheckCircle2, Loader2, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ProgramsHeroArt, ProgramCardArtwork } from "@/components/kef-artwork";
import { RevealCard } from "@/components/animations";
import type { Program } from "@shared/schema";

const workshopTopics = [
  "Business Model Canvas",
  "Branding for Success",
  "Marketing on Zero Budget",
  "Pitching Skills",
  "Startup Mindset",
  "Leadership for Young Entrepreneurs",
];

type FilterTab = "all" | "live" | "upcoming" | "past";

const filterTabs: Array<{ id: FilterTab; label: string }> = [
  { id: "all", label: "All programs" },
  { id: "live", label: "Live" },
  { id: "upcoming", label: "Upcoming" },
  { id: "past", label: "Completed" },
];

const statusConfig: Record<
  string,
  { label: string; dotClass: string; badgeClass: string }
> = {
  live: {
    label: "Live",
    dotClass: "bg-[var(--kef-cyan-deep)]",
    badgeClass: "bg-[var(--kef-cyan)]/25 text-[var(--kef-ink)]",
  },
  upcoming: {
    label: "Upcoming",
    dotClass: "bg-[var(--kef-yellow-deep)]",
    badgeClass: "bg-[var(--kef-yellow)]/35 text-[var(--kef-ink)]",
  },
  past: {
    label: "Completed",
    dotClass: "bg-[var(--kef-muted)]",
    badgeClass: "bg-[var(--kef-soft)] text-[var(--kef-muted)]",
  },
};

export default function Programs() {
  const [selectedFilter, setSelectedFilter] = useState<FilterTab>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const { data: programsList, isLoading } = useQuery<Program[]>({
    queryKey: ["/api/programs"],
  });

  const filteredPrograms = useMemo(() => {
    const list = programsList || [];
    const q = searchQuery.trim().toLowerCase();
    return list.filter((p) => {
      const matchesStatus =
        selectedFilter === "all" || p.programStatus === selectedFilter;
      const matchesSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      return matchesStatus && matchesSearch;
    });
  }, [programsList, selectedFilter, searchQuery]);

  return (
    <>
      {/* COMPACT HERO */}
      <section className="bg-[var(--kef-soft)] py-9 md:py-12 border-b border-[var(--kef-line)]">
        <div className="kef-wrap grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] items-center gap-8">
          <div>
            <h1
              className="kef-heading text-[clamp(36px,4.2vw,60px)] font-extrabold text-[var(--kef-ink)]"
              data-testid="text-programs-title"
            >
              Programs that move ideas{" "}
              <span className="text-[var(--kef-red)]">forward.</span>
            </h1>
            <p
              className="mt-4 text-base md:text-xl text-[var(--kef-muted)] leading-relaxed max-w-xl"
              data-testid="text-programs-intro"
            >
              Discover opportunities to learn, connect and grow with Kerala’s entrepreneurial ecosystem.
            </p>
          </div>
          <ProgramsHeroArt />
        </div>
      </section>

      {/* EXPLORE PROGRAMS: SEARCH + FILTER TABS + CARDS */}
      <section className="py-10 md:py-12 bg-[var(--kef-paper)]">
        <div className="kef-wrap">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <h2 className="kef-heading text-[clamp(28px,3vw,44px)] font-extrabold text-[var(--kef-ink)]">
              Explore programs
            </h2>

            <div className="relative w-full md:w-[340px]">
              <Search
                className="w-4 h-4 text-[var(--kef-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search programs"
                aria-label="Search programs"
                data-testid="input-search-programs"
                className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-[var(--kef-line)] bg-[var(--kef-paper)] text-[var(--kef-ink)] text-sm focus:border-[var(--kef-cyan-deep)] focus:outline-none"
              />
            </div>
          </div>

          <div
            className="flex flex-wrap items-center gap-2.5 mb-7"
            role="tablist"
            aria-label="Filter programs by status"
          >
            {filterTabs.map((tab) => {
              const active = selectedFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedFilter(tab.id)}
                  data-testid={`filter-programs-${tab.id}`}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold border transition-colors ${
                    active
                      ? "bg-[var(--kef-ink)] text-[var(--kef-paper)] border-[var(--kef-ink)]"
                      : "bg-[var(--kef-paper)] text-[var(--kef-ink)] border-[var(--kef-line)] hover:bg-[var(--kef-soft)]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {isLoading ? (
            <div className="flex justify-center py-16">
              <Loader2 className="w-8 h-8 animate-spin text-[var(--kef-red)]" />
            </div>
          ) : filteredPrograms.length === 0 ? (
            <div className="kef-card p-10 text-center text-[var(--kef-muted)]">
              No programs match your current filter.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredPrograms.map((program, index) => {
                const status =
                  statusConfig[program.programStatus] || statusConfig.upcoming;
                return (
                  <RevealCard key={program.id} delay={index * 0.04}>
                    <article
                      className="kef-card kef-card-interactive h-full flex flex-col overflow-hidden"
                      data-testid={`card-program-${program.id}`}
                    >
                      <Link href={`/programs/${program.id}`} className="block">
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
                      </Link>

                      <div className="p-5 flex-1 flex flex-col">
                        <h3 className="text-xl font-bold text-[var(--kef-ink)] tracking-tight">
                          {program.title}
                        </h3>
                        <span
                          className={`mt-2 inline-flex items-center gap-1.5 w-max text-xs font-bold px-2.5 py-1 rounded-full ${status.badgeClass}`}
                        >
                          <span
                            className={`w-2 h-2 rounded-full ${status.dotClass}`}
                            aria-hidden="true"
                          />
                          {status.label}
                        </span>
                        <p className="mt-3 text-[15px] text-[var(--kef-muted)] leading-relaxed line-clamp-3">
                          {program.description}
                        </p>

                        <div className="mt-auto pt-5 flex items-center justify-between gap-3">
                          <Link
                            href={`/programs/${program.id}`}
                            className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--kef-ink)] hover:underline"
                          >
                            View details
                            <ArrowRight className="w-4 h-4" aria-hidden="true" />
                          </Link>

                          {program.programStatus === "live" && (
                            <Link
                              href={
                                program.registerUrl ||
                                `/programs/${program.id}/register`
                              }
                              className="text-xs font-bold px-3 py-1.5 rounded-md bg-[var(--kef-yellow)] text-[#131416] hover:brightness-95"
                            >
                              Register
                            </Link>
                          )}
                        </div>
                      </div>
                    </article>
                  </RevealCard>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* CAMPUS ENTREPRENEURSHIP INITIATIVES (PRESERVED CONTENT) */}
      <section className="py-10 md:py-14 bg-[var(--kef-soft)] border-t border-[var(--kef-line)]">
        <div className="kef-wrap">
          <div className="max-w-3xl mb-8">
            <h2 className="kef-heading text-[clamp(26px,2.8vw,40px)] font-extrabold text-[var(--kef-ink)]">
              Campus Entrepreneurship Initiatives
            </h2>
            <p className="mt-2.5 text-base text-[var(--kef-muted)] leading-relaxed">
              We believe the next generation of Kerala&apos;s entrepreneurs is sitting in classrooms today. KEF supports colleges and institutions to build entrepreneurship culture inside campuses.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <RevealCard>
              <div className="kef-card p-6 h-full border-t-[4px] border-t-[var(--kef-red)]">
                <h3
                  className="text-xl font-bold text-[var(--kef-ink)] mb-4"
                  data-testid="text-fest-title"
                >
                  Management Fest Support
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {[
                    "Judging",
                    "Event and games rounds planning",
                    "Sponsorship",
                    "Expert lectures",
                    "Workshop modules",
                    "How colleges can invite KEF",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2">
                      <CheckCircle2
                        className="w-4 h-4 text-[var(--kef-cyan-deep)] shrink-0"
                        aria-hidden="true"
                      />
                      <span className="text-sm text-[var(--kef-muted)]">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </RevealCard>

            <RevealCard delay={0.05}>
              <div className="kef-card p-6 h-full border-t-[4px] border-t-[var(--kef-yellow-deep)]">
                <h3
                  className="text-xl font-bold text-[var(--kef-ink)] mb-4"
                  data-testid="text-workshops-title"
                >
                  Entrepreneurship Workshops
                </h3>
                <div className="flex flex-wrap gap-2">
                  {workshopTopics.map((topic, i) => (
                    <Badge
                      key={topic}
                      variant="secondary"
                      className="bg-[var(--kef-soft)] text-[var(--kef-ink)] border border-[var(--kef-line)] font-semibold"
                      data-testid={`badge-workshop-${i}`}
                    >
                      {topic}
                    </Badge>
                  ))}
                </div>
              </div>
            </RevealCard>

            <RevealCard delay={0.1}>
              <div className="kef-card p-6 h-full border-t-[4px] border-t-[var(--kef-cyan-deep)]">
                <h3
                  className="text-xl font-bold text-[var(--kef-ink)] mb-3"
                  data-testid="text-challenges-title"
                >
                  Campus Startup Challenges
                </h3>
                <p
                  className="text-sm text-[var(--kef-muted)] leading-relaxed"
                  data-testid="text-challenges-desc"
                >
                  Competitions designed to identify, nurture, and support student entrepreneurs with real business potential.
                </p>
              </div>
            </RevealCard>

            <RevealCard delay={0.15}>
              <div className="kef-card p-6 h-full border-t-[4px] border-t-[var(--kef-red)]">
                <h3
                  className="text-xl font-bold text-[var(--kef-ink)] mb-3"
                  data-testid="text-incubation-title"
                >
                  Campus Incubation Support
                </h3>
                <p className="text-sm text-[var(--kef-muted)] mb-3">KEF helps build:</p>
                <div className="grid grid-cols-2 gap-2.5">
                  {[
                    "Startup labs",
                    "Innovation cells",
                    "Mini incubators",
                    "Entrepreneurship clubs",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2">
                      <CheckCircle2
                        className="w-4 h-4 text-[var(--kef-red)] shrink-0"
                        aria-hidden="true"
                      />
                      <span className="text-sm text-[var(--kef-muted)]">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </RevealCard>
          </div>
        </div>
      </section>
    </>
  );
}
