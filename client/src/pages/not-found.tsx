import { Link } from "wouter";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[65vh] flex items-center justify-center px-4 py-12 bg-[var(--kef-paper)]">
      <div className="text-center max-w-md">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-[var(--kef-soft)] border border-[var(--kef-line)] mb-6">
          <span className="text-3xl font-extrabold text-[var(--kef-red)]">404</span>
        </div>

        <h1 className="kef-heading text-3xl font-extrabold text-[var(--kef-ink)] mb-3">
          Page not found
        </h1>

        <p className="text-[var(--kef-muted)] mb-7">
          Sorry, we couldn&apos;t find the page you&apos;re looking for. Return to the KEF homepage or go back.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/" className="kef-btn kef-btn-yellow" data-testid="button-go-home">
            <Home className="w-4 h-4" />
            Go home
          </Link>
          <button
            type="button"
            onClick={() => window.history.back()}
            data-testid="button-go-back"
            className="kef-btn kef-btn-outline"
          >
            <ArrowLeft className="w-4 h-4" />
            Go back
          </button>
        </div>
      </div>
    </div>
  );
}
