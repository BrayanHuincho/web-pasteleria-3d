# Nubelia · Pastelería artesanal

**🌐 Ver sitio en vivo: [web-pasteleria-3d.vercel.app](https://web-pasteleria-3d.vercel.app)**

Tienda web de pastelería con torta 3D interactiva, carrito de compras, "Arma tu torta" y programación de entregas con pedido por WhatsApp.

> **Sitio de demostración.** Este proyecto es una web de portafolio para una pastelería ficticia. Los productos, precios, datos de contacto y pedidos son de ejemplo; ningún pedido se procesa de forma real.

![Vista previa](docs/preview.jpg)

## Características

- **Torta 3D** construida con Three.js que acompaña el scroll y se separa capa por capa.
- **Animaciones** de entrada y ligadas al scroll con GSAP y scroll suave con Lenis.
- **Tienda** con filtros por categoría y buscador.
- **Arma tu torta:** configurador con precio calculado en vivo.
- **Carrito** persistente en `localStorage`, con panel lateral (hoja inferior en celular).
- **Programación de entrega:** selector de día y hora que respeta el horario, la anticipación mínima y los días de atención.
- **Pedido por WhatsApp:** el carrito genera un mensaje listo para enviar, sin backend.
- **Diseño responsive** y pruebas automáticas de la lógica de negocio.

## Tecnologías

| Herramienta | Uso |
| --- | --- |
| [Astro 7](https://astro.build) | Framework y generación del sitio estático |
| TypeScript | Tipado de todo el código |
| [Three.js](https://threejs.org) | Escena 3D |
| [GSAP](https://gsap.com) | Animaciones y coreografía del scroll |
| [Lenis](https://lenis.darkroom.engineering) | Scroll suave |
| [Vitest](https://vitest.dev) + happy-dom | Pruebas automáticas |

## Estructura del proyecto

```
├─ public/            favicon y fotos de productos
├─ src/
│  ├─ components/     un componente Astro por sección
│  ├─ config/         datos del negocio: WhatsApp, horario, delivery, pagos
│  ├─ data/           catálogo, opciones de torta y textos
│  ├─ features/       carrito, tienda, constructor de tortas y navegación
│  ├─ layouts/        documento HTML base
│  ├─ lib/            utilidades: formato, horarios, mensaje de WhatsApp
│  ├─ motion/         scroll suave y coreografía de animaciones
│  ├─ pages/          index.astro
│  ├─ scene/          escena 3D: materiales, piezas, torta y escenario
│  ├─ styles/         tokens de diseño y estilos por componente
│  └─ main.ts         punto de entrada del cliente
├─ tests/             pruebas de carrito, formato y horarios
├─ astro.config.mjs
└─ vitest.config.ts
```

## Cómo ejecutarlo

Requisitos: Node.js 22.23.4 o superior (requerido por Astro 7).

```bash
npm install      # instala las dependencias
npm run dev      # servidor de desarrollo en http://localhost:4321
npm run build    # genera el sitio estático en dist/
npm run preview  # sirve la compilación localmente
npm run check    # verificación de tipos
npm test         # pruebas automáticas
```

Los datos del negocio se editan en `src/config/business.ts` y el catálogo en `src/data/catalog.ts`.

## Despliegue en Vercel

1. Sube el repositorio a GitHub.
2. En Vercel, elige **Add New → Project** e importa el repositorio.
3. Configura:
   - **Framework Preset:** Astro
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Pulsa **Deploy**.

El sitio es completamente estático, por lo que no necesita variables de entorno ni adaptador de servidor.

## Licencia

Distribuido bajo la licencia MIT. Consulta [LICENSE](LICENSE). © 2026 Brayan Huincho.
