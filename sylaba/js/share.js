// Tarjetas para compartir, con la idea de Spotify: una tarjeta sobre un fondo.
// El fondo puede ser la portada desenfocada, claro, oscuro o un color a elección.
// Pestañas para cambiar qué se comparte: la sesión, una frase o una palabra del libro.
// Se dibuja en un canvas de 1080 × 1920 (formato de historia) y se comparte como PNG.

import { TYPOGRAPHY } from "./themes.js";
import { clothFor, esc, formatMinutes, icon } from "./ui.js";
import { usefulContext } from "./words.js";

const SERIF = TYPOGRAPHY.display, SANS = TYPOGRAPHY.body;
const W = 1080, H = 1920, CARD_X = 96, CARD_W = W - 2 * CARD_X, PAD = 64;
const DARK_CARD = { bg: "rgba(24,17,19,.86)", ink: "#FFF2E5", mut: "rgba(255,242,229,.7)", acc: "#F7CDB0", mark: "rgba(247,205,176,.24)", line: "rgba(255,242,229,.18)" };

export const TABS = { sesion: "Sesión", frase: "Frase", palabra: "Palabra" };

// --- utilidades de dibujo

const loadImage = (src) =>
  new Promise((resolve) => {
    if (!src) return resolve(null);
    const img = new Image();
    // Con "anonymous", una portada de un sitio que no lo permite falla al cargar y se usa la tapa dibujada.
    if (!src.startsWith("data:")) img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });

function wrap(ctx, text, max) {
  const words = String(text).split(/\s+/).filter(Boolean), lines = [];
  let line = "";
  for (const w of words) {
    const test = line ? line + " " + w : w;
    if (ctx.measureText(test).width > max && line) { lines.push(line); line = w; } else line = test;
  }
  if (line) lines.push(line);
  return lines;
}

/**
 * Ajusta el tamaño de letra para que el texto quepa en el máximo de líneas y en el ancho.
 * Una palabra sola más ancha que el espacio ("Contrarrevolucionario") no se puede partir:
 * si no cabe ni con la letra mínima, la letra se achica lo justo para que entre.
 */
function fit(ctx, text, font, max, from, to, maxLines) {
  const widest = (lines) => Math.max(0, ...lines.map((l) => ctx.measureText(l).width));
  for (let size = from; size >= to; size -= 2) {
    ctx.font = font(size);
    const lines = wrap(ctx, text, max);
    if (lines.length <= maxLines && widest(lines) <= max) return { size, lines };
  }
  let size = to;
  ctx.font = font(size);
  const longestWord = Math.max(0, ...String(text).split(/\s+/).map((w) => ctx.measureText(w).width));
  if (longestWord > max) { size = Math.max(6, Math.floor((size * max) / longestWord)); ctx.font = font(size); }
  const all = wrap(ctx, text, max), lines = all.slice(0, maxLines);
  if (all.length > maxLines) lines[lines.length - 1] = lines[lines.length - 1].replace(/\s*\S*$/, "") + "…";
  return { size, lines };
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect ? ctx.roundRect(x, y, w, h, r) : ctx.rect(x, y, w, h);
}

const hexToRgb = (hex) => { const n = parseInt(hex.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const isLight = (hex) => { const [r, g, b] = hexToRgb(hex); return 0.299 * r + 0.587 * g + 0.114 * b > 150; };

/** El logo de Sylaba: S, la "y" en forma de libro abierto, y "laba". */
function logo(ctx, x, y, size, ink, leaf) {
  ctx.save();
  ctx.font = `700 ${size}px ${SERIF}`;
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  const s = ctx.measureText("S").width, gw = size * 0.66;
  ctx.fillStyle = ink;
  ctx.fillText("S", x, y);
  const k = (size * 0.8) / 27;
  ctx.save();
  ctx.translate(x + s + size * 0.02, y - 24.5 * k);
  ctx.scale(k, k);
  ctx.fillStyle = leaf;
  ctx.strokeStyle = leaf;
  ctx.fill(new Path2D("M1 3.5C5 2.5 8.5 4 10 7v10C8.5 13.5 5 12 1 12.5z"));
  ctx.fill(new Path2D("M20 3.5C16 2.5 12.5 4 11 7v10c1.5-3.5 5-5 9-4.5z"));
  ctx.lineWidth = 2.4;
  ctx.lineCap = "round";
  ctx.stroke(new Path2D("M10.5 17c0 4-1.5 6.5-5 7.5"));
  ctx.restore();
  ctx.fillText("laba", x + s + gw, y);
  ctx.restore();
}

/** Portada: la foto si se puede usar, si no la tapa de tela con el título en dorado. */
function drawCover(ctx, book, img, x, y, w, shadow = true) {
  const h = w * 1.5, r = [w * 0.02, w * 0.045, w * 0.045, w * 0.02];
  ctx.save();
  if (shadow) { ctx.shadowColor = "rgba(0,0,0,.35)"; ctx.shadowBlur = w * 0.1; ctx.shadowOffsetY = w * 0.04; }
  roundRect(ctx, x, y, w, h, r);
  ctx.fillStyle = book.cloth ?? clothFor(book.title);
  ctx.fill();
  ctx.restore();
  ctx.save();
  roundRect(ctx, x, y, w, h, r);
  ctx.clip();
  if (img) {
    const k = Math.max(w / img.width, h / img.height);
    ctx.drawImage(img, x + (w - img.width * k) / 2, y + (h - img.height * k) / 2, img.width * k, img.height * k);
  } else {
    ctx.strokeStyle = "#EBD3A0";
    ctx.lineWidth = Math.max(1.5, w * 0.008);
    ctx.strokeRect(x + w * 0.13, y + h * 0.06, w * 0.8, h * 0.88);
    ctx.fillStyle = "#EBD3A0";
    ctx.textAlign = "center";
    const t = fit(ctx, book.title, (s) => `700 ${s}px ${SERIF}`, w * 0.66, Math.round(w * 0.13), Math.max(8, Math.round(w * 0.07)), 4);
    t.lines.forEach((l, i) => ctx.fillText(l, x + w * 0.53, y + h * 0.2 + i * t.size * 1.15));
    if (w > 120) {
      ctx.font = `400 ${Math.round(w * 0.065)}px ${SERIF}`;
      ctx.fillText(book.author || "", x + w * 0.53, y + h * 0.88, w * 0.7);
    }
  }
  const g = ctx.createLinearGradient(x, 0, x + w * 0.08, 0);
  g.addColorStop(0, "rgba(0,0,0,.28)");
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w * 0.08, h);
  ctx.restore();
}

/**
 * Portada desenfocada para el fondo. Con el filtro de desenfoque del navegador si lo tiene;
 * si no, se achica la imagen y se agranda por pasos, para que no se vean cuadros.
 */
function blurred(img, w, h) {
  const out = document.createElement("canvas");
  out.width = w; out.height = h;
  const o = out.getContext("2d");
  const k = Math.max(w / img.width, h / img.height) * 1.25;
  const dw = img.width * k, dh = img.height * k;
  if ("filter" in o) {
    o.filter = "blur(70px) saturate(1.15)";
    o.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
    o.filter = "none";
    return out;
  }
  let src = img, sw = 27, sh = 48;
  const step = document.createElement("canvas");
  step.width = sw; step.height = sh;
  step.getContext("2d").drawImage(img, 0, 0, sw, sh);
  src = step;
  for (const f of [4, 4]) {
    const c = document.createElement("canvas");
    c.width = src.width * f; c.height = src.height * f;
    const x = c.getContext("2d");
    x.imageSmoothingQuality = "high";
    x.drawImage(src, 0, 0, c.width, c.height);
    src = c;
  }
  o.imageSmoothingQuality = "high";
  o.drawImage(src, -w * 0.12, -h * 0.12, w * 1.24, h * 1.24);
  return out;
}

function background(ctx, mode, img, book, custom) {
  if (mode === "portada") {
    if (img) ctx.drawImage(blurred(img, W, H), 0, 0);
    else {
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, book.cloth ?? clothFor(book.title));
      g.addColorStop(1, "#140E10");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
    }
    ctx.fillStyle = "rgba(0,0,0,.22)";
    ctx.fillRect(0, 0, W, H);
    return;
  }
  if (mode === "oscuro") {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, "#D9D2CC");
    g.addColorStop(0.55, "#4A4244");
    g.addColorStop(1, "#0F0B0C");
    ctx.fillStyle = g;
    return ctx.fillRect(0, 0, W, H);
  }
  ctx.fillStyle = mode === "claro" ? "#F1ECE7" : custom;
  ctx.fillRect(0, 0, W, H);
  const g = ctx.createRadialGradient(W * 0.3, H * 0.1, 0, W * 0.3, H * 0.1, H);
  g.addColorStop(0, "rgba(255,255,255,.18)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
}

/** Encabezado de las tarjetas de frase y palabra: portada chica, título y autor. */
function header(ctx, c, book, img, y, page) {
  const x = CARD_X + PAD;
  drawCover(ctx, book, img, x, y, 84, false);
  ctx.textAlign = "left";
  ctx.fillStyle = c.ink;
  ctx.font = `700 38px ${SERIF}`;
  ctx.fillText(book.title, x + 116, y + 54, CARD_W - 2 * PAD - 116);
  ctx.font = `500 30px ${SANS}`;
  ctx.fillStyle = c.mut;
  ctx.fillText([book.author, page && `página ${page}`].filter(Boolean).join(", "), x + 116, y + 100, CARD_W - 2 * PAD - 116);
  return y + 126;
}

/** Dibuja la tarjeta centrada en el alto: primero se mide con una pasada sin dibujar. */
function card(ctx, c, height, draw) {
  const y = Math.round((H - height) / 2);
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,.28)";
  ctx.shadowBlur = 60;
  ctx.shadowOffsetY = 24;
  roundRect(ctx, CARD_X, y, CARD_W, height, 44);
  ctx.fillStyle = c.bg;
  ctx.fill();
  ctx.restore();
  draw(y);
}

// --- las tres tarjetas

function sessionCard(ctx, d, img) {
  const c = DARK_CARD, x = CARD_X + PAD, inner = CARD_W - 2 * PAD, cw = 380;
  ctx.font = `700 64px ${SERIF}`;
  const title = fit(ctx, d.book.title, (s) => `700 ${s}px ${SERIF}`, inner, 64, 46, 2);
  const noteFit = d.note ? fit(ctx, `“${d.note}”`, (s) => `italic 400 ${s}px ${SERIF}`, inner, 36, 30, 3) : null;
  const height = PAD + cw * 1.5 + 70 + title.lines.length * title.size * 1.1 + 50 + 70 + 120 + 60 + 90 + (noteFit ? noteFit.lines.length * noteFit.size * 1.35 + 40 : 0) + 70 + PAD;
  card(ctx, c, height, (top) => {
    let y = top + PAD;
    drawCover(ctx, d.book, img, x + (inner - cw) / 2, y, cw);
    y += cw * 1.5 + 70 + title.size * 0.8;
    ctx.textAlign = "left";
    ctx.fillStyle = c.ink;
    ctx.font = `700 ${title.size}px ${SERIF}`;
    title.lines.forEach((l, i) => ctx.fillText(l, x, y + i * title.size * 1.1));
    y += (title.lines.length - 1) * title.size * 1.1 + 52;
    ctx.font = `500 32px ${SANS}`;
    ctx.fillStyle = c.mut;
    ctx.fillText(`${d.book.author || ""}${d.book.author ? ", " : ""}${d.date}`, x, y, inner);
    // Cifras grandes, como en Strava.
    y += 120;
    const time = !d.minutes ? ["–", "de lectura"] : d.minutes < 60 ? [String(d.minutes), d.minutes === 1 ? "minuto" : "minutos"] : [`${Math.floor(d.minutes / 60)}:${String(d.minutes % 60).padStart(2, "0")}`, "horas"];
    const stats = [[String(d.pages), d.pages === 1 ? "página" : "páginas"], time, d.pace ? [String(d.pace), "págs. por hora"] : [String(d.streak), d.streak === 1 ? "día de racha" : "días de racha"]];
    const col = inner / 3;
    stats.forEach(([v, label], i) => {
      let size = 84;
      ctx.font = `700 ${size}px ${SERIF}`;
      while (ctx.measureText(v).width > col - 24 && size > 48) { size -= 4; ctx.font = `700 ${size}px ${SERIF}`; }
      ctx.fillStyle = c.ink;
      ctx.fillText(v, x + col * i, y);
      ctx.font = `500 28px ${SANS}`;
      ctx.fillStyle = c.mut;
      ctx.fillText(label, x + col * i, y + 44, col - 16);
    });
    // El "recorrido" por el libro: lo que ya iba leído y el tramo de hoy.
    y += 120;
    ctx.lineCap = "round";
    if (d.totalPages) {
      const a = x + inner * Math.min(1, d.from / d.totalPages), b = x + inner * Math.min(1, d.to / d.totalPages);
      ctx.strokeStyle = c.line; ctx.lineWidth = 12;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + inner, y); ctx.stroke();
      ctx.strokeStyle = c.mut; ctx.globalAlpha = 0.5;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(a, y); ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.strokeStyle = c.acc; ctx.lineWidth = 20;
      ctx.beginPath(); ctx.moveTo(a, y); ctx.lineTo(Math.max(a + 1, b), y); ctx.stroke();
      [a, b].forEach((px) => { ctx.fillStyle = "#211719"; ctx.beginPath(); ctx.arc(px, y, 13, 0, 7); ctx.fill(); ctx.strokeStyle = c.acc; ctx.lineWidth = 6; ctx.stroke(); });
      ctx.font = `600 28px ${SANS}`;
      ctx.fillStyle = c.mut;
      ctx.fillText(`De la página ${d.from} a la ${d.to}, de ${d.totalPages}`, x, y + 62);
    } else {
      ctx.font = `600 30px ${SANS}`;
      ctx.fillStyle = c.mut;
      ctx.fillText(`De la página ${d.from} a la ${d.to}`, x, y + 10);
    }
    y += 90;
    if (noteFit) {
      y += 40;
      ctx.fillStyle = c.ink;
      ctx.font = `italic 400 ${noteFit.size}px ${SERIF}`;
      noteFit.lines.forEach((l, i) => ctx.fillText(l, x, y + i * noteFit.size * 1.35));
      y += noteFit.lines.length * noteFit.size * 1.35;
    }
    logo(ctx, x, top + height - PAD + 4, 44, c.ink, c.acc);
  });
}

function quoteCard(ctx, d, img, c) {
  const x = CARD_X + PAD, inner = CARD_W - 2 * PAD;
  // Letra grande y firme, como la letra de una canción en Spotify.
  const t = fit(ctx, d.text, (s) => `700 ${s}px ${SERIF}`, inner, 92, 46, 10);
  const lh = t.size * 1.14;
  const height = PAD + 126 + 90 + t.lines.length * lh + 110 + 60 + PAD;
  card(ctx, c, height, (top) => {
    let y = header(ctx, c, d.book, img, top + PAD, d.page) + 90 + t.size * 0.78;
    ctx.fillStyle = c.ink;
    ctx.textAlign = "left";
    ctx.font = `700 ${t.size}px ${SERIF}`;
    t.lines.forEach((l, i) => ctx.fillText(l, x, y + i * lh));
    logo(ctx, x, top + height - PAD + 4, 44, c.ink, c.acc);
  });
}

function wordCard(ctx, d, img, c) {
  const x = CARD_X + PAD, inner = CARD_W - 2 * PAD;
  const w = fit(ctx, d.word, (s) => `700 ${s}px ${SERIF}`, inner, 136, 72, 2);
  const csize = 44, clh = csize * 1.42;
  ctx.font = `italic 400 ${csize}px ${SERIF}`;
  const ctxLines = d.context ? wrap(ctx, `“${d.context}”`, inner).slice(0, 5) : [];
  const mean = d.meaning ? fit(ctx, d.meaning, (s) => `400 ${s}px ${SANS}`, inner, 38, 30, 4) : null;
  const height = PAD + 126 + 80 + 40 + w.lines.length * w.size + 50 + (ctxLines.length ? ctxLines.length * clh + 30 : 0) + (mean ? 56 + mean.lines.length * mean.size * 1.38 + 20 : 0) + 100 + 60 + PAD;
  card(ctx, c, height, (top) => {
    let y = header(ctx, c, d.book, img, top + PAD, d.page) + 80;
    ctx.textAlign = "left";
    ctx.fillStyle = c.mut;
    ctx.font = `600 30px ${SANS}`;
    ctx.fillText("Palabra nueva", x, y);
    y += 40 + w.size * 0.8;
    ctx.fillStyle = c.ink;
    ctx.font = `700 ${w.size}px ${SERIF}`;
    w.lines.forEach((l, i) => ctx.fillText(l, x, y + i * w.size));
    y += (w.lines.length - 1) * w.size + 50 + csize;
    if (ctxLines.length) {
      // La frase con la palabra resaltada, como en tus notas.
      ctx.font = `italic 400 ${csize}px ${SERIF}`;
      const target = d.word.toLowerCase();
      ctxLines.forEach((line, i) => {
        let px = x;
        for (const token of line.split(" ")) {
          const tw = ctx.measureText(token).width, clean = token.toLowerCase().replace(/[^\p{L}]/gu, "");
          if (clean === target) {
            ctx.fillStyle = c.mark;
            roundRect(ctx, px - 8, y + i * clh - csize * 0.82, tw + 16, csize * 1.08, 10);
            ctx.fill();
          }
          ctx.fillStyle = c.ink;
          ctx.fillText(token, px, y + i * clh);
          px += tw + ctx.measureText(" ").width;
        }
      });
      y += ctxLines.length * clh + 30;
    }
    if (mean) {
      ctx.fillStyle = c.mut;
      ctx.font = `600 28px ${SANS}`;
      ctx.fillText("Significado", x, y);
      ctx.fillStyle = c.ink;
      ctx.font = `400 ${mean.size}px ${SANS}`;
      mean.lines.forEach((l, i) => ctx.fillText(l, x, y + 54 + i * mean.size * 1.38));
    }
    logo(ctx, x, top + height - PAD + 4, 44, c.ink, c.acc);
  });
}

// --- la hoja para compartir

/** Datos de la tarjeta de una sesión: de qué página a qué página avanzó. */
export function sessionShareData(store, stats, s) {
  const b = store.book(s.bookId);
  // Cada lectura (la primera y cada relectura) cuenta sus páginas desde su propio inicio.
  const part = b ? store.part(b, s.createdAt) : { at: -Infinity, end: Infinity, start: 0 };
  const list = b ? store.partSessions(b, part) : [];
  let page = part.start;
  for (const x of list) { if (x.id === s.id) break; page += x.pages || 0; }
  const date = new Date(s.day + "T12:00").toLocaleDateString("es", { day: "numeric", month: "long", year: "numeric" });
  return {
    book: b, pages: s.pages, minutes: s.minutes, pace: s.minutes >= 10 ? s.pace : null, streak: stats.streak().days,
    from: page, to: page + (s.pages || 0), totalPages: b?.pages ?? null, note: s.note, date,
  };
}

export class Share {
  constructor(app) {
    this.app = app;
    this.bg = "portada";
    this.custom = "#7A2E43";
    this.edits = {};
  }

  /** Abre la hoja de un libro. kind es la pestaña inicial; sessionId o noteId, lo que se tocó. */
  open({ book, kind, sessionId, noteId }) {
    const s = this.app.store;
    this.book = book;
    this.lists = {
      sesion: s.sessions.filter((x) => x.bookId === book.id).sort((a, b) => b.day.localeCompare(a.day) || b.createdAt - a.createdAt),
      frase: s.notes.filter((n) => n.bookId === book.id && n.type === "idea").sort((a, b) => b.createdAt - a.createdAt),
      palabra: s.notes.filter((n) => n.bookId === book.id && n.type === "palabra").sort((a, b) => b.createdAt - a.createdAt),
    };
    this.index = { sesion: 0, frase: 0, palabra: 0 };
    const pick = sessionId ?? noteId;
    for (const k of Object.keys(this.lists)) { const i = this.lists[k].findIndex((x) => x.id === pick); if (i >= 0) this.index[k] = i; }
    this.kind = this.lists[kind]?.length ? kind : Object.keys(this.lists).find((k) => this.lists[k].length);
    this.editing = false;
    if (!this.kind) return this.app.toast.show("Lee una sesión o guarda una frase para tener algo que compartir.");
    this.render();
  }

  get item() { return this.lists[this.kind][this.index[this.kind]]; }

  /** Color de la tarjeta de frase y palabra: un tono claro de la portada. */
  get lightCard() {
    const bg = this.app.lightCoverColor(this.book);
    return { bg, ink: "#1E1416", mut: "rgba(30,20,22,.62)", acc: "#7A2E43", mark: "rgba(122,46,67,.16)", line: "rgba(30,20,22,.15)" };
  }

  render() {
    const tabsHtml = Object.entries(TABS).filter(([k]) => this.lists[k].length)
      .map(([k, t]) => `<button type="button" data-action="share-tab" data-value="${k}" aria-pressed="${k === this.kind}">${t}</button>`).join("");
    const cloth = this.book.cloth ?? clothFor(this.book.title);
    const thumb = this.book.cover ? `background-image:url('${esc(this.book.cover)}')` : `background:${cloth}`;
    const many = this.lists[this.kind].length > 1;
    const text = this.kind === "frase" ? this.edits[this.item.id] ?? this.item.text : "";
    this.app.sheet.open(`<div class="sheet share">
      <div class="sheet-head"><h2>Compartir</h2><button type="button" class="icon-btn plain" data-action="close" aria-label="Cerrar">${icon("cerrar", 22)}</button></div>
      <div class="share-preview"><canvas id="share-canvas" width="${W}" height="${H}" aria-label="Vista previa de la tarjeta"></canvas>
        ${many ? `<button type="button" class="share-next" data-action="share-next" aria-label="Otra">${icon("abrir", 22)}</button>` : ""}</div>
      ${tabsHtml.includes("</button><button") ? `<div class="segmented" role="group" aria-label="Qué compartir">${tabsHtml}</div>` : ""}
      <div class="bg-row" role="group" aria-label="Fondo">
        <button type="button" data-action="share-bg" data-value="portada" aria-pressed="${this.bg === "portada"}" aria-label="Portada" style="${thumb}"></button>
        <button type="button" data-action="share-bg" data-value="claro" aria-pressed="${this.bg === "claro"}" aria-label="Claro" style="background:#F1ECE7"></button>
        <button type="button" data-action="share-bg" data-value="oscuro" aria-pressed="${this.bg === "oscuro"}" aria-label="Oscuro" style="background:linear-gradient(#D9D2CC,#0F0B0C)"></button>
        <label class="${this.bg === "color" ? "on" : ""}" aria-label="Otro color" style="background:${this.custom}">${icon("gota", 20)}<input id="share-color" type="color" value="${this.custom}"></label>
        ${this.kind === "frase" ? `<button type="button" class="edit" data-action="share-edit" aria-pressed="${this.editing}" aria-label="Editar frase">${icon("lapiz", 20)}</button>` : ""}
      </div>
      ${this.kind === "frase" && this.editing ? `<label class="share-text">Frase en la tarjeta<textarea id="share-text" rows="3">${esc(text)}</textarea><span class="muted">Puedes acortarla para que quede mejor. Tu nota no cambia.</span></label>` : ""}
      <div class="row two">${navigator.share ? `<button class="btn outline" data-action="share-save">Guardar imagen</button><button class="btn primary" data-action="share-send">${icon("compartir", 20)} Compartir</button>` : `<button class="btn primary wide-2" data-action="share-save">Guardar imagen</button>`}</div>
    </div>`);
    this.draw();
  }

  data() {
    const it = this.item;
    if (this.kind === "sesion") return sessionShareData(this.app.store, this.app.stats, it);
    if (this.kind === "frase") return { book: this.book, text: this.edits[it.id] ?? it.text, page: it.page };
    return { book: this.book, word: it.text, context: usefulContext(it) ? it.context : "", meaning: it.meaning, page: it.page };
  }

  async draw() {
    const canvas = document.getElementById("share-canvas");
    if (!canvas) return;
    const ticket = (this.ticket = (this.ticket ?? 0) + 1);
    await Promise.all([`700 80px ${SERIF}`, `italic 400 44px ${SERIF}`, `500 30px ${SANS}`, `600 30px ${SANS}`].map((f) => document.fonts.load(f).catch(() => {})));
    const img = await loadImage(this.book.cover);
    if (ticket !== this.ticket || !canvas.isConnected) return; // llegó un cambio más nuevo
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, W, H);
    background(ctx, this.bg, img, this.book, this.custom);
    const d = this.data();
    if (this.kind === "sesion") sessionCard(ctx, d, img);
    else {
      // Sobre un fondo oscuro o de color oscuro, la tarjeta clara resalta; sobre fondo claro también.
      const light = this.lightCard;
      if (this.bg === "color" && isLight(this.custom)) light.bg = "#2A2022", Object.assign(light, { ink: "#FFF2E5", mut: "rgba(255,242,229,.7)", acc: "#F7CDB0", mark: "rgba(247,205,176,.24)" });
      (this.kind === "frase" ? quoteCard : wordCard)(ctx, d, img, light);
    }
  }

  blob() {
    return new Promise((resolve) => document.getElementById("share-canvas").toBlob(resolve, "image/png"));
  }

  fileName() {
    const base = this.book.title.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\w]+/g, "-").replace(/^-|-$/g, "").toLowerCase();
    return `sylaba-${this.kind}-${base}.png`;
  }

  async save() {
    const blob = await this.blob();
    const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(blob), download: this.fileName() });
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    this.app.toast.show("Imagen guardada.");
  }

  async send() {
    const blob = await this.blob();
    const file = new File([blob], this.fileName(), { type: "image/png" });
    if (navigator.canShare?.({ files: [file] })) {
      try { await navigator.share({ files: [file], title: "Sylaba" }); } catch {}
    } else this.save();
  }

  // --- cambios desde la hoja
  setTab(k) { this.kind = k; this.editing = false; this.render(); }
  setBg(k) { this.bg = k; this.render(); }
  setColor(hex) { this.custom = hex; this.bg = "color"; const l = document.querySelector(".bg-row label"); if (l) { l.style.background = hex; l.classList.add("on"); } document.querySelectorAll(".bg-row [data-action=share-bg]").forEach((b) => b.setAttribute("aria-pressed", "false")); this.draw(); }
  next() { const k = this.kind; this.index[k] = (this.index[k] + 1) % this.lists[k].length; this.render(); }
  toggleEdit() { this.editing = !this.editing; this.render(); if (this.editing) document.getElementById("share-text")?.focus(); }
  setText(v) { this.edits[this.item.id] = v; this.draw(); }
}
