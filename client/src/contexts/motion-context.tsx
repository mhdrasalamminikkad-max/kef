import React, { createContext, useContext, useEffect, useState } from "react";

const MOTION_STORAGE_KEY = "kef-motion-off";

interface MotionContextValue {
  motionOff: boolean;
  reducedByOS: boolean;
  motionDisabled: boolean;
  toggleMotion: () => void;
}

const MotionContext = createContext<MotionContextValue>({
  motionOff: false,
  reducedByOS: false,
  motionDisabled: false,
  toggleMotion: () => {},
});

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const [reducedByOS, setReducedByOS] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  const [motionOff, setMotionOff] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    try {
      return localStorage.getItem(MOTION_STORAGE_KEY) === "1";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e: MediaQueryListEvent) => setReducedByOS(e.matches);
    setReducedByOS(mq.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  const motionDisabled = reducedByOS || motionOff;

  useEffect(() => {
    document.body.classList.toggle("motion-off", motionDisabled);
  }, [motionDisabled]);

  const toggleMotion = () => {
    if (reducedByOS) return;
    setMotionOff((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(MOTION_STORAGE_KEY, next ? "1" : "0");
      } catch {
        // Ignore storage restrictions
      }
      return next;
    });
  };

  return (
    <MotionContext.Provider
      value={{ motionOff, reducedByOS, motionDisabled, toggleMotion }}
    >
      {children}
    </MotionContext.Provider>
  );
}

export function useMotionPreference() {
  return useContext(MotionContext);
}
