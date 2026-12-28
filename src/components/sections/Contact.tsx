import Image from "next/image";
import { contactLinks } from "@/data/contact";

export function Contact() {
  return (
    <>
      <section aria-labelledby="about-title" className="mx-auto grid max-w-5xl items-center gap-8 px-6 py-16 sm:grid-cols-[14rem_1fr]">
        <Image
          src="/projects/joel.webp" width={720} height={720} sizes="224px"
          alt="Portrait de Joël AGBAKPEM"
          className="w-48 rounded-lg sm:w-full"
        />
        <div>
          <h2 id="about-title" className="font-display text-2xl font-bold lg:text-4xl">À propos</h2>
          <p className="mt-4 max-w-xl text-lg">
            Je suis Joël AGBAKPEM, alias Joeldev. Je conçois les interfaces et je développe des applications web et
            mobiles depuis Lomé, de la base de données à l’écran. Ma formation en économie du développement complète
            cette pratique.
          </p>
        </div>
      </section>
      <footer id="contact" aria-labelledby="contact-title" className="mx-auto max-w-7xl px-6 pb-28 lg:pb-12">
        <h2 id="contact-title" className="font-display text-2xl font-bold lg:text-4xl">Parlons de votre projet</h2>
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
