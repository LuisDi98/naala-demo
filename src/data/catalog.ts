/** Catálogo ficticio. Ningún nombre, precio ni imagen viene del proyecto real. */

export type HomeModel = {
  id: string;
  name: string;
  area: number;
  bedrooms: number;
  bathrooms: number;
  levels: number;
  basePrice: number;
  blurb: string;
  /** Letra del modelo en el folleto. */
  code: string;
  /** Frente y altura de la fachada, para las cotas del dibujo. */
  front: string;
  height: string;
  includes: string[];
};

/** Proyecto ficticio. */
export const project = {
  place: "Alto del Roble",
  homes: 36,
  delivery: "marzo de 2028",
};

export type Option = {
  id: string;
  label: string;
  price: number;
  /** Color o degradado CSS para la muestra del acabado. */
  swatch?: string;
};

export type Question = {
  id: string;
  label: string;
  help?: string;
  kind: "single" | "multi";
  options: Option[];
};

export type Category = { id: string; title: string; questions: Question[] };

export const models: HomeModel[] = [
  {
    id: "brisa",
    name: "Modelo Brisa",
    area: 92,
    bedrooms: 2,
    bathrooms: 2,
    levels: 1,
    basePrice: 118000,
    blurb: "Una planta, cocina abierta y patio trasero.",
    code: "A",
    front: "11,50 m",
    height: "4,20 m",
    includes: ["Cocina abierta a la sala", "Patio trasero con pérgola", "Cochera para un carro"],
  },
  {
    id: "cedro",
    name: "Modelo Cedro",
    area: 124,
    bedrooms: 3,
    bathrooms: 2.5,
    levels: 2,
    basePrice: 149000,
    blurb: "Dos niveles, sala a doble altura y cuarto de pilas.",
    code: "B",
    front: "10,40 m",
    height: "7,80 m",
    includes: ["Sala a doble altura", "Cuarto de pilas techado", "Cochera para dos carros"],
  },
  {
    id: "colina",
    name: "Modelo Colina",
    area: 148,
    bedrooms: 3,
    bathrooms: 3,
    levels: 2,
    basePrice: 176000,
    blurb: "Terraza en el segundo nivel y estudio independiente.",
    code: "C",
    front: "12,20 m",
    height: "6,60 m",
    includes: ["Terraza en el segundo nivel", "Estudio en planta baja", "Cochera para dos carros"],
  },
];

const yesNo = (price: number): Option[] => [
  { id: "si", label: "Sí", price },
  { id: "no", label: "No", price: 0 },
];

export const categories: Category[] = [
  {
    id: "muebles",
    title: "Muebles de cocina",
    questions: [
      {
        id: "acabado-muebles",
        label: "Acabado de los muebles",
        kind: "single",
        options: [
          { id: "nogal", label: "Nogal claro", price: 0, swatch: "repeating-linear-gradient(98deg,rgb(0 0 0/.08) 0 1px,transparent 1px 6px),repeating-linear-gradient(94deg,rgb(255 255 255/.06) 0 2px,transparent 2px 13px),linear-gradient(135deg,#b08559,#8a6440)" },
          { id: "lino", label: "Lino blanco", price: 0, swatch: "repeating-linear-gradient(0deg,rgb(0 0 0/.025) 0 1px,transparent 1px 3px),linear-gradient(135deg,#f1ece3,#d9d1c4)" },
          { id: "grafito", label: "Grafito mate", price: 180, swatch: "radial-gradient(rgb(255 255 255/.06) 1px,transparent 1.4px) 0 0/4px 4px,linear-gradient(135deg,#4a4d52,#2c2e31)" },
        ],
      },
      {
        id: "mueble-aereo",
        label: "Mueble aéreo adicional sobre el fregadero",
        kind: "single",
        options: yesNo(260),
      },
    ],
  },
  {
    id: "pisos",
    title: "Pisos",
    questions: [
      {
        id: "piso-social",
        label: "Piso de sala, comedor y cocina",
        help: "Porcelanato 60 × 60",
        kind: "single",
        options: [
          { id: "arena", label: "Arena", price: 0, swatch: "linear-gradient(rgb(0 0 0/.14) 1px,transparent 1px) 0 0/34px 34px,linear-gradient(90deg,rgb(0 0 0/.14) 1px,transparent 1px) 0 0/34px 34px,linear-gradient(135deg,#ded3c2,#c8b9a2)" },
          { id: "niebla", label: "Niebla", price: 0, swatch: "linear-gradient(rgb(0 0 0/.14) 1px,transparent 1px) 0 0/34px 34px,linear-gradient(90deg,rgb(0 0 0/.14) 1px,transparent 1px) 0 0/34px 34px,linear-gradient(135deg,#cfd2d4,#a9adb1)" },
          { id: "carbon", label: "Carbón", price: 140, swatch: "linear-gradient(rgb(255 255 255/.12) 1px,transparent 1px) 0 0/34px 34px,linear-gradient(90deg,rgb(255 255 255/.12) 1px,transparent 1px) 0 0/34px 34px,linear-gradient(135deg,#5b5e62,#3c3f43)" },
        ],
      },
      {
        id: "piso-banos",
        label: "Piso de baños",
        help: "Cerámica 60 × 30",
        kind: "single",
        options: [
          { id: "marfil", label: "Marfil", price: 0, swatch: "linear-gradient(rgb(0 0 0/.14) 1px,transparent 1px) 0 0/34px 17px,linear-gradient(90deg,rgb(0 0 0/.14) 1px,transparent 1px) 0 0/34px 17px,linear-gradient(135deg,#efe6d6,#d8cbb3)" },
          { id: "pizarra", label: "Pizarra", price: 0, swatch: "linear-gradient(rgb(255 255 255/.14) 1px,transparent 1px) 0 0/34px 17px,linear-gradient(90deg,rgb(255 255 255/.14) 1px,transparent 1px) 0 0/34px 17px,linear-gradient(135deg,#7b8086,#575c62)" },
        ],
      },
    ],
  },
  {
    id: "sobres",
    title: "Sobres",
    questions: [
      {
        id: "sobre-cocina",
        label: "Sobre de la cocina",
        kind: "single",
        options: [
          { id: "granito-blanco", label: "Granito blanco", price: 0, swatch: "radial-gradient(rgb(0 0 0/.22) 1px,transparent 1.6px) 0 0/7px 7px,radial-gradient(rgb(0 0 0/.14) 1px,transparent 1.6px) 3px 4px/11px 9px,radial-gradient(circle at 30% 30%,#ffffff,#d9d9d6 60%,#b9bab6)" },
          { id: "granito-gris", label: "Granito gris", price: 0, swatch: "radial-gradient(rgb(0 0 0/.22) 1px,transparent 1.6px) 0 0/7px 7px,radial-gradient(rgb(0 0 0/.14) 1px,transparent 1.6px) 3px 4px/11px 9px,radial-gradient(circle at 30% 30%,#c9c9c9,#8f9091 60%,#6c6d6e)" },
          { id: "cuarzo-negro", label: "Cuarzo negro", price: 320, swatch: "radial-gradient(rgb(255 255 255/.35) 1px,transparent 1.6px) 0 0/9px 9px,radial-gradient(rgb(255 255 255/.18) 1px,transparent 1.6px) 4px 3px/13px 11px,radial-gradient(circle at 30% 30%,#55575a,#202123 65%)" },
        ],
      },
    ],
  },
  {
    id: "electricas",
    title: "Previstas eléctricas",
    questions: [
      {
        id: "tomacorriente-220",
        label: "Tomacorriente de 220 V adicional",
        help: "Para cocina de inducción o secadora",
        kind: "single",
        options: yesNo(150),
      },
      {
        id: "luminarias",
        label: "Luminarias empotradas",
        help: "Elegí los espacios",
        kind: "multi",
        options: [
          { id: "sala", label: "Sala", price: 45 },
          { id: "comedor", label: "Comedor", price: 45 },
          { id: "cocina", label: "Cocina", price: 45 },
          { id: "pasillo", label: "Pasillo", price: 45 },
          { id: "principal", label: "Cuarto principal", price: 45 },
        ],
      },
    ],
  },
  {
    id: "equipamiento",
    title: "Equipamiento",
    questions: [
      { id: "calentador", label: "Calentador de agua", kind: "single", options: yesNo(390) },
      { id: "extractor", label: "Extractor de grasa", kind: "single", options: yesNo(210) },
    ],
  },
];

export type Selection = Record<string, string[]>;

export function defaultSelection(): Selection {
  const sel: Selection = {};
  for (const c of categories)
    for (const q of c.questions) {
      if (q.kind === "multi") sel[q.id] = [];
      else sel[q.id] = [(q.options.find((o) => o.id === "no") ?? q.options[0]).id];
    }
  return sel;
}

export function extrasTotal(sel: Selection) {
  let total = 0;
  for (const c of categories)
    for (const q of c.questions)
      for (const o of q.options) if (sel[q.id]?.includes(o.id)) total += o.price;
  return total;
}

export function lines(sel: Selection) {
  const out: { category: string; question: string; answer: string; price: number }[] = [];
  for (const c of categories)
    for (const q of c.questions) {
      const chosen = q.options.filter((o) => sel[q.id]?.includes(o.id));
      out.push({
        category: c.title,
        question: q.label,
        answer: chosen.length ? chosen.map((o) => o.label).join(", ") : "Ninguno",
        price: chosen.reduce((s, o) => s + o.price, 0),
      });
    }
  return out;
}

export const money = (n: number) =>
  new Intl.NumberFormat("es-CR", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

export const DEMO_PIN = "2468";
