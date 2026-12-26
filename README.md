# Joeldev — Portfolio

Portfolio de Joël AGBAKPEM, développeur web et mobile et UI/UX designer à Lomé.

## État du projet

Hero animé terminé ; sections projets à construire.

## Lancer en local

Node.js 22 ou plus récent.

```sh
npm ci
npm run dev
```

## Stack prévue

- Next.js, TypeScript et Tailwind CSS
- Canvas pour l'animation du QR code
- `qrcode` pour calculer le QR côté serveur, polices auto-hébergées

## Organisation prévue

```text
src/
  app/          pages, styles globaux, SEO
  components/   layout, sections, qr, ui
  data/         projets et contacts
  hooks/        réduction des animations, progression du scroll
  types/        types partagés
public/projects/  captures optimisées
```

## Git

Petits commits explicites, directement sur `main`.
