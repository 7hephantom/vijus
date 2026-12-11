# Victor Rumbo — Portafolio 2D y 3D

Portafolio oscuro y cinematográfico, con animaciones ligadas al scroll: "Del plano al recorrido."

**En línea:** https://7hephantom.github.io/vijus/

**Stack:** Next.js 16 (App Router) · React 19 · Tailwind CSS 4 · GSAP 3 + ScrollTrigger · Lenis · Lucide React

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run lint && npm run typecheck
```

**Publicación:** el sitio en línea sale de la rama `gh-pages`, que GitHub Pages sirve tal cual: una versión compilada del sitio que carga React, GSAP y Lenis desde jsDelivr. Si cambias el código de esta rama, esa versión hay que volver a generarla. Un cambio de imagen basta con hacerlo en `public/work/` aquí y en `work/` de `gh-pages`.

Otra opción es [Vercel](https://vercel.com): importar este repositorio y desplegar, sin configuración extra. Ahí `next/image` optimiza los renders de `/public/work` para cada tamaño de pantalla.

## Secciones

1. **Hero** (`HeroZoom.tsx`): tríptico Michelob · Corona · Victoria; al hacer scroll la cámara entra en el escenario de Corona.
2. **Proceso** (`ProcessSection.tsx`): Plano → Volumen → Recorrido con el proyecto de Pacífico (planta, exterior, interior).
3. **Enfoque** (`Manifesto.tsx`): frase y presentación de Victor.
4. **Proyectos 3D** (`SplitShowcase.tsx`): 6 activaciones; columna izquierda fijada, renders a pantalla completa a la derecha. Cada render abre su galería.
5. **Diseño 2D** (`WorkGrid2D.tsx`): Vinculación Financiera, Iconografía y Alquimia.
6. **Recorridos y contacto** (`FooterReveal.tsx`): "Camínalo antes" (recorrido por el pasillo de Smirnoff), "Hablemos de tu proyecto" y el pie con WhatsApp, correo y Behance (con botones de copiar).

La galería (`Gallery.tsx`) es común a todo el sitio: flechas, teclado (← → Esc), deslizar con el dedo y miniaturas.

## Editar contenido

- **Textos, proyectos y contacto:** `lib/content.ts`. Cada proyecto tiene título, activación, descripción, herramientas, portada (`cover`) e imágenes.
- **Currículum:** pon la URL del PDF en `CONTACT.cv` y aparece el enlace en el pie. Vacío, no se muestra.
- **Imágenes del hero, proceso y cierre:** `lib/media.ts`. `focus` es el `object-position` (qué parte del render queda en cuadro).
- **Renders:** `public/work/<proyecto>-<n>.jpg`. Salen del portafolio anterior, donde medían entre 236 y 1000 px de ancho:
  - Los renders 3D que medían 600 px o más están reescalados ×4 con IA (Real-ESRGAN) y reducidos a 2400 px.
  - Los renders 3D más chicos (430–500 px) son una mezcla 50/50 del reescalado con IA y uno normal. Con IA pura, los letreros pequeños salían nítidos pero con letras inventadas.
  - Los diseños 2D (Vinculación, Iconografía, Alquimia) son los originales sin tocar, porque la IA deformaba los textos de las interfaces.

  **Los renders y diseños originales en alta resolución siempre se verán mejor:** basta con reemplazar cada archivo con el mismo nombre (lo ideal, 2400–2560 px de ancho).

- **Colores:** tokens en `app/globals.css` → `bg-carbon`, `bg-asphalt`, `text-bone`, `text-smoke`, `text-accent` (el azul de Victor, aclarado para que tenga contraste sobre negro).

## Cómo están hechas las animaciones

- **Smooth scroll:** Lenis avanza con `gsap.ticker` y cada evento de scroll llama a `ScrollTrigger.update()`, así pins y scrubs van sincronizados al frame.
- **Limpieza:** cada componente crea sus tweens dentro de `gsap.context()` o `gsap.matchMedia()` y llama a `revert()` en la limpieza del efecto, lo que mata sus ScrollTriggers y retira los pin-spacers. Lenis se destruye y se quita del ticker al desmontar.
- **Máscaras de línea:** los títulos se mueven con `yPercent` dentro de `.line-mask`. `MASK_OFFSET = 130` porque la tipografía display tiene `line-height: 0.92`.
- **Split screen:** la columna izquierda se fija durante toda la altura de la derecha; cada render de 100vh activa su proyecto con un crossfade que respeta la dirección del scroll. En móvil no hay pin: cada render lleva su propio texto y botón de galería.
- **`prefers-reduced-motion`:** sin inercia en Lenis, sin zoom en hero y cierre, sin parallax ni grano animado.

> Regla práctica: no pongas clases `transition-transform` (ni `scale-*`/`translate-*` de Tailwind) en un elemento cuyo `transform` anima GSAP; pon el efecto hover en un elemento hijo.
