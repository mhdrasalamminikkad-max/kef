import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";

interface BreakingNewsSettings {
  id: string;
  isEnabled: boolean;
  newsText: string;
  hasButton: boolean;
  badgeText: string;
  buttonText: string;
  buttonLink: string;
  updatedAt: string;
}

export function BreakingNews() {
  const { data: settings, isLoading } = useQuery<BreakingNewsSettings>({
    queryKey: ["/api/breaking-news-settings"],
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 10,
    retry: 2,
  });

  if (isLoading || !settings?.isEnabled) return null;

  const newsText = settings.newsText || "Explore upcoming KEF programs";
  const hasButton = settings.hasButton;
  const buttonText = settings.buttonText || "Register Now";
  const buttonLink = settings.buttonLink || "/apply-for-membership";
  const isExternal = /^https?:\/\//i.test(buttonLink);

  return (
    <div
      className="bg-[var(--kef-yellow)] text-[#131416] py-2.5 px-4 text-xs sm:text-sm font-semibold border-b border-black/10"
      data-testid="breaking-news-bar"
    >
      <div className="kef-wrap flex items-center justify-center gap-3 flex-wrap text-center">
        <span className="truncate max-w-full sm:max-w-[70%]">{newsText}</span>

        {hasButton &&
          (isExternal ? (
            <a
              href={buttonLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 pl-3 sm:pl-4 border-l border-[#131416]/35 font-extrabold hover:underline shrink-0"
              data-testid="button-breaking-news-cta"
            >
              {buttonText}
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          ) : (
            <Link
              href={buttonLink}
              className="inline-flex items-center gap-1.5 pl-3 sm:pl-4 border-l border-[#131416]/35 font-extrabold hover:underline shrink-0"
              data-testid="button-breaking-news-cta"
            >
              {buttonText}
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          ))}
      </div>
    </div>
  );
}
