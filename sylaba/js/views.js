import { STATUS, NOTE_TYPES, toDay } from "./models.js";
import { Stats, WORD_DAYS } from "./stats.js";
import { esc, plural, formatMinutes, formatClock, icon, cover, LOGO, dayLabel, longest } from "./ui.js";
import { toneStyle } from "./cover-tone.js";
import { usefulContext } from "./words.js";

/** Páginas en un día desde las que el calendario pasa al segundo y al tercer tono. */
const HEAT = [15, 40];
const MOMENTS = { "": "Sin indicar", madrugada: "Madrugada", mañana: "Mañana", tarde: "Tarde", noche: "Noche" };

const tabs = (action, options, current) =>
  `<div class="tabs" role="group">${Object.entries(options)
    .map(([k, t]) => `<button type="button" data-action="${action}" data-value="${k}" aria-pressed="${k === current}">${esc(t)}</button>`)
    .join("")}</div>`;

const figures = (items) =>
  `<dl class="figures">${items.map(([label, value, extra]) => `<div><dt>${label}</dt><dd>${value}${extra ? `<small>${extra}</small>` : ""}</dd></div>`).join("")}</dl>`;

const empty = (title, text, button = "") => `<div class="empty"><h3>${title}</h3><p>${text}</p>${button}</div>`;

const progressBar = (store, book, light = false) => {
  const p = store.currentPage(book);
  if (!book.pages) return `<p class="muted">${plural(p, "página leída", "páginas leídas")}</p>`;
  const pct = Math.min(100, (p / book.pages) * 100);
  return `<div class="bar ${light ? "bar-light" : ""}" role="progressbar" aria-valuenow="${Math.round(pct)}" aria-valuemin="0" aria-valuemax="100" aria-label="Avance del libro"><span style="width:${pct}%"></span></div><p class="muted">Página ${p} de ${book.pages}</p>`;
};

/**
 * Barras de páginas. Solo el día del récord personal (record) lleva otro color; el mejor día
 * de la semana ya tiene su aviso debajo. En el año cada barra es un mes, así que no se marca.
 */
const chart = (series, record = null) => {
  const max = Math.max(1, ...series.map((x) => x.value));
  const dense = series.length > 12;
  const top = record;
  const desc = series.map((x) => `${x.name} ${x.value}`).join(", ");
  return `<figure class="chart ${dense ? "dense" : ""}" role="img" aria-label="Páginas leídas: ${esc(desc)}">
    <div class="cols">${series
      .map((x) => {
        const isTop = x.value > 0 && x.value === top;
        return `<div class="col"><span class="num ${isTop ? "top" : ""}">${dense ? "" : x.value || "–"}</span><i class="${x.value ? (isTop ? "rec" : "") : "zero"}" style="height:${x.value ? Math.max(6, (x.value / max) * 100) : 0}%"></i></div>`;
      })
      .join("")}</div>
    <div class="labels">${series.map((x) => `<span class="${x.current ? "now" : ""}">${x.label}</span>`).join("")}</div>
  </figure>`;
};

export class View {
  constructor(app) {
    this.app = app;
  }
  get store() { return this.app.store; }
  get stats() { return this.app.stats; }
  tone(book) { return esc(toneStyle(book, this.app.themes.current.colors(this.app.themes.resolvedMode).hero)); }
  title() { return "Sylaba"; }
}

const greeting = () => {
  const h = new Date().getHours();
  return h < 5 ? "Buenas noches" : h < 12 ? "Buenos días" : h < 19 ? "Buenas tardes" : "Buenas noches";
};

export class HomeView extends View {
  /** Libros que se pueden elegir para leer: los que vas leyendo primero, luego los pendientes. */
  candidates() {
    const s = this.store, last = new Map();
    for (const x of s.sessions) last.set(x.bookId, Math.max(last.get(x.bookId) ?? 0, x.createdAt));
    const by = (b) => last.get(b.id) ?? b.createdAt;
    const reading = s.books.filter((b) => b.status === "leyendo").sort((a, b) => by(b) - by(a));
    const next = s.books.filter((b) => b.status === "pendiente").sort((a, b) => b.createdAt - a.createdAt);
    return [...reading, ...next];
  }

  render() {
    const s = this.store;
    const nick = s.settings.profile?.nick;
    const hello = `<p class="greet">${greeting()}${nick ? `, ${esc(nick)}` : ""}</p>`;
    if (!s.books.length) {
      return `<section class="hero welcome">
        <div class="hero-top">${LOGO}<a class="icon-btn" href="#/ajustes" aria-label="Ajustes">${icon("ajustes")}</a></div>
        ${hello}<h1>Empieza con un libro</h1>
        <div class="row"><button class="btn primary" data-action="book-form">Agregar un libro</button>
        <button class="btn ghost" data-action="load-sample">Ver un ejemplo</button></div>
      </section>`;
    }
    const list = this.candidates();
    const active = s.active && s.book(s.active.bookId);
    const book = active || list.find((b) => b.id === this.app.ui.pick) || s.currentBook() || list[0] || null;
    const streak = this.stats.streak();
    const week = this.stats.weekSyllables();
    const readThisWeek = week.filter((d) => d.read).length;
    const weekSessions = this.stats.between(...this.stats.range("semana"));
    const weekPages = Stats.sum(weekSessions, "pages");
    const words = s.notes.filter((n) => n.type === "palabra");
    const review = words.length ? words[new Date().getDate() % words.length] : null;
    const recent = [...s.sessions].sort((a, b) => b.day.localeCompare(a.day) || b.createdAt - a.createdAt).slice(0, 2);
    const missing = Math.max(0, WORD_DAYS - readThisWeek);
    const goal = s.settings.weeklyGoal;

    return `<section class="hero" style="${book ? this.tone(book) : ""}">
      <div class="hero-top">${LOGO}${streak.days ? `<span class="streak">${icon("llama", 18)} ${plural(streak.days, "día", "días")}</span>` : ""}<a class="icon-btn" href="#/ajustes" aria-label="Ajustes">${icon("ajustes")}</a></div>
      <div class="hello">${hello}<p class="ask">${active ? "Tienes una lectura en curso" : book ? "¿Qué vamos a leer hoy?" : "Terminaste todo tu estante"}</p></div>
      ${book ? `<a class="hero-book" href="#/libro/${esc(book.id)}">${cover(book, "l")}<div class="hero-info"><p class="muted">${book.status === "leyendo" ? (s.sessions.some((x) => x.bookId === book.id) ? "Lo vas leyendo" : "Por empezar") : "Pendiente"}</p><h1>${esc(book.title)}</h1><p class="muted one-line">${esc(book.author)}</p>${progressBar(s, book, true)}</div></a>`
        : `<p>Agrega el próximo libro que quieras leer.</p>`}
      ${!active && list.length > 1 ? `<div class="picker" role="group" aria-label="Elegir otro libro">${list.slice(0, 8).map((b) => `<button type="button" data-action="home-pick" data-id="${esc(b.id)}" aria-pressed="${b.id === book?.id}" aria-label="${esc(b.title)}">${cover(b, "xs")}</button>`).join("")}</div>` : ""}
      ${active ? `<a class="btn primary wide" href="#/leer">Volver a la lectura</a>`
        : book ? `<button class="btn primary wide" data-action="start" data-id="${esc(book.id)}">Empezar a leer</button>`
        : `<button class="btn primary wide" data-action="book-form">Agregar un libro</button>`}
    </section>
    <div class="page">
      <section class="week-card">
        <div class="row between"><h2>${readThisWeek >= WORD_DAYS ? "Formaste una palabra" : readThisWeek === 1 ? "Tu primera sílaba" : readThisWeek ? plural(readThisWeek, "sílaba", "sílabas") : "Tu semana empieza aquí"}</h2><span class="muted">${plural(weekPages, "página", "páginas")}</span></div>
        <ol class="week" aria-label="Días de esta semana">${week.map((d, i) => `<li class="${d.read ? "on" : ""} ${d.today ? "today" : ""}" aria-label="${d.date.toLocaleDateString("es", { weekday: "long" })}${d.read ? ", leíste" : ""}">${"LMXJVSD"[i]}</li>`).join("")}</ol>
        <p class="muted">${readThisWeek >= WORD_DAYS ? "Seis días de lectura esta semana." : `Faltan ${plural(missing, "día", "días")} para formar una palabra.`}${goal ? ` Meta: ${weekPages} de ${goal} páginas.` : ""}</p>
      </section>
      ${review ? `<button type="button" class="card review" data-action="note-open" data-id="${esc(review.id)}"><span class="muted">Palabra para repasar</span><h3>${esc(review.text)}</h3>${review.meaning ? `<p>${esc(review.meaning)}</p>` : usefulContext(review) ? `<q>${this.app.context(review, { tap: false })}</q>` : ""}</button>` : ""}
      ${recent.length ? `<section><div class="row between"><h2>Última actividad</h2><a class="link" href="#/progreso">Ver progreso</a></div>
        <ul class="list">${recent.map((x) => this.app.sessionRow(x)).join("")}</ul></section>`
        : empty("Aún no tienes lecturas", book ? "Toca Empezar a leer y Sylaba cronometra tu primera sesión. Aquí verás tu actividad." : "Agrega un libro para empezar.")}
    </div>`;
  }
}

export class LibraryView extends View {
  render() {
    return `<div class="page">
      <header class="top"><h1>Biblioteca</h1><button class="btn primary small" data-action="book-form">Agregar</button></header>
      ${tabs("filter", { todos: "Todos", leyendo: "Leyendo", pendiente: "Pendientes", leido: "Leídos" }, this.app.ui.filter)}
      <label class="search">${icon("buscar", 20)}<input id="q-books" type="search" placeholder="Título o autor" aria-label="Buscar en la biblioteca" value="${esc(this.app.ui.q)}"></label>
      <div id="results">${this.results()}</div>
    </div>`;
  }

  results() {
    const { filter, q } = this.app.ui;
    const list = this.store.books
      .filter((b) => (filter === "todos" || b.status === filter) && `${b.title} ${b.author}`.toLowerCase().includes(q.toLowerCase()))
      .sort((a, b) => b.createdAt - a.createdAt);
    if (!list.length) return empty("No hay libros aquí", this.store.books.length ? "Prueba con otro filtro u otra búsqueda." : "Agrega el primero, con su portada y sinopsis.");
    return `<ul class="shelf">${list
      .map((b) => {
        const pct = b.pages && b.status === "leyendo" ? `, ${Math.min(100, Math.round((this.store.currentPage(b) / b.pages) * 100))} %` : "";
        return `<li><a href="#/libro/${esc(b.id)}">${cover(b, "m")}<h3>${esc(b.title)}</h3><span class="muted">${esc(b.author)}</span><span class="status ${b.status}">${STATUS[b.status]}${pct}</span></a></li>`;
      })
      .join("")}</ul>`;
  }
}

export class BookView extends View {
  render(id) {
    const s = this.store, b = s.book(id);
    if (!b) return `<div class="page">${empty("Ese libro ya no está", "Puede que lo hayas eliminado.", '<a class="btn" href="#/biblioteca">Ir a la biblioteca</a>')}</div>`;
    const sessions = s.sessions.filter((x) => x.bookId === id).sort((a, c) => c.day.localeCompare(a.day) || c.createdAt - a.createdAt);
    const notes = s.notes.filter((n) => n.bookId === id).sort((a, c) => a.createdAt - c.createdAt);
    const pace = Stats.pace(sessions);
    const left = b.pages ? b.pages - s.currentPage(b) : 0;
    return `<section class="hero">
      <div class="hero-top"><a class="icon-btn" href="#/biblioteca" aria-label="Volver a la biblioteca">${icon("atras")}</a><span class="hero-actions"><button class="icon-btn" data-action="share-book" data-id="${esc(id)}" aria-label="Compartir">${icon("compartir", 20)}</button><button class="btn ghost small" data-action="book-form" data-id="${esc(id)}">Editar</button></span></div>
      <div class="hero-book">${cover(b, "l")}<div><p class="muted">${STATUS[b.status]}</p><h1>${esc(b.title)}</h1><p class="muted">${esc(b.author)}</p>${progressBar(s, b, true)}</div></div>
      ${!s.active ? `<button class="btn primary wide" data-action="start" data-id="${esc(id)}">${b.status === "leido" ? "Volver a leer" : "Empezar a leer"}</button>`
        : s.active.bookId === id ? `<a class="btn primary wide" href="#/leer">Volver a la lectura</a>`
        : `<div class="other-reading"><p class="muted">Tienes abierta una lectura de ${esc(s.book(s.active.bookId)?.title ?? "otro libro")}.</p>
          <div class="row two"><a class="btn ghost" href="#/leer">Volver a la lectura</a><button class="btn primary" data-action="switch-book" data-id="${esc(id)}">Leer este</button></div></div>`}
    </section>
    <div class="page">
      ${this.app.teaser(b)}
      <section data-words><h2>Sinopsis</h2>${b.synopsis
        ? `<p class="prose">${this.app.underline(b.synopsis)}</p><p class="meaning-box" hidden></p>${b.synopsisSource ? `<p class="source">Sinopsis tomada de ${esc(b.synopsisSource)}. Si quieres cambiarla, toca <button class="link inline" data-action="book-form" data-id="${esc(id)}" data-focus="f-synopsis">Editar</button>.</p>` : ""}`
        : `<button class="btn outline small" data-action="book-form" data-id="${esc(id)}" data-focus="f-synopsis">${icon("mas", 18)} Agregar sinopsis</button>`}</section>
      <section><div class="row between"><h2>Tu lectura</h2><button class="btn outline small" data-action="session-form" data-book="${esc(id)}">${icon("mas", 18)} Registrar sesión</button></div>${figures([["páginas", Stats.sum(sessions, "pages")], ["de lectura", Stats.sum(sessions, "minutes") ? formatMinutes(Stats.sum(sessions, "minutes")) : "–"], ["págs. por hora", pace ?? "–"]])}
        ${left > 0 && pace ? `<p>A tu ritmo te faltan unas ${formatMinutes((left / pace) * 60)} para terminarlo.</p>` : ""}
        <ul class="list">${(this.app.ui.allSessions === id ? sessions : sessions.slice(0, 3)).map((x) => this.app.sessionRow(x, false)).join("")}</ul>
        ${sessions.length > 3 ? `<button type="button" class="link" data-action="all-sessions" data-id="${esc(id)}">${this.app.ui.allSessions === id ? "Ver menos" : `Ver todas (${sessions.length})`}</button>` : ""}
        ${sessions.length ? "" : '<p class="muted">¿Leíste sin cronómetro? Registra esa sesión y cuenta igual para tu racha.</p>'}</section>
      <section><div class="row between"><h2>Notas</h2><button class="btn outline small" data-action="note-form" data-book="${esc(id)}">${icon("mas", 18)} Anotar</button></div>
        ${notes.length ? `<div class="folds">${Object.entries(NOTE_TYPES).map(([k, t]) => {
          const list = notes.filter((n) => n.type === k);
          return list.length ? `<details class="fold ${k}" data-fold="${k}" ${this.app.ui.folds.has(k) ? "open" : ""}><summary><span class="dot"></span>${t}<span class="count">${list.length}</span>${icon("abrir", 18)}</summary><ul class="tiles-notes ${k}">${list.map((n) => this.app.noteTile(n)).join("")}</ul></details>` : "";
        }).join("")}</div>` : empty("Sin notas", "Guarda palabras nuevas, ideas, personajes o temas por investigar.")}
      </section>
    </div>`;
  }
}

export class ReaderView extends View {
  render() {
    const a = this.store.active, b = a && this.store.book(a.bookId);
    if (!b) return `<div class="page">${empty("No hay una lectura en curso", "Elige un libro para empezar.", '<button class="btn primary" data-action="start">Empezar a leer</button>')}</div>`;
    const goal = this.store.settings.dailyMinutes || 30;
    let teaser = "";
    const main = !a.begun ? ["play", "Empezar"] : a.running ? ["pausa", "Pausar"] : ["play", "Continuar"];
    const state = !a.begun ? "Cuando estés listo, dale play."
      : a.running ? "El tiempo sigue aunque bloquees el teléfono."
      : a.goalReached ? "Meta cumplida." : "En pausa.";
    return `<section class="reader">
      <div class="reader-book">${cover(b, "xs")}<div><p class="muted">${a.begun ? "Leyendo ahora" : "Listo para leer"}</p><h1>${esc(b.title)}</h1><p class="muted">Vas en la página ${this.store.currentPage(b)}</p></div></div>
      ${a.begun ? "" : (teaser = this.app.teaser(b))}
      <div class="ring ${a.goalReached ? "done" : ""}">
        <svg viewBox="0 0 286 286" aria-hidden="true"><circle class="track" cx="143" cy="143" r="133"/><circle id="ring-fill" class="fill" cx="143" cy="143" r="133" pathLength="1000" stroke-dasharray="0 1000"/></svg>
        <div><span id="clock" role="timer" aria-live="off">${formatClock(a.elapsed)}</span><span class="muted goal">Meta de la sesión: <span class="nowrap">${goal} min</span></span></div>
      </div>
      ${teaser ? "" : `<p class="muted" id="reader-state">${state}</p>`}
      <div class="reader-actions">
        <div class="controls">
          <button class="side-btn" data-action="note-form" data-book="${esc(b.id)}">${icon("notas", 22)}<span>Anotar</span></button>
          <button class="play-btn ${a.running ? "on" : ""}" data-action="pause" aria-label="${main[1]}">${icon(main[0], 30)}<span>${main[1]}</span></button>
          ${a.begun ? `<button class="side-btn ${a.running ? "" : "strong"}" data-action="finish-form">${icon("listo", 22)}<span>Terminar</span></button>`
            : `<button class="side-btn" data-action="discard">${icon("cerrar", 22)}<span>Cancelar</span></button>`}
        </div>
        ${a.begun ? '<button class="link" data-action="discard">Descartar sesión</button>' : ""}
      </div>
    </section>`;
  }

  /** Se llama en cada cuadro de animación: el anillo avanza suave, el reloj cambia cada segundo. */
  tick() {
    const a = this.store.active, el = document.getElementById("clock");
    if (!a || !el) return;
    const goal = (this.store.settings.dailyMinutes || 30) * 60000;
    if (a.running && !a.goalReached && a.elapsed >= goal) return this.app.goalReached(goal);
    const text = formatClock(a.elapsed);
    if (el.textContent !== text) el.textContent = text;
    const fill = document.getElementById("ring-fill");
    if (fill) {
      fill.setAttribute("stroke-dasharray", `${Math.min(1000, (a.elapsed / goal) * 1000).toFixed(2)} 1000`);
      // En 00:00 el extremo redondeado dibujaba un punto: sin tiempo, el trazo no se ve.
      fill.style.visibility = a.elapsed > 0 ? "" : "hidden";
    }
  }
}

export class NotesView extends View {
  /** Sin libro elegido: la lista de libros con notas. Con libro: sus notas en recuadros, por tipo. */
  render(bookId) {
    const s = this.store;
    if (bookId && s.book(bookId)) return this.book(s.book(bookId));
    const withNotes = s.books.filter((b) => s.notes.some((n) => n.bookId === b.id));
    return `<div class="page">
      <header class="top"><h1>Notas</h1><button class="btn primary small" data-action="note-form">Anotar</button></header>
      <label class="search">${icon("buscar", 20)}<input id="q-notes" type="search" placeholder="Buscar en todas tus notas" aria-label="Buscar en todas tus notas" value="${esc(this.app.ui.nq)}"></label>
      <div id="results">${this.app.ui.nq ? this.results() : withNotes.length ? `<ul class="note-books">${withNotes.map((b) => {
        const mine = s.notes.filter((n) => n.bookId === b.id);
        const names = { palabra: ["palabra", "palabras"], idea: ["idea", "ideas"], personaje: ["personaje", "personajes"], investigar: ["por investigar", "por investigar"] };
        const parts = Object.keys(NOTE_TYPES).map((k) => [k, mine.filter((n) => n.type === k).length]).filter(([, c]) => c);
        return `<li><a href="#/notas/${esc(b.id)}" class="note-book">${cover(b, "xs")}<span><b>${esc(b.title)}</b><span class="counts">${parts.map(([k, c]) => `<span>${c} ${names[k][c === 1 ? 0 : 1]}</span>`).join("")}</span></span>${icon("abrir", 20)}</a></li>`;
      }).join("")}</ul>` : empty("Aún no tienes notas", "Mientras lees, toca Anotar para guardar palabras, ideas o personajes.")}</div>
    </div>`;
  }

  book(b) {
    const s = this.store, mine = s.notes.filter((n) => n.bookId === b.id);
    const types = Object.keys(NOTE_TYPES).filter((k) => mine.some((n) => n.type === k));
    const type = types.includes(this.app.ui.noteType) ? this.app.ui.noteType : types[0] ?? "palabra";
    let list = mine.filter((n) => n.type === type).sort((x, y) => x.createdAt - y.createdAt);
    const missing = type === "palabra" && this.app.ui.noteMissing;
    if (missing) list = list.filter((n) => !n.meaning);
    return `<div class="page">
      <header class="top"><a class="icon-btn plain" href="#/notas" aria-label="Volver a Notas">${icon("atras")}</a><h1 class="book-title" style="--len:${longest(b.title)}">${esc(b.title)}</h1><button class="btn primary small" data-action="note-form" data-book="${esc(b.id)}" data-type="${type}">Anotar</button></header>
      ${types.length ? tabs("note-type", Object.fromEntries(types.map((k) => [k, `${NOTE_TYPES[k]} ${mine.filter((n) => n.type === k).length}`])), type) : ""}
      ${type === "palabra" && mine.some((n) => n.type === "palabra") ? `<div class="filters"><button type="button" class="pill" data-action="note-missing" aria-pressed="${missing}">Sin significado</button></div>` : ""}
      ${list.length ? `<ul class="tiles-notes ${type}">${list.map((n) => this.app.noteTile(n)).join("")}</ul>` : empty(missing ? "Todas tienen significado" : "Sin notas de este libro", missing ? "Buen trabajo." : "Toca Anotar para guardar la primera.")}
    </div>`;
  }

  /** Resultados de la búsqueda en todas las notas, en recuadros con el libro debajo. */
  results() {
    const q = this.app.ui.nq.toLowerCase().trim();
    if (!q) return "";
    const list = this.store.notes.filter((n) => [n.text, n.context, n.meaning, n.relation].join(" ").toLowerCase().includes(q)).sort((a, b) => a.createdAt - b.createdAt);
    return list.length ? `<p class="muted count-line">${plural(list.length, "nota", "notas")}</p><ul class="tiles-notes mixed">${list.map((n) => this.app.noteTile(n, true)).join("")}</ul>` : empty("Nada por aquí", "Ninguna nota coincide con tu búsqueda.");
  }
}

export class ProgressView extends View {
  render() {
    const period = this.app.ui.period, st = this.stats;
    const list = st.between(...st.range(period));
    const streak = st.streak(), rec = st.records(), best = st.weekBest();
    const byDay = st.pagesByDay();
    const minutes = Stats.sum(list, "minutes");
    // El ritmo solo se muestra con al menos 10 minutos medidos, si no da números sin sentido.
    const pace = minutes >= 10 ? Stats.pace(list) : null;
    const weeks = 12, start = new Date(), first = new Date(start.getFullYear(), start.getMonth(), start.getDate() - ((start.getDay() + 6) % 7) - 7 * (weeks - 1));
    const cells = Array.from({ length: weeks * 7 }, (_, i) => {
      const d = new Date(first.getFullYear(), first.getMonth(), first.getDate() + i), k = toDay(d), v = byDay.get(k);
      const lvl = d > start ? "future" : v === undefined ? "" : v < HEAT[0] ? "l1" : v < HEAT[1] ? "l2" : "l3";
      return `<i class="${lvl} ${k === toDay() ? "today" : ""}" title="${dayLabel(k)}: ${v ?? 0} páginas"></i>`;
    }).join("");
    const tile = (name, value, sub) => `<div class="tile"><span class="muted">${name}</span><b>${value}</b>${sub ? `<span class="muted">${sub}</span>` : ""}</div>`;
    // El tiempo total solo se dice si todas las sesiones tienen minutos; si no, mezclaría páginas sin tiempo.
    const total = Stats.sum(this.store.sessions, "pages"), totalMin = Stats.sum(this.store.sessions, "minutes");
    return `<div class="page progress">
      <header class="top"><h1>Progreso</h1></header>
      ${tabs("period", { semana: "Semana", mes: "Mes", año: "Año" }, period)}
      <section class="period">
        <div class="headline"><span class="huge">${Stats.sum(list, "pages")}</span><span class="muted">páginas ${period === "semana" ? "esta semana" : period === "mes" ? "este mes" : "este año"}</span></div>
        ${list.length ? `<ul class="chips-stats"><li><b>${minutes ? formatMinutes(minutes) : "–"}</b> de lectura</li>${pace ? `<li><b>${pace}</b> págs. por hora</li>` : ""}<li><b>${list.length}</b> ${list.length === 1 ? "sesión" : "sesiones"}</li></ul>
        ${chart(st.series(period), period === "año" ? null : rec.bestDay?.[1])}` : empty(`Aún no hay lecturas ${period === "semana" ? "esta semana" : period === "mes" ? "este mes" : "este año"}`, "Cuando termines una sesión, aquí verás tus páginas día a día.")}
        ${period === "semana" && best ? `<div class="badge"><svg aria-hidden="true" viewBox="0 0 40 40"><circle cx="20" cy="20" r="19"/><path d="M9 13c5-1 9 0 11 3 2-3 6-4 11-3v13c-5-1-9 0-11 3-2-3-6-4-11-3z"/></svg><div><b>Tu mejor día: ${best.max} páginas</b><span>${best.day.name[0].toUpperCase() + best.day.name.slice(1)}${best.isRecord ? ", récord personal" : ""}</span></div></div>` : ""}
      </section>
      <section class="streaks"><h2>Constancia</h2>
        <div class="streak-row"><div><span class="big">${streak.days}</span><span class="muted">${streak.days === 1 ? "día" : "días"} de racha</span></div>
          <dl><div><dt>Mejor racha</dt><dd>${plural(st.bestStreak(), "día", "días")}</dd></div><div><dt>Palabras formadas</dt><dd>${st.wordsFormed()}</dd></div></dl></div>
        <div class="heat" role="img" aria-label="Días con lectura en las últimas ${weeks} semanas">${cells}</div>
        <p class="heat-legend muted small"><span aria-hidden="true">Menos</span><i aria-hidden="true"></i><i class="l1" aria-hidden="true"></i><i class="l2" aria-hidden="true"></i><i class="l3" aria-hidden="true"></i><span aria-hidden="true">Más</span><span class="sr-only">Tonos del calendario: sin lectura, menos de ${HEAT[0]} páginas, de ${HEAT[0]} a ${HEAT[1] - 1} y ${HEAT[1]} o más.</span></p>
        <p class="muted small">Últimas ${weeks} semanas. ${streak.restThisWeek ? "Esta semana usaste tu día de descanso y la racha sigue." : "Un día de descanso por semana no rompe la racha."}</p>
      </section>
      ${this.store.sessions.length ? `<section><h2>Récords</h2>
        <div class="tiles">
          ${tile("Más páginas en un día", rec.bestDay ? rec.bestDay[1] : "–", rec.bestDay && dayLabel(rec.bestDay[0]))}
          ${tile("Sesión más larga", rec.longest ? formatMinutes(rec.longest.minutes) : "–", rec.longest && dayLabel(rec.longest.day))}
          ${tile("Mejor ritmo", rec.fastest ? `${rec.fastest.pace}<small> págs./h</small>` : "–", rec.fastest ? dayLabel(rec.fastest.day) : "Desde sesiones de 10 min")}
          ${tile("Libros terminados", this.store.books.filter((b) => b.status === "leido").length)}
        </div>
        <p class="muted small">En total leíste ${plural(total, "página", "páginas")}${totalMin && this.store.sessions.every((x) => x.minutes) ? ` en ${formatMinutes(totalMin)}` : ""}.</p>
      </section>` : ""}
    </div>`;
  }
}

export class SettingsView extends View {
  render() {
    const t = this.app.themes, set = this.store.settings;
    return `<div class="page">
      <header class="top"><a class="icon-btn plain" href="#/inicio" aria-label="Volver a Inicio">${icon("atras")}</a><h1>Ajustes</h1><span></span></header>
      <section><h2>Tu perfil</h2><button class="row-btn" data-action="profile"><span><b>${esc(set.profile?.nick || "Sin apodo")}</b><span class="muted">${esc(set.profile?.name || "Agrega tu nombre")}</span></span>${icon("notas", 20)}</button></section>
      <section><h2>Colores</h2>
        <div class="palettes" role="group" aria-label="Colores de la app">${t.list.map((th) => {
          const c = th.colors(t.resolvedMode);
          return `<button type="button" data-action="palette" data-value="${th.key}" aria-pressed="${th.key === t.paletteKey}"><span class="sw" aria-hidden="true">${["bg", "hero", "btn", "bar"].map((k) => `<i style="background:${c[k]}"></i>`).join("")}</span><b>${esc(th.name)}</b></button>`;
        }).join("")}</div></section>
      <section><h2>Modo</h2>${tabs("mode", { auto: "Automático", light: "Claro", dark: "Oscuro" }, set.mode)}<p class="muted">Automático sigue el ajuste de tu teléfono.</p></section>
      <section><h2>Sonidos</h2>${tabs("sound", { on: "Activados", off: "Apagados" }, set.sound === false ? "off" : "on")}<p class="muted">El de la página al abrir un libro y el aviso al cumplir tu meta.</p></section>
      <section><h2>Metas</h2><div class="row two">
        <label>Minutos por sesión<input id="set-daily" type="number" inputmode="numeric" min="5" max="600" value="${set.dailyMinutes || 30}"></label>
        <label>Páginas por semana<input id="set-weekly" type="number" inputmode="numeric" min="1" placeholder="Sin meta" value="${set.weeklyGoal ?? ""}"></label></div></section>
      <section><h2>Tus datos</h2><p class="muted">Todo se guarda solo en este teléfono y este navegador.</p>
        <div class="stack">
          <button class="btn outline" data-action="load-sample">Cargar el ejemplo de Meditaciones</button>
          <button class="btn outline" data-action="export">Descargar una copia</button>
          <label class="btn outline file">Restaurar una copia<input id="import-file" type="file" accept="application/json,.json"></label>
          <button class="btn danger" data-action="clear">Borrar todo</button>
        </div></section>
      <p class="muted center">Sylaba, versión de prueba</p>
    </div>`;
  }
}
