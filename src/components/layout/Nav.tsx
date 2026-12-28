"use client";

import { useEffect, useState } from "react";

const links = [
  { id: "projets", label: "Projets" },
  { id: "services", label: "Services" },
  { id: "stack", label: "Stack" },
  { id: "renova", label: "ReNova" },
  { id: "contact", label: "Contact" },
];

export function Nav() {
  const [active, setActive] = useState("");

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      // La section active est la dernière dont le haut a dépassé le milieu de l’écran.
      const current = links.filter(({ id }) => {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        return top !== undefined && top < window.innerHeight / 2;
      });
      const atBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 2;
      setActive(atBottom ? "contact" : (current.at(-1)?.id ?? ""));
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
    };
  }, []);

  return (
    <nav aria-label="Sections" className={`nav ${active ? "" : "nav-idle"}`}>
      <ul className="flex gap-1">
        {links.map((link) => (
          <li key={link.id}>
            <a href={`#${link.id}`} aria-current={active === link.id ? "location" : undefined} className="nav-link">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
