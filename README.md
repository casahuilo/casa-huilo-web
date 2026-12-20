# Casa Huilo

Sitio web de Casa Huilo y Cafetería Amulén, construido con Vite, pnpm, JavaScript, CSS y Sanity CMS.

## Requisitos

- Node.js 20.19+ (o 22.12+)
- pnpm

## Empezar (web)

1. Copia `.env.example` a `.env.local` y completa tu `VITE_SANITY_PROJECT_ID` (si no lo configuras, el sitio funciona igualmente usando el contenido local de respaldo).
2. Instala dependencias e inicia el servidor de desarrollo:

```sh
pnpm install
pnpm dev
```

## Comandos

- `pnpm dev`: inicia el servidor local de desarrollo.
- `pnpm build`: genera la versión de producción en `dist/`.
- `pnpm preview`: previsualiza localmente la versión compilada.

## Panel de administración (Sanity Studio)

El panel para editar textos, fotos y videos vive en la carpeta `studio/`.

1. Copia `studio/.env.example` a `studio/.env.local` y agrega tu `SANITY_STUDIO_PROJECT_ID`.
2. Instala dependencias e inicia sesión en la CLI de Sanity (solo la primera vez):

```sh
pnpm --dir studio install
pnpm --dir studio exec sanity login
```

3. *(Opcional)* Carga el contenido e imágenes iniciales en Sanity:

```sh
pnpm --dir studio seed
```

4. Para probarlo en local (`http://localhost:3333`):

```sh
pnpm --dir studio dev
```

5. Para publicarlo gratis en Sanity (`*.sanity.studio`):

```sh
pnpm --dir studio deploy
```

> Para dar acceso a la clienta, invítala desde [sanity.io/manage](https://www.sanity.io/manage) → **Members** con el rol **Editor**.

## Despliegue en Vercel

1. En **Settings → Environment Variables** agrega:
   - `VITE_SANITY_PROJECT_ID`: tu Project ID de Sanity.
   - `VITE_SANITY_DATASET`: `production`.
2. En **Sanity → API → CORS origins**, agrega tu dominio de producción de Vercel (sin *Allow credentials*) y `http://localhost:5173` para desarrollo local.

## Estructura

- `index.html`, `src/main.js`, `src/style.css`: página de Casa Huilo (carrusel, mapa, pestañas de servicios/habitaciones, contacto y galería con fotos y videos).
- `amulen.html`, `src/amulen.js`, `src/amulen.css`: página de Cafetería Amulén (portada, horario, carrusel y ubicación).
- `src/carousel.js`: módulo compartido de carrusel con soporte táctil (*swipe*).
- `src/sanity.js`: cliente de Sanity, caché ligera en `sessionStorage`, optimización automática de imágenes, conversión de enlaces de YouTube y sanitización.
- `src/defaultContent.js`: contenido local de respaldo.
- `public/`: logos e imágenes locales de respaldo optimizadas (JPG).
- `studio/`: configuración y esquemas en español de Sanity Studio (`casaHuilo`, `amulen`, `photoItem`, `videoItem`) y script de carga inicial (`seed.mjs`).
