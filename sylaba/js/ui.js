import { CLOTHS } from "./themes.js";
import { toDay, fromDay, addDays } from "./models.js";

/** Letras de la palabra más larga: un título de varias palabras se parte en líneas, solo una palabra larga se achica. */
export const longest = (text) => Math.max(1, ...String(text).split(/\s+/).map((w) => [...w].length));

/** Fecha corta y la misma en toda la app: «Hoy», «Ayer» o «21 de diciembre» (con año si no es este). */
export const dayLabel = (day) => {
  const today = toDay(), d = fromDay(day);
  if (day === today) return "Hoy";
  if (day === toDay(addDays(new Date(), -1))) return "Ayer";
  return d.toLocaleDateString("es", { day: "numeric", month: "long", year: day.slice(0, 4) === today.slice(0, 4) ? undefined : "numeric" });
};

/** Escapa texto del usuario antes de ponerlo en HTML. */
export const esc = (v) =>
  String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

export const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

export const formatMinutes = (m) => {
  m = Math.round(m || 0);
  if (m < 60) return `${m} min`;
  return `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ""}`;
};

export const formatClock = (ms) => {
  const s = Math.floor(ms / 1000), h = Math.floor(s / 3600);
  return (h ? h + ":" : "") + String(Math.floor(s / 60) % 60).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
};

export const ICONS = {
  inicio: '<path d="M4 11l8-7 8 7v9H4z"/>',
  libros: '<path d="M4 4h4v16H4zM8 7h4v13H8zM13 7l4-1 3 13-4 1z"/>',
  leer: '<path d="M8 5l11 7-11 7z" fill="currentColor" stroke="none"/>',
  notas: '<path d="M5 4h14v11l-5 5H5zM8 9h8M8 13h5"/>',
  progreso: '<path d="M5 20v-9M12 20V4M19 20v-6"/>',
  ajustes: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
  llama: '<path d="M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 1.5-2 .5-6 2-9.5z"/>',
  buscar: '<circle cx="11" cy="11" r="7"/><path d="M16 16l5 5"/>',
  atras: '<path d="M15 5l-7 7 7 7"/>',
  cerrar: '<path d="M6 6l12 12M18 6L6 18"/>',
  play: '<path d="M8 5l11 7-11 7z" fill="currentColor" stroke="none"/>',
  pausa: '<path d="M8 5v14M16 5v14" stroke-width="3.2"/>',
  mas: '<path d="M12 5v14M5 12h14"/>',
  abrir: '<path d="M9 6l6 6-6 6"/>',
  listo: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  gota: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
  lapiz: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
  compartir: '<path d="M12 15V3M7.5 7.5L12 3l4.5 4.5M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/>',
  idea: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
  marca: '<path d="M7 3h10v18l-5-4-5 4z"/>',
  reloj: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9 2h6"/>',
};

export const icon = (name, size = 24) =>
  `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]}</svg>`;

export const LOGO = `<span class="logo" role="img" aria-label="Sylaba"><span>S</span><svg aria-hidden="true" viewBox="0 0 21 27"><path d="M1 3.5C5 2.5 8.5 4 10 7v10C8.5 13.5 5 12 1 12.5z"/><path d="M20 3.5C16 2.5 12.5 4 11 7v10c1.5-3.5 5-5 9-4.5z"/><path d="M10.5 17c0 4-1.5 6.5-5 7.5" fill="none" stroke-width="2.4" stroke-linecap="round"/></svg><span>laba</span></span>`;

export const clothFor = (title) => CLOTHS[[...(title || "")].reduce((n, c) => n + c.charCodeAt(0), 0) % CLOTHS.length];

/** Portada: la foto si existe, si no una tapa de tela con el título en dorado. */
export function cover(book, size = "m") {
  const src = book.cover && /^(data:image\/|https:\/\/)/.test(book.cover) ? book.cover : null;
  const longest = Math.max(1, ...String(book.title || "").split(/\s+/).map((w) => w.length));
  const fit = Math.min(11, 92 / longest).toFixed(1);
  // La tapa dibujada queda debajo: si la foto no carga, se ve la tapa.
  return `<span class="cover cover-${size}" style="--cloth:${book.cloth ?? clothFor(book.title)};--fit:${fit}cqw"><span class="foil"><b>${esc(book.title)}</b><small>${esc(book.author)}</small></span>${
    src ? `<img src="${esc(src)}" alt="Portada de ${esc(book.title)}" loading="lazy" onerror="this.remove()">` : ""}</span>`;
}

/** Reduce una foto para que no llene el almacenamiento del navegador. */
export function shrinkImage(file, width = 360) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const k = Math.min(1, width / img.naturalWidth);
      const c = document.createElement("canvas");
      c.width = Math.round(img.naturalWidth * k);
      c.height = Math.round(img.naturalHeight * k);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      resolve(c.toDataURL("image/jpeg", 0.78));
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("imagen")); };
    img.src = url;
  });
}

/** Mensaje corto abajo de la pantalla, con acción opcional como Deshacer. */
export class Toast {
  constructor(el) {
    this.el = el;
  }

  show(text, action, fn) {
    clearTimeout(this.timer);
    this.el.replaceChildren(document.createTextNode(text));
    if (action) {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = action;
      b.onclick = () => { this.hide(); fn(); };
      this.el.append(b);
    }
    this.el.hidden = false;
    this.timer = setTimeout(() => this.hide(), action ? 7000 : 3500);
  }

  hide() {
    this.el.hidden = true;
  }
}

/**
 * Describe un control para volver a encontrarlo después de que la pantalla se dibuja de nuevo:
 * por su id, por su acción y sus datos, por su enlace o por su bloque de notas.
 */
export function focusKey(el) {
  if (!el || el === document.body || !el.isConnected) return null;
  if (el.id) return `#${CSS.escape(el.id)}`;
  const d = el.dataset ?? {};
  if (d.action) return `[data-action="${CSS.escape(d.action)}"]${["value", "id", "book", "type", "word"].filter((k) => d[k] != null).map((k) => `[data-${k}="${CSS.escape(d[k])}"]`).join("")}`;
  const fold = el.tagName === "SUMMARY" && el.closest("details.fold");
  if (fold) return `details.${[...fold.classList].map((c) => CSS.escape(c)).join(".")} > summary`;
  if (el.matches("a[href]")) return `a[href="${CSS.escape(el.getAttribute("href"))}"]`;
  return null;
}

export const findByKey = (key) => (key ? document.querySelector(key) : null);

/**
 * Lleva el foco al título de la pantalla, o a la pantalla si no tiene título.
 * ring: false lo mueve sin dibujar el contorno, cuando no se llegó con el teclado.
 */
export function focusContent(ring = true) {
  const view = document.getElementById("view"), h = view?.querySelector("h1") ?? view;
  if (!h) return;
  if (h !== view) h.setAttribute("tabindex", "-1");
  h.classList.toggle("quiet-focus", !ring);
  if (!ring) h.addEventListener("blur", () => h.classList.remove("quiet-focus"), { once: true });
  h.focus({ preventScroll: true });
}

/** Hoja que sube desde abajo, para formularios. */
export class Sheet {
  constructor(dialog) {
    this.dialog = dialog;
    dialog.addEventListener("click", (e) => { if (e.target === dialog) this.close(); });
    dialog.addEventListener("close", () => {
      this.dialog.innerHTML = ""; this.onClose?.(); this.onClose = null;
      // Si el botón que la abrió se volvió a dibujar mientras estaba abierta, el foco vuelve al nuevo.
      if (document.activeElement === document.body || !document.activeElement?.isConnected) {
        const el = findByKey(this.returnKey);
        el ? el.focus({ preventScroll: true }) : focusContent();
      }
    });
  }

  open(html, onClose) {
    // Se recuerda quién la abrió; si la hoja ya estaba abierta y solo cambia, sigue siendo el mismo.
    if (!this.dialog.open) this.returnKey = focusKey(document.activeElement);
    this.dialog.innerHTML = html;
    // La hoja se anuncia con su título ("Terminar sesión", "¿Borrar todo?"), no como "Formulario".
    this.dialog.querySelector("h2")?.setAttribute("id", "sheet-title");
    this.onClose = onClose;
    if (!this.dialog.open) this.dialog.showModal();
    this.dialog.scrollTop = 0;
    // En formularios, el foco va al primer campo y no a la X de cerrar.
    this.dialog.querySelector("[autofocus], input:not([type=hidden]):not([type=file]), textarea, select")?.focus({ preventScroll: true });
    // Sin campos (por ejemplo, el resumen que reemplaza al formulario): el foco va al primer botón.
    if (!this.dialog.contains(document.activeElement)) this.dialog.querySelector("button, [href]")?.focus({ preventScroll: true });
    return this.dialog;
  }

  close() {
    if (this.dialog.open) this.dialog.close();
  }

  get isOpen() {
    return this.dialog.open;
  }
}
