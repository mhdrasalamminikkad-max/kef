import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Phone, Globe, MapPin, Instagram, Facebook, ExternalLink, Loader2, CheckCircle2 } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

const socialLinks = [
  {
    icon: Instagram,
    href: "https://www.instagram.com/kerala.economic.forum?igsh=MThoMXFqdXEzdnM2cA==",
    label: "Instagram",
  },
  {
    icon: Facebook,
    href: "https://www.facebook.com/share/17kPGZQci3/?mibextid=wwXIfr",
    label: "Facebook",
  },
];

const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Venture+Arcade+Mavoor+Road+Thondayad+Kozhikode+Kerala+673016";

export default function Contact() {
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const submitMutation = useMutation({
    mutationFn: async () => {
      const res = await apiRequest("POST", "/api/contact", formData);
      return res.json();
    },
    onSuccess: () => {
      setSubmitted(true);
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
      toast({
        title: "Message sent",
        description: "Thank you for contacting Kerala Economic Forum. We will get back to you soon.",
      });
    },
    onError: (err: Error) => {
      toast({
        title: "Could not send message",
        description: err.message || "Please check all required fields and try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(false);
    submitMutation.mutate();
  };

  return (
    <section className="relative overflow-hidden bg-[var(--kef-paper)] py-10 md:py-14">
      {/* Subtle interlocking ring corner graphic matching references/contact.png */}
      <svg
        aria-hidden="true"
        viewBox="0 0 360 150"
        className="hidden md:block absolute top-0 right-4 w-[300px] lg:w-[360px] pointer-events-none select-none"
        fill="none"
      >
        <circle cx="150" cy="-8" r="78" stroke="#ed6d6e" strokeWidth="32" />
        <circle cx="235" cy="65" r="78" stroke="#fbdc72" strokeWidth="32" />
        <circle cx="330" cy="18" r="78" stroke="#87ccd1" strokeWidth="32" />
      </svg>

      <div className="kef-wrap relative z-10">
        <div className="max-w-2xl mb-8">
          <h1
            className="kef-heading text-[clamp(34px,4.2vw,58px)] font-extrabold text-[var(--kef-ink)]"
            data-testid="text-contact-title"
          >
            Let’s build something{" "}
            <span className="text-[var(--kef-red)]">together.</span>
          </h1>
          <p
            className="mt-3 text-lg md:text-xl text-[var(--kef-muted)]"
            data-testid="text-contact-subtitle"
          >
            Get in touch with Kerala Economic Forum.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-7 items-start">
          {/* LEFT PANEL: CONTACT DETAILS + VERIFIED INTERACTIVE MAP */}
          <div className="bg-[var(--kef-soft)] rounded-2xl p-6 sm:p-7 border border-[var(--kef-line)]">
            <div className="divide-y divide-[var(--kef-line)]">
              <div className="pb-5 flex items-center gap-4">
                <span className="w-12 h-12 rounded-full bg-[var(--kef-red)]/15 border border-[var(--kef-red)]/30 inline-grid place-items-center shrink-0">
                  <Phone className="w-5 h-5 text-[var(--kef-red)]" aria-hidden="true" />
                </span>
                <div className="pl-4 border-l border-[var(--kef-line)]">
                  <h2 className="text-base font-bold text-[var(--kef-ink)]">Call us</h2>
                  <a
                    href="tel:+919072344431"
                    className="text-sm sm:text-base text-[var(--kef-muted)] hover:text-[var(--kef-ink)] hover:underline"
                    data-testid="text-phone"
                  >
                    +91 9072344431
                  </a>
                </div>
              </div>

              <div className="py-5 flex items-center gap-4">
                <span className="w-12 h-12 rounded-full bg-[var(--kef-yellow)]/25 border border-[var(--kef-yellow-deep)]/40 inline-grid place-items-center shrink-0">
                  <Globe className="w-5 h-5 text-[var(--kef-ink)]" aria-hidden="true" />
                </span>
                <div className="pl-4 border-l border-[var(--kef-line)] min-w-0">
                  <h2 className="text-base font-bold text-[var(--kef-ink)]">
                    Website &amp; Email
                  </h2>
                  <a
                    href="https://keralaeconomicforum.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-sm text-[var(--kef-muted)] hover:text-[var(--kef-ink)] hover:underline"
                  >
                    keralaeconomicforum.com
                  </a>
                  <a
                    href="mailto:keralaeconomicforum@gmail.com"
                    className="block text-[13px] sm:text-sm text-[var(--kef-muted)] hover:text-[var(--kef-ink)] hover:underline break-words"
                    data-testid="text-email"
                  >
                    keralaeconomicforum@gmail.com
                  </a>
                </div>
              </div>

              <div className="py-5 flex items-start gap-4">
                <span className="w-12 h-12 rounded-full bg-[var(--kef-cyan)]/25 border border-[var(--kef-cyan-deep)]/35 inline-grid place-items-center shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5 text-[var(--kef-cyan-deep)]" aria-hidden="true" />
                </span>
                <div className="pl-4 border-l border-[var(--kef-line)]">
                  <h2
                    className="text-base font-bold text-[var(--kef-ink)]"
                    data-testid="text-address-title"
                  >
                    Visit our office
                  </h2>
                  <p
                    className="text-sm text-[var(--kef-muted)] leading-relaxed mt-0.5"
                    data-testid="text-address"
                  >
                    Level 3, Venture Arcade, Mavoor Rd, above Croma, Thondayad, Kozhikode, Kerala 673016
                  </p>
                </div>
              </div>
            </div>

            {/* Verified Interactive OpenStreetMap Embed + Directions Link */}
            <div className="mt-3 rounded-xl overflow-hidden border border-[var(--kef-line)] bg-[var(--kef-paper)]">
              <div className="relative w-full h-[210px] bg-[var(--kef-soft)]">
                <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center pointer-events-none select-none">
                  <MapPin className="w-7 h-7 text-[var(--kef-red)] mb-1.5" aria-hidden="true" />
                  <p className="text-sm font-bold text-[var(--kef-ink)]">
                    Venture Arcade, Mavoor Road
                  </p>
                  <p className="text-xs text-[var(--kef-muted)]">
                    Thondayad, Kozhikode, Kerala 673016
                  </p>
                </div>
                <iframe
                  title="Kerala Economic Forum office map - Venture Arcade, Kozhikode"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=75.8047%2C11.2535%2C75.8247%2C11.2675&layer=mapnik&marker=11.2605%2C75.8147"
                  className="relative z-10 w-full h-full border-0"
                  loading="lazy"
                />
              </div>
              <div className="px-4 py-2.5 flex items-center justify-between gap-2 text-xs bg-[var(--kef-paper)] border-t border-[var(--kef-line)]">
                <span className="font-semibold text-[var(--kef-ink)]">
                  Kozhikode · Office location
                </span>
                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-bold text-[var(--kef-cyan-deep)] hover:underline"
                >
                  Open in Google Maps
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="mt-5 flex items-center gap-3">
              <span
                className="text-xs font-bold uppercase tracking-wider text-[var(--kef-muted)]"
                data-testid="text-social-title"
              >
                Follow KEF:
              </span>
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  data-testid={`social-${social.label.toLowerCase()}`}
                  className="w-9 h-9 rounded-lg border border-[var(--kef-line)] bg-[var(--kef-paper)] inline-grid place-items-center text-[var(--kef-ink)] hover:border-[var(--kef-cyan-deep)] transition-colors"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* RIGHT CARD: WORKING CONTACT ENQUIRY FORM (POST /api/contact) */}
          <div className="kef-card p-6 sm:p-8">
            <h2
              className="kef-heading text-2xl sm:text-3xl font-extrabold text-[var(--kef-ink)] mb-6"
              data-testid="text-form-title"
            >
              Send us a message
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="grid gap-1.5 text-sm font-semibold text-[var(--kef-ink)]">
                  Full name *
                  <input
                    type="text"
                    required
                    minLength={2}
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, name: e.target.value }))
                    }
                    data-testid="input-contact-name"
                    className="px-3.5 py-2.5 rounded-lg border border-[var(--kef-line)] bg-[var(--kef-paper)] text-[var(--kef-ink)] font-normal text-sm focus:border-[var(--kef-cyan-deep)] focus:outline-none"
                  />
                </label>

                <label className="grid gap-1.5 text-sm font-semibold text-[var(--kef-ink)]">
                  Email *
                  <input
                    type="email"
                    required
                    placeholder="Enter your email address"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, email: e.target.value }))
                    }
                    data-testid="input-contact-email"
                    className="px-3.5 py-2.5 rounded-lg border border-[var(--kef-line)] bg-[var(--kef-paper)] text-[var(--kef-ink)] font-normal text-sm focus:border-[var(--kef-cyan-deep)] focus:outline-none"
                  />
                </label>
              </div>

              <label className="grid gap-1.5 text-sm font-semibold text-[var(--kef-ink)]">
                Phone number
                <input
                  type="tel"
                  placeholder="Enter your phone number"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, phone: e.target.value }))
                  }
                  data-testid="input-contact-phone"
                  className="px-3.5 py-2.5 rounded-lg border border-[var(--kef-line)] bg-[var(--kef-paper)] text-[var(--kef-ink)] font-normal text-sm focus:border-[var(--kef-cyan-deep)] focus:outline-none"
                />
              </label>

              <label className="grid gap-1.5 text-sm font-semibold text-[var(--kef-ink)]">
                How can we help? *
                <select
                  required
                  value={formData.subject}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, subject: e.target.value }))
                  }
                  data-testid="select-category"
                  className="px-3.5 py-2.5 rounded-lg border border-[var(--kef-line)] bg-[var(--kef-paper)] text-[var(--kef-ink)] font-normal text-sm focus:border-[var(--kef-cyan-deep)] focus:outline-none"
                >
                  <option value="">Select an option</option>
                  <option value="Membership Enquiry">Membership</option>
                  <option value="Programs & Events">Programs</option>
                  <option value="Partnership Enquiry">Partnerships</option>
                  <option value="Startup Support">Startup</option>
                  <option value="Student / Campus Program">Student / Institution</option>
                  <option value="Investor Connect">Investor</option>
                  <option value="General Enquiry">General enquiry</option>
                </select>
              </label>

              <label className="grid gap-1.5 text-sm font-semibold text-[var(--kef-ink)]">
                Message *
                <textarea
                  required
                  minLength={10}
                  rows={4}
                  placeholder="Type your message here... (minimum 10 characters)"
                  value={formData.message}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, message: e.target.value }))
                  }
                  data-testid="input-contact-message"
                  className="px-3.5 py-2.5 rounded-lg border border-[var(--kef-line)] bg-[var(--kef-paper)] text-[var(--kef-ink)] font-normal text-sm resize-y focus:border-[var(--kef-cyan-deep)] focus:outline-none"
                />
              </label>

              <div className="pt-1">
                <button
                  type="submit"
                  disabled={submitMutation.isPending}
                  data-testid="button-submit-contact"
                  className="kef-btn kef-btn-yellow disabled:opacity-60"
                >
                  {submitMutation.isPending ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    "Send message"
                  )}
                </button>
              </div>

              <p className="text-xs text-[var(--kef-muted)]">
                Your information will be used only to respond to your inquiry and will not be shared.
              </p>

              {submitted && (
                <div
                  role="status"
                  className="mt-2 p-3.5 rounded-lg border border-[var(--kef-cyan-deep)] bg-[var(--kef-cyan)]/15 flex items-center gap-2.5 text-sm font-semibold text-[var(--kef-ink)]"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[var(--kef-cyan-deep)] shrink-0"
                    aria-hidden="true"
                  />
                  Thank you! Your message has been received by Kerala Economic Forum.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
