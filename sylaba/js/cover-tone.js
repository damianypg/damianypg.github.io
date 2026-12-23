import { clothFor } from "./ui.js";

// Lee los colores de una portada y arma un fondo que la haga resaltar.
// Idea: el fondo toma un tinte suave del tono dominante de la portada y se aleja
// de su luminosidad, para que el libro resalte en vez de perderse.

const s2l = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const l2s = (c) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);

function rgbToOklab(r, g, b) {
  [r, g, b] = [r, g, b].map((v) => s2l(v / 255));
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s];
}

export function oklchToHex(L, C, h) {
  const a = C * Math.cos(h), b = C * Math.sin(h);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const rgb = [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s];
  return "#" + rgb.map((v) => Math.round(Math.min(1, Math.max(0, l2s(v))) * 255).toString(16).padStart(2, "0")).join("").toUpperCase();
}

const loadImage = (src) =>
  new Promise((resolve, reject) => {
    const img = new Image();
    if (!src.startsWith("data:")) img.crossOrigin = "anonymous"; // si el sitio no lo permite, no se puede leer la portada
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });

export class CoverTone {
  /**
   * Devuelve { light, dark } con los colores de la cabecera para cada modo,
   * o null si la portada no se puede leer.
   */
  async fromImage(src) {
    if (!src) return null;
    try {
      const img = await loadImage(src);
      const c = document.createElement("canvas");
      c.width = 40;
      c.height = 60;
      const ctx = c.getContext("2d", { willReadFrequently: true });
      ctx.drawImage(img, 0, 0, c.width, c.height);
      return this.fromPixels(ctx.getImageData(0, 0, c.width, c.height).data);
    } catch {
      return null;
    }
  }

  fromPixels(data) {
    // Agrupa los píxeles por color parecido y se queda con el grupo más grande.
    const buckets = new Map();
    let sumL = 0, n = 0;
    for (let i = 0; i < data.length; i += 4) {
      if (data[i + 3] < 128) continue;
      const [L, a, b] = rgbToOklab(data[i], data[i + 1], data[i + 2]);
      sumL += L; n++;
      const key = `${Math.round(L * 6)}|${Math.round(a * 20)}|${Math.round(b * 20)}`;
      const g = buckets.get(key) ?? { n: 0, L: 0, a: 0, b: 0 };
      g.n++; g.L += L; g.a += a; g.b += b;
      buckets.set(key, g);
    }
    if (!n) return null;
    const top = [...buckets.values()].sort((x, y) => y.n - x.n)[0];
    const a = top.a / top.n, b = top.b / top.n;
    const coverL = sumL / n;
    return { v: 3, coverL: +coverL.toFixed(3), hue: +Math.atan2(b, a).toFixed(3), chroma: +Math.hypot(a, b).toFixed(3) };
  }
}

export const hexToOklch = (hex) => {
  const n = parseInt(hex.slice(1), 16);
  const [L, a, b] = rgbToOklab(n >> 16, (n >> 8) & 255, n & 255);
  return { L, C: Math.hypot(a, b), h: Math.atan2(b, a) };
};

/**
 * Solo cambia el fondo del bloque del libro en Inicio. Textos y botones siguen con la paleta.
 * La regla es la misma para todos los libros, con foto o con tapa dibujada:
 * - Portada en grises: el fondo del tema, un poco más neutro.
 * - Portada verde, azul o violeta: el fondo del tema con un toque de ese color.
 * - Portada naranja, roja, amarilla o café: el fondo del tema sin cambios, para no chocar.
 * El toque es suave (25 %), así todos los libros se ven de la misma familia.
 */
const MIX = 0.25;

export function toneStyle(book, paletteHero) {
  if (!book || !paletteHero) return "";
  let t = book.tone?.v === 3 ? book.tone : null;
  if (!t && !book.cover) {
    // Tapa dibujada: se usa el color de la tela.
    const c = hexToOklch(book.cloth ?? clothFor(book.title));
    t = { coverL: c.L, hue: c.h, chroma: c.C };
  }
  if (!t) return "";
  const p = hexToOklch(paletteHero);
  const deg = ((t.hue * 180) / Math.PI + 360) % 360;
  const pa = p.C * Math.cos(p.h), pb = p.C * Math.sin(p.h);
  let ta = pa, tb = pb;
  if (t.chroma < 0.03) { ta = 0; tb = 0; }
  else if (deg >= 110 && deg <= 320) { ta = 0.05 * Math.cos(t.hue); tb = 0.05 * Math.sin(t.hue); }
  const a = pa + (ta - pa) * MIX, b = pb + (tb - pb) * MIX;
  const lightTheme = p.L > 0.6;
  let L = p.L;
  if (lightTheme && t.coverL > p.L - 0.12) L = p.L - 0.03;
  if (!lightTheme && t.coverL < p.L + 0.12) L = p.L + 0.04;
  const C = Math.hypot(a, b), h = Math.atan2(b, a);
  return `--hero:${oklchToHex(L, C, h)};--hero-deep:${oklchToHex(L - (lightTheme ? 0.03 : 0.05), C, h)}`;
}
