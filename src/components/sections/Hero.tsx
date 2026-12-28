"use client";

import { Logo } from "@/components/brand/Logo";
import { QrCanvas } from "@/components/qr/QrCanvas";
import type { QrMatrix } from "@/components/qr/modules";
import { whatsappUrl } from "@/data/contact";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function Hero({ matrix }: { matrix: QrMatrix }) {
  const still = useReducedMotion();

  return (
    <section className={still ? "" : "h-[130svh]"}>
      <div className="sticky top-0 mx-auto grid h-svh max-w-7xl grid-rows-[auto_1fr_auto] gap-4 px-6 py-5 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-x-12">
        <header className="flex items-center justify-between lg:col-span-2">
          <p className="flex items-center gap-2 font-display text-xl font-bold">
            <Logo className="h-7" />
            Joeldev
          </p>
          <a className="button button-quiet" href={whatsappUrl}>Contact</a>
        </header>
        <div className="mx-auto min-h-0 w-full max-w-md lg:self-center lg:order-2 lg:aspect-square">
          <QrCanvas matrix={matrix} still={still} />
        </div>
        <div className="self-center">
          <h1 className="font-display text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[0.95] tracking-tight">
            Des applis web et mobiles utiles, pensées à Lomé.
          </h1>
          <p className="mt-4 text-muted">Développeur web et mobile, UI/UX designer.</p>
          <a className="button button-primary mt-6" href="#projets">Voir mes projets</a>
        </div>
      </div>
    </section>
  );
}
