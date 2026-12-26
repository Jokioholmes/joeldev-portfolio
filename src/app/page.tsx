import QRCode from "qrcode";
import { Hero } from "@/components/sections/Hero";
import { whatsappUrl } from "@/data/contact";
import { projects } from "@/data/projects";

// Le QR est calculé côté serveur : la bibliothèque n’est pas envoyée au visiteur.
function buildMatrix() {
  const { modules } = QRCode.create(whatsappUrl, { errorCorrectionLevel: "L" });
  const cells = Array.from(modules.data).flatMap((bit, i) => (bit ? [i] : []));
  return { size: modules.size, cells };
}

export default function Home() {
  return (
    <main>
      <Hero matrix={buildMatrix()} />
      <section id="projets" className="mx-auto max-w-7xl px-6 py-24">
        <h2 className="font-display text-4xl font-bold">Projets</h2>
        <ul className="mt-8">
          {projects.map((project) => (
            <li key={project.name} className="flex flex-wrap justify-between gap-2 border-t border-surface py-5">
              <span className="font-display text-2xl">{project.name}</span>
              <span className="text-muted">{project.status}</span>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
