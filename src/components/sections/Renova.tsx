"use client";

import { useState, type FormEvent } from "react";
import { whatsappLink } from "@/data/contact";

export function Renova() {
  const [error, setError] = useState("");

  function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name")).trim();
    const offer = String(data.get("offer")).trim();
    if (!name || !offer) {
      setError("Indiquez votre nom et ce que vous aimeriez apporter.");
      return;
    }
    setError("");
    // Même onglet : un nouvel onglet peut être bloqué sur mobile.
    window.location.assign(whatsappLink(`Bonjour Joël, je suis ${name}. Pour ReNova, je peux apporter : ${offer}`));
  }

  return (
    <section id="renova" aria-labelledby="renova-title" className="bg-signal text-ivory">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-2">
        <div>
          <h2 id="renova-title" className="font-display text-3xl font-bold leading-tight lg:text-4xl">Construisons ReNova</h2>
          <p className="mt-6 max-w-prose">
            ReNova est un projet de marketplace pour vendre, acheter, échanger et faire réparer des appareils
            électroniques en Afrique francophone. Code, design, réparation, terrain ou autre compétence : tous les
            profils sont les bienvenus.
          </p>
        </div>
        <form onSubmit={send} noValidate className="grid content-start gap-4">
          <label className="grid gap-1 font-semibold">
            Votre nom
            <input name="name" autoComplete="name" maxLength={60} required className="field" />
          </label>
          <label className="grid gap-1 font-semibold">
            Ce que vous aimeriez apporter
            <textarea name="offer" rows={4} maxLength={500} required className="field" />
          </label>
          <p role="alert" className="font-semibold empty:hidden">{error}</p>
          <button type="submit" className="button justify-center bg-ink text-ivory hover:bg-surface">
            Envoyer sur WhatsApp
          </button>
        </form>
      </div>
    </section>
  );
}
