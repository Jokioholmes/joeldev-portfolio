const whatsappNumber = "22899209529";

export function whatsappLink(message: string) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const whatsappUrl = whatsappLink("Bonjour Joël, j’ai vu votre portfolio et j’aimerais échanger.");

export const contactLinks = [
  { label: "WhatsApp", value: "+228 99 20 95 29", href: whatsappUrl },
  { label: "Email", value: "joelagbakpem0@gmail.com", href: "mailto:joelagbakpem0@gmail.com" },
  { label: "LinkedIn", value: "Joël Agbakpem", href: "https://www.linkedin.com/in/jo%C3%ABl-agbakpem-01b441368" },
  { label: "GitHub", value: "Jokioholmes", href: "https://github.com/Jokioholmes" },
];
