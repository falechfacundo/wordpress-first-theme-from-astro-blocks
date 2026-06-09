# Astro Landing Template

Template base para landing pages con **Astro 6** + **React 19** + **Tailwind CSS v4**.

## Stack

- Astro 6 · React 19 · Tailwind CSS v4 · TypeScript
- Framer Motion · GSAP · Lucide Icons · EmailJS
- PostHog (listo, descomentar en Analytics)
- Vercel adapter (server) + Sitemap automático

## Estructura

```
src/
├── blocks/         # Secciones (Hero, Contact, CTA) → hydration islands
├── components/
│   ├── react/      # Componentes interactivos (Navbar, Hero, Contact, CTA, Footer, Analytics)
│   └── ui/         # Componentes atómicos (Button, Badge, Tag, Card, Container, Input)
├── config/         # Configuración del sitio (SITE)
├── layouts/        # Layout base (HTML shell, meta, fonts, analytics)
├── lib/            # Utilidades (cn, etc.)
├── pages/          # Rutas (index.astro)
└── styles/         # Design system global (CSS variables + Tailwind)
```

## Comandos

```bash
pnpm install      # instalar dependencias
pnpm dev          # desarrollo en localhost:4321
pnpm build        # build producción en dist/
pnpm preview      # servir build localmente
```

## Personalización rápida

1. Editar `src/config/site.ts` (nombre, tagline, url, email)
2. Modificar `src/styles/global.css` (paleta — usar las variables `--indigo-*` como base)
3. Agregar secciones en `src/blocks/` + `src/components/react/`
4. Copiar `.env.example` a `.env` y llenar credenciales

## Templates derivados

Usar este repo como base para:
- **ecommerce** → agregar bloque Products, Cart, Checkout
- **suscripción** → agregar bloque Pricing, Plans
- **portfolio** → agregar bloque Projects, Testimonials
- **servicios** → agregar bloque Services, Process
