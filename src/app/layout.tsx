import type { Metadata, Viewport } from "next";
import "@fontsource-variable/sora";
import { Splash } from "@/components/brand/Splash";
import { contactLinks } from "@/data/contact";
import { siteUrl } from "@/data/site";
import "./globals.css";

const title = "Joël AGBAKPEM (Joeldev) | Développeur web et mobile à Lomé";
const description = "Portfolio de Joël AGBAKPEM, développeur web et mobile et UI/UX designer.";

// Aide les moteurs de recherche à relier le nom, la marque et les profils.
const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Joël AGBAKPEM",
  alternateName: "Joeldev",
  jobTitle: "Développeur web et mobile, UI/UX designer",
  address: { "@type": "PostalAddress", addressLocality: "Lomé", addressCountry: "TG" },
  url: siteUrl,
  sameAs: contactLinks.filter((link) => ["GitHub", "LinkedIn"].includes(link.label)).map((link) => link.href),
};

export const viewport: Viewport = { themeColor: "#5A45F0" };

export const metadata: Metadata = {
  manifest: "/site.webmanifest",
  alternates: { canonical: "/" },
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: { title, description, locale: "fr_FR", type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className="font-sans">
        {/* Exécuté avant l’affichage : pas d’éclair pour un visiteur déjà passé. */}
        <script dangerouslySetInnerHTML={{ __html: "try{if(sessionStorage.getItem('splash'))document.documentElement.dataset.splash='seen'}catch(e){}" }} />
        <Splash />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
        <a href="#projets" className="button button-primary sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50">
          Aller aux réalisations
        </a>
        {children}
      </body>
    </html>
  );
}
