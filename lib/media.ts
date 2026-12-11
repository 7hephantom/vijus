/**
 * Every render on the page lives in /public/work. The files are upscaled
 * versions (Real-ESRGAN, ×4) of the images in Victor's previous portfolio:
 * swap in the original renders with the same file names whenever they exist.
 */
export type Media = {
  src: string;
  alt: string;
  /** CSS object-position, e.g. "50% 60%" */
  focus?: string;
};

export const work = (name: string, alt: string, focus?: string): Media => ({
  src: `/work/${name}.jpg`,
  alt,
  focus,
});

/** Hero triptych: two night renders flank the Corona stage the zoom flies into. */
export const HERO_FRAMES: Media[] = [
  work("michelob-0", "Stand de Michelob Ultra de noche, con la M iluminada en neón azul", "50% 50%"),
  work(
    "corona-1",
    "Escenario de Corona con una botella monumental entre haces de luz y mesas frente a una cancha",
    "50% 52%",
  ),
  work("victoria-0", "Stand de Victoria de noche, con máquina de golpe y muro de producto", "50% 50%"),
];

/** Point the hero zoom flies into: the Corona bottle. */
export const HERO_ZOOM_ORIGIN = "50% 52%";

/** One project followed from plan to render. */
export const PROCESS_MEDIA: Media[] = [
  work("pacifico-4", "Vista en planta del stand de Pacífico, con palmeras y escalones de madera", "60% 50%"),
  work("pacifico-3", "Exterior del stand de Pacífico entre edificios, a la hora dorada", "50% 55%"),
  work("pacifico-1", "Interior del stand de Pacífico iluminado en amarillo, con muro de latas", "62% 50%"),
];

export const MANIFESTO_MEDIA: Media = work(
  "michelob-1",
  "Bar de Michelob Ultra de noche, con letreros de neón y pantallas",
  "48% 50%",
);

/** "Walk it before it exists": the dolly runs down the Smirnoff corridor of lights. */
export const WALKTHROUGH_MEDIA: Media = work(
  "smirnoff-4",
  "Pasillo de la activación de Smirnoff con marcos de luces y papel picado al atardecer",
  "50% 55%",
);

/** Closing triptych: lights come on before the contact call. */
export const CLOSING_FRAMES: Media[] = [
  work("michelob-2", "Barra de Michelob Ultra iluminada en rojo y azul", "50% 50%"),
  work("victoria-4", "Stand de Victoria de noche visto de frente", "50% 55%"),
  work("michelob-6", "Zona Superior Access de Michelob Ultra con gradas blancas y neón", "50% 50%"),
];
