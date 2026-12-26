import { useParams, Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowLeft,
  Calendar,
  MapPin,
  ArrowRight,
  Loader2,
  Tag,
  Percent,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ProgramCardArtwork } from "@/components/kef-artwork";
import type { Program } from "@shared/schema";

const statusMap: Record<string, { label: string; dot: string; bg: string }> = {
  live: {
    label: "Live",
    dot: "bg-[var(--kef-cyan-deep)]",
    bg: "bg-[var(--kef-cyan)]/25 text-[var(--kef-ink)]",
  },
  upcoming: {
    label: "Upcoming",
    dot: "bg-[var(--kef-yellow-deep)]",
    bg: "bg-[var(--kef-yellow)]/35 text-[var(--kef-ink)]",
  },
  past: {
    label: "Completed",
    dot: "bg-[var(--kef-muted)]",
    bg: "bg-[var(--kef-soft)] text-[var(--kef-muted)]",
  },
};

export default function ProgramDetail() {
  const params = useParams();
  const programId = params.id;

  const { data: program, isLoading, error } = useQuery<Program>({
    queryKey: ["/api/programs", programId],
    enabled: !!programId,
  });

  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-[var(--kef-red)]" />
      </div>
    );
  }

  if (error || !program) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 px-4">
        <h1 className="kef-heading text-2xl font-extrabold text-[var(--kef-ink)]">
          Program not found
        </h1>
        <Link href="/programs" className="kef-btn kef-btn-yellow">
          <ArrowLeft className="w-4 h-4" />
          Back to programs
        </Link>
      </div>
    );
  }

  const statusInfo = statusMap[program.programStatus] || statusMap.upcoming;

  return (
    <div className="bg-[var(--kef-paper)]">
      {/* Editorial Header */}
      <section className="bg-[var(--kef-soft)] py-9 md:py-12 border-b border-[var(--kef-line)]">
        <div className="kef-wrap">
          <Link
            href="/programs"
            data-testid="button-back"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--kef-ink)] hover:underline mb-5"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to programs
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-8 items-center">
            <div>
              <span
                className={`inline-flex items-center gap-1.5 w-max text-xs font-bold px-3 py-1 rounded-full mb-4 ${statusInfo.bg}`}
              >
                <span className={`w-2 h-2 rounded-full ${statusInfo.dot}`} aria-hidden="true" />
                {statusInfo.label}
              </span>

              <h1
                className="kef-heading text-[clamp(32px,4vw,52px)] font-extrabold text-[var(--kef-ink)]"
                data-testid="text-program-title"
              >
                {program.title}
              </h1>

              {(program.programStatus === "live" ||
                program.programStatus === "upcoming") && (
                <div className="mt-6 flex flex-wrap gap-3">
                  {program.registerUrl ? (
                    <a
                      href={program.registerUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="kef-btn kef-btn-yellow"
                      data-testid="button-register-program"
                    >
                      Register for program
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  ) : (
                    <Link
                      href={`/programs/${program.id}/register`}
                      className="kef-btn kef-btn-yellow"
                      data-testid="button-register-program"
                    >
                      Register for program
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  )}
                  <Link href="/contact" className="kef-btn kef-btn-outline">
                    Ask a question
                  </Link>
                </div>
              )}
            </div>

            <div className="rounded-2xl overflow-hidden border border-[var(--kef-line)] bg-[var(--kef-paper)] aspect-[16/9]">
              {program.bannerImage ? (
                <img
                  src={program.bannerImage}
                  alt={`${program.title} banner`}
                  className="w-full h-full object-cover"
                  data-testid="img-program-banner"
                />
              ) : (
                <ProgramCardArtwork index={0} />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-10 md:py-14">
        <div className="kef-wrap grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h2 className="kef-heading text-2xl font-extrabold text-[var(--kef-ink)] mb-4">
                About this program
              </h2>
              <p
                className="text-[var(--kef-muted)] text-base md:text-lg leading-relaxed whitespace-pre-line"
                data-testid="text-program-description"
              >
                {program.description}
              </p>
            </div>

            {program.features && program.features.length > 0 && (
              <div>
                <h3 className="text-xl font-bold text-[var(--kef-ink)] mb-4">
                  What&apos;s included
                </h3>
                <div className="flex flex-wrap gap-2">
                  {program.features.map((feature, i) => (
                    <Badge
                      key={i}
                      variant="secondary"
                      className="text-sm py-1.5 px-3 bg-[var(--kef-soft)] text-[var(--kef-ink)] border border-[var(--kef-line)]"
                    >
                      {feature}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </div>

          <aside className="space-y-5">
            <div className="kef-card p-6 border-t-[4px] border-t-[var(--kef-yellow-deep)] space-y-4">
              <h3 className="text-lg font-bold text-[var(--kef-ink)]">
                Program details
              </h3>

              {program.eventDate && (
                <div className="flex items-start gap-3">
                  <Calendar className="w-5 h-5 text-[var(--kef-red)] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold text-[var(--kef-muted)] uppercase">
                      Date
                    </p>
                    <p className="text-sm font-bold text-[var(--kef-ink)]" data-testid="text-program-date">
                      {program.eventDate}
                    </p>
                  </div>
                </div>
              )}

              {program.venue && (
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[var(--kef-cyan-deep)] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold text-[var(--kef-muted)] uppercase">
                      Venue
                    </p>
                    <p className="text-sm font-bold text-[var(--kef-ink)]" data-testid="text-program-venue">
                      {program.venue}
                    </p>
                  </div>
                </div>
              )}

              {program.feeAmount && (
                <div className="flex items-start gap-3">
                  <Tag className="w-5 h-5 text-[var(--kef-yellow-deep)] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold text-[var(--kef-muted)] uppercase">
                      {program.feeLabel || "Fee"}
                    </p>
                    <p className="text-sm font-bold text-[var(--kef-ink)]" data-testid="text-program-fee">
                      Rs {program.feeAmount}/-
                    </p>
                  </div>
                </div>
              )}

              {program.earlyBirdOffer && (
                <div className="pt-1">
                  <Badge
                    className="bg-[var(--kef-cyan)]/20 text-[var(--kef-ink)] border border-[var(--kef-cyan-deep)]/30 text-xs py-1 px-2.5"
                    data-testid="badge-early-bird"
                  >
                    <Percent className="w-3.5 h-3.5 mr-1" />
                    {program.earlyBirdOffer}
                  </Badge>
                </div>
              )}

              {(program.programStatus === "live" ||
                program.programStatus === "upcoming") && (
                <div className="pt-4 border-t border-[var(--kef-line)]">
                  {program.registerUrl ? (
                    <a
                      href={program.registerUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="kef-btn kef-btn-yellow w-full"
                    >
                      Register now
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  ) : (
                    <Link
                      href={`/programs/${program.id}/register`}
                      className="kef-btn kef-btn-yellow w-full"
                    >
                      Register now
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  )}
                </div>
              )}

              {program.programStatus === "past" && (
                <div className="pt-4 border-t border-[var(--kef-line)] text-center text-sm text-[var(--kef-muted)]">
                  This program has concluded.
                </div>
              )}
            </div>

            <div className="kef-card p-6">
              <h3 className="text-lg font-bold text-[var(--kef-ink)] mb-2">
                Need more info?
              </h3>
              <p className="text-sm text-[var(--kef-muted)] mb-4">
                Have questions about this program? Contact us for more details.
              </p>
              <Link href="/contact" className="block">
                <Button
                  variant="outline"
                  className="w-full"
                  data-testid="button-contact-program"
                >
                  Contact Us
                </Button>
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
