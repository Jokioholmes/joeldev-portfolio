import QRCode from "qrcode";
import { Nav } from "@/components/layout/Nav";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Renova } from "@/components/sections/Renova";
import { Services } from "@/components/sections/Services";
import { Stack } from "@/components/sections/Stack";
import { whatsappUrl } from "@/data/contact";

// Le QR est calculé côté serveur : la bibliothèque n’est pas envoyée au visiteur.
function buildMatrix() {
  const { modules } = QRCode.create(whatsappUrl, { errorCorrectionLevel: "L" });
  const cells = Array.from(modules.data).flatMap((bit, i) => (bit ? [i] : []));
  return { size: modules.size, cells };
}

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero matrix={buildMatrix()} />
      <Projects />
      <Services />
      <Stack />
      <Experience />
      <Renova />
      <Contact />
    </main>
  );
}
