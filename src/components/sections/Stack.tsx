import { stack } from "@/data/stack";

export function Stack() {
  return (
    <section id="stack" aria-labelledby="stack-title" className="mx-auto max-w-7xl overflow-x-clip px-6 py-24">
      <h2 id="stack-title" className="font-display text-4xl font-bold lg:text-6xl">Stack et outils</h2>
      {stack.map((group) => (
        <div key={group.title} className="mt-12">
          <h3 className="font-display text-xl text-muted">{group.title}</h3>
          <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
            {group.tools.map((item) => (
              <li key={item.name} className="tile">
                <svg viewBox="0 0 24 24" aria-hidden="true" className="h-10 w-10 fill-current">
                  <path d={item.path} />
                </svg>
                <span className="font-semibold">{item.name}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
