import { Link } from "wouter";
import { ArrowLeft, Lock, Mail, ArrowRight } from "lucide-react";

export function ApplyForMembership() {
  return (
    <div className="bg-[var(--kef-paper)] pb-14">
      <section className="bg-[var(--kef-soft)] py-9 border-b border-[var(--kef-line)]">
        <div className="kef-wrap max-w-3xl">
          <Link
            href="/membership"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--kef-ink)] hover:underline mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to membership
          </Link>
          <h1 className="kef-heading text-[clamp(30px,3.6vw,48px)] font-extrabold text-[var(--kef-ink)]">
            Membership applications
          </h1>
          <p className="mt-2.5 text-base text-[var(--kef-muted)]">
            Kerala Economic Forum membership enrollment status.
          </p>
        </div>
      </section>

      <div className="kef-wrap max-w-3xl mt-8">
        <div
          className="kef-card p-7 sm:p-10 border-t-[4px] border-t-[var(--kef-red)] text-center"
          role="status"
          data-testid="membership-closed-notice"
        >
          <span
            className="w-14 h-14 mx-auto rounded-full bg-[var(--kef-red)]/15 border border-[var(--kef-red)]/30 inline-grid place-items-center mb-5"
            aria-hidden="true"
          >
            <Lock className="w-6 h-6 text-[var(--kef-red)]" />
          </span>

          <span className="inline-block text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[var(--kef-red)]/15 text-[var(--kef-red-deep)] mb-3">
            Closed
          </span>

          <h2 className="kef-heading text-2xl sm:text-3xl font-extrabold text-[var(--kef-ink)]">
            Membership is currently closed.
          </h2>

          <p className="mt-3 text-base text-[var(--kef-muted)] max-w-xl mx-auto leading-relaxed">
            New membership applications are not being accepted at this time. Please check back later for upcoming membership openings, or get in touch with our team for inquiries.
          </p>

          <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Link href="/contact" className="kef-btn kef-btn-yellow" data-testid="button-contact-membership-closed">
              <Mail className="w-4 h-4" />
              Contact us
            </Link>
            <Link href="/programs" className="kef-btn kef-btn-outline">
              Explore programs
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
