// entry.tsx
import { createRoot } from "react-dom/client";

// ../../../../../../home/user/victor-rumbo/components/SmoothScroll.tsx
import { createContext, useContext, useEffect as useEffect2, useMemo, useRef } from "react";
import Lenis from "lenis";

// ../../../../../../home/user/victor-rumbo/lib/gsap.ts
import { useEffect, useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
}
var useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;
var prefersReducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var MASK_OFFSET = 130;

// ../../../../../../home/user/victor-rumbo/components/SmoothScroll.tsx
import { jsx } from "react/jsx-runtime";
var SmoothScrollContext = createContext(null);
function useSmoothScroll() {
  const api = useContext(SmoothScrollContext);
  if (!api) throw new Error("useSmoothScroll must be used inside <SmoothScroll>");
  return api;
}
function SmoothScroll({ children }) {
  const lenisRef = useRef(null);
  useEffect2(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: !prefersReducedMotion(),
      wheelMultiplier: 0.9,
      touchMultiplier: 1.4
    });
    lenisRef.current = lenis;
    const onScroll = () => ScrollTrigger.update();
    lenis.on("scroll", onScroll);
    const tick = (time) => lenis.raf(time * 1e3);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) ScrollTrigger.refresh();
    });
    return () => {
      cancelled = true;
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.off("scroll", onScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);
  const api = useMemo(
    () => ({
      scrollTo: (target, options) => {
        const lenis = lenisRef.current;
        if (lenis) {
          lenis.scrollTo(target, { duration: 1.8, ...options });
          return;
        }
        const el = typeof target === "string" ? document.querySelector(target) : target;
        if (typeof el === "number") window.scrollTo({ top: el });
        else el?.scrollIntoView();
      },
      stop: () => lenisRef.current?.stop(),
      start: () => lenisRef.current?.start()
    }),
    []
  );
  return /* @__PURE__ */ jsx(SmoothScrollContext.Provider, { value: api, children });
}

// ../../../../../../home/user/victor-rumbo/components/Gallery.tsx
import { createContext as createContext3, useCallback, useContext as useContext3, useEffect as useEffect3, useRef as useRef2, useState } from "react";

// shims/image.tsx
import { jsx as jsx2 } from "react/jsx-runtime";
function Image({ src, alt, fill, preload, loading, style, className }) {
  const local = src.startsWith("/") ? `.${src}` : src;
  return /* @__PURE__ */ jsx2(
    "img",
    {
      src: local,
      alt,
      loading: preload ? "eager" : loading ?? "lazy",
      fetchPriority: preload ? "high" : void 0,
      decoding: "async",
      className,
      style: fill ? { position: "absolute", inset: 0, width: "100%", height: "100%", ...style } : style
    }
  );
}

// ../../../../../../home/user/victor-rumbo/node_modules/clsx/dist/clsx.mjs
function r(e) {
  var t, f, n = "";
  if ("string" == typeof e || "number" == typeof e) n += e;
  else if ("object" == typeof e) if (Array.isArray(e)) {
    var o = e.length;
    for (t = 0; t < o; t++) e[t] && (f = r(e[t])) && (n && (n += " "), n += f);
  } else for (f in e) e[f] && (n && (n += " "), n += f);
  return n;
}
function clsx() {
  for (var e, t, f = 0, n = "", o = arguments.length; f < o; f++) (e = arguments[f]) && (t = r(e)) && (n && (n += " "), n += t);
  return n;
}
var clsx_default = clsx;

// ../../../../../../home/user/victor-rumbo/node_modules/lucide-react/dist/esm/createLucideIcon.mjs
import { forwardRef as forwardRef2, createElement as createElement3 } from "react";

// ../../../../../../home/user/victor-rumbo/node_modules/lucide-react/dist/esm/shared/src/utils/toKebabCase.mjs
var toKebabCase = (value) => (value.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g) ?? []).join("-").toLowerCase();

// ../../../../../../home/user/victor-rumbo/node_modules/lucide-react/dist/esm/shared/src/utils/toLucideIconData.mjs
function toLucideIconData(iconName, iconNode, aliases = []) {
  if (iconNode == null) {
    throw new Error("[lucide]: iconNode is required when icon name is used");
  }
  return {
    name: toKebabCase(iconName),
    size: 24,
    node: iconNode,
    ...aliases.length > 0 ? { aliases } : {}
  };
}

// ../../../../../../home/user/victor-rumbo/node_modules/lucide-react/dist/esm/shared/src/utils/toCamelCase.mjs
var toCamelCase = (string) => {
  let out = "";
  let upperNext = false;
  for (const ch of string) {
    if (ch === "-" || ch === "_" || ch <= " ") {
      upperNext = out.length > 0;
      continue;
    }
    if (out.length === 0) {
      out += ch.toLowerCase();
    } else {
      out += upperNext ? ch.toUpperCase() : ch;
    }
    upperNext = false;
  }
  return out;
};

// ../../../../../../home/user/victor-rumbo/node_modules/lucide-react/dist/esm/shared/src/utils/toPascalCase.mjs
var toPascalCase = (string) => {
  const camelCase = toCamelCase(string);
  return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
};

// ../../../../../../home/user/victor-rumbo/node_modules/lucide-react/dist/esm/Icon.mjs
import { forwardRef, createElement as createElement2 } from "react";

// ../../../../../../home/user/victor-rumbo/node_modules/lucide-react/dist/esm/shared/src/utils/mergeClasses.mjs
var mergeClasses = (...classes) => {
  const tokens = /* @__PURE__ */ new Set();
  for (const cls of classes) {
    if (typeof cls !== "string") continue;
    for (const token of cls.split(/\s+/)) {
      if (token) tokens.add(token);
    }
  }
  return [...tokens].join(" ");
};

// ../../../../../../home/user/victor-rumbo/node_modules/lucide-react/dist/esm/shared/src/build/defaultAttributes.mjs
var defaultAttributes = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": 2,
  "stroke-linecap": "round",
  "stroke-linejoin": "round"
};

// ../../../../../../home/user/victor-rumbo/node_modules/lucide-react/dist/esm/shared/src/build/buildLucideIconNode.mjs
function isDefined(value) {
  return value !== null && value !== void 0;
}
function buildLucideIconNode(icon, params = {}) {
  const attributeNames = params.attributeNames ?? {};
  const getAttributeName = (attributeName) => attributeNames[attributeName] ?? attributeName;
  const viewBoxWidth = icon.size ?? icon.width ?? defaultAttributes["width"];
  const viewBoxHeight = icon.size ?? icon.height ?? defaultAttributes["height"];
  const aliasClassNames = icon.aliases?.filter((alias) => typeof alias === "string" && alias.trim() !== "").map((alias) => `lucide-${alias}`) ?? [];
  const iconClassNames = [...icon.name ? [`lucide-${icon.name}`] : [], ...aliasClassNames];
  const classNamesFromClassName = params.className?.split(" ").filter(Boolean) ?? [];
  const className = params.includeDefaultClasses === false ? mergeClasses(...classNamesFromClassName) : mergeClasses("lucide", ...iconClassNames, ...classNamesFromClassName);
  let calculatedStrokeWidth = params.strokeWidth ?? defaultAttributes["stroke-width"];
  if (params.absoluteStrokeWidth) {
    const scaled = Number(calculatedStrokeWidth) * Number(icon.size ?? icon.width ?? defaultAttributes["width"]) / Number(params.size ?? params.width ?? defaultAttributes["width"]);
    if (Number.isFinite(scaled)) calculatedStrokeWidth = scaled;
  }
  const attributes = {
    ...Object.entries(defaultAttributes).reduce((attrs, [attrName, value]) => {
      attrs[getAttributeName(attrName)] = value;
      return attrs;
    }, {}),
    ..."color" in params && params.color && {
      [getAttributeName("stroke")]: params.color
    },
    ..."size" in params && isDefined(params.size) && {
      [getAttributeName("width")]: params.size,
      [getAttributeName("height")]: params.size
    },
    ..."width" in params && isDefined(params.width) && {
      [getAttributeName("width")]: params.width
    },
    ..."height" in params && isDefined(params.height) && {
      [getAttributeName("height")]: params.height
    },
    [getAttributeName("stroke-width")]: calculatedStrokeWidth,
    ...className && {
      [getAttributeName("class")]: className
    },
    [getAttributeName("viewBox")]: `0 0 ${viewBoxWidth} ${viewBoxHeight}`,
    ...params.hasA11yProp === false ? {
      [getAttributeName("aria-hidden")]: "true"
    } : {},
    ..."attributes" in params && params.attributes
  };
  return [
    "svg",
    attributes,
    icon.node.map((child) => {
      const [name, attrs, children] = child;
      const nextAttrs = params.nonScalingStroke ? { [getAttributeName("vector-effect")]: "non-scaling-stroke", ...attrs } : attrs;
      return children ? [name, nextAttrs, children] : [name, nextAttrs];
    })
  ];
}

// ../../../../../../home/user/victor-rumbo/node_modules/lucide-react/dist/esm/shared/src/build/buildLucideIconForReact.mjs
function buildLucideIconForReact(icon, params = {}) {
  return buildLucideIconNode(icon, {
    ...params,
    attributeNames: {
      ...params.attributeNames,
      class: "className",
      "stroke-width": "strokeWidth",
      "stroke-linecap": "strokeLinecap",
      "stroke-linejoin": "strokeLinejoin",
      "vector-effect": "vectorEffect"
    }
  });
}

// ../../../../../../home/user/victor-rumbo/node_modules/lucide-react/dist/esm/shared/src/utils/hasA11yProp.mjs
var hasA11yProp = (props) => {
  if (props == null || typeof props !== "object") {
    return false;
  }
  for (const prop in props) {
    if (Object.prototype.hasOwnProperty.call(props, prop) && (prop.startsWith("aria-") || prop === "role" || prop === "title") && props[prop] != null) {
      return true;
    }
  }
  return false;
};

// ../../../../../../home/user/victor-rumbo/node_modules/lucide-react/dist/esm/context.mjs
import { createContext as createContext2, useContext as useContext2, useMemo as useMemo2, createElement } from "react";
var LucideContext = createContext2({});
var useLucideContext = () => useContext2(LucideContext);

// ../../../../../../home/user/victor-rumbo/node_modules/lucide-react/dist/esm/Icon.mjs
var Icon = forwardRef(
  ({
    color,
    size,
    width,
    height,
    strokeWidth,
    absoluteStrokeWidth,
    nonScalingStroke,
    className = "",
    children,
    iconNode = [],
    icon = {
      node: iconNode,
      aliases: [],
      size: 24
    },
    ...rest
  }, ref) => {
    const {
      size: contextSize = 24,
      strokeWidth: contextStrokeWidth = 2,
      absoluteStrokeWidth: contextAbsoluteStrokeWidth = false,
      nonScalingStroke: contextNonScalingStroke = false,
      color: contextColor = "currentColor",
      className: contextClass = ""
    } = useLucideContext() ?? {};
    const hasAccessibleProp = hasA11yProp(rest);
    const [name, svgAttributes, builtIconNode = []] = buildLucideIconForReact(icon, {
      color: color ?? contextColor,
      width: width ?? size ?? contextSize,
      height: height ?? size ?? contextSize,
      strokeWidth: strokeWidth ?? contextStrokeWidth,
      absoluteStrokeWidth: absoluteStrokeWidth ?? contextAbsoluteStrokeWidth,
      nonScalingStroke: nonScalingStroke ?? contextNonScalingStroke,
      className: mergeClasses(contextClass, className),
      hasA11yProp: hasAccessibleProp,
      attributes: rest
    });
    return createElement2(
      name,
      {
        ref,
        ...svgAttributes
      },
      [
        ...builtIconNode.map(([tag, attrs]) => createElement2(tag, attrs)),
        ...Array.isArray(children) ? children : [children]
      ]
    );
  }
);

// ../../../../../../home/user/victor-rumbo/node_modules/lucide-react/dist/esm/createLucideIcon.mjs
function createLucideIcon(iconDataOrName, iconNode = [], aliases = []) {
  const iconData = typeof iconDataOrName === "string" ? toLucideIconData(iconDataOrName, iconNode, aliases) : iconDataOrName;
  const Component = forwardRef2(
    ({ className, ...props }, ref) => createElement3(Icon, {
      ref,
      icon: iconData,
      className,
      ...props
    })
  );
  if (iconData.name) {
    Component.displayName = toPascalCase(iconData.name);
  }
  return Component;
}

// ../../../../../../home/user/victor-rumbo/node_modules/lucide-react/dist/esm/icons/arrow-left.mjs
var __iconData = {
  name: "arrow-left",
  size: 24,
  node: [
    ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
    ["path", { d: "M19 12H5", key: "x3x0zl" }]
  ]
};
__iconData.node;
var ArrowLeft = createLucideIcon(__iconData);

// ../../../../../../home/user/victor-rumbo/node_modules/lucide-react/dist/esm/icons/arrow-right.mjs
var __iconData2 = {
  name: "arrow-right",
  size: 24,
  node: [
    ["path", { d: "M5 12h14", key: "1ays0h" }],
    ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
  ]
};
__iconData2.node;
var ArrowRight = createLucideIcon(__iconData2);

// ../../../../../../home/user/victor-rumbo/node_modules/lucide-react/dist/esm/icons/arrow-up-right.mjs
var __iconData3 = {
  name: "arrow-up-right",
  size: 24,
  node: [
    ["path", { d: "M7 7h10v10", key: "1tivn9" }],
    ["path", { d: "M7 17 17 7", key: "1vkiza" }]
  ]
};
__iconData3.node;
var ArrowUpRight = createLucideIcon(__iconData3);

// ../../../../../../home/user/victor-rumbo/node_modules/lucide-react/dist/esm/icons/arrow-up.mjs
var __iconData4 = {
  name: "arrow-up",
  size: 24,
  node: [
    ["path", { d: "m5 12 7-7 7 7", key: "hav0vg" }],
    ["path", { d: "M12 19V5", key: "x0mq9r" }]
  ]
};
__iconData4.node;
var ArrowUp = createLucideIcon(__iconData4);

// ../../../../../../home/user/victor-rumbo/node_modules/lucide-react/dist/esm/icons/expand.mjs
var __iconData5 = {
  name: "expand",
  size: 24,
  node: [
    ["path", { d: "m15 15 6 6", key: "1s409w" }],
    ["path", { d: "m15 9 6-6", key: "ko1vev" }],
    ["path", { d: "M21 16v5h-5", key: "1ck2sf" }],
    ["path", { d: "M21 8V3h-5", key: "1qoq8a" }],
    ["path", { d: "M3 16v5h5", key: "1t08am" }],
    ["path", { d: "m3 21 6-6", key: "wwnumi" }],
    ["path", { d: "M3 8V3h5", key: "1ln10m" }],
    ["path", { d: "M9 9 3 3", key: "v551iv" }]
  ]
};
__iconData5.node;
var Expand = createLucideIcon(__iconData5);

// ../../../../../../home/user/victor-rumbo/node_modules/lucide-react/dist/esm/icons/x.mjs
var __iconData6 = {
  name: "x",
  size: 24,
  node: [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
  ]
};
__iconData6.node;
var X = createLucideIcon(__iconData6);

// ../../../../../../home/user/victor-rumbo/lib/media.ts
var work = (name, alt, focus) => ({
  src: `/work/${name}.jpg`,
  alt,
  focus
});
var HERO_FRAMES = [
  work("michelob-0", "Stand de Michelob Ultra de noche, con la M iluminada en ne\xF3n azul", "50% 50%"),
  work(
    "corona-1",
    "Escenario de Corona con una botella monumental entre haces de luz y mesas frente a una cancha",
    "50% 52%"
  ),
  work("victoria-0", "Stand de Victoria de noche, con m\xE1quina de golpe y muro de producto", "50% 50%")
];
var HERO_ZOOM_ORIGIN = "50% 52%";
var PROCESS_MEDIA = [
  work("pacifico-4", "Vista en planta del stand de Pac\xEDfico, con palmeras y escalones de madera", "60% 50%"),
  work("pacifico-3", "Exterior del stand de Pac\xEDfico entre edificios, a la hora dorada", "50% 55%"),
  work("pacifico-1", "Interior del stand de Pac\xEDfico iluminado en amarillo, con muro de latas", "62% 50%")
];
var MANIFESTO_MEDIA = work(
  "michelob-1",
  "Bar de Michelob Ultra de noche, con letreros de ne\xF3n y pantallas",
  "48% 50%"
);
var WALKTHROUGH_MEDIA = work(
  "smirnoff-4",
  "Pasillo de la activaci\xF3n de Smirnoff con marcos de luces y papel picado al atardecer",
  "50% 55%"
);
var CLOSING_FRAMES = [
  work("michelob-2", "Barra de Michelob Ultra iluminada en rojo y azul", "50% 50%"),
  work("victoria-4", "Stand de Victoria de noche visto de frente", "50% 55%"),
  work("michelob-6", "Zona Superior Access de Michelob Ultra con gradas blancas y ne\xF3n", "50% 50%")
];

// ../../../../../../home/user/victor-rumbo/lib/content.ts
var NAV_LINKS = [
  { label: "Proceso", href: "#proceso" },
  { label: "Proyectos 3D", href: "#proyectos" },
  { label: "Dise\xF1o 2D", href: "#diseno-2d" },
  { label: "Contacto", href: "#contacto" }
];
var PROCESS_STEPS = [
  {
    title: "Plano",
    body: "Todo empieza en planta: proporciones, circulaci\xF3n y puntos de marca se resuelven antes de levantar un solo muro.",
    caption: "Planta \u2014 Pac\xEDfico \u22129\xB0C",
    media: PROCESS_MEDIA[0]
  },
  {
    title: "Volumen",
    body: "El espacio se modela en Blender a escala real: estructura, mobiliario, gr\xE1ficos y materiales, listos para producci\xF3n.",
    caption: "Modelado \u2014 Blender",
    media: PROCESS_MEDIA[1]
  },
  {
    title: "Recorrido",
    body: "Luz, c\xE1mara y render en Unreal Engine, para que la marca recorra su activaci\xF3n antes de construirla.",
    caption: "Render \u2014 Unreal Engine",
    media: PROCESS_MEDIA[2]
  }
];
var gallery = (id, title, sub, count, focus = {}) => Array.from(
  { length: count },
  (_, index) => work(`${id}-${index}`, `${title}, ${sub}: render ${index + 1} de ${count}`, focus[index])
);
var PROJECTS_3D = [
  {
    id: "michelob",
    title: "Michelob Ultra",
    sub: "Beer Garden Mundial",
    body: "Beer garden para el Mundial: barra perimetral en ne\xF3n, pantallas para los partidos y una zona Superior Access con gradas propias.",
    tools: ["Blender", "Unreal Engine", "Photoshop"],
    cover: 4,
    images: gallery("michelob", "Michelob Ultra", "Beer Garden Mundial", 7, { 4: "58% 50%" })
  },
  {
    id: "corona",
    title: "Corona",
    sub: "Photo Opportunity Six Flags",
    body: "Espacios para la foto con tem\xE1tica futbolera: escenario giratorio, botella monumental, banca de jugadores y una porter\xEDa con sillones de bal\xF3n.",
    tools: ["Blender", "Unreal Engine", "Illustrator", "Photoshop"],
    cover: 2,
    images: gallery("corona", "Corona", "Photo Opportunity Six Flags", 4, { 2: "50% 58%" })
  },
  {
    id: "smirnoff",
    title: "Smirnoff",
    sub: "Juntos somos m\xE1s mexas",
    body: "Una feria mexicana completa: arco de bienvenida, pasillo de luces, carritos, barras y photo opportunities con papel picado.",
    tools: ["Blender", "Unreal Engine", "Illustrator", "Photoshop"],
    cover: 0,
    images: gallery("smirnoff", "Smirnoff", "Juntos somos m\xE1s mexas", 9, { 0: "50% 50%" })
  },
  {
    id: "victoria",
    title: "Victoria",
    sub: "Con mucho Box",
    body: "Stand con tem\xE1tica de box: m\xE1quina de golpe con marcador, ring de malla y muro de producto en rojo y dorado.",
    tools: ["Blender", "Unreal Engine", "Illustrator", "Photoshop"],
    cover: 1,
    images: gallery("victoria", "Victoria", "Con mucho Box", 5, { 1: "52% 55%" })
  },
  {
    id: "pacifico",
    title: "Pac\xEDfico",
    sub: "Experiencia \u22129\xB0C",
    body: "Cabina tem\xE1tica de la cerveza del Pac\xEDfico: fachada amarilla, palmeras y un interior dedicado a la temperatura ideal.",
    tools: ["Blender", "Unreal Engine", "Photoshop"],
    cover: 0,
    images: gallery("pacifico", "Pac\xEDfico", "Experiencia \u22129\xB0C", 5, { 0: "38% 50%" })
  },
  {
    id: "stella",
    title: "Stella Artois",
    sub: "Zona Stella",
    body: "Jard\xEDn al aire libre con barra, sombrillas y mesas de picnic: una zona de descanso con la elegancia de la marca.",
    tools: ["Blender", "Unreal Engine", "Photoshop"],
    cover: 0,
    images: gallery("stella", "Stella Artois", "Zona Stella", 3, { 0: "42% 60%" })
  }
];
var PROJECTS_2D = [
  {
    id: "vinculacion",
    title: "Vinculaci\xF3n Financiera",
    sub: "Mockups \xB7 Banners",
    body: "Banners, roll-ups y mockups de stand para una marca financiera.",
    tools: ["Illustrator", "Photoshop"],
    cover: 0,
    images: gallery("vinculacion", "Vinculaci\xF3n Financiera", "Mockups y banners", 4)
  },
  {
    id: "iconografia",
    title: "Iconograf\xEDa",
    sub: "Terminal Punto de Venta",
    body: "Sistema de \xEDconos para la interfaz de una terminal punto de venta.",
    tools: ["Illustrator", "Photoshop"],
    cover: 0,
    images: gallery("iconografia", "Iconograf\xEDa", "Terminal Punto de Venta", 3)
  },
  {
    id: "alquimia",
    title: "Alquimia",
    sub: "Social Media",
    body: "Piezas para redes sociales de una tarjeta de pagos.",
    tools: ["Illustrator", "Photoshop"],
    cover: 0,
    images: gallery("alquimia", "Alquimia", "Social Media", 2)
  }
];
var pad = (n) => String(n).padStart(2, "0");
var CONTACT = {
  name: "Victor Rumbo",
  legalName: "Victor Justino Rumbo Rumbo",
  phone: "+52 55 1341 8681",
  email: "vic.vijus@gmail.com",
  behance: "https://www.behance.net/victorrumbor",
  behanceLabel: "behance.net/victorrumbor",
  /** Link to the CV as a PDF. Empty hides every CV link on the page. */
  cv: ""
};
var whatsapp = (text = "Hola Victor, vi tu portafolio y quiero cotizar un proyecto.") => `https://wa.me/525513418681?text=${encodeURIComponent(text)}`;

// ../../../../../../home/user/victor-rumbo/components/Gallery.tsx
import { jsx as jsx3, jsxs } from "react/jsx-runtime";
var GalleryContext = createContext3(() => void 0);
var useGallery = () => useContext3(GalleryContext);
function GalleryProvider({ children }) {
  const [state, setState] = useState(null);
  const { stop, start } = useSmoothScroll();
  const openerRef = useRef2(null);
  const closeRef = useRef2(null);
  const touchX = useRef2(null);
  const isOpen = state !== null;
  const open = useCallback((request) => {
    openerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setState({ title: request.title, sub: request.sub, images: request.images, index: request.index ?? 0 });
  }, []);
  const close = useCallback(() => setState(null), []);
  const step = useCallback(
    (delta) => setState(
      (current) => current && {
        ...current,
        index: (current.index + delta + current.images.length) % current.images.length
      }
    ),
    []
  );
  useEffect3(() => {
    if (!isOpen) return;
    stop();
    closeRef.current?.focus();
    const onKey = (event) => {
      if (event.key === "Escape") close();
      else if (event.key === "ArrowRight") step(1);
      else if (event.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      start();
      openerRef.current?.focus({ preventScroll: true });
    };
  }, [isOpen, close, step, start, stop]);
  const image = state?.images[state.index];
  const many = (state?.images.length ?? 0) > 1;
  return /* @__PURE__ */ jsxs(GalleryContext.Provider, { value: open, children: [
    /* @__PURE__ */ jsx3("div", { inert: isOpen, children }),
    state && image && /* @__PURE__ */ jsxs(
      "div",
      {
        role: "dialog",
        "aria-modal": "true",
        "aria-label": `Galer\xEDa de ${state.title}`,
        className: "lb-backdrop fixed inset-0 z-[60] flex flex-col bg-carbon/95 backdrop-blur-sm",
        onTouchStart: (event) => {
          touchX.current = event.touches[0].clientX;
        },
        onTouchEnd: (event) => {
          if (touchX.current === null) return;
          const dx = event.changedTouches[0].clientX - touchX.current;
          touchX.current = null;
          if (many && Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
        },
        children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between gap-6 px-5 py-4 md:px-12 md:py-7", children: [
            /* @__PURE__ */ jsxs("p", { className: "min-w-0 truncate text-bone/85 caps", children: [
              state.title,
              state.sub && /* @__PURE__ */ jsxs("span", { className: "hidden text-smoke sm:inline", children: [
                " \u2014 ",
                state.sub
              ] })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "flex shrink-0 items-center gap-5 md:gap-8", children: [
              /* @__PURE__ */ jsxs("p", { className: "caps tabular-nums", "aria-live": "polite", children: [
                /* @__PURE__ */ jsx3("span", { className: "text-accent", children: pad(state.index + 1) }),
                " ",
                /* @__PURE__ */ jsxs("span", { className: "text-smoke", children: [
                  "/ ",
                  pad(state.images.length)
                ] })
              ] }),
              /* @__PURE__ */ jsx3(
                "button",
                {
                  ref: closeRef,
                  type: "button",
                  onClick: close,
                  "aria-label": "Cerrar galer\xEDa",
                  className: "flex size-11 items-center justify-center border border-bone/25 text-bone transition-colors duration-500 hover:border-bone",
                  children: /* @__PURE__ */ jsx3(X, { strokeWidth: 1.25, className: "size-4" })
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsx3("div", { className: "relative mx-3 min-h-0 flex-1 md:mx-24", children: /* @__PURE__ */ jsx3("figure", { className: "lb-enter absolute inset-0 m-0", children: /* @__PURE__ */ jsx3(
            Image,
            {
              src: image.src,
              alt: image.alt,
              fill: true,
              sizes: "100vw",
              quality: 85,
              loading: "eager",
              className: "object-contain"
            }
          ) }, `${state.title}-${state.index}`) }),
          /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between gap-6 px-5 py-4 md:px-12 md:py-7", children: [
            /* @__PURE__ */ jsxs(
              "button",
              {
                type: "button",
                onClick: () => step(-1),
                disabled: !many,
                "aria-label": "Imagen anterior",
                className: "flex h-11 items-center gap-3 text-bone/80 transition-colors hover:text-bone disabled:invisible caps",
                children: [
                  /* @__PURE__ */ jsx3(ArrowLeft, { strokeWidth: 1.25, className: "size-4" }),
                  /* @__PURE__ */ jsx3("span", { className: "hidden sm:inline", children: "Anterior" })
                ]
              }
            ),
            many && /* @__PURE__ */ jsx3("div", { className: "hidden gap-2 md:flex", role: "group", "aria-label": "Miniaturas", children: state.images.map((thumb, index) => /* @__PURE__ */ jsx3(
              "button",
              {
                type: "button",
                onClick: () => setState({ ...state, index }),
                "aria-label": `Ver imagen ${index + 1}`,
                "aria-current": index === state.index ? "true" : void 0,
                className: clsx_default(
                  "relative h-10 w-16 overflow-hidden border transition-[opacity,border-color] duration-500",
                  index === state.index ? "border-accent opacity-100" : "border-transparent opacity-45 hover:opacity-80"
                ),
                children: /* @__PURE__ */ jsx3(Image, { src: thumb.src, alt: "", fill: true, sizes: "64px", quality: 70, className: "object-cover" })
              },
              thumb.src
            )) }),
            /* @__PURE__ */ jsxs(
              "button",
              {
                type: "button",
                onClick: () => step(1),
                disabled: !many,
                "aria-label": "Imagen siguiente",
                className: "flex h-11 items-center gap-3 text-bone/80 transition-colors hover:text-bone disabled:invisible caps",
                children: [
                  /* @__PURE__ */ jsx3("span", { className: "hidden sm:inline", children: "Siguiente" }),
                  /* @__PURE__ */ jsx3(ArrowRight, { strokeWidth: 1.25, className: "size-4" })
                ]
              }
            )
          ] })
        ]
      }
    )
  ] });
}

// ../../../../../../home/user/victor-rumbo/components/Navbar.tsx
import { useCallback as useCallback3, useEffect as useEffect5, useRef as useRef4, useState as useState3 } from "react";

// ../../../../../../home/user/victor-rumbo/components/ui/Logo.tsx
import { jsx as jsx4, jsxs as jsxs2 } from "react/jsx-runtime";
function LogoMark({ className }) {
  return /* @__PURE__ */ jsxs2("svg", { viewBox: "0 0 32 32", fill: "none", "aria-hidden": true, className: clsx_default("size-7", className), children: [
    /* @__PURE__ */ jsx4("path", { d: "M16 2.5 28 9.25 16 16 4 9.25Z", fill: "#6474FF" }),
    /* @__PURE__ */ jsx4(
      "path",
      {
        d: "M16 2.5 28 9.25v13.5L16 29.5 4 22.75V9.25ZM4 9.25 16 16l12-6.75M16 16v13.5",
        stroke: "currentColor",
        strokeWidth: "1",
        strokeLinejoin: "round"
      }
    )
  ] });
}
function Logo({ className }) {
  return /* @__PURE__ */ jsxs2("span", { className: clsx_default("inline-flex items-center gap-3.5", className), children: [
    /* @__PURE__ */ jsx4(LogoMark, {}),
    /* @__PURE__ */ jsxs2("span", { className: "font-sans text-[0.8125rem] font-medium uppercase tracking-[0.45em] [margin-right:-0.45em]", children: [
      /* @__PURE__ */ jsx4("span", { className: "hidden sm:inline", children: "Victor Rumbo" }),
      /* @__PURE__ */ jsx4("span", { className: "sm:hidden", children: "VR" })
    ] })
  ] });
}

// ../../../../../../home/user/victor-rumbo/lib/useAmbientSound.ts
import { useCallback as useCallback2, useEffect as useEffect4, useRef as useRef3, useState as useState2 } from "react";
function useAmbientSound() {
  const [isOn, setIsOn] = useState2(false);
  const graphRef = useRef3(null);
  const suspendTimer = useRef3(void 0);
  const buildGraph = useCallback2(() => {
    if (graphRef.current) return graphRef.current;
    const AudioCtx = window.AudioContext ?? window.webkitAudioContext;
    if (!AudioCtx) return null;
    let ctx;
    try {
      ctx = new AudioCtx();
    } catch {
      return null;
    }
    const master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);
    const length = ctx.sampleRate * 6;
    const buffer = ctx.createBuffer(2, length, ctx.sampleRate);
    for (let channel = 0; channel < 2; channel++) {
      const data = buffer.getChannelData(channel);
      let last = 0;
      for (let i = 0; i < length; i++) {
        const white = Math.random() * 2 - 1;
        last = (last + 0.02 * white) / 1.02;
        data[i] = last * 3.2;
      }
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;
    const lowpass = ctx.createBiquadFilter();
    lowpass.type = "lowpass";
    lowpass.frequency.value = 240;
    lowpass.Q.value = 0.7;
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.07;
    const lfoDepth = ctx.createGain();
    lfoDepth.gain.value = 90;
    lfo.connect(lfoDepth).connect(lowpass.frequency);
    const sub = ctx.createOscillator();
    sub.type = "sine";
    sub.frequency.value = 43;
    const subGain = ctx.createGain();
    subGain.gain.value = 0.18;
    noise.connect(lowpass).connect(master);
    sub.connect(subGain).connect(master);
    noise.start();
    sub.start();
    lfo.start();
    graphRef.current = { ctx, master };
    return graphRef.current;
  }, []);
  const toggle = useCallback2(() => {
    const graph = buildGraph();
    if (!graph) return;
    const { ctx, master } = graph;
    const next = !isOn;
    window.clearTimeout(suspendTimer.current);
    const now = ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(master.gain.value, now);
    if (next) {
      ctx.resume().catch(() => void 0);
      master.gain.setTargetAtTime(0.32, now, 0.8);
    } else {
      master.gain.setTargetAtTime(0, now, 0.35);
      suspendTimer.current = window.setTimeout(() => ctx.suspend().catch(() => void 0), 2e3);
    }
    setIsOn(next);
  }, [buildGraph, isOn]);
  useEffect4(
    () => () => {
      window.clearTimeout(suspendTimer.current);
      graphRef.current?.ctx.close().catch(() => void 0);
      graphRef.current = null;
    },
    []
  );
  return { isOn, toggle };
}

// ../../../../../../home/user/victor-rumbo/components/Navbar.tsx
import { Fragment, jsx as jsx5, jsxs as jsxs3 } from "react/jsx-runtime";
function Navbar() {
  const [open, setOpen] = useState3(false);
  const headerRef = useRef4(null);
  const menuRef = useRef4(null);
  const menuTl = useRef4(null);
  const { scrollTo, stop, start } = useSmoothScroll();
  const sound = useAmbientSound();
  useIsomorphicLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".nav-item", {
        yPercent: -120,
        autoAlpha: 0,
        duration: 1.4,
        ease: "expo.out",
        stagger: 0.08,
        delay: 1.2
      });
      const hide = gsap.to(headerRef.current, {
        yPercent: -110,
        duration: 0.7,
        ease: "power3.inOut",
        paused: true
      });
      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          if (self.direction === 1 && self.scroll() > window.innerHeight * 0.6) hide.play();
          else if (self.direction === -1) hide.reverse();
        }
      });
      menuTl.current = gsap.timeline({ paused: true }).set(menuRef.current, { visibility: "visible" }).fromTo(
        menuRef.current,
        { clipPath: "inset(0% 0% 100% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 1, ease: "expo.inOut" }
      ).fromTo(
        ".menu-line",
        { y: 0, yPercent: MASK_OFFSET },
        { yPercent: 0, duration: 1.1, stagger: 0.07, ease: "expo.out" },
        0.45
      ).fromTo(
        ".menu-meta",
        { autoAlpha: 0, y: 14 },
        { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.05, ease: "expo.out" },
        0.6
      );
    });
    return () => {
      ctx.revert();
      menuTl.current = null;
    };
  }, []);
  useEffect5(() => {
    const tl = menuTl.current;
    if (!tl) return;
    if (open) {
      stop();
      gsap.to(headerRef.current, { yPercent: 0, duration: 0.4, overwrite: "auto" });
      tl.timeScale(1).play();
    } else {
      start();
      tl.timeScale(1.7).reverse();
    }
  }, [open, start, stop]);
  useEffect5(() => {
    if (!open) return;
    const onKey = (event) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  const go = useCallback3(
    (target) => (event) => {
      event.preventDefault();
      start();
      scrollTo(target, { duration: 2 });
      setOpen(false);
    },
    [scrollTo, start]
  );
  return /* @__PURE__ */ jsxs3(Fragment, { children: [
    /* @__PURE__ */ jsxs3("header", { ref: headerRef, className: "fixed inset-x-0 top-0 z-50", children: [
      /* @__PURE__ */ jsx5(
        "div",
        {
          "aria-hidden": true,
          className: "pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-carbon/70 to-transparent"
        }
      ),
      /* @__PURE__ */ jsxs3("div", { className: "relative grid grid-cols-[1fr_auto_1fr] items-center px-5 py-5 md:px-12 md:py-8", children: [
        /* @__PURE__ */ jsx5("div", { className: "nav-item", children: /* @__PURE__ */ jsx5("span", { className: "hidden text-bone/60 caps md:inline", children: "Artista 2D \xB7 3D" }) }),
        /* @__PURE__ */ jsx5(
          "a",
          {
            href: "#top",
            onClick: go(0),
            "aria-label": "Victor Rumbo, volver al inicio",
            className: "nav-item justify-self-center text-bone",
            children: /* @__PURE__ */ jsx5(Logo, {})
          }
        ),
        /* @__PURE__ */ jsxs3("div", { className: "nav-item flex items-center gap-6 justify-self-end md:gap-10", children: [
          /* @__PURE__ */ jsxs3(
            "button",
            {
              type: "button",
              onClick: sound.toggle,
              "data-sound": sound.isOn ? "on" : "off",
              "aria-pressed": sound.isOn,
              "aria-label": sound.isOn ? "Desactivar sonido ambiental" : "Activar sonido ambiental",
              className: "flex items-center gap-3 text-bone/80 transition-colors hover:text-bone caps",
              children: [
                /* @__PURE__ */ jsx5("span", { "aria-hidden": true, className: "flex h-3 items-end gap-[3px]", children: [0, 1, 2, 3].map((bar) => /* @__PURE__ */ jsx5("span", { className: "eq-bar block h-full w-px bg-current" }, bar)) }),
                /* @__PURE__ */ jsxs3("span", { className: "hidden sm:inline", children: [
                  "Sonido",
                  " ",
                  /* @__PURE__ */ jsx5("span", { className: clsx_default("inline-block w-[2.4em]", sound.isOn && "text-accent"), children: sound.isOn ? "On" : "Off" })
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxs3(
            "button",
            {
              type: "button",
              onClick: () => setOpen((value) => !value),
              "aria-expanded": open,
              "aria-controls": "site-menu",
              "aria-label": open ? "Cerrar men\xFA" : "Abrir men\xFA",
              className: "group relative h-6 w-9",
              children: [
                /* @__PURE__ */ jsx5(
                  "span",
                  {
                    className: clsx_default(
                      "absolute left-0 right-0 h-px bg-bone transition-all duration-500 ease-expo",
                      open ? "top-1/2 rotate-[22deg]" : "top-[32%]"
                    )
                  }
                ),
                /* @__PURE__ */ jsx5(
                  "span",
                  {
                    className: clsx_default(
                      "absolute left-0 h-px bg-bone transition-all duration-500 ease-expo",
                      open ? "right-0 top-1/2 -rotate-[22deg]" : "right-3 top-[68%] group-hover:right-0"
                    )
                  }
                )
              ]
            }
          )
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs3(
      "div",
      {
        ref: menuRef,
        id: "site-menu",
        inert: !open,
        className: "invisible fixed inset-0 z-40 flex flex-col justify-between bg-asphalt px-5 pb-8 pt-28 md:px-12 md:pb-12 md:pt-36",
        children: [
          /* @__PURE__ */ jsx5("nav", { "aria-label": "Principal", children: /* @__PURE__ */ jsx5("ul", { className: "border-t border-bone/10", children: NAV_LINKS.map((link, index) => /* @__PURE__ */ jsx5("li", { className: "border-b border-bone/10", children: /* @__PURE__ */ jsxs3(
            "a",
            {
              href: link.href,
              onClick: go(link.href),
              className: "group flex items-center justify-between gap-6 py-3 md:py-5",
              children: [
                /* @__PURE__ */ jsx5("span", { className: "line-mask", children: /* @__PURE__ */ jsx5("span", { className: "menu-line block text-[clamp(3rem,8.5vw,8rem)] text-bone display", children: /* @__PURE__ */ jsx5("span", { className: "block transition-transform duration-700 ease-expo group-hover:translate-x-6 md:group-hover:translate-x-10", children: link.label }) }) }),
                /* @__PURE__ */ jsxs3("span", { className: "menu-meta flex items-center gap-4 text-smoke caps", children: [
                  /* @__PURE__ */ jsx5(
                    ArrowUpRight,
                    {
                      strokeWidth: 1.25,
                      className: "size-5 -translate-x-3 text-accent opacity-0 transition duration-500 ease-expo group-hover:translate-x-0 group-hover:opacity-100"
                    }
                  ),
                  pad(index + 1)
                ] })
              ]
            }
          ) }, link.href)) }) }),
          /* @__PURE__ */ jsxs3("div", { className: "grid gap-6 text-smoke caps sm:grid-cols-3", children: [
            /* @__PURE__ */ jsx5("p", { className: "menu-meta", children: "Blender \xB7 Unreal Engine \xB7 Illustrator \xB7 Photoshop" }),
            /* @__PURE__ */ jsx5("a", { className: "menu-meta transition-colors hover:text-bone", href: `mailto:${CONTACT.email}`, children: CONTACT.email }),
            /* @__PURE__ */ jsxs3(
              "a",
              {
                className: "menu-meta transition-colors hover:text-bone sm:text-right",
                href: whatsapp(),
                target: "_blank",
                rel: "noopener noreferrer",
                children: [
                  "WhatsApp ",
                  CONTACT.phone
                ]
              }
            )
          ] })
        ]
      }
    )
  ] });
}

// ../../../../../../home/user/victor-rumbo/components/HeroZoom.tsx
import { useRef as useRef5 } from "react";
import { jsx as jsx6, jsxs as jsxs4 } from "react/jsx-runtime";
var YEAR = (/* @__PURE__ */ new Date()).getFullYear();
function HeroZoom() {
  const rootRef = useRef5(null);
  const pinRef = useRef5(null);
  const zoomRef = useRef5(null);
  const settleRef = useRef5(null);
  const copyRef = useRef5(null);
  const veilRef = useRef5(null);
  const centre = Math.floor(HERO_FRAMES.length / 2);
  const isTriptych = HERO_FRAMES.length > 1;
  useIsomorphicLayoutEffect(() => {
    const reduce = prefersReducedMotion();
    const ctx = gsap.context(() => {
      gsap.timeline({ defaults: { ease: "expo.out" } }).fromTo(
        ".hero-frame",
        { clipPath: "inset(100% 0% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.7,
          ease: "expo.inOut",
          stagger: { each: 0.14, from: "center" }
        },
        0
      ).fromTo(settleRef.current, { scale: reduce ? 1 : 1.22 }, { scale: 1, duration: 2.8 }, 0.15).fromTo(".hero-line", { yPercent: MASK_OFFSET }, { yPercent: 0, duration: 1.6, stagger: 0.12 }, 0.85).fromTo(
        ".hero-meta",
        { autoAlpha: 0, y: 16 },
        { autoAlpha: 1, y: 0, duration: 1.2, stagger: 0.08 },
        1.25
      );
      gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: pinRef.current,
          start: "top top",
          end: "+=170%",
          pin: true,
          scrub: 1,
          anticipatePin: 1
        }
      }).to(zoomRef.current, { scale: reduce ? 1.06 : 2.8, ease: "power1.in", duration: 1 }, 0).to(".hero-side", { opacity: 0.25, duration: 0.6 }, 0).to(copyRef.current, { autoAlpha: 0, yPercent: -22, duration: 0.32 }, 0).to(".hero-meta-row", { autoAlpha: 0, duration: 0.18 }, 0).to(veilRef.current, { opacity: 1, duration: 0.3 }, 0.7);
    }, rootRef);
    return () => ctx.revert();
  }, []);
  return /* @__PURE__ */ jsx6("section", { id: "top", ref: rootRef, "aria-label": "Inicio", className: "relative bg-carbon", children: /* @__PURE__ */ jsxs4("div", { ref: pinRef, className: "relative h-svh w-full overflow-hidden", children: [
    /* @__PURE__ */ jsxs4(
      "div",
      {
        ref: zoomRef,
        className: "absolute inset-0 will-change-transform",
        style: { transformOrigin: HERO_ZOOM_ORIGIN },
        children: [
          /* @__PURE__ */ jsx6("div", { ref: settleRef, className: "absolute inset-0 flex gap-[3px] md:gap-1", children: HERO_FRAMES.map((frame, index) => {
            const isCentre = index === centre;
            return /* @__PURE__ */ jsxs4(
              "div",
              {
                className: clsx_default(
                  "hero-frame relative h-full overflow-hidden",
                  !isTriptych && "flex-1",
                  isTriptych && (isCentre ? "flex-[4]" : "hero-side flex-[0.8] md:flex-[3]")
                ),
                children: [
                  /* @__PURE__ */ jsx6(
                    Image,
                    {
                      src: frame.src,
                      alt: frame.alt,
                      fill: true,
                      preload: isCentre,
                      sizes: isCentre ? "100vw" : "35vw",
                      quality: isCentre ? 85 : 75,
                      style: { objectPosition: frame.focus },
                      className: clsx_default(
                        "object-cover",
                        isCentre || !isTriptych ? "[filter:saturate(1.08)_contrast(1.08)_brightness(0.82)]" : "[filter:grayscale(1)_contrast(1.2)_brightness(0.5)]"
                      )
                    }
                  ),
                  /* @__PURE__ */ jsx6(
                    "div",
                    {
                      "aria-hidden": true,
                      className: "absolute inset-0 bg-[radial-gradient(ellipse_at_50%_60%,transparent_35%,rgba(10,10,10,0.65)_100%)]"
                    }
                  )
                ]
              },
              frame.src
            );
          }) }),
          /* @__PURE__ */ jsx6(
            "div",
            {
              "aria-hidden": true,
              className: "absolute inset-0 bg-gradient-to-b from-carbon/85 via-carbon/15 via-55% to-carbon"
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsx6(
      "div",
      {
        ref: veilRef,
        "aria-hidden": true,
        className: "pointer-events-none absolute inset-0 z-20 bg-carbon opacity-0"
      }
    ),
    /* @__PURE__ */ jsxs4("div", { ref: copyRef, className: "absolute inset-x-0 top-[18svh] z-10 px-5 text-center md:top-[13svh]", children: [
      /* @__PURE__ */ jsx6("p", { className: "hero-meta mb-6 text-bone/70 caps md:mb-8", children: "Victor Rumbo \u2014 Artista 2D y 3D" }),
      /* @__PURE__ */ jsxs4("h1", { className: "text-[clamp(3.3rem,10.4vw,11.5rem)] text-bone display [text-shadow:0_2px_40px_rgba(10,10,10,0.55)]", children: [
        /* @__PURE__ */ jsx6("span", { className: "line-mask", children: /* @__PURE__ */ jsx6("span", { className: "hero-line block", children: "Del plano" }) }),
        /* @__PURE__ */ jsx6("span", { className: "line-mask", children: /* @__PURE__ */ jsxs4("span", { className: "hero-line block", children: [
          "al ",
          /* @__PURE__ */ jsx6("em", { className: "font-light italic", children: "recorrido." })
        ] }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxs4("div", { className: "hero-meta-row absolute inset-x-0 bottom-0 z-10 grid grid-cols-3 items-end px-5 pb-6 caps md:px-12 md:pb-10", children: [
      /* @__PURE__ */ jsxs4("p", { className: "hero-meta hidden text-smoke md:block", children: [
        "Activaciones de marca \u2014 Espacios 3D",
        /* @__PURE__ */ jsx6("br", {}),
        "Recorridos virtuales \u2014 Dise\xF1o 2D"
      ] }),
      /* @__PURE__ */ jsxs4("div", { className: "hero-meta col-start-2 flex flex-col items-center gap-4 justify-self-center text-bone/80", children: [
        /* @__PURE__ */ jsx6("span", { children: "Desliza" }),
        /* @__PURE__ */ jsx6("span", { "aria-hidden": true, className: "scroll-cue relative block h-12 w-px overflow-hidden bg-bone/15" })
      ] }),
      /* @__PURE__ */ jsxs4("p", { className: "hero-meta hidden text-right text-smoke md:block", children: [
        /* @__PURE__ */ jsx6("span", { className: "text-bone", children: "Portafolio" }),
        " / ",
        YEAR
      ] })
    ] })
  ] }) });
}

// ../../../../../../home/user/victor-rumbo/components/ProcessSection.tsx
import { useRef as useRef6 } from "react";

// ../../../../../../home/user/victor-rumbo/components/ui/CtaButton.tsx
import { Fragment as Fragment2, jsx as jsx7, jsxs as jsxs5 } from "react/jsx-runtime";
var SHELL = "group relative inline-flex items-center gap-4 overflow-hidden rounded-none border border-bone/30 px-7 py-[1.05rem] text-bone caps transition-[color,border-color] duration-500 ease-expo hover:border-bone hover:text-carbon";
function Inner({ label }) {
  return /* @__PURE__ */ jsxs5(Fragment2, { children: [
    /* @__PURE__ */ jsx7(
      "span",
      {
        "aria-hidden": true,
        className: "absolute inset-0 origin-bottom scale-y-0 bg-bone transition-transform duration-700 ease-expo group-hover:scale-y-100"
      }
    ),
    /* @__PURE__ */ jsx7("span", { "aria-hidden": true, className: "relative size-[5px] bg-accent" }),
    /* @__PURE__ */ jsx7("span", { className: "relative", children: label }),
    /* @__PURE__ */ jsxs5("span", { "aria-hidden": true, className: "relative block size-3.5 overflow-hidden", children: [
      /* @__PURE__ */ jsx7(
        ArrowUpRight,
        {
          strokeWidth: 1.25,
          className: "absolute inset-0 size-3.5 transition-transform duration-500 ease-expo group-hover:translate-x-full group-hover:-translate-y-full"
        }
      ),
      /* @__PURE__ */ jsx7(
        ArrowUpRight,
        {
          strokeWidth: 1.25,
          className: "absolute inset-0 size-3.5 -translate-x-full translate-y-full transition-transform duration-500 ease-expo group-hover:translate-x-0 group-hover:translate-y-0"
        }
      )
    ] })
  ] });
}
function CtaButton({
  href,
  label = "Cotiza tu proyecto",
  className,
  external,
  onClick
}) {
  const { scrollTo } = useSmoothScroll();
  if (!href && onClick) {
    return /* @__PURE__ */ jsx7("button", { type: "button", onClick, className: clsx_default(SHELL, className), children: /* @__PURE__ */ jsx7(Inner, { label }) });
  }
  const target = href ?? "#contacto";
  const onAnchorClick = (event) => {
    onClick?.();
    if (!target.startsWith("#")) return;
    event.preventDefault();
    scrollTo(target);
  };
  return /* @__PURE__ */ jsx7(
    "a",
    {
      href: target,
      onClick: onAnchorClick,
      target: external ? "_blank" : void 0,
      rel: external ? "noopener noreferrer" : void 0,
      className: clsx_default(SHELL, className),
      children: /* @__PURE__ */ jsx7(Inner, { label })
    }
  );
}

// ../../../../../../home/user/victor-rumbo/components/ProcessSection.tsx
import { jsx as jsx8, jsxs as jsxs6 } from "react/jsx-runtime";
var TRANSITION = 0.5;
function ProcessSection() {
  const rootRef = useRef6(null);
  const pinRef = useRef6(null);
  const total = PROCESS_STEPS.length;
  useIsomorphicLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const q = gsap.utils.toArray;
      const backdrops = q(".process-bg");
      const backdropImgs = q(".process-bg-img");
      const cards = q(".process-card");
      const cardImgs = q(".process-card-img");
      const titles = q(".process-title");
      const bodies = q(".process-body");
      const captions = q(".process-caption");
      const ghosts = q(".process-ghost");
      gsap.set(backdrops.slice(1), { autoAlpha: 0 });
      gsap.set(cards.slice(1), { clipPath: "inset(100% 0% 0% 0%)" });
      gsap.set(cardImgs.slice(1), { scale: 1.35, yPercent: 10 });
      gsap.set(titles.slice(1), { y: 0, yPercent: MASK_OFFSET });
      gsap.set([...bodies.slice(1), ...captions.slice(1)], { autoAlpha: 0, y: 20 });
      gsap.from(".process-enter", {
        y: 70,
        autoAlpha: 0,
        duration: 1.5,
        ease: "expo.out",
        stagger: 0.08,
        scrollTrigger: { trigger: rootRef.current, start: "top 75%" }
      });
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: pinRef.current,
          start: "top top",
          end: () => `+=${window.innerHeight * total}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true
        }
      });
      tl.fromTo(".process-bg-drift", { yPercent: -5 }, { yPercent: 5, duration: total }, 0);
      tl.fromTo(".process-progress", { scaleX: 1 / total }, { scaleX: 1, duration: total - 1 }, 0.5);
      for (let i = 0; i < total - 1; i++) {
        const at = i + 1 - TRANSITION / 2;
        const D = TRANSITION;
        const next = i + 1;
        tl.to(backdrops[next], { autoAlpha: 1, duration: D }, at).fromTo(backdropImgs[next], { scale: 1.2 }, { scale: 1.06, duration: D * 2 }, at).to(cards[next], { clipPath: "inset(0% 0% 0% 0%)", duration: D, ease: "power3.inOut" }, at).to(cardImgs[next], { scale: 1, yPercent: 0, duration: D, ease: "power2.out" }, at).to(cardImgs[i], { yPercent: -12, scale: 1.08, duration: D, ease: "power2.in" }, at).to(ghosts[ghosts.length - 1 - i], { autoAlpha: 0, x: 0, y: 0, duration: D * 0.8 }, at).to(titles[i], { yPercent: -MASK_OFFSET, duration: D * 0.55, ease: "power2.in" }, at).to(titles[next], { yPercent: 0, duration: D * 0.6, ease: "power3.out" }, at + D * 0.4).to([bodies[i], captions[i]], { autoAlpha: 0, y: -16, duration: D * 0.45 }, at).to([bodies[next], captions[next]], { autoAlpha: 1, y: 0, duration: D * 0.5 }, at + D * 0.5).to(".process-counter", { yPercent: -100 / total * next, duration: D, ease: "power3.inOut" }, at);
      }
    }, rootRef);
    return () => ctx.revert();
  }, [total]);
  return /* @__PURE__ */ jsx8("section", { id: "proceso", ref: rootRef, "aria-label": "Proceso", className: "relative bg-carbon", children: /* @__PURE__ */ jsxs6("div", { ref: pinRef, className: "relative h-svh w-full overflow-hidden", children: [
    /* @__PURE__ */ jsx8("div", { "aria-hidden": true, className: "process-bg-drift absolute inset-0", children: PROCESS_STEPS.map((step, index) => /* @__PURE__ */ jsx8(
      "div",
      {
        className: "process-bg absolute inset-0",
        style: index > 0 ? { opacity: 0, visibility: "hidden" } : void 0,
        children: /* @__PURE__ */ jsx8("div", { className: "process-bg-img absolute -inset-[12%]", children: /* @__PURE__ */ jsx8(
          Image,
          {
            src: step.media.src,
            alt: "",
            fill: true,
            sizes: "60vw",
            quality: 70,
            style: { objectPosition: step.media.focus },
            className: "object-cover"
          }
        ) })
      },
      step.title
    )) }),
    /* @__PURE__ */ jsx8("div", { "aria-hidden": true, className: "absolute inset-0 bg-carbon/55 backdrop-blur-md" }),
    /* @__PURE__ */ jsx8(
      "div",
      {
        "aria-hidden": true,
        className: "absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(10,10,10,0.85)_100%)]"
      }
    ),
    /* @__PURE__ */ jsxs6("div", { className: "absolute inset-x-0 top-20 z-10 flex justify-between px-5 caps md:top-28 md:px-12", children: [
      /* @__PURE__ */ jsx8("p", { className: "process-enter text-bone/70", children: "(01) \u2014 El proceso" }),
      /* @__PURE__ */ jsx8("p", { className: "process-enter hidden text-smoke md:block", children: "Del plano al recorrido" })
    ] }),
    /* @__PURE__ */ jsxs6("div", { className: "relative z-10 mx-auto flex h-full max-w-[1600px] flex-col justify-center gap-14 px-5 pt-16 md:grid md:grid-cols-12 md:items-center md:gap-x-8 md:px-12 md:pt-0", children: [
      /* @__PURE__ */ jsx8("div", { className: "process-enter md:col-span-5 md:col-start-1 lg:col-start-2 lg:col-span-4", children: /* @__PURE__ */ jsxs6("div", { className: "relative aspect-square w-[min(64vw,38svh)] md:w-full md:max-w-[34rem]", children: [
        PROCESS_STEPS.slice(1).map((step, index) => /* @__PURE__ */ jsx8(
          "div",
          {
            "aria-hidden": true,
            className: "process-ghost absolute inset-0 border border-bone/15",
            style: { transform: `translate(${(index + 1) * 14}px, ${-(index + 1) * 14}px)` }
          },
          step.title
        )),
        PROCESS_STEPS.map((step, index) => /* @__PURE__ */ jsx8(
          "div",
          {
            className: "process-card absolute inset-0 overflow-hidden bg-asphalt",
            style: index > 0 ? { clipPath: "inset(100% 0% 0% 0%)" } : void 0,
            children: /* @__PURE__ */ jsx8("div", { className: "process-card-img absolute inset-0", children: /* @__PURE__ */ jsx8(
              Image,
              {
                src: step.media.src,
                alt: step.media.alt,
                fill: true,
                sizes: "(min-width: 768px) 34rem, 64vw",
                quality: 85,
                style: { objectPosition: step.media.focus },
                className: "object-cover [filter:contrast(1.05)_brightness(0.92)]"
              }
            ) })
          },
          step.title
        )),
        /* @__PURE__ */ jsx8("div", { className: "absolute inset-x-0 -bottom-8 grid h-5 caps", children: PROCESS_STEPS.map((step, index) => /* @__PURE__ */ jsxs6(
          "p",
          {
            className: "process-caption col-start-1 row-start-1 whitespace-nowrap text-smoke",
            style: index > 0 ? { opacity: 0, visibility: "hidden" } : void 0,
            children: [
              "Fig. ",
              pad(index + 1),
              " \u2014 ",
              step.caption
            ]
          },
          step.title
        )) })
      ] }) }),
      /* @__PURE__ */ jsxs6("div", { className: "md:col-span-6 md:col-start-7 lg:col-span-5 lg:col-start-7", children: [
        /* @__PURE__ */ jsxs6("div", { className: "process-enter mb-5 flex items-center gap-3 caps md:mb-8", children: [
          /* @__PURE__ */ jsx8("span", { className: "relative block h-[1.4em] overflow-hidden text-accent", children: /* @__PURE__ */ jsx8("span", { className: "process-counter block", children: PROCESS_STEPS.map((step, index) => /* @__PURE__ */ jsx8("span", { className: "block h-[1.4em]", children: pad(index + 1) }, step.title)) }) }),
          /* @__PURE__ */ jsxs6("span", { className: "text-smoke", children: [
            "/ ",
            pad(total)
          ] }),
          /* @__PURE__ */ jsx8("span", { "aria-hidden": true, className: "relative ml-3 block h-px w-24 overflow-hidden bg-bone/15 md:w-40", children: /* @__PURE__ */ jsx8(
            "span",
            {
              className: "process-progress absolute inset-0 origin-left bg-bone",
              style: { transform: `scaleX(${1 / total})` }
            }
          ) })
        ] }),
        /* @__PURE__ */ jsx8("div", { className: "process-enter grid", children: PROCESS_STEPS.map((step, index) => /* @__PURE__ */ jsx8("h2", { className: "line-mask col-start-1 row-start-1", children: /* @__PURE__ */ jsx8(
          "span",
          {
            className: "process-title block text-[clamp(3rem,7vw,7.5rem)] text-bone display",
            style: index > 0 ? { transform: `translateY(${MASK_OFFSET}%)` } : void 0,
            children: step.title
          }
        ) }, step.title)) }),
        /* @__PURE__ */ jsx8("div", { className: "process-enter mt-5 grid max-w-md md:mt-8", children: PROCESS_STEPS.map((step, index) => /* @__PURE__ */ jsx8(
          "p",
          {
            className: "process-body col-start-1 row-start-1 text-[0.95rem] leading-relaxed text-bone/75 md:text-base",
            style: index > 0 ? { opacity: 0, visibility: "hidden" } : void 0,
            children: step.body
          },
          step.title
        )) }),
        /* @__PURE__ */ jsx8("div", { className: "process-enter mt-8 md:mt-12", children: /* @__PURE__ */ jsx8(CtaButton, {}) })
      ] })
    ] })
  ] }) });
}

// ../../../../../../home/user/victor-rumbo/components/SplitShowcase.tsx
import { useRef as useRef8 } from "react";

// ../../../../../../home/user/victor-rumbo/components/Manifesto.tsx
import { useRef as useRef7 } from "react";
import { jsx as jsx9, jsxs as jsxs7 } from "react/jsx-runtime";
var SENTENCES = [
  [
    { text: "Un espacio de marca debe hablar", className: "" },
    { text: "antes de que entres.", className: "italic" }
  ],
  [{ text: "Cada muro, luz y textura tiene una raz\xF3n.", className: "text-smoke" }]
];
function Manifesto() {
  const rootRef = useRef7(null);
  useIsomorphicLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".manifesto-word",
        { opacity: 0.12 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.1,
          scrollTrigger: {
            trigger: ".manifesto-text",
            start: "top 78%",
            end: "bottom 50%",
            scrub: true
          }
        }
      );
      gsap.fromTo(
        ".manifesto-frame",
        { clipPath: "inset(22% 0% 22% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          ease: "none",
          scrollTrigger: { trigger: ".manifesto-frame", start: "top 95%", end: "top 35%", scrub: true }
        }
      );
      gsap.fromTo(
        ".manifesto-img",
        { yPercent: -10, scale: 1.18 },
        {
          yPercent: 10,
          scale: 1.06,
          ease: "none",
          scrollTrigger: { trigger: ".manifesto-frame", start: "top bottom", end: "bottom top", scrub: true }
        }
      );
      gsap.from(".manifesto-meta", {
        autoAlpha: 0,
        y: 24,
        duration: 1.4,
        ease: "expo.out",
        stagger: 0.1,
        scrollTrigger: { trigger: rootRef.current, start: "top 70%" }
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);
  return /* @__PURE__ */ jsx9(
    "section",
    {
      id: "enfoque",
      ref: rootRef,
      "aria-label": "Enfoque",
      className: "relative bg-carbon px-5 py-[16svh] md:px-12 md:py-[24svh]",
      children: /* @__PURE__ */ jsxs7("div", { className: "mx-auto grid max-w-[1600px] grid-cols-12 gap-x-6 gap-y-16", children: [
        /* @__PURE__ */ jsxs7("div", { className: "col-span-12 md:col-span-8", children: [
          /* @__PURE__ */ jsx9("p", { className: "manifesto-meta mb-10 text-bone/70 caps md:mb-14", children: "(02) \u2014 Enfoque" }),
          /* @__PURE__ */ jsx9("h2", { className: "manifesto-text text-[clamp(2.4rem,5.5vw,6.4rem)] leading-[1.02] text-bone display", children: SENTENCES.map((sentence, sentenceIndex) => /* @__PURE__ */ jsx9("span", { className: clsx_default("block", sentenceIndex > 0 && "mt-[0.35em]"), children: sentence.map(
            (fragment) => fragment.text.split(" ").map((word, wordIndex) => /* @__PURE__ */ jsxs7("span", { children: [
              /* @__PURE__ */ jsx9("span", { className: clsx_default("manifesto-word inline-block", fragment.className), children: word }),
              " "
            ] }, `${fragment.text}-${wordIndex}`))
          ) }, sentenceIndex)) }),
          /* @__PURE__ */ jsxs7("div", { className: "manifesto-meta mt-14 grid max-w-2xl gap-8 sm:grid-cols-[1fr_auto] md:mt-20", children: [
            /* @__PURE__ */ jsx9("p", { className: "max-w-sm text-[0.95rem] leading-relaxed text-bone/65", children: "Soy V\xEDctor, artista 2D y 3D. Dise\xF1o piezas para medios digitales e impresos, y modelo espacios, recorridos virtuales y video renders. Empec\xE9 en el plano y hoy trabajo en volumen, buscando un mejor resultado en cada proyecto." }),
            /* @__PURE__ */ jsxs7("p", { className: "text-smoke caps", children: [
              "\u2014 Victor Rumbo",
              /* @__PURE__ */ jsx9("br", {}),
              "Blender \xB7 Unreal Engine",
              /* @__PURE__ */ jsx9("br", {}),
              "Illustrator \xB7 Photoshop"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxs7("figure", { className: "col-span-8 col-start-5 md:col-span-3 md:col-start-10 md:mt-40", children: [
          /* @__PURE__ */ jsx9("div", { className: "manifesto-frame relative aspect-[9/16] overflow-hidden bg-asphalt", children: /* @__PURE__ */ jsx9("div", { className: "manifesto-img absolute inset-0", children: /* @__PURE__ */ jsx9(
            Image,
            {
              src: MANIFESTO_MEDIA.src,
              alt: MANIFESTO_MEDIA.alt,
              fill: true,
              sizes: "(min-width: 768px) 25vw, 66vw",
              quality: 85,
              style: { objectPosition: MANIFESTO_MEDIA.focus },
              className: "object-cover [filter:contrast(1.1)]"
            }
          ) }) }),
          /* @__PURE__ */ jsxs7("figcaption", { className: "mt-4 flex justify-between text-smoke caps", children: [
            /* @__PURE__ */ jsx9("span", { children: "Fig. 04" }),
            /* @__PURE__ */ jsx9("span", { children: "Michelob Ultra" })
          ] })
        ] })
      ] })
    }
  );
}

// ../../../../../../home/user/victor-rumbo/components/SplitShowcase.tsx
import { Fragment as Fragment3, jsx as jsx10, jsxs as jsxs8 } from "react/jsx-runtime";
function SplitShowcase() {
  const rootRef = useRef8(null);
  const splitRef = useRef8(null);
  const leftRef = useRef8(null);
  const activeRef = useRef8(0);
  const openGallery = useGallery();
  const total = PROJECTS_3D.length;
  const showGallery = (project, index = project.cover) => openGallery({ title: project.title, sub: project.sub, images: project.images, index });
  useIsomorphicLayoutEffect(() => {
    const mm = gsap.matchMedia(rootRef);
    mm.add("(min-width: 768px)", () => {
      const q = gsap.utils.toArray;
      const titles = q(".split-title");
      const bodies = q(".split-body");
      const metas = q(".split-meta");
      const items = q(".split-index-item");
      gsap.set(titles.slice(1), { y: 0, yPercent: MASK_OFFSET });
      gsap.set([...bodies.slice(1), ...metas.slice(1)], { autoAlpha: 0 });
      const activate = (next, direction) => {
        const prev = activeRef.current;
        if (next === prev) return;
        const dir = direction < 0 ? -1 : 1;
        activeRef.current = next;
        gsap.to(titles[prev], {
          yPercent: -MASK_OFFSET * dir,
          duration: 0.6,
          ease: "power3.in",
          overwrite: true
        });
        gsap.fromTo(
          titles[next],
          { yPercent: MASK_OFFSET * dir },
          { yPercent: 0, duration: 1.1, delay: 0.2, ease: "expo.out", overwrite: true }
        );
        gsap.to([bodies[prev], metas[prev]], {
          autoAlpha: 0,
          y: -14 * dir,
          duration: 0.45,
          ease: "power2.in",
          overwrite: true
        });
        gsap.fromTo(
          [bodies[next], metas[next]],
          { autoAlpha: 0, y: 18 * dir },
          { autoAlpha: 1, y: 0, duration: 1, delay: 0.35, ease: "expo.out", overwrite: true }
        );
        gsap.to(".split-counter", {
          yPercent: -100 / total * next,
          duration: 0.9,
          ease: "expo.inOut",
          overwrite: true
        });
        gsap.to(".split-marker", {
          yPercent: 100 * next,
          duration: 0.9,
          ease: "expo.inOut",
          overwrite: true
        });
        items.forEach((item, index) => item.toggleAttribute("data-active", index === next));
      };
      ScrollTrigger.create({
        trigger: splitRef.current,
        start: "top top",
        end: "bottom bottom",
        pin: leftRef.current,
        anticipatePin: 1
      });
      q(".split-panel").forEach((panel, index) => {
        ScrollTrigger.create({
          trigger: panel,
          start: "top center",
          end: "bottom center",
          onToggle: (self) => self.isActive && activate(index, self.direction)
        });
      });
      return () => {
        activeRef.current = 0;
        items.forEach((item, index) => item.toggleAttribute("data-active", index === 0));
      };
    });
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray(".split-img").forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -7, scale: 1.14 },
          {
            yPercent: 7,
            scale: 1.02,
            ease: "none",
            scrollTrigger: {
              trigger: img.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: true
            }
          }
        );
      });
    });
    return () => mm.revert();
  }, [total]);
  return /* @__PURE__ */ jsxs8(Fragment3, { children: [
    /* @__PURE__ */ jsx10(Manifesto, {}),
    /* @__PURE__ */ jsx10("section", { id: "proyectos", ref: rootRef, "aria-label": "Proyectos 3D", className: "relative bg-carbon", children: /* @__PURE__ */ jsxs8("div", { ref: splitRef, className: "relative md:grid md:grid-cols-2", children: [
      /* @__PURE__ */ jsx10("div", { className: "hidden md:block", children: /* @__PURE__ */ jsxs8(
        "div",
        {
          ref: leftRef,
          className: "relative flex h-svh flex-col justify-between overflow-hidden bg-carbon bg-[radial-gradient(ellipse_at_15%_35%,#141414_0%,#0a0a0a_65%)] px-10 pb-10 pt-28 lg:px-14 lg:pb-12",
          children: [
            /* @__PURE__ */ jsxs8("div", { className: "flex items-center justify-between caps", children: [
              /* @__PURE__ */ jsx10("p", { className: "text-bone/70", children: "(03) \u2014 Proyectos 3D" }),
              /* @__PURE__ */ jsxs8("p", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsx10("span", { className: "relative block h-[1.4em] overflow-hidden text-accent", children: /* @__PURE__ */ jsx10("span", { className: "split-counter block", children: PROJECTS_3D.map((project, index) => /* @__PURE__ */ jsx10("span", { className: "block h-[1.4em]", children: pad(index + 1) }, project.id)) }) }),
                /* @__PURE__ */ jsxs8("span", { className: "text-smoke", children: [
                  "/ ",
                  pad(total)
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxs8("div", { children: [
              /* @__PURE__ */ jsx10("div", { className: "grid", children: PROJECTS_3D.map((project, index) => /* @__PURE__ */ jsx10("h3", { className: "line-mask col-start-1 row-start-1", children: /* @__PURE__ */ jsx10(
                "span",
                {
                  className: "split-title block whitespace-nowrap text-[clamp(3rem,5.6vw,6.5rem)] text-bone display",
                  style: index > 0 ? { transform: `translateY(${MASK_OFFSET}%)` } : void 0,
                  children: project.title
                }
              ) }, project.id)) }),
              /* @__PURE__ */ jsx10("div", { className: "mt-6 grid max-w-md lg:mt-8", children: PROJECTS_3D.map((project, index) => /* @__PURE__ */ jsx10(
                "p",
                {
                  className: "split-body col-start-1 row-start-1 text-[0.95rem] leading-relaxed text-bone/70",
                  style: index > 0 ? { opacity: 0, visibility: "hidden" } : void 0,
                  children: project.body
                },
                project.id
              )) }),
              /* @__PURE__ */ jsx10("div", { className: "mt-8 grid max-w-md lg:mt-10", children: PROJECTS_3D.map((project, index) => /* @__PURE__ */ jsxs8(
                "dl",
                {
                  className: "split-meta col-start-1 row-start-1 grid grid-cols-[8.5rem_1fr] gap-y-3 border-t border-bone/10 pt-5 caps",
                  style: index > 0 ? { opacity: 0, visibility: "hidden" } : void 0,
                  children: [
                    /* @__PURE__ */ jsx10("dt", { className: "text-smoke", children: "Activaci\xF3n" }),
                    /* @__PURE__ */ jsx10("dd", { className: "text-bone/85", children: project.sub }),
                    /* @__PURE__ */ jsx10("dt", { className: "text-smoke", children: "Herramientas" }),
                    /* @__PURE__ */ jsx10("dd", { className: "text-bone/85", children: project.tools.join(" \xB7 ") })
                  ]
                },
                project.id
              )) })
            ] }),
            /* @__PURE__ */ jsxs8("div", { className: "flex items-end justify-between gap-8", children: [
              /* @__PURE__ */ jsxs8("ol", { className: "relative caps", children: [
                /* @__PURE__ */ jsx10(
                  "span",
                  {
                    "aria-hidden": true,
                    className: "split-marker absolute left-0 top-0 block w-px bg-accent",
                    style: { height: `${100 / total}%` }
                  }
                ),
                PROJECTS_3D.map((project, index) => /* @__PURE__ */ jsxs8(
                  "li",
                  {
                    "data-active": index === 0 ? "" : void 0,
                    className: "split-index-item flex h-6 items-center gap-4 pl-4 text-smoke/60 transition-colors duration-500 data-active:text-bone",
                    children: [
                      /* @__PURE__ */ jsx10("span", { children: pad(index + 1) }),
                      /* @__PURE__ */ jsx10("span", { children: project.title })
                    ]
                  },
                  project.id
                ))
              ] }),
              /* @__PURE__ */ jsx10(CtaButton, { label: "Ver galer\xEDa", onClick: () => showGallery(PROJECTS_3D[activeRef.current]) })
            ] })
          ]
        }
      ) }),
      /* @__PURE__ */ jsx10("div", { children: PROJECTS_3D.map((project, index) => {
        const cover = project.images[project.cover];
        return /* @__PURE__ */ jsxs8(
          "figure",
          {
            className: "split-panel group relative m-0 h-svh overflow-hidden bg-asphalt",
            children: [
              /* @__PURE__ */ jsx10("div", { className: "split-img absolute inset-x-0 -inset-y-[8%]", children: /* @__PURE__ */ jsx10(
                Image,
                {
                  src: cover.src,
                  alt: cover.alt,
                  fill: true,
                  sizes: "(min-width: 768px) 50vw, 100vw",
                  quality: 85,
                  style: { objectPosition: cover.focus },
                  className: "object-cover [filter:contrast(1.05)_brightness(0.9)]"
                }
              ) }),
              /* @__PURE__ */ jsx10(
                "div",
                {
                  "aria-hidden": true,
                  className: "absolute inset-0 bg-gradient-to-t from-carbon/90 via-carbon/15 to-carbon/40 md:from-carbon/50 md:via-transparent md:to-transparent"
                }
              ),
              /* @__PURE__ */ jsx10(
                "button",
                {
                  type: "button",
                  onClick: () => showGallery(project),
                  "aria-label": `Ver las ${project.images.length} im\xE1genes de ${project.title}`,
                  className: "absolute inset-0 z-10 hidden cursor-zoom-in md:block"
                }
              ),
              /* @__PURE__ */ jsxs8("figcaption", { className: "pointer-events-none absolute right-10 bottom-10 z-10 hidden items-center gap-3 text-bone/80 caps md:flex", children: [
                /* @__PURE__ */ jsx10(
                  Expand,
                  {
                    strokeWidth: 1.25,
                    className: "size-3.5 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  }
                ),
                "Ver galer\xEDa \u2014 ",
                pad(project.images.length)
              ] }),
              /* @__PURE__ */ jsxs8("div", { className: "absolute inset-x-5 bottom-10 md:hidden", children: [
                /* @__PURE__ */ jsxs8("p", { className: "mb-3 text-accent caps", children: [
                  pad(index + 1),
                  " ",
                  /* @__PURE__ */ jsxs8("span", { className: "text-smoke", children: [
                    "/ ",
                    pad(total)
                  ] })
                ] }),
                /* @__PURE__ */ jsx10("h3", { className: "text-[clamp(2.75rem,12.5vw,4.5rem)] text-bone display", children: project.title }),
                /* @__PURE__ */ jsx10("p", { className: "mt-3 text-bone/70 caps", children: project.sub }),
                /* @__PURE__ */ jsx10("p", { className: "mt-4 max-w-sm text-[0.95rem] leading-relaxed text-bone/75", children: project.body }),
                /* @__PURE__ */ jsx10("div", { className: "mt-7", children: /* @__PURE__ */ jsx10(
                  CtaButton,
                  {
                    label: `Ver galer\xEDa \u2014 ${pad(project.images.length)}`,
                    onClick: () => showGallery(project)
                  }
                ) })
              ] })
            ]
          },
          project.id
        );
      }) })
    ] }) })
  ] });
}

// ../../../../../../home/user/victor-rumbo/components/WorkGrid2D.tsx
import { useRef as useRef9 } from "react";
import { jsx as jsx11, jsxs as jsxs9 } from "react/jsx-runtime";
function WorkGrid2D() {
  const rootRef = useRef9(null);
  const openGallery = useGallery();
  useIsomorphicLayoutEffect(() => {
    const reduce = prefersReducedMotion();
    const ctx = gsap.context(() => {
      gsap.timeline({
        defaults: { ease: "expo.out" },
        scrollTrigger: { trigger: ".twod-head", start: "top 80%" }
      }).fromTo(
        ".twod-line",
        { y: 0, yPercent: MASK_OFFSET },
        { yPercent: 0, duration: 1.5, stagger: 0.1 },
        0
      ).fromTo(
        ".twod-meta",
        { autoAlpha: 0, y: 20 },
        { autoAlpha: 1, y: 0, duration: 1.3, stagger: 0.08 },
        0.2
      );
      gsap.timeline({
        defaults: { ease: "expo.inOut" },
        scrollTrigger: { trigger: ".twod-list", start: "top 85%" }
      }).fromTo(
        ".twod-frame",
        { clipPath: "inset(100% 0% 0% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, stagger: 0.12 },
        0
      ).fromTo(
        ".twod-img",
        { scale: reduce ? 1 : 1.25 },
        { scale: 1, duration: 1.8, ease: "expo.out", stagger: 0.12 },
        0.1
      ).fromTo(
        ".twod-text",
        { autoAlpha: 0, y: 18 },
        { autoAlpha: 1, y: 0, duration: 1.2, ease: "expo.out", stagger: 0.12 },
        0.5
      );
    }, rootRef);
    return () => ctx.revert();
  }, []);
  return /* @__PURE__ */ jsx11(
    "section",
    {
      id: "diseno-2d",
      ref: rootRef,
      "aria-label": "Dise\xF1o 2D",
      className: "relative bg-carbon px-5 py-[16svh] md:px-12 md:py-[22svh]",
      children: /* @__PURE__ */ jsxs9("div", { className: "mx-auto max-w-[1600px]", children: [
        /* @__PURE__ */ jsxs9("div", { className: "twod-head grid gap-8 md:grid-cols-12 md:items-end", children: [
          /* @__PURE__ */ jsxs9("div", { className: "md:col-span-7", children: [
            /* @__PURE__ */ jsx11("p", { className: "twod-meta mb-8 text-bone/70 caps md:mb-12", children: "(04) \u2014 Dise\xF1o 2D" }),
            /* @__PURE__ */ jsxs9("h2", { className: "text-[clamp(2.75rem,6vw,6.5rem)] text-bone display", children: [
              /* @__PURE__ */ jsx11("span", { className: "line-mask", children: /* @__PURE__ */ jsx11("span", { className: "twod-line block", children: "Antes del volumen," }) }),
              /* @__PURE__ */ jsx11("span", { className: "line-mask", children: /* @__PURE__ */ jsxs9("span", { className: "twod-line block", children: [
                "el ",
                /* @__PURE__ */ jsx11("em", { className: "italic", children: "plano." })
              ] }) })
            ] })
          ] }),
          /* @__PURE__ */ jsx11("p", { className: "twod-meta max-w-sm text-[0.95rem] leading-relaxed text-bone/65 md:col-span-4 md:col-start-9", children: "Piezas gr\xE1ficas para medios digitales e impresos: mockups, banners, iconograf\xEDa y redes sociales." })
        ] }),
        /* @__PURE__ */ jsx11("ul", { className: "twod-list mt-16 grid gap-14 md:mt-24 md:grid-cols-3 md:gap-8", children: PROJECTS_2D.map((project, index) => {
          const cover = project.images[project.cover];
          return /* @__PURE__ */ jsx11("li", { children: /* @__PURE__ */ jsxs9(
            "button",
            {
              type: "button",
              onClick: () => openGallery({ title: project.title, sub: project.sub, images: project.images }),
              "aria-label": `Ver las ${project.images.length} im\xE1genes de ${project.title}`,
              className: "group block w-full cursor-zoom-in text-left",
              children: [
                /* @__PURE__ */ jsx11("span", { className: "twod-frame relative block aspect-[16/10] overflow-hidden bg-asphalt", children: /* @__PURE__ */ jsx11("span", { className: "twod-img absolute inset-0 block", children: /* @__PURE__ */ jsx11("span", { className: "absolute inset-0 block transition-transform duration-1000 ease-expo group-hover:scale-[1.04]", children: /* @__PURE__ */ jsx11(
                  Image,
                  {
                    src: cover.src,
                    alt: cover.alt,
                    fill: true,
                    sizes: "(min-width: 768px) 33vw, 100vw",
                    quality: 85,
                    style: { objectPosition: cover.focus },
                    className: "object-cover"
                  }
                ) }) }) }),
                /* @__PURE__ */ jsxs9("span", { className: "twod-text block", children: [
                  /* @__PURE__ */ jsxs9("span", { className: "mt-5 flex items-baseline justify-between gap-4 caps", children: [
                    /* @__PURE__ */ jsx11("span", { className: "text-accent", children: pad(index + 1) }),
                    /* @__PURE__ */ jsx11("span", { className: "text-smoke", children: project.tools.join(" \xB7 ") })
                  ] }),
                  /* @__PURE__ */ jsx11("span", { className: "mt-3 block text-[clamp(2rem,2.8vw,3rem)] text-bone display", children: project.title }),
                  /* @__PURE__ */ jsxs9("span", { className: "mt-3 flex items-center justify-between gap-4 text-smoke caps", children: [
                    /* @__PURE__ */ jsx11("span", { children: project.sub }),
                    /* @__PURE__ */ jsxs9("span", { className: "transition-colors duration-500 group-hover:text-bone", children: [
                      "Ver ",
                      pad(project.images.length)
                    ] })
                  ] })
                ] })
              ]
            }
          ) }, project.id);
        }) })
      ] })
    }
  );
}

// ../../../../../../home/user/victor-rumbo/components/FooterReveal.tsx
import { useEffect as useEffect6, useRef as useRef10, useState as useState4 } from "react";
import { jsx as jsx12, jsxs as jsxs10 } from "react/jsx-runtime";
var YEAR2 = (/* @__PURE__ */ new Date()).getFullYear();
var WALKTHROUGH_TEXT = "Hola Victor, me gustar\xEDa ver tus recorridos virtuales.";
var chars = (word, className) => word.split("").map((char, index) => /* @__PURE__ */ jsx12("span", { className: clsx_default(className, "inline-block"), children: char }, index));
function FooterReveal() {
  const rootRef = useRef10(null);
  const walkPinRef = useRef10(null);
  const closePinRef = useRef10(null);
  const toastTimer = useRef10(void 0);
  const [toast, setToast] = useState4(null);
  const { scrollTo } = useSmoothScroll();
  const centre = Math.floor(CLOSING_FRAMES.length / 2);
  const flash = (message) => {
    setToast(message);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2600);
  };
  const copy = async (text, message) => {
    try {
      await navigator.clipboard.writeText(text);
      flash(message);
    } catch {
      flash(`C\xF3pialo a mano: ${text}`);
    }
  };
  useEffect6(() => () => window.clearTimeout(toastTimer.current), []);
  useIsomorphicLayoutEffect(() => {
    const reduce = prefersReducedMotion();
    const ctx = gsap.context(() => {
      gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: walkPinRef.current,
          start: "top top",
          end: "+=220%",
          pin: true,
          scrub: 1,
          anticipatePin: 1
        }
      }).fromTo(
        ".walk-plate",
        { scale: reduce ? 1 : 1.06, yPercent: 0 },
        { scale: reduce ? 1.04 : 1.75, yPercent: reduce ? 0 : -3, duration: 1, ease: "power1.in" },
        0
      ).fromTo(".walk-kicker", { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.1 }, 0.06).fromTo(
        ".walk-char",
        { yPercent: 130, rotate: 6 },
        { yPercent: 0, rotate: 0, duration: 0.2, stagger: 0.03, ease: "power3.out" },
        0.1
      ).fromTo(".walk-rule", { scaleX: 0 }, { scaleX: 1, duration: 0.25, ease: "power2.inOut" }, 0.38).fromTo(
        ".walk-cta",
        { autoAlpha: 0, y: 24 },
        { autoAlpha: 1, y: 0, duration: 0.12, stagger: 0.04 },
        0.46
      ).to(".walk-veil", { opacity: 1, duration: 0.14 }, 0.86).to(".walk-copy", { autoAlpha: 0, scale: 0.96, duration: 0.12 }, 0.88);
      gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: closePinRef.current,
          start: "top top",
          end: "+=180%",
          pin: true,
          scrub: 1,
          anticipatePin: 1
        }
      }).fromTo(
        ".close-frame",
        { clipPath: "inset(30% 34% 30% 34%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 0.55, ease: "power2.inOut" },
        0
      ).fromTo(
        ".close-plate",
        { scale: reduce ? 1 : 1.35 },
        { scale: 1, duration: 0.7, ease: "power2.out" },
        0
      ).to(".close-dim", { opacity: 0.5, duration: 0.025 }, 0.4).to(".close-dim", { opacity: 0.8, duration: 0.025 }, 0.425).to(".close-dim", { opacity: 0.42, duration: 0.025 }, 0.45).to(".close-dim", { opacity: 0.66, duration: 0.02 }, 0.475).to(".close-dim", { opacity: 0.22, duration: 0.08 }, 0.5).fromTo(".close-glow", { opacity: 0 }, { opacity: 1, duration: 0.12 }, 0.5).fromTo(
        ".close-line",
        { yPercent: MASK_OFFSET },
        { yPercent: 0, duration: 0.22, stagger: 0.07, ease: "power3.out" },
        0.58
      ).fromTo(".close-cta", { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.14 }, 0.78).to({}, { duration: 0.08 });
      gsap.from(".footer-reveal", {
        y: 40,
        autoAlpha: 0,
        duration: 1.3,
        ease: "expo.out",
        stagger: 0.06,
        scrollTrigger: { trigger: "#contacto", start: "top 80%" }
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);
  return /* @__PURE__ */ jsxs10("div", { ref: rootRef, className: "relative bg-carbon", children: [
    /* @__PURE__ */ jsx12("section", { id: "recorridos", "aria-label": "Recorridos virtuales", className: "relative", children: /* @__PURE__ */ jsxs10("div", { ref: walkPinRef, className: "relative h-svh overflow-hidden", children: [
      /* @__PURE__ */ jsx12(
        "div",
        {
          className: "walk-plate absolute inset-0 will-change-transform",
          style: { transformOrigin: WALKTHROUGH_MEDIA.focus },
          children: /* @__PURE__ */ jsx12(
            Image,
            {
              src: WALKTHROUGH_MEDIA.src,
              alt: WALKTHROUGH_MEDIA.alt,
              fill: true,
              sizes: "100vw",
              quality: 80,
              style: { objectPosition: WALKTHROUGH_MEDIA.focus },
              className: "object-cover [filter:saturate(0.85)_contrast(1.1)_brightness(0.42)]"
            }
          )
        }
      ),
      /* @__PURE__ */ jsx12(
        "div",
        {
          "aria-hidden": true,
          className: "absolute inset-0 bg-gradient-to-b from-carbon/90 via-carbon/10 to-carbon/90"
        }
      ),
      /* @__PURE__ */ jsx12(
        "div",
        {
          "aria-hidden": true,
          className: "absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(10,10,10,0.8)_100%)]"
        }
      ),
      /* @__PURE__ */ jsxs10("div", { className: "walk-copy absolute inset-0 flex flex-col items-center justify-center px-5 text-center", children: [
        /* @__PURE__ */ jsx12("p", { className: "walk-kicker mb-6 text-bone/70 caps md:mb-10", children: "(05) \u2014 Recorridos virtuales" }),
        /* @__PURE__ */ jsxs10("h2", { className: "text-[clamp(4.5rem,18vw,20rem)] leading-[0.8] text-bone display", children: [
          /* @__PURE__ */ jsx12("span", { className: "line-mask", children: chars("Cam\xEDnalo", "walk-char") }),
          /* @__PURE__ */ jsx12("span", { className: "line-mask pl-[0.55em] italic", children: chars("antes", "walk-char") })
        ] }),
        /* @__PURE__ */ jsx12(
          "span",
          {
            "aria-hidden": true,
            className: "walk-rule mt-8 block h-px w-40 origin-left bg-accent md:mt-12",
            style: { transform: "scaleX(0)" }
          }
        ),
        /* @__PURE__ */ jsx12("p", { className: "walk-cta mt-8 max-w-sm text-[0.95rem] leading-relaxed text-bone/75 md:mt-10", children: "Recorridos virtuales y video renders de cada espacio, para revisarlo antes de construirlo." }),
        /* @__PURE__ */ jsx12("div", { className: "walk-cta mt-8", children: /* @__PURE__ */ jsx12(CtaButton, { href: whatsapp(WALKTHROUGH_TEXT), label: "Pide un recorrido", external: true }) })
      ] }),
      /* @__PURE__ */ jsx12("div", { "aria-hidden": true, className: "walk-veil pointer-events-none absolute inset-0 bg-carbon opacity-0" })
    ] }) }),
    /* @__PURE__ */ jsx12("section", { "aria-label": "Hablemos de tu proyecto", className: "relative", children: /* @__PURE__ */ jsxs10("div", { ref: closePinRef, className: "relative h-svh overflow-hidden", children: [
      /* @__PURE__ */ jsxs10("div", { className: "close-frame absolute inset-0", style: { clipPath: "inset(30% 34% 30% 34%)" }, children: [
        /* @__PURE__ */ jsx12("div", { className: "close-plate absolute inset-0 flex gap-[3px] md:gap-1", children: CLOSING_FRAMES.map((frame, index) => /* @__PURE__ */ jsx12(
          "div",
          {
            className: clsx_default(
              "relative h-full overflow-hidden",
              index === centre ? "flex-[4]" : "flex-[0.8] md:flex-[3]"
            ),
            children: /* @__PURE__ */ jsx12(
              Image,
              {
                src: frame.src,
                alt: frame.alt,
                fill: true,
                sizes: index === centre ? "60vw" : "35vw",
                quality: 80,
                style: { objectPosition: frame.focus },
                className: "object-cover [filter:contrast(1.1)_brightness(0.8)]"
              }
            )
          },
          frame.src
        )) }),
        /* @__PURE__ */ jsx12("div", { "aria-hidden": true, className: "close-dim absolute inset-0 bg-carbon", style: { opacity: 0.85 } }),
        /* @__PURE__ */ jsx12(
          "div",
          {
            "aria-hidden": true,
            className: "close-glow absolute inset-0 opacity-0 mix-blend-screen bg-[radial-gradient(ellipse_70%_30%_at_50%_72%,rgba(100,116,255,0.35),transparent_70%)]"
          }
        ),
        /* @__PURE__ */ jsx12(
          "div",
          {
            "aria-hidden": true,
            className: "absolute inset-0 bg-gradient-to-b from-carbon/85 via-carbon/20 via-50% to-carbon/90"
          }
        )
      ] }),
      /* @__PURE__ */ jsxs10("div", { className: "relative z-10 flex h-full flex-col items-center justify-start px-5 pt-[20svh] text-center md:pt-[16svh]", children: [
        /* @__PURE__ */ jsxs10("h2", { className: "text-[clamp(3.4rem,11vw,12rem)] text-bone display", children: [
          /* @__PURE__ */ jsx12("span", { className: "line-mask", children: /* @__PURE__ */ jsx12("span", { className: "close-line block", children: "Hablemos de" }) }),
          /* @__PURE__ */ jsx12("span", { className: "line-mask", children: /* @__PURE__ */ jsx12("span", { className: "close-line block italic", children: "tu proyecto." }) })
        ] }),
        /* @__PURE__ */ jsx12("div", { className: "close-cta mt-10 md:mt-12", children: /* @__PURE__ */ jsx12(CtaButton, { href: whatsapp(), label: "Escribir por WhatsApp", external: true }) })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxs10(
      "footer",
      {
        id: "contacto",
        className: "relative border-t border-bone/10 bg-carbon px-5 pb-8 pt-20 md:px-12 md:pt-28",
        children: [
          /* @__PURE__ */ jsxs10("div", { className: "mx-auto grid max-w-[1600px] gap-14 md:grid-cols-12 md:gap-8", children: [
            /* @__PURE__ */ jsxs10("div", { className: "md:col-span-6", children: [
              /* @__PURE__ */ jsx12("p", { className: "footer-reveal text-smoke caps", children: "(06) \u2014 Contacto" }),
              /* @__PURE__ */ jsxs10(
                "a",
                {
                  href: whatsapp(),
                  target: "_blank",
                  rel: "noopener noreferrer",
                  className: "footer-reveal group mt-6 inline-flex items-start gap-4 text-[clamp(2.6rem,5vw,5.25rem)] text-bone display",
                  children: [
                    /* @__PURE__ */ jsxs10("span", { children: [
                      "Escr\xEDbeme por ",
                      /* @__PURE__ */ jsx12("em", { className: "italic", children: "WhatsApp" })
                    ] }),
                    /* @__PURE__ */ jsx12(
                      ArrowUpRight,
                      {
                        strokeWidth: 0.75,
                        className: "mt-[0.1em] size-[0.7em] shrink-0 text-accent transition-transform duration-500 ease-expo group-hover:-translate-y-2 group-hover:translate-x-2"
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ jsx12("p", { className: "footer-reveal mt-6 max-w-sm text-[0.95rem] leading-relaxed text-bone/60", children: "Para cotizar una activaci\xF3n, un recorrido virtual o una pieza gr\xE1fica, o para colaborar." })
            ] }),
            /* @__PURE__ */ jsxs10("div", { className: "grid gap-12 sm:grid-cols-3 sm:gap-8 md:col-span-6 md:col-start-7", children: [
              /* @__PURE__ */ jsxs10("div", { className: "footer-reveal", children: [
                /* @__PURE__ */ jsx12("p", { className: "mb-5 text-smoke caps", children: "WhatsApp" }),
                /* @__PURE__ */ jsx12(
                  "a",
                  {
                    href: whatsapp(),
                    target: "_blank",
                    rel: "noopener noreferrer",
                    className: "block text-sm leading-7 text-bone/80 transition-colors hover:text-bone",
                    children: CONTACT.phone
                  }
                ),
                /* @__PURE__ */ jsx12(
                  "button",
                  {
                    type: "button",
                    onClick: () => copy(CONTACT.phone, "N\xFAmero copiado"),
                    className: "mt-2 text-smoke underline decoration-bone/20 underline-offset-4 transition-colors hover:text-bone caps",
                    children: "Copiar"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxs10("div", { className: "footer-reveal", children: [
                /* @__PURE__ */ jsx12("p", { className: "mb-5 text-smoke caps", children: "Correo" }),
                /* @__PURE__ */ jsx12(
                  "a",
                  {
                    href: `mailto:${CONTACT.email}`,
                    className: "block text-sm leading-7 text-bone/80 transition-colors [overflow-wrap:anywhere] hover:text-bone",
                    children: CONTACT.email
                  }
                ),
                /* @__PURE__ */ jsx12(
                  "button",
                  {
                    type: "button",
                    onClick: () => copy(CONTACT.email, "Correo copiado"),
                    className: "mt-2 text-smoke underline decoration-bone/20 underline-offset-4 transition-colors hover:text-bone caps",
                    children: "Copiar"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxs10("div", { className: "footer-reveal", children: [
                /* @__PURE__ */ jsx12("p", { className: "mb-5 text-smoke caps", children: "Perfil" }),
                /* @__PURE__ */ jsxs10("ul", { className: "text-sm leading-7", children: [
                  /* @__PURE__ */ jsx12("li", { children: /* @__PURE__ */ jsxs10(
                    "a",
                    {
                      href: CONTACT.behance,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      className: "group inline-flex items-center gap-1.5 text-bone/80 transition-colors hover:text-bone",
                      children: [
                        "Behance",
                        /* @__PURE__ */ jsx12(
                          ArrowUpRight,
                          {
                            strokeWidth: 1.25,
                            className: "size-3.5 opacity-50 transition duration-500 ease-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent group-hover:opacity-100"
                          }
                        )
                      ]
                    }
                  ) }),
                  CONTACT.cv && /* @__PURE__ */ jsx12("li", { children: /* @__PURE__ */ jsxs10(
                    "a",
                    {
                      href: CONTACT.cv,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      className: "group inline-flex items-center gap-1.5 text-bone/80 transition-colors hover:text-bone",
                      children: [
                        "Curr\xEDculum (PDF)",
                        /* @__PURE__ */ jsx12(
                          ArrowUpRight,
                          {
                            strokeWidth: 1.25,
                            className: "size-3.5 opacity-50 transition duration-500 ease-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent group-hover:opacity-100"
                          }
                        )
                      ]
                    }
                  ) })
                ] })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxs10("div", { className: "mx-auto mt-24 flex max-w-[1600px] flex-col gap-8 border-t border-bone/10 pt-6 text-smoke caps md:mt-32 md:flex-row md:items-center md:justify-between", children: [
            /* @__PURE__ */ jsx12(Logo, { className: "text-bone" }),
            /* @__PURE__ */ jsxs10("p", { children: [
              "\xA9 ",
              YEAR2,
              " ",
              CONTACT.legalName
            ] }),
            /* @__PURE__ */ jsx12("p", { className: "hidden lg:block", children: "Del plano al recorrido" }),
            /* @__PURE__ */ jsxs10(
              "button",
              {
                type: "button",
                onClick: () => scrollTo(0, { duration: 2.4 }),
                className: "group inline-flex items-center gap-3 self-start text-bone/80 transition-colors hover:text-bone md:self-auto",
                children: [
                  "Volver arriba",
                  /* @__PURE__ */ jsx12("span", { className: "flex size-8 items-center justify-center border border-bone/25 transition-colors duration-500 group-hover:border-accent group-hover:text-accent", children: /* @__PURE__ */ jsx12(ArrowUp, { strokeWidth: 1.25, className: "size-3.5" }) })
                ]
              }
            )
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsx12(
      "p",
      {
        role: "status",
        "aria-live": "polite",
        "data-on": toast ? "" : void 0,
        className: "toast pointer-events-none fixed bottom-6 left-1/2 z-[65] max-w-[calc(100vw-2.5rem)] bg-bone px-5 py-3 text-carbon caps",
        children: toast
      }
    )
  ] });
}

// ../../../../../../home/user/victor-rumbo/components/ui/GrainOverlay.tsx
import { jsx as jsx13 } from "react/jsx-runtime";
function GrainOverlay() {
  return /* @__PURE__ */ jsx13("div", { "aria-hidden": true, className: "grain" });
}

// entry.tsx
import { jsx as jsx14, jsxs as jsxs11 } from "react/jsx-runtime";
createRoot(document.getElementById("root")).render(
  /* @__PURE__ */ jsxs11(SmoothScroll, { children: [
    /* @__PURE__ */ jsxs11(GalleryProvider, { children: [
      /* @__PURE__ */ jsx14(Navbar, {}),
      /* @__PURE__ */ jsxs11("main", { className: "relative bg-carbon", children: [
        /* @__PURE__ */ jsx14(HeroZoom, {}),
        /* @__PURE__ */ jsx14(ProcessSection, {}),
        /* @__PURE__ */ jsx14(SplitShowcase, {}),
        /* @__PURE__ */ jsx14(WorkGrid2D, {}),
        /* @__PURE__ */ jsx14(FooterReveal, {})
      ] })
    ] }),
    /* @__PURE__ */ jsx14(GrainOverlay, {})
  ] })
);
