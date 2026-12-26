import { motion, useScroll, useSpring, useInView } from "framer-motion";
import { useRef, useEffect, useState, ReactNode } from "react";
import { useMotionPreference } from "@/contexts/motion-context";

/**
 * Top 3px KEF tricolor scroll progress strip (red, yellow, cyan).
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[3px] origin-left z-[9999] pointer-events-none"
      style={{
        scaleX,
        background:
          "linear-gradient(90deg, var(--kef-red) 0 33%, var(--kef-yellow) 33% 66%, var(--kef-cyan) 66% 100%)",
      }}
    />
  );
}

/**
 * One-time viewport entrance that never hides content (starts at 0.85 opacity).
 */
export function RevealCard({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const { motionDisabled } = useMotionPreference();

  if (motionDisabled) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0.82, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.48,
        delay: Math.min(delay, 0.2),
        ease: [0.18, 0.75, 0.25, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * One-shot cubic ease-out number counter (850ms) with stable accessible aria-label.
 */
export function CountUp({
  end,
  prefix = "",
  suffix = "",
  duration = 0.85,
  className = "",
}: {
  end: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const { motionDisabled } = useMotionPreference();
  const finalLabel = `${prefix}${end}${suffix}`;
  const [display, setDisplay] = useState<string>(finalLabel);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (motionDisabled) {
      setDisplay(finalLabel);
      return;
    }
    if (!isInView || hasAnimatedRef.current) return;
    hasAnimatedRef.current = true;

    const start = performance.now();
    const durationMs = duration * 1000;
    let rafId = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      const val = Math.round(end * eased);
      setDisplay(t === 1 ? finalLabel : `${prefix}${val}${suffix}`);
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, motionDisabled, end, prefix, suffix, duration, finalLabel]);

  return (
    <span ref={ref} aria-label={finalLabel} className={className}>
      {display}
    </span>
  );
}

/**
 * Subtle magnetic hover wrapper for fine-pointer desktop CTAs (max ±2px).
 */
export function MagneticButton({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const { motionDisabled } = useMotionPreference();
  const ref = useRef<HTMLDivElement>(null);

  if (motionDisabled) {
    return <div className={className}>{children}</div>;
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current || window.matchMedia("(pointer: coarse)").matches) return;
    const r = ref.current.getBoundingClientRect();
    const dx = ((e.clientX - r.left) / r.width - 0.5) * 4;
    const dy = ((e.clientY - r.top) / r.height - 0.5) * 3;
    ref.current.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  };

  const handleMouseLeave = () => {
    if (ref.current) {
      ref.current.style.transform = "";
    }
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`inline-block transition-transform duration-150 ease-out ${className}`}
    >
      {children}
    </div>
  );
}
