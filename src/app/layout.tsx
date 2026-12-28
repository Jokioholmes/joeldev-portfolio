import type { Metadata } from "next";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/instrument-sans";
import { siteUrl } from "@/data/site";
import "./globals.css";

const title = "Joeldev | Développeur web et mobile à Lomé";
const description = "Portfolio de Joël AGBAKPEM, développeur web et mobile et UI/UX designer.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: { title, description, locale: "fr_FR", type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="font-sans">
        <a href="#projets" className="button button-primary sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50">
          Aller aux réalisations
        </a>
        {children}
      </body>
    </html>
  );
}
