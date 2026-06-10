# Dr. InmunoLab — Sitio web

Sitio web estático para el laboratorio clínico **Dr. InmunoLab**, construido con
**React + TypeScript + Vite + Tailwind CSS + Framer Motion**.

🔗 **URL en producción:** https://lmiranda25.github.io/demo_inmunolab/

## ✨ Características

- **Home** animada (hero, estadísticas con contador, "por qué elegirnos", cómo funciona, análisis populares, testimonios y CTA).
- **Catálogo de análisis** con buscador (Fuse.js) y filtros por categoría.
- **Resultados en línea** — consulta tipo login (N° de orden + DNI) con visor de resultado e impresión/PDF.
  - 🔑 Demo: orden `12345`, DNI `11111111`.
- **Cotizador** — arma tu chequeo, ve el total y envía el pedido por **WhatsApp**.
- **Nosotros / Sedes**, **Blog** + detalle de artículo, **Contacto** (formulario que abre WhatsApp + mapa).
- Botón flotante de WhatsApp, navegación animada y transiciones entre páginas.

## 🛠️ Desarrollo local

```bash
npm install      # instalar dependencias
npm run dev      # servidor de desarrollo (http://localhost:5173/demo_inmunolab/)
npm run build    # compilar para producción (genera /dist)
npm run preview  # previsualizar el build de producción
```

## 🚀 Despliegue a GitHub Pages (manual)

> El proyecto usa **HashRouter**, por lo que funciona en GitHub Pages sin
> configuración extra de rutas. El `base` de Vite ya está fijado en
> `/demo_inmunolab/` (debe coincidir con el nombre del repositorio).

### 1) Subir el código al repositorio

```bash
git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/Lmiranda25/demo_inmunolab.git
git push -u origin main
```

### 2) Publicar el sitio

```bash
npm run deploy
```

Este comando compila el proyecto y publica la carpeta `dist` en la rama
`gh-pages` (usando el paquete `gh-pages`).

### 3) Activar GitHub Pages

En GitHub: **Settings → Pages → Build and deployment**
- **Source:** *Deploy from a branch*
- **Branch:** `gh-pages` / `/ (root)` → **Save**

En 1–2 minutos el sitio estará disponible en:
**https://lmiranda25.github.io/demo_inmunolab/**

> Cada vez que quieras actualizar el sitio: haz tus cambios, `git push` y vuelve a
> ejecutar `npm run deploy`.

## ⚙️ Configuración rápida

- **Datos de contacto / WhatsApp:** edita [`src/lib/site.ts`](src/lib/site.ts)
  (número de WhatsApp, teléfono, correo, dirección, redes sociales).
- **Catálogo y paquetes:** [`src/data/analisis.ts`](src/data/analisis.ts).
- **Sedes, testimonios y blog:** [`src/data/contenido.ts`](src/data/contenido.ts).
- **Resultados demo:** [`src/data/resultadosDemo.ts`](src/data/resultadosDemo.ts).
- **Colores de marca:** [`tailwind.config.js`](tailwind.config.js) (`brand.green`, `brand.blue`).

## 🖼️ Imágenes

- Logos e isotipo recreados en **SVG vectorial** (`public/favicon.svg`, `src/components/ui/Logo.tsx`, `public/img/isotipo.svg`).
- Fotos de ambiente descargadas con **licencia libre** (Pexels) a `public/img/photos/`
  para que **no dependan de terceros** ni se rompan en el futuro.

> ⚠️ Si cambias el nombre del repositorio, actualiza el `base` en
> `vite.config.ts`, el `homepage` en `package.json` y el `href` del favicon en
> `index.html`.
