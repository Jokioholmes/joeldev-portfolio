const services = [
  {
    title: "Applications web",
    text: "De l’interface à la base de données : sites, tableaux de bord et outils de gestion.",
    proof: "Voir Garage Expert et mes autres projets",
    href: "#projets",
  },
  {
    title: "Applications mobiles",
    text: "Des applications Flutter, Android ou installables depuis le navigateur.",
    proof: "Voir ABLONI-To et QR Atelier",
    href: "#projets",
  },
  {
    title: "UI/UX design",
    text: "Parcours, maquettes Figma et interfaces lisibles d’abord sur téléphone.",
    proof: "Parler de votre interface",
    href: "#contact",
  },
  {
    title: "Mise en ligne et automatisation",
    text: "Docker, GitHub Actions et déploiement pour livrer sans manipulations répétées.",
    proof: "Voir mes outils",
    href: "#stack",
  },
];

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="mx-auto max-w-7xl px-6 py-24">
      <h2 id="services-title" className="font-display text-4xl font-bold lg:text-6xl">Ce que je peux construire</h2>
      <ul className="mt-12">
        {services.map((service, index) => (
          // Chaque carte se fige un peu plus bas que la précédente et forme une pile.
          <li key={service.title} className="card" style={{ top: `${5 + index * 1.25}rem` }}>
            <h3 className="font-display text-3xl font-bold lg:text-5xl">{service.title}</h3>
            <p className="max-w-xl text-lg">{service.text}</p>
            <a href={service.href} className="font-semibold underline underline-offset-4">{service.proof}</a>
          </li>
        ))}
      </ul>
    </section>
  );
}
