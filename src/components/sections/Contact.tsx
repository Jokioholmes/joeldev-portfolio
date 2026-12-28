import { contactLinks } from "@/data/contact";

export function Contact() {
  return (
    <>
      <section aria-labelledby="about-title" className="mx-auto max-w-7xl px-6 py-24">
        <h2 id="about-title" className="font-display text-4xl font-bold lg:text-6xl">À propos</h2>
        <p className="mt-6 max-w-2xl text-xl">
          Je suis Joël AGBAKPEM, alias Joeldev. Je conçois les interfaces et je développe des applications web et
          mobiles depuis Lomé.
        </p>
      </section>
      <footer id="contact" aria-labelledby="contact-title" className="mx-auto max-w-7xl px-6 pb-28 lg:pb-12">
        <h2 id="contact-title" className="font-display text-4xl font-bold lg:text-6xl">Parlons de votre projet</h2>
        <ul className="mt-8">
          {contactLinks.map((link) => (
            <li key={link.label} className="border-t border-muted/30">
              <a href={link.href} className="flex flex-wrap justify-between gap-2 py-5 hover:text-signal">
                <span className="font-display text-2xl font-bold">{link.label}</span>
                <span className="break-all">{link.value}</span>
              </a>
            </li>
          ))}
        </ul>
      </footer>
    </>
  );
}
