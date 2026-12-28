import QRCode from "qrcode";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Renova } from "@/components/sections/Renova";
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
      <Hero matrix={buildMatrix()} />
      <Projects />
      <Stack />
      <Renova />
      <Contact />
    </main>
  );
}
