"use client";

import { useEffect, useRef } from "react";
import { Logo } from "./Logo";

export function Splash() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      sessionStorage.setItem("splash", "seen");
    } catch {
      // Stockage bloqué : l’écran d’accueil réapparaîtra, sans autre effet.
    }
    // Le délai laisse le QR ignorer le geste qui sert à fermer cet écran.
    const skip = () => setTimeout(() => ref.current?.setAttribute("hidden", ""), 0);
    const gestures = ["pointerdown", "keydown", "wheel"] as const;
    gestures.forEach((name) => window.addEventListener(name, skip, { once: true, passive: true }));
    return () => gestures.forEach((name) => window.removeEventListener(name, skip));
  }, []);

  return (
    <div ref={ref} id="splash" className="splash">
      <Logo className="h-28" />
      <p className="mt-6 font-display text-2xl font-bold">Joël AGBAKPEM</p>
      <p className="mt-1 px-6 text-center text-sm">Développeur web et mobile · UI/UX designer</p>
    </div>
  );
}
