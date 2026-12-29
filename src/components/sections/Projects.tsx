import Image from "next/image";
import { showcased, upcoming } from "@/data/projects";

export function Projects() {
  return (
    <section id="projets" className="mx-auto max-w-7xl px-6 py-16">
      <h2 className="font-display text-2xl font-bold lg:text-4xl">Réalisations</h2>
      {showcased.map((project) => (
        <article key={project.name} className="mt-20 grid gap-8 lg:grid-cols-[1fr_2fr] lg:items-start">
          {/* La fiche reste visible pendant que les captures défilent sur grand écran. */}
          <div className="lg:sticky lg:top-12">
            <h3 className="font-display text-3xl font-bold">{project.name}</h3>
            <p className="mt-1 text-accent">{project.status}</p>
            <p className="mt-4 max-w-prose">{project.summary}</p>
            <p className="mt-3 text-muted">{project.stack}</p>
            {project.link && (
              <a className="button button-quiet mt-6" href={project.link.href}>{project.link.label}</a>
            )}
          </div>
          <div className="grid gap-6">
            {project.captures?.map((capture) => (
              <Image key={capture.src} {...capture} alt={capture.alt} sizes="(min-width: 1024px) 66vw, 100vw"
                className="h-auto w-full border border-muted/30" />
            ))}
          </div>
        </article>
      ))}
      <ul className="mt-24">
        {upcoming.map((project) => (
          <li key={project.name} className="border-t border-muted/30 py-6">
            <h3 className="font-display text-2xl font-bold">{project.name}</h3>
            <p className="text-accent">{project.status}</p>
            <p className="mt-2 text-muted">{project.summary}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
