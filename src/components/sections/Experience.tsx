import { certifications, experience } from "@/data/experience";

export function Experience() {
  return (
    <section id="parcours" aria-labelledby="experience-title" className="mx-auto max-w-5xl px-6 py-16">
      <h2 id="experience-title" className="font-display text-2xl font-bold lg:text-4xl">Parcours</h2>
      <ol className="mt-8 border-l border-muted/30">
        {experience.map((step) => (
          <li key={step.role} className="step relative pb-8 pl-6">
            <p className="text-sm text-signal">{step.period}</p>
            <h3 className="mt-1 font-display text-xl font-bold">{step.role}</h3>
            <p className="text-muted">{step.place}</p>
            <p className="mt-2 max-w-2xl">{step.text}</p>
          </li>
        ))}
      </ol>
      <h3 className="font-display text-xl font-bold">Certifications</h3>
      <ul className="mt-3 flex flex-wrap gap-2">
        {certifications.map((name) => (
          <li key={name} className="rounded border border-muted/30 px-3 py-2 text-sm">{name}</li>
        ))}
      </ul>
    </section>
  );
}
