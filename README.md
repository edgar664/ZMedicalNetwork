# Z Medical Network — Astro

Demo de la red de beneficios médicos, migrada a [Astro](https://astro.build) con TypeScript.

## Requisitos
- Node.js 22 o superior

## Uso
```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # genera /dist (sitio estático)
npm run preview   # sirve /dist
npm run check     # verificación de tipos
```

## Estructura
```
src/
├─ pages/index.astro          # Página única; compone las vistas
├─ layouts/Layout.astro       # <html>, <head>, metadatos
├─ components/
│  ├─ Header, Footer, Brand, Modal
│  ├─ DoctorCard, PageHeading, Steps, CheckList, NumberField
│  └─ views/                  # Inicio, Especialistas, Beneficios, Empresas, Medicos, Panel
├─ data/site.ts               # Especialidades, médicos, hospitales, aseguradoras, navegación
├─ lib/calc.ts                # Cálculos puros (ahorro, ingresos), usados en servidor y cliente
├─ scripts/
│  ├─ app.ts                  # Navegación por #hash, filtros, favoritos, simuladores
│  ├─ modals.ts               # Plantillas de los modales
│  └─ ui.ts                   # Helpers: $, escape, modal, toast
└─ styles/global.css          # Estilos originales
```

## Notas
- El HTML se genera en el build (SSR estático): el contenido se ve sin JavaScript.
- La navegación usa `#inicio`, `#especialistas`, etc., así que el botón atrás y los enlaces directos funcionan.
- Para cambiar médicos o especialidades, edita solo `src/data/site.ts`.
