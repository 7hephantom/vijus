import { PROCESS_MEDIA, work, type Media } from "./media";

export const NAV_LINKS = [
  { label: "Proceso", href: "#proceso" },
  { label: "Proyectos 3D", href: "#proyectos" },
  { label: "Diseño 2D", href: "#diseno-2d" },
  { label: "Contacto", href: "#contacto" },
] as const;

export type ProcessStep = {
  title: string;
  body: string;
  caption: string;
  media: Media;
};

export const PROCESS_STEPS: ProcessStep[] = [
  {
    title: "Plano",
    body: "Todo empieza en planta: proporciones, circulación y puntos de marca se resuelven antes de levantar un solo muro.",
    caption: "Planta — Pacífico −9°C",
    media: PROCESS_MEDIA[0],
  },
  {
    title: "Volumen",
    body: "El espacio se modela en Blender a escala real: estructura, mobiliario, gráficos y materiales, listos para producción.",
    caption: "Modelado — Blender",
    media: PROCESS_MEDIA[1],
  },
  {
    title: "Recorrido",
    body: "Luz, cámara y render en Unreal Engine, para que la marca recorra su activación antes de construirla.",
    caption: "Render — Unreal Engine",
    media: PROCESS_MEDIA[2],
  },
];

export type Project = {
  id: string;
  title: string;
  /** Name of the activation or piece. */
  sub: string;
  body: string;
  tools: string[];
  /** Index of the image shown full-bleed in the list. */
  cover: number;
  images: Media[];
};

const gallery = (id: string, title: string, sub: string, count: number, focus: Record<number, string> = {}) =>
  Array.from({ length: count }, (_, index) =>
    work(`${id}-${index}`, `${title}, ${sub}: render ${index + 1} de ${count}`, focus[index]),
  );

export const PROJECTS_3D: Project[] = [
  {
    id: "michelob",
    title: "Michelob Ultra",
    sub: "Beer Garden Mundial",
    body: "Beer garden para el Mundial: barra perimetral en neón, pantallas para los partidos y una zona Superior Access con gradas propias.",
    tools: ["Blender", "Unreal Engine", "Photoshop"],
    cover: 4,
    images: gallery("michelob", "Michelob Ultra", "Beer Garden Mundial", 7, { 4: "58% 50%" }),
  },
  {
    id: "corona",
    title: "Corona",
    sub: "Photo Opportunity Six Flags",
    body: "Espacios para la foto con temática futbolera: escenario giratorio, botella monumental, banca de jugadores y una portería con sillones de balón.",
    tools: ["Blender", "Unreal Engine", "Illustrator", "Photoshop"],
    cover: 2,
    images: gallery("corona", "Corona", "Photo Opportunity Six Flags", 4, { 2: "50% 58%" }),
  },
  {
    id: "smirnoff",
    title: "Smirnoff",
    sub: "Juntos somos más mexas",
    body: "Una feria mexicana completa: arco de bienvenida, pasillo de luces, carritos, barras y photo opportunities con papel picado.",
    tools: ["Blender", "Unreal Engine", "Illustrator", "Photoshop"],
    cover: 0,
    images: gallery("smirnoff", "Smirnoff", "Juntos somos más mexas", 9, { 0: "50% 50%" }),
  },
  {
    id: "victoria",
    title: "Victoria",
    sub: "Con mucho Box",
    body: "Stand con temática de box: máquina de golpe con marcador, ring de malla y muro de producto en rojo y dorado.",
    tools: ["Blender", "Unreal Engine", "Illustrator", "Photoshop"],
    cover: 1,
    images: gallery("victoria", "Victoria", "Con mucho Box", 5, { 1: "52% 55%" }),
  },
  {
    id: "pacifico",
    title: "Pacífico",
    sub: "Experiencia −9°C",
    body: "Cabina temática de la cerveza del Pacífico: fachada amarilla, palmeras y un interior dedicado a la temperatura ideal.",
    tools: ["Blender", "Unreal Engine", "Photoshop"],
    cover: 0,
    images: gallery("pacifico", "Pacífico", "Experiencia −9°C", 5, { 0: "38% 50%" }),
  },
  {
    id: "stella",
    title: "Stella Artois",
    sub: "Zona Stella",
    body: "Jardín al aire libre con barra, sombrillas y mesas de picnic: una zona de descanso con la elegancia de la marca.",
    tools: ["Blender", "Unreal Engine", "Photoshop"],
    cover: 0,
    images: gallery("stella", "Stella Artois", "Zona Stella", 3, { 0: "42% 60%" }),
  },
];

export const PROJECTS_2D: Project[] = [
  {
    id: "vinculacion",
    title: "Vinculación Financiera",
    sub: "Mockups · Banners",
    body: "Banners, roll-ups y mockups de stand para una marca financiera.",
    tools: ["Illustrator", "Photoshop"],
    cover: 0,
    images: gallery("vinculacion", "Vinculación Financiera", "Mockups y banners", 4),
  },
  {
    id: "iconografia",
    title: "Iconografía",
    sub: "Terminal Punto de Venta",
    body: "Sistema de íconos para la interfaz de una terminal punto de venta.",
    tools: ["Illustrator", "Photoshop"],
    cover: 0,
    images: gallery("iconografia", "Iconografía", "Terminal Punto de Venta", 3),
  },
  {
    id: "alquimia",
    title: "Alquimia",
    sub: "Social Media",
    body: "Piezas para redes sociales de una tarjeta de pagos.",
    tools: ["Illustrator", "Photoshop"],
    cover: 0,
    images: gallery("alquimia", "Alquimia", "Social Media", 2),
  },
];

export const TOOLS = ["Blender", "Unreal Engine", "Illustrator", "Photoshop"] as const;

export const pad = (n: number) => String(n).padStart(2, "0");

export const CONTACT = {
  name: "Victor Rumbo",
  legalName: "Victor Justino Rumbo Rumbo",
  phone: "+52 55 1341 8681",
  email: "vic.vijus@gmail.com",
  behance: "https://www.behance.net/victorrumbor",
  behanceLabel: "behance.net/victorrumbor",
  /** Link to the CV as a PDF. Empty hides every CV link on the page. */
  cv: "",
};

/** WhatsApp chat with a ready-written first message. */
export const whatsapp = (text = "Hola Victor, vi tu portafolio y quiero cotizar un proyecto.") =>
  `https://wa.me/525513418681?text=${encodeURIComponent(text)}`;
