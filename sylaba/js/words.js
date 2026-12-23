// Reconoce las palabras que la persona guardó dentro de cualquier texto,
// también en plural o en el otro género: "ecuánime" encuentra "ecuánimes", "frívolo" encuentra "frívola".
// Solo palabras completas: "casta" no encuentra "castaño".

import { esc } from "./ui.js";

const PLAIN = { á: "a", é: "e", í: "i", ó: "o", ú: "u" };
export const lower = (t) => String(t ?? "").trim().toLocaleLowerCase("es");
const escapeRe = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
// Terminaciones comunes de adjetivos que cambian de -o a -a: magnánimo, frívolo, sesudo, fastuoso, bucólico…
const ADJECTIVE = /(iv|os|uos|ic|ad|id|ud|im|in|ol|ent|ng|et|it|ur)[oa]$/;

/**
 * La frase de una palabra solo aporta si dice algo más que la palabra: "sesudo." no se muestra
 * como "Donde la encontraste" para la palabra "Sesudo".
 */
export function usefulContext(note) {
  const bare = (t) => lower(t).replace(/[^\p{L}\p{N}]+/gu, " ").trim();
  const c = bare(note?.context);
  return c !== "" && c !== bare(note?.text);
}

/** Formas de una palabra en español: ella misma, su plural y su otro género. */
export function wordForms(word) {
  const w = lower(word), out = new Set([w]);
  if (!/^[\p{L}\p{M}'’-]+$/u.test(w)) return out; // frases o símbolos: solo tal cual
  // Guardada en plural ("Bucólicas", "Fastuosos"): también su singular y sus formas.
  // Solo si el singular es largo: "Dios" no busca "dio" ni "Mes" busca "me".
  if (/[aeo]s$/.test(w) && w.length > 4) for (const f of wordForms(w.slice(0, -1))) out.add(f);
  const last = w.at(-1), stem = w.slice(0, -1);
  if (/[aeoáéó]$/.test(w)) out.add(w + "s");
  if (/[íú]$/.test(w)) { out.add(w + "s"); out.add(w + "es"); }
  // El otro género solo en terminaciones de adjetivo: "frívolo/frívola" sí, "casta/casto" o "puerta/puerto" no.
  if (ADJECTIVE.test(w)) {
    if (last === "a") { out.add(stem + "o"); out.add(stem + "os"); }
    if (last === "o") { out.add(stem + "a"); out.add(stem + "as"); }
  }
  if (last === "z") out.add(stem + "ces"); // feliz → felices
  else if (/[áéíóú][ns]$/.test(w)) {
    // canción → canciones, glotón → glotona; la tilde se va al agregar una sílaba.
    const base = w.slice(0, -2) + PLAIN[w.at(-2)] + last;
    out.add(base + "es");
    if (/(ón|án|ín|és)$/.test(w)) { out.add(base + "a"); out.add(base + "as"); }
  } else if (/[^aeiouáéíóús]$/.test(w)) {
    out.add(w + "es"); // frugal → frugales
    if (/or$/.test(w)) { out.add(w + "a"); out.add(w + "as"); } // trabajador → trabajadora
  }
  return out;
}

/** Busca las palabras guardadas en un texto. Se arma una vez por lista de notas. */
export class WordMatcher {
  constructor(notes) {
    this.byForm = new Map();
    for (const n of notes) {
      if (n.type !== "palabra" || lower(n.text).length <= 2) continue;
      for (const f of wordForms(n.text)) if (f.length > 2 && !this.byForm.has(f)) this.byForm.set(f, n);
    }
    const list = [...this.byForm.keys()].sort((a, b) => b.length - a.length).map(escapeRe);
    this.re = list.length ? new RegExp(`(?<![\\p{L}\\p{M}])(${list.join("|")})(?![\\p{L}\\p{M}])`, "giu") : null;
  }

  /** La nota de una forma encontrada en el texto. */
  note(found) {
    return this.byForm.get(lower(found)) ?? null;
  }

  /**
   * Devuelve el texto como HTML escapado, con cada palabra encontrada cambiada por fn(palabra, nota);
   * fn recibe la palabra tal como está en el texto y debe escapar lo que devuelva.
   * Se busca en el texto original y se escapa cada trozo: así una palabra como «quot» no cae dentro de &quot;.
   */
  replace(text, fn) {
    const s = String(text ?? "");
    if (!this.re) return esc(s);
    let out = "", last = 0;
    for (const m of s.matchAll(this.re)) {
      const n = this.note(m[0]);
      if (!n) continue;
      out += esc(s.slice(last, m.index)) + fn(m[0], n);
      last = m.index + m[0].length;
    }
    return out + esc(s.slice(last));
  }

  /** ¿El texto contiene alguna palabra guardada? */
  has(text) {
    if (!this.re) return false;
    this.re.lastIndex = 0;
    return this.re.test(text);
  }
}
