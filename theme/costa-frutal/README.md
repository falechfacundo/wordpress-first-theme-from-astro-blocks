# Costa Frutal — WordPress Theme

Theme clásico de WordPress para **Costa Frutal** — jugos naturales, batidos, helados y postres frescos en Costa de Oro, Uruguay.

One-page con menú, carrito lateral y pedido directo por WhatsApp. WooCommerce-compatible: usa los productos de WC como engine de gestión (imágenes, nombres, categorías editables desde el admin) pero **sin precios** y con el carrito reemplazado por un drawer que arma el mensaje de WhatsApp.

## Estructura

```
costa-frutal/
├── style.css                     # Header WP + design system (vars, tipografía, componentes, animaciones)
├── functions.php                 # Bootstrap
├── header.php / footer.php
├── front-page.php                # Home (one-page)
├── page.php / single.php / archive.php / index.php / search.php / 404.php
├── sidebar.php / comments.php
├── inc/
│   ├── setup.php                 # add_theme_support, menús, image sizes, widgets
│   ├── enqueue.php               # CSS/JS + localize + i18n
│   ├── customizer.php            # Datos del local, hero, Instagram, seed
│   ├── helper-wa.php             # cf_wa_link(), cf_wa_number()
│   ├── cpt-testimonial.php       # CPT testimonio + metabox
│   ├── wc-hooks.php              # Quita precios, override templates
│   └── data-seed.php             # Importa 30 productos WC + 6 testimonios
├── template-parts/
│   ├── nav.php / footer.php / cart-drawer.php
│   ├── section-{hero,beneficios,menu,how,testimonios,instagram,cta}.php
│   └── product-{card,modal}.php
├── woocommerce/
│   ├── single-product.php
│   └── archive-product.php
├── assets/
│   ├── js/{nav,menu,cart,carousel,reveal}.js
│   └── img/{favicon.svg,favicon.ico}
└── screenshot.png                # 1200×900
```

## Stack

- **WordPress** 6.0+ (classic theme, no FSE/blocks)
- **PHP** 7.4+
- **WooCommerce** 7.0+ (opcional pero recomendado: provee el admin para gestionar productos)
- **JS vanilla** puro (sin React, jQuery, ni librerías externas)
- **CSS** escrito a mano con variables (sin Sass/Tailwind)
- **Google Fonts**: Montserrat + Fraunces (vía CDN, preconnect)

## Activación

1. Copiá la carpeta `costa-frutal/` a `wp-content/themes/`.
2. Activá el theme desde **Apariencia → Themes**.
3. (Opcional pero recomendado) Instalá y activá **WooCommerce**.
4. En el primer switch el seed crea automáticamente:
   - 4 categorías WC: Jugos, Batidos, Helados, Postres.
   - 30 productos (con tamaños, endulzantes, emoji y tags).
   - 6 testimonios.
   - 8 posts de Instagram en el Customizer.
5. Andá a **Apariencia → Personalizar → Costa Frutal** y completá:
   - **Datos del local**: WhatsApp, email, IG, FB, horarios, zona.
   - **Hero**: título, subtítulo, eyebrow, texto de estrellas.
   - **Instagram**: ya viene con datos, podés editar emoji/caption/tone de cada uno.
6. En **Ajustes → Lectura**, dejá "Tu página de inicio muestra" en **Una página estática** y elegí "Inicio" (la home con el one-page).

## Flujo de pedido

1. Visitante abre el sitio → ve la one-page con todas las secciones.
2. Va a **Menú** → tabs por categoría, busca, hace click en un producto.
3. Se abre un **modal** con tamaños y endulzantes → click en "Agregar al pedido".
4. El item aparece en el **drawer** lateral (con FAB flotante si scrollea).
5. Ajusta cantidades. Click en "Enviar pedido por WhatsApp".
6. Se abre `wa.me/NUMERO` con el mensaje pre-armado.
7. El cliente envía. Costa Frutal responde y coordina entrega/pago.

## Personalización

- **Colores**: editá las variables CSS al inicio de `style.css` (`:root { --cf-lime-500, --cf-mango-500, ... }`).
- **Tipografía**: cambiar el `@import` en `inc/enqueue.php` y las `--cf-font-*` en `style.css`.
- **WhatsApp**: el número está en Customizer (Costa Frutal → Datos del local).
- **Secciones del footer**: registra widgets en **Apariencia → Widgets** (Footer 1, Footer 2) — si los activás, reemplazan las columnas hardcodeadas.
- **Menú de navegación del footer**: **Apariencia → Menús → crear menú y asignarlo a "Menú del footer"**.

## Datos editables

| Qué | Dónde |
|---|---|
| Productos (nombre, imagen, categoría, tags) | **Productos → Todos los productos** (WC) |
| Categorías del menú | **Productos → Categorías** |
| Testimonios | **Testimonios → Agregar** (CPT) |
| Posts de Instagram (8 tiles) | **Apariencia → Personalizar → Instagram** |
| Hero, WhatsApp, email, horarios, zona | **Apariencia → Personalizar → Costa Frutal** |

## Verificación

```bash
# Con wp-env (necesita Docker):
pnpm dlx @wordpress/env start

# Acceder:
# http://localhost:8888  (admin: admin / password)
# Activa el theme "Costa Frutal" en Apariencia → Themes
# Activá WooCommerce si querés gestión de productos
# Visitá la home y verificá el flujo completo
```

## Notas

- **WooCommerce está deshabilitado en el carrito/checkout**: si el cliente llega a `/cart` o `/checkout`, se redirige a la home.
- **Los precios se ocultan en el front** vía filter `woocommerce_get_price_html`.
- **El "Add to cart" de WC se desactiva**: usamos nuestro propio botón "Agregar al pedido" en cada card.
- **localStorage** persiste el carrito entre páginas (no entre dispositivos).
- **Sin comentarios en single product WC** (no se usa en el flujo de pedido).
