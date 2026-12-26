import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { X, ArrowRight } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";

const SESSION_DISMISSED_KEY = "kef:popup-dismissed-session";

const DEFAULT_KSF_POPUP: PopupSettings = {
  id: "default-ksf-2027",
  isEnabled: true,
  title: "Kerala Startup Fest 2027",
  bannerImage: "/ksf-2027-popup.png",
  buttonText: "Register Now",
  buttonLink: "https://keralastartupfest.com",
  delaySeconds: "1",
  showOnce: false,
};

interface PopupSettings {
  id: string;
  isEnabled: boolean;
  title: string;
  bannerImage: string;
  buttonText: string;
  buttonLink: string;
  delaySeconds: string;
  showOnce: boolean;
}

export function BootcampModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const { data: settings, isLoading } = useQuery<PopupSettings | null>({
    queryKey: ["/api/popup-settings"],
    staleTime: 1000 * 60 * 5,
    retry: 2,
  });

  const activeSettings = settings ?? DEFAULT_KSF_POPUP;

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (isLoading) return;
    if (!activeSettings.isEnabled) return;
    if (!activeSettings.bannerImage || !activeSettings.bannerImage.trim()) return;

    const dismissedThisSession =
      sessionStorage.getItem(SESSION_DISMISSED_KEY) === "true";
    if (dismissedThisSession) return;

    const delayMs =
      Math.max(1, parseInt(activeSettings.delaySeconds ?? "1", 10)) * 1000;
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, delayMs);

    return () => clearTimeout(timer);
  }, [isLoading, activeSettings.isEnabled, activeSettings.bannerImage, activeSettings.delaySeconds]);

  useEffect(() => {
    document.body.setAttribute("data-promo-open", isOpen ? "true" : "false");
    if (!isOpen) return;

    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const handleClose = () => {
    setIsOpen(false);
    sessionStorage.setItem(SESSION_DISMISSED_KEY, "true");
  };

  if (!isMounted || !activeSettings.isEnabled || !isOpen) return null;

  const buttonText = activeSettings.buttonText || "Register Now";
  const buttonLink = activeSettings.buttonLink || "https://keralastartupfest.com";
  const bannerImage = activeSettings.bannerImage || "/ksf-2027-popup.png";
  const isExternal = /^https?:\/\//i.test(buttonLink);

  const modalContent = (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="promo-modal-title"
      className="fixed inset-0 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      style={{ zIndex: 99999 }}
      onClick={handleClose}
      data-testid="bootcamp-modal-overlay"
    >
      <div
        className="relative w-full max-w-[520px] max-h-[90dvh] overflow-y-auto rounded-[20px] bg-[var(--kef-paper)] text-[var(--kef-ink)] border border-[var(--kef-line)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        data-testid="bootcamp-modal"
      >
        {/* Close button */}
        <button
          ref={closeButtonRef}
          type="button"
          onClick={handleClose}
          aria-label="Close promotional popup"
          data-testid="button-close-modal"
          className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-white text-[#131416] border border-black/10 shadow-md inline-grid place-items-center text-lg font-bold hover:bg-neutral-100"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Subtle geometric KEF brand header accent */}
        <div
          className="relative h-4 bg-[var(--kef-yellow)] overflow-hidden"
          aria-hidden="true"
        >
          <span className="absolute left-0 top-0 bottom-0 w-1/3 bg-[var(--kef-red)]" />
          <span className="absolute right-0 top-0 bottom-0 w-1/3 bg-[var(--kef-cyan)]" />
        </div>

        <div className="p-5 sm:p-6">
          {bannerImage && (
            <div className="rounded-xl overflow-hidden bg-[var(--kef-soft)] border border-[var(--kef-line)] mb-4">
              <img
                src={bannerImage}
                alt={activeSettings.title || "Kerala Startup Fest 2027"}
                className="w-full h-auto object-contain max-h-[54vh] mx-auto"
                onError={(e) => {
                  const target = e.currentTarget;
                  if (
                    target.src !==
                    window.location.origin + "/ksf-2027-popup.png"
                  ) {
                    target.src = "/ksf-2027-popup.png";
                  }
                }}
                data-testid="img-bootcamp-poster"
              />
            </div>
          )}

          <h2
            id="promo-modal-title"
            className="kef-heading text-xl sm:text-2xl font-extrabold text-[var(--kef-ink)] mb-4"
          >
            {activeSettings.title || "Kerala Startup Fest 2027"}
          </h2>

          <div className="flex flex-col sm:flex-row gap-3 sm:justify-between">
            {buttonLink && buttonLink !== "#" ? (
              isExternal ? (
                <a
                  href={buttonLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleClose}
                  className="kef-btn kef-btn-yellow flex-1 justify-center"
                  data-testid="button-modal-register"
                >
                  {buttonText}
                  <ArrowRight className="w-4 h-4" />
                </a>
              ) : (
                <Link
                  href={buttonLink}
                  onClick={handleClose}
                  className="kef-btn kef-btn-yellow flex-1 justify-center"
                  data-testid="button-modal-register"
                >
                  {buttonText}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              )
            ) : null}

            <button
              type="button"
              onClick={handleClose}
              className="kef-btn kef-btn-outline flex-1 justify-center"
              data-testid="button-modal-dismiss"
            >
              Continue browsing
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
}
