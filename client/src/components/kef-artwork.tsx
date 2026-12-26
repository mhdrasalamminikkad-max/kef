import React, { useState, useEffect } from "react";

/**
 * Programs hero illustration: translucent stepped blocks + interlocking rings
 * matching references/programs.png without human characters or cropped screenshots.
 */
export function ProgramsHeroArt() {
  return (
    <div
      className="relative w-full aspect-[16/9] max-h-[300px] flex items-center justify-center select-none overflow-hidden rounded-2xl bg-[var(--kef-soft)]"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 640 320"
        className="w-full h-full object-contain"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="prog-red-ring" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ed6d6e" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#d94a4c" stopOpacity="0.72" />
          </linearGradient>
          <linearGradient id="prog-yel-ring" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fbdc72" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#e8be36" stopOpacity="0.75" />
          </linearGradient>
          <linearGradient id="prog-cyn-ring" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#87ccd1" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#259aa2" stopOpacity="0.75" />
          </linearGradient>
          <linearGradient id="prog-cyan-blk" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#87ccd1" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#259aa2" stopOpacity="0.82" />
          </linearGradient>
          <linearGradient id="prog-yel-blk" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fbdc72" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#e5b324" stopOpacity="0.85" />
          </linearGradient>
          <linearGradient id="prog-red-blk" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ed6d6e" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#cf3d40" stopOpacity="0.84" />
          </linearGradient>
        </defs>

        {/* Soft ground shadows */}
        <ellipse cx="185" cy="272" rx="125" ry="14" fill="currentColor" className="text-black/10 dark:text-white/10" />
        <ellipse cx="385" cy="272" rx="165" ry="16" fill="currentColor" className="text-black/10 dark:text-white/10" />

        {/* Back interlocking rings */}
        <circle cx="290" cy="135" r="78" stroke="url(#prog-red-ring)" strokeWidth="26" />
        <circle cx="425" cy="130" r="84" stroke="url(#prog-yel-ring)" strokeWidth="24" />
        <circle cx="525" cy="175" r="72" stroke="url(#prog-cyn-ring)" strokeWidth="22" />

        {/* Stepped glass blocks */}
        {/* Red tall block */}
        <g>
          <polygon points="350,126 446,104 522,130 426,154" fill="#f79c9d" fillOpacity="0.72" stroke="#ffffff" strokeOpacity="0.7" strokeWidth="1.5" />
          <polygon points="350,126 426,154 426,262 350,236" fill="url(#prog-red-blk)" stroke="#ffffff" strokeOpacity="0.6" strokeWidth="1.5" />
          <polygon points="426,154 522,130 522,238 426,262" fill="#d94a4c" fillOpacity="0.78" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="1.5" />
        </g>

        {/* Yellow medium block */}
        <g>
          <polygon points="218,176 312,154 388,180 294,204" fill="#fde99b" fillOpacity="0.82" stroke="#ffffff" strokeOpacity="0.75" strokeWidth="1.5" />
          <polygon points="218,176 294,204 294,264 218,240" fill="url(#prog-yel-blk)" stroke="#ffffff" strokeOpacity="0.65" strokeWidth="1.5" />
          <polygon points="294,204 388,180 388,242 294,264" fill="#e5b324" fillOpacity="0.82" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="1.5" />
        </g>

        {/* Cyan low block */}
        <g>
          <polygon points="88,224 182,202 258,228 164,252" fill="#b7e5e8" fillOpacity="0.82" stroke="#ffffff" strokeOpacity="0.75" strokeWidth="1.5" />
          <polygon points="88,224 164,252 164,274 88,248" fill="url(#prog-cyan-blk)" stroke="#ffffff" strokeOpacity="0.65" strokeWidth="1.5" />
          <polygon points="164,252 258,228 258,252 164,274" fill="#259aa2" fillOpacity="0.82" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

/**
 * Safe program banner image that falls back cleanly to geometric KEF artwork
 * if no bannerImage is set or if an uploaded URL fails to load (no broken image icons).
 */
export function ProgramImage({
  src,
  alt,
  index = 0,
  className = "w-full h-full object-cover transition-transform duration-500 hover:scale-[1.04]",
  dataTestId,
}: {
  src?: string | null;
  alt: string;
  index?: number;
  className?: string;
  dataTestId?: string;
}) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!src || failed) {
    return <ProgramCardArtwork index={index} />;
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      data-testid={dataTestId}
      onError={() => setFailed(true)}
    />
  );
}

/**
 * Program card fallback geometric art when a program has no custom bannerImage.
 * Cycles cleanly through 3 crisp abstract motifs matching references/programs.png.
 */
export function ProgramCardArtwork({ index = 0 }: { index?: number }) {
  const variant = index % 3;

  if (variant === 0) {
    // Stepped glass blocks
    return (
      <svg viewBox="0 0 440 210" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect width="440" height="210" fill="var(--kef-soft)" />
        <ellipse cx="220" cy="182" rx="140" ry="12" fill="currentColor" className="text-black/10 dark:text-white/10" />
        {/* Red tall block */}
        <polygon points="246,56 324,38 386,60 308,78" fill="#f79c9d" fillOpacity="0.75" stroke="#fff" strokeOpacity="0.7" strokeWidth="1.2" />
        <polygon points="246,56 308,78 308,174 246,154" fill="#ed6d6e" fillOpacity="0.88" stroke="#fff" strokeOpacity="0.6" strokeWidth="1.2" />
        <polygon points="308,78 386,60 386,156 308,174" fill="#d94a4c" fillOpacity="0.82" stroke="#fff" strokeOpacity="0.5" strokeWidth="1.2" />
        {/* Yellow middle block */}
        <polygon points="146,102 224,84 286,106 208,124" fill="#fde99b" fillOpacity="0.82" stroke="#fff" strokeOpacity="0.75" strokeWidth="1.2" />
        <polygon points="146,102 208,124 208,178 146,158" fill="#fbdc72" fillOpacity="0.92" stroke="#fff" strokeOpacity="0.6" strokeWidth="1.2" />
        <polygon points="208,124 286,106 286,160 208,178" fill="#e5b324" fillOpacity="0.84" stroke="#fff" strokeOpacity="0.5" strokeWidth="1.2" />
        {/* Cyan front block */}
        <polygon points="56,144 134,126 196,148 118,166" fill="#b7e5e8" fillOpacity="0.84" stroke="#fff" strokeOpacity="0.75" strokeWidth="1.2" />
        <polygon points="56,144 118,166 118,186 56,164" fill="#87ccd1" fillOpacity="0.9" stroke="#fff" strokeOpacity="0.6" strokeWidth="1.2" />
        <polygon points="118,166 196,148 196,168 118,186" fill="#259aa2" fillOpacity="0.82" stroke="#fff" strokeOpacity="0.5" strokeWidth="1.2" />
      </svg>
    );
  }

  if (variant === 1) {
    // Golden geometric ascending rocket trail
    return (
      <svg viewBox="0 0 440 210" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect width="440" height="210" fill="var(--kef-soft)" />
        <path d="M0,185 Q120,120 220,145 T440,115 L440,210 L0,210 Z" fill="#fbdc72" fillOpacity="0.18" />
        <path d="M90,210 C150,160 190,135 235,98 L255,118 C215,158 175,188 138,210 Z" fill="#fbdc72" fillOpacity="0.55" />
        <g transform="translate(262 66) rotate(40)">
          <path d="M0,-44 C18,-22 22,12 14,34 L-14,34 C-22,12 -18,-22 0,-44 Z" fill="#fbdc72" stroke="#e5b324" strokeWidth="2" />
          <path d="M-16,12 L-30,34 L-12,30 Z" fill="#e5b324" />
          <path d="M16,12 L30,34 L12,30 Z" fill="#e5b324" />
          <circle cx="0" cy="-6" r="9" fill="#ffffff" fillOpacity="0.7" stroke="#e5b324" strokeWidth="2" />
        </g>
      </svg>
    );
  }

  // Interlocking cyan + red glass rings
  return (
    <svg viewBox="0 0 440 210" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect width="440" height="210" fill="var(--kef-soft)" />
      <ellipse cx="170" cy="182" rx="70" ry="10" fill="currentColor" className="text-black/10 dark:text-white/10" />
      <ellipse cx="272" cy="178" rx="70" ry="10" fill="currentColor" className="text-black/10 dark:text-white/10" />
      <circle cx="268" cy="96" r="62" stroke="#ed6d6e" strokeWidth="22" strokeOpacity="0.88" />
      <circle cx="172" cy="114" r="62" stroke="#87ccd1" strokeWidth="22" strokeOpacity="0.88" />
      <path d="M214,62 A62,62 0 0,1 232,126" stroke="#ed6d6e" strokeWidth="22" strokeOpacity="0.92" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Membership hero illustration: flat geometric overlapping circles + orbital line art
 * matching references/membership.png.
 */
export function MembershipHeroArt() {
  return (
    <div className="relative w-full aspect-[16/9] max-h-[310px] flex items-center justify-center overflow-hidden rounded-2xl bg-[var(--kef-soft)]" aria-hidden="true">
      <svg viewBox="0 0 600 320" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Flat primary color discs */}
        <circle cx="305" cy="128" r="95" fill="#ed6d6e" />
        <circle cx="220" cy="285" r="112" fill="#87ccd1" />
        <circle cx="390" cy="285" r="112" fill="#fbdc72" />
        {/* Overlap intersection highlight */}
        <circle cx="305" cy="225" r="46" fill="#ffffff" fillOpacity="0.9" />
        {/* Orbital geometric rings & nodes */}
        <circle cx="205" cy="245" r="128" stroke="currentColor" className="text-neutral-700/70 dark:text-neutral-300/60" strokeWidth="1.2" />
        <circle cx="385" cy="225" r="142" stroke="currentColor" className="text-neutral-700/70 dark:text-neutral-300/60" strokeWidth="1.2" />
        <line x1="125" y1="78" x2="218" y2="165" stroke="currentColor" className="text-neutral-700/70 dark:text-neutral-300/60" strokeWidth="1.2" />
        <line x1="72" y1="242" x2="212" y2="242" stroke="currentColor" className="text-neutral-700/70 dark:text-neutral-300/60" strokeWidth="1.2" />
        <line x1="540" y1="158" x2="365" y2="158" stroke="currentColor" className="text-neutral-700/70 dark:text-neutral-300/60" strokeWidth="1.2" />
        <line x1="538" y1="160" x2="395" y2="302" stroke="currentColor" className="text-neutral-700/70 dark:text-neutral-300/60" strokeWidth="1.2" />
        {/* Node dots */}
        <circle cx="122" cy="75" r="11" fill="#fbdc72" />
        <circle cx="68" cy="242" r="11" fill="#87ccd1" />
        <circle cx="544" cy="158" r="11" fill="#ed6d6e" />
      </svg>
    </div>
  );
}

/**
 * Partners hero illustration: flat interlocking rings in red, yellow, cyan
 * with orbital ellipses and accent dots matching references/partners.png.
 */
export function PartnersHeroArt() {
  return (
    <div className="relative w-full aspect-[16/9] max-h-[320px] flex items-center justify-center overflow-hidden rounded-2xl bg-[var(--kef-soft)]" aria-hidden="true">
      <svg viewBox="0 0 600 320" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Thin orbital arcs */}
        <ellipse cx="300" cy="160" rx="220" ry="72" transform="rotate(-14 300 160)" stroke="currentColor" className="text-neutral-700/60 dark:text-neutral-300/50" strokeWidth="1.2" />
        <ellipse cx="300" cy="165" rx="225" ry="68" transform="rotate(14 300 165)" stroke="currentColor" className="text-neutral-700/60 dark:text-neutral-300/50" strokeWidth="1.2" />
        {/* Interlocking rings */}
        <circle cx="268" cy="108" r="68" stroke="#ed6d6e" strokeWidth="32" />
        <circle cx="378" cy="162" r="68" stroke="#87ccd1" strokeWidth="32" />
        <circle cx="272" cy="222" r="68" stroke="#fbdc72" strokeWidth="32" />
        {/* Weaving overlaps */}
        <path d="M326,118 A68,68 0 0,1 334,148" stroke="#ed6d6e" strokeWidth="32" />
        <path d="M312,188 A68,68 0 0,1 334,132" stroke="#87ccd1" strokeWidth="32" />
        {/* Orbital dots */}
        <circle cx="122" cy="96" r="10" fill="#fbdc72" />
        <circle cx="96" cy="204" r="10" fill="#87ccd1" />
        <circle cx="516" cy="196" r="10" fill="#ed6d6e" />
      </svg>
    </div>
  );
}

/**
 * About hero illustration: flat interlocking rings behind a stylized geometric Kerala outline
 * with connected ecosystem nodes, matching references/about.png.
 */
export function AboutKeralaArt() {
  return (
    <div className="relative w-full aspect-[16/10] max-h-[360px] flex items-center justify-center overflow-hidden rounded-2xl bg-[var(--kef-soft)]" aria-hidden="true">
      <svg viewBox="0 0 600 360" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Orbital ellipses */}
        <ellipse cx="300" cy="180" rx="235" ry="90" transform="rotate(-16 300 180)" stroke="currentColor" className="text-neutral-700/55 dark:text-neutral-300/45" strokeWidth="1.2" />
        <ellipse cx="300" cy="180" rx="235" ry="86" transform="rotate(18 300 180)" stroke="currentColor" className="text-neutral-700/55 dark:text-neutral-300/45" strokeWidth="1.2" />

        {/* Three interlocking rings */}
        <circle cx="285" cy="118" r="68" stroke="#ed6d6e" strokeWidth="30" />
        <circle cx="385" cy="176" r="68" stroke="#87ccd1" strokeWidth="30" />
        <circle cx="285" cy="242" r="68" stroke="#fbdc72" strokeWidth="30" />

        {/* Stylized geometric Kerala map silhouette */}
        <path
          d="M214,22 L236,36 L246,56 L262,74 L264,98 L280,122 L292,148 L314,174 L334,204 L348,236 L354,268 L368,298 L374,324 L362,338 L342,324 L326,294 L308,266 L290,236 L268,204 L250,170 L236,138 L224,104 L208,70 L204,40 Z"
          fill="var(--kef-paper)"
          stroke="var(--kef-ink)"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Internal network mesh inside Kerala */}
        <line x1="234" y1="62" x2="274" y2="148" stroke="var(--kef-muted)" strokeWidth="1" strokeOpacity="0.6" />
        <line x1="274" y1="148" x2="334" y2="212" stroke="var(--kef-muted)" strokeWidth="1" strokeOpacity="0.6" />
        <line x1="274" y1="148" x2="306" y2="246" stroke="var(--kef-muted)" strokeWidth="1" strokeOpacity="0.6" />
        <line x1="306" y1="246" x2="354" y2="306" stroke="var(--kef-muted)" strokeWidth="1" strokeOpacity="0.6" />
        <line x1="334" y1="212" x2="354" y2="306" stroke="var(--kef-muted)" strokeWidth="1" strokeOpacity="0.6" />

        {/* Nodes inside Kerala */}
        <circle cx="234" cy="62" r="5" fill="#fbdc72" />
        <circle cx="274" cy="148" r="5.5" fill="#87ccd1" />
        <circle cx="334" cy="212" r="5" fill="#ed6d6e" />
        <circle cx="306" cy="246" r="5" fill="#fbdc72" />
        <circle cx="354" cy="306" r="4.5" fill="#87ccd1" />

        {/* Outer orbital nodes */}
        <circle cx="144" cy="96" r="8" fill="#ed6d6e" />
        <circle cx="96" cy="218" r="8" fill="#87ccd1" />
        <circle cx="140" cy="288" r="8" fill="#fbdc72" />
        <circle cx="496" cy="92" r="7.5" fill="#fbdc72" />
        <circle cx="526" cy="246" r="8" fill="#ed6d6e" />
      </svg>
    </div>
  );
}
