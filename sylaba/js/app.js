import { Book, Session, Note, ActiveSession, STATUS, NOTE_TYPES, toDay, fromDay, addDays } from "./models.js";
import { Store } from "./store.js";
import { Stats } from "./stats.js";
import { ThemeManager } from "./theme.js";
import { BookSearch, asIsbn } from "./books-api.js";
import { SAMPLE } from "./sample.js";
import { Sound } from "./sound.js";
import { knownFacts, factsFromArticle } from "./facts.js";
import { CoverTone, hexToOklch, oklchToHex } from "./cover-tone.js";
import { Share } from "./share.js";
import { esc, plural, formatMinutes, cover, shrinkImage, Sheet, Toast, icon, clothFor, focusKey, findByKey, focusContent, dayLabel, longest } from "./ui.js";
import { HomeView, LibraryView, BookView, ReaderView, NotesView, ProgressView, SettingsView } from "./views.js";
import { WordMatcher, usefulContext, lower } from "./words.js";

const num = (v) => (v === "" || v == null ? null : Math.max(0, Math.round(Number(v)) || 0));
const momentOf = (d) => { const h = d.getHours(); return h < 6 ? "madrugada" : h < 12 ? "mañana" : h < 19 ? "tarde" : "noche"; };

const MOMENT_TEXT = { mañana: " por la mañana", tarde: " por la tarde", noche: " por la noche", madrugada: " de madrugada" };
/** Resalta la primera aparición de una palabra dentro de su frase. */
const highlightIn = (phrase, word) => {
  const i = word ? phrase.toLowerCase().indexOf(word.toLowerCase()) : -1;
  return i < 0 ? esc(phrase) : esc(phrase.slice(0, i)) + "<mark>" + esc(phrase.slice(i, i + word.length)) + "</mark>" + esc(phrase.slice(i + word.length));
};
const options = (obj, value) => Object.entries(obj).map(([k, t]) => `<option value="${esc(k)}" ${k === value ? "selected" : ""}>${esc(t)}</option>`).join("");

class App {
  constructor() {
    this.store = new Store();
    this.stats = new Stats(this.store);
    this.themes = new ThemeManager();
    this.search = new BookSearch();
    this.toneReader = new CoverTone();
    this.share = new Share(this);
    this.sound = new Sound(() => this.store.settings.sound !== false);
    this.sheet = new Sheet(document.getElementById("sheet"));
    this.toast = new Toast(document.getElementById("toast"));
    this.ui = { filter: "todos", q: "", noteType: "palabra", nq: "", noteBook: "", noteMissing: false, period: "semana", pick: null, bubble: {}, folds: new Set() };
    this.views = {
      inicio: new HomeView(this), biblioteca: new LibraryView(this), libro: new BookView(this),
      leer: new ReaderView(this), notas: new NotesView(this), progreso: new ProgressView(this), ajustes: new SettingsView(this),
    };
    this.main = document.getElementById("view");
    this.themes.set(this.store.settings);
    this.themes.onChange = () => this.render();
    this.bind();
    this.statusClock();
    this.fillMissingTones();
    this.route();
    if (!this.store.settings.profile) this.profileForm(true);
    // Un cuadro por vez mientras se ve la lectura: el anillo avanza sin saltos.
    const frame = () => { if (document.body.dataset.view === "leer") this.views.leer.tick(); requestAnimationFrame(frame); };
    requestAnimationFrame(frame);
    // Con la pantalla oculta no hay cuadros, pero la meta igual debe detener el reloj.
    setInterval(() => this.checkGoal(), 1000);
  }

  // ---------- navegación
  parse() {
    const [name = "inicio", param] = location.hash.replace(/^#\/?/, "").split("/");
    return { name: this.views[name] ? name : "inicio", param: param && decodeURIComponent(param) };
  }

  go(hash) {
    if (location.hash === hash) this.route();
    else location.hash = hash;
  }

  route() {
    const { name, param } = this.parse();
    // Cada visita a un libro muestra la siguiente burbuja de su nube; la primera vez, la primera.
    const shown = name === "libro" ? param : name === "leer" ? this.store.active?.bookId : null;
    if (shown) this.ui.bubble[shown] = (this.ui.bubble[shown] ?? -1) + 1;
    if (name === "libro") this.loadFacts(this.store.book(param));
    this.render(true);
    document.querySelectorAll("#nav [data-nav]").forEach((a) => {
      const on = a.dataset.nav === name || (name === "libro" && a.dataset.nav === "biblioteca");
      on ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current");
    });
    document.title = name === "inicio" ? "Sylaba" : `${{ biblioteca: "Biblioteca", libro: "Libro", leer: "Leyendo", notas: "Notas", progreso: "Progreso", ajustes: "Ajustes" }[name]} · Sylaba`;
    { window.scrollTo(0, 0); document.getElementById("scroll")?.scrollTo(0, 0); document.getElementById("device")?.classList.remove("scrolled"); }
  }

  render(navigated = false) {
    const { name, param } = this.parse();
    const before = document.activeElement, key = focusKey(before), caret = before?.selectionStart;
    this.main.innerHTML = this.views[name].render(param);
    this.views.leer.tick();
    document.body.dataset.view = name;
    document.getElementById("nav-read-label").textContent = this.store.active ? "Leyendo" : "Leer";
    // El foco no se pierde al dibujar de nuevo: vuelve al mismo control. Al cambiar de pantalla
    // pasa a su título, salvo que haya una ventana abierta (por ejemplo, el resumen de la sesión).
    if (navigated) { if (!document.querySelector("dialog[open]")) focusContent(this.byKeyboard === true); }
    else if (key && !before.isConnected) {
      const el = findByKey(key);
      if (el) { el.focus({ preventScroll: true }); try { el.setSelectionRange(caret, caret); } catch {} }
    }
    if (this.store.saveFailed) this.toast.show("No queda espacio para guardar. Quita algunas fotos de portada.");
  }

  // ---------- filas reutilizadas por varias vistas
  /** Fila de una sesión. Dentro de la ficha de un libro no repite su portada ni su título. */
  sessionRow(s, showBook = true) {
    const b = this.store.book(s.bookId);
    const when = `${dayLabel(s.day)}${MOMENT_TEXT[s.moment] ?? ""}`;
    // El ritmo solo tiene sentido en sesiones de al menos 10 minutos.
    const pace = s.minutes >= 10 && s.pace ? `${s.pace} págs. por hora` : "";
    // El nombre dice qué sesión es y que se puede editar; la portada no se lee (repetía el título).
    const label = `Editar sesión: ${[showBook && (b?.title ?? "Libro eliminado"), when, plural(s.pages, "pág.", "págs."), s.minutes ? formatMinutes(s.minutes) : "sin tiempo"].filter(Boolean).join(", ")}`;
    return `<li><button type="button" class="session ${showBook ? "" : "bare"}" data-action="session-form" data-id="${esc(s.id)}" aria-label="${esc(label)}">
      ${showBook ? `<span aria-hidden="true">${b ? cover(b, "xs") : ""}</span>` : ""}
      <span class="s-main"><b>${showBook ? esc(b?.title ?? "Libro eliminado") : when}</b><span class="muted">${[showBook && when, pace].filter(Boolean).join(", ")}</span>${s.note ? `<span class="s-note">${this.underline(s.note, { tap: false })}</span>` : ""}</span>
      <span class="s-nums"><b>${plural(s.pages, "pág.", "págs.")}</b><span class="muted">${s.minutes ? formatMinutes(s.minutes) : "sin tiempo"}</span></span>
    </button></li>`;
  }

  /** Recuadro de una nota. Al tocarlo se abre una ventana con todo el detalle. */
  noteTile(n, showBook = false) {
    const b = showBook && this.store.book(n.bookId);
    let inner;
    // Sin significado: solo un punto en la esquina, para no repetir el mismo texto en cada recuadro.
    if (n.type === "palabra") inner = `<b class="w" style="--len:${longest(n.text)}">${esc(n.text)}</b>${n.meaning ? `<span class="sub">${esc(n.meaning)}</span>` : '<span class="miss" aria-label="Sin significado"></span>'}`;
    else if (n.type === "personaje") inner = `<b>${esc(n.text)}</b>${n.relation ? `<span class="sub">${this.underline(n.relation, { tap: false })}</span>` : ""}`;
    else if (n.type === "idea") inner = `<span class="quote">${this.underline(n.text, { tap: false })}</span>`;
    else inner = `<b>${esc(n.text)}</b><span class="sub ${n.meaning ? "" : "pending"}">${n.meaning ? "Investigado" : "Por investigar"}</span>`;
    return `<li><button type="button" class="tile-note" data-action="note-open" data-id="${esc(n.id)}">${inner}${b ? `<span class="from">${esc(b.title)}</span>` : ""}</button></li>`;
  }

  /** Ventana con el detalle de una nota: la palabra, la frase donde estaba y su significado. */
  notePop(n) {
    const b = this.store.book(n.bookId);
    const rae = `<a class="link" href="https://dle.rae.es/${encodeURIComponent(n.text.toLowerCase())}" target="_blank" rel="noopener">Buscar en la RAE</a>`;
    let body;
    if (n.type === "palabra") {
      body = `<h2 class="pop-word" style="--len:${longest(n.text)}">${esc(n.text)}</h2>${usefulContext(n) ? `<div class="pop-part"><span class="muted">Donde la encontraste</span><q>${this.context(n)}</q></div>` : ""}
        <div class="pop-part"><span class="muted">Significado</span>${n.meaning ? `<p>${esc(n.meaning)}</p>` : `<p class="pending">Todavía no le pones significado.</p>${rae}`}</div>`;
    } else if (n.type === "personaje") {
      body = `<h2 class="pop-word" style="--len:${longest(n.text)}">${esc(n.text)}</h2>${n.relation ? `<div class="pop-part"><span class="muted">Relación o papel</span><p>${this.underline(n.relation)}</p></div>` : ""}${n.context ? `<div class="pop-part"><span class="muted">Quién es</span><p>${this.underline(n.context)}</p></div>` : ""}`;
    } else if (n.type === "idea") {
      body = `<blockquote class="pop-quote">${this.underline(n.text)}</blockquote>`;
    } else {
      body = `<h2 class="pop-word" style="--len:${longest(n.text)}">${esc(n.text)}</h2><div class="pop-part"><span class="muted">Lo que encontraste</span>${n.meaning ? `<p>${this.underline(n.meaning)}</p>` : '<p class="pending">Todavía por investigar.</p>'}</div>`;
    }
    const foot = [b?.title, n.page && `página ${n.page}`].filter(Boolean).join(", ");
    const pop = document.createElement("dialog");
    pop.className = "pop note-pop";
    // Nombre de la ventana: la palabra o el nombre; en una idea, su tipo.
    pop.setAttribute("aria-label", n.type === "idea" ? "Idea o cita" : n.text);
    pop.innerHTML = `<div class="stack" data-words><div class="sheet-head"><span class="muted">${{ palabra: "Palabra nueva", idea: "Idea o cita", personaje: "Personaje", investigar: "Por investigar" }[n.type]}</span><button type="button" class="icon-btn plain" data-pop="close" aria-label="Cerrar">${icon("cerrar", 22)}</button></div>
      ${body}<p class="meaning-box" hidden></p>${foot ? `<p class="muted small">${esc(foot)}</p>` : ""}
      <div class="row two"><button type="button" class="btn outline" data-pop="edit">Editar</button>${n.type === "palabra" || n.type === "idea" ? `<button type="button" class="btn primary" data-pop="share">${icon("compartir", 20)} Compartir</button>` : ""}</div></div>`;
    document.body.append(pop);
    pop.addEventListener("close", () => pop.remove());
    pop.addEventListener("click", (e) => {
      if (e.target === pop) return pop.close();
      const k = e.target.closest("[data-pop]")?.dataset.pop;
      if (k === "close") pop.close();
      if (k === "edit") { pop.close(); this.noteForm(n.id); }
      if (k === "share") {
        pop.close();
        this.share.open({ book: b, kind: n.type === "idea" ? "frase" : "palabra", noteId: n.id });
      }
    });
    pop.showModal();
  }

  // ---------- eventos
  bind() {
    window.addEventListener("hashchange", () => this.route());
    // El contorno de foco del título solo se dibuja si se llegó a la pantalla con el teclado.
    document.addEventListener("keydown", () => { this.byKeyboard = true; }, true);
    document.addEventListener("pointerdown", () => { this.byKeyboard = false; }, true);
    this.store.onChange(() => this.render());
    // Los bloques de notas recuerdan si estaban abiertos, para que no se cierren al guardar.
    document.addEventListener("toggle", (e) => {
      const k = e.target.dataset?.fold;
      if (k) e.target.open ? this.ui.folds.add(k) : this.ui.folds.delete(k);
    }, true);
    // Al tocar la portada de un libro, primero se abre como un libro de verdad.
    document.addEventListener("click", (e) => {
      const a = e.target.closest('a[href^="#/libro/"]');
      const c = a?.querySelector(".cover");
      if (!c || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      this.openBook(c, a.getAttribute("href"));
    }, true);
    document.addEventListener("click", (e) => {
      const el = e.target.closest("[data-action]");
      if (el && this.actions[el.dataset.action]) { e.preventDefault(); this.actions[el.dataset.action].call(this, el.dataset, el); }
    });
    document.addEventListener("submit", async (e) => {
      const form = e.target.closest("form[data-form]");
      if (!form) return;
      e.preventDefault();
      const btn = form.querySelector("button[type=submit]");
      if (btn?.disabled) return;
      if (btn) btn.disabled = true;
      try { await this.forms[form.dataset.form].call(this, Object.fromEntries(new FormData(form)), form); }
      finally { if (btn) btn.disabled = false; }
    });
    document.addEventListener("input", (e) => {
      const id = e.target.id;
      // Al corregir un campo con error, deja de marcarse como inválido.
      if (e.target.getAttribute?.("aria-invalid")) { e.target.removeAttribute("aria-invalid"); e.target.removeAttribute("aria-describedby"); }
      if (id === "q-books") { this.ui.q = e.target.value; document.getElementById("results").innerHTML = this.views.biblioteca.results(); }
      if (id === "q-notes") { this.ui.nq = e.target.value; this.render(); }
      if (id === "share-color") this.share.setColor(e.target.value);
      if (id === "f-context" && document.getElementById("chips")) this.chips();
      if (id === "f-text" && document.getElementById("chips")) this.meaningField();
    });
    document.addEventListener("change", (e) => {
      const id = e.target.id;
      if (id === "f-type") this.switchNoteType(e.target.value);
      if (id === "f-status") {
        const b = this.store.book(e.target.form.dataset.id);
        if (b?.status === "leido" && e.target.value !== "leido") document.getElementById("f-current").value = this.reopenPage(b);
      }
      if (id === "share-text") this.share.setText(e.target.value);
      if (id === "f-note-book") { this.ui.noteBook = e.target.value; this.render(); }
      if (id === "set-daily") this.store.setSettings({ dailyMinutes: num(e.target.value) || 30 });
      if (id === "set-weekly") this.store.setSettings({ weeklyGoal: num(e.target.value) || null });
      if (id === "import-file" && e.target.files[0]) this.importFile(e.target.files[0]);
    });
  }

  // ---------- acciones de botones
  actions = {
    filter(d) { this.ui.filter = d.value; this.render(); },
    "note-type"(d) { this.ui.noteType = d.value; this.render(); },
    period(d) { this.ui.period = d.value; this.render(); },
    palette(d) { this.store.setSettings({ palette: d.value }); this.themes.set({ palette: d.value }); this.render(); },
    mode(d) { this.store.setSettings({ mode: d.value }); this.themes.set({ mode: d.value }); this.render(); },
    close() { this.sheet.close(); },

    start(d) {
      if (this.store.active) return this.go("#/leer");
      const unread = this.store.books.filter((b) => b.status !== "leido");
      const id = d.id || (unread.length === 1 ? unread[0].id : null);
      if (!id) return unread.length ? this.pickBook(unread) : this.actions["book-form"].call(this, {});
      this.sheet.close();
      const b = this.store.book(id);
      // «Volver a leer» es siempre una relectura desde la página 0; las sesiones anteriores no se borran.
      if (b.status === "leido") {
        this.store.startReread(b, 0);
        Object.assign(b, { finishedBy: null, pageBefore: null });
      }
      if (b.status !== "leyendo") { b.status = "leyendo"; this.store.saveBook(b); }
      this.store.active = new ActiveSession({ bookId: id });
      this.store.save();
      this.go("#/leer");
    },
    pause() {
      const a = this.store.active;
      a.running ? a.pause() : a.resume();
      this.store.save();
    },
    sound(d) { this.store.setSettings({ sound: d.value === "on" }); if (d.value === "on") this.sound.flip(); this.render(); },
    "note-open"(d) { const n = this.store.notes.find((x) => x.id === d.id); if (n) this.notePop(n); },
    "note-missing"() { this.ui.noteMissing = !this.ui.noteMissing; this.render(); },
    /** La ficha muestra las 3 sesiones más recientes; este botón despliega o recoge las demás. */
    "all-sessions"(d) { this.ui.allSessions = this.ui.allSessions === d.id ? null : d.id; this.render(); },
    "teaser-next"(d) { this.ui.bubble[d.id] = (this.ui.bubble[d.id] ?? 0) + 1; this.render(); },
    "word-meaning"(d, el) {
      const n = this.store.notes.find((x) => x.id === d.id), box = el.closest("[data-words]")?.querySelector(".meaning-box");
      if (!n || !box) return;
      const same = !box.hidden && box.dataset.id === n.id;
      box.dataset.id = n.id;
      box.hidden = same;
      box.innerHTML = `<b>${esc(n.text)}</b> ${n.meaning ? esc(n.meaning) : `Aún no le pones significado. <a class="link" href="https://dle.rae.es/${encodeURIComponent(n.text.toLowerCase())}" target="_blank" rel="noopener">Buscar en la RAE</a>`}`;
    },
    "home-pick"(d) { this.ui.pick = d.id; this.render(); },
    profile() { this.profileForm(); },
    /** Cambiar de libro con una lectura abierta: si no empezó, se cambia sin preguntar. */
    "switch-book"(d) {
      const a = this.store.active, b = this.store.book(d.id), cur = a && this.store.book(a.bookId);
      if (!a) return this.actions.start.call(this, { id: d.id });
      if (!a.begun) { a.bookId = d.id; this.store.save(); return this.go("#/leer"); }
      if (a.running) { a.pause(); this.store.save(); }
      this.sheet.open(`<div class="sheet">${this.sheetHead(`Cambiar a ${esc(b.title)}`)}
        <p>Tienes ${formatMinutes(Math.max(1, Math.round(a.elapsed / 60000)))} de lectura abierta en ${esc(cur?.title ?? "otro libro")}. ¿Qué hacemos con esa sesión?</p>
        <button class="btn primary wide" data-action="save-and-switch" data-id="${esc(d.id)}">Guardarla y empezar ${esc(b.title)}</button>
        <div class="row two"><button class="btn outline" data-action="drop-and-switch" data-id="${esc(d.id)}">Descartarla</button><button class="btn outline" data-action="close">Seguir con la otra</button></div></div>`);
    },
    "save-and-switch"(d) { this.nextBook = d.id; this.actions["finish-form"].call(this, { keep: true }); },
    "drop-and-switch"(d) { this.store.active = null; this.sheet.close(); this.actions.start.call(this, { id: d.id }); },
    "share-tab"(d) { this.share.setTab(d.value); },
    "share-bg"(d) { this.share.setBg(d.value); },
    "share-next"() { this.share.next(); },
    "share-edit"() { this.share.toggleEdit(); },
    "share-save"() { this.share.save(); },
    "share-send"() { this.share.send(); },
    "share-session"(d) {
      const s = this.store.sessions.find((x) => x.id === d.id), b = s && this.store.book(s.bookId);
      if (b) this.share.open({ book: b, kind: "sesion", sessionId: s.id });
    },
    "share-book"(d) {
      const b = this.store.book(d.id);
      if (b) this.share.open({ book: b, kind: "sesion" });
    },
    "keep-reading"() {
      this.sheet.close();
      this.store.active?.resume();
      this.store.save();
    },
    discard() {
      const a = this.store.active;
      this.store.active = null;
      this.store.save();
      this.go("#/inicio");
      if (a.begun) this.toast.show("Sesión descartada.", "Deshacer", () => { this.store.active = a; this.store.save(); this.go("#/leer"); });
    },
    "finish-form"(d) {
      if (!d?.keep) this.nextBook = null; // solo se cambia de libro si se pidió desde "Cambiar a…"
      const a = this.store.active;
      if (a.running) { a.pause(); this.store.save(); }
      const b = this.store.book(a.bookId), from = this.store.currentPage(b);
      this.sheet.open(`<form data-form="finish" class="sheet">${this.sheetHead("Terminar sesión")}
        <label>¿En qué página quedaste?<input id="f-to" name="to" type="number" inputmode="numeric" min="${from}" ${b.pages ? `max="${Math.max(b.pages, from)}"` : ""} required autofocus></label>
        <p class="muted">Empezaste en la página ${from}. Tiempo de lectura: ${formatMinutes(Math.max(1, Math.round(a.elapsed / 60000)))}.</p>
        <label>Comentario<textarea id="f-note" name="note" placeholder="¿Qué te dejó esta lectura?"></textarea></label>
        ${this.sheetFoot()}</form>`);
    },
    "book-form"(d) { this.bookForm(d.id); if (d.focus) document.getElementById(d.focus)?.focus(); },
    "session-form"(d) { this.sessionForm(d.id, d.book); },
    "note-form"(d) { this.noteForm(d.id, d.book, d.type); },
    "search-book"() { this.searchBook(); },
    "pick-result"(d) { this.fillFromResult(Number(d.index)); },
    "not-found"() { this.notFound(); },
    "manual-book"() {
      const q = document.getElementById("f-find")?.value.trim() ?? "", title = document.getElementById("f-title");
      document.getElementById("find-results").innerHTML = "";
      document.getElementById("find-state").textContent = "Llena los datos de tu edición. Con el título y las páginas basta para empezar.";
      if (q && !asIsbn(q) && !title.value) title.value = q;
      title.focus();
    },
    pick(d) { this.actions.start.call(this, { id: d.id }); },
    mark(d) {
      const input = document.getElementById("f-marks"), set = new Set(input.value.split("|").filter(Boolean));
      set.has(d.word) ? set.delete(d.word) : set.add(d.word);
      input.value = [...set].join("|");
      this.chips();
    },
    remove(d) {
      this.sheet.close();
      if (d.kind === "book") {
        const removed = this.store.removeBook(d.id);
        this.go("#/biblioteca");
        this.toast.show("Libro eliminado con sus sesiones y notas.", "Deshacer", () => this.store.restore(removed));
      } else {
        const list = d.kind === "note" ? "notes" : "sessions";
        const item = this.store.removeItem(list, d.id);
        this.toast.show(d.kind === "note" ? "Nota eliminada." : "Sesión eliminada.", "Deshacer", () => this.store.saveItem(list, item));
      }
    },
    "load-sample"() {
      if (this.store.book(SAMPLE.books[0].id)) return this.toast.show("El ejemplo ya está cargado.");
      // Las fechas del ejemplo se corren para que su última sesión sea de ayer: así no envejece.
      const last = fromDay(SAMPLE.sessions.map((s) => s.day).sort().at(-1)), yesterday = addDays(fromDay(toDay()), -1);
      const shift = Math.round((yesterday - last) / 864e5); // redondeo: un cambio de horario no corre un día
      const moved = (day) => toDay(addDays(fromDay(day), shift));
      this.store.restore({ book: new Book(SAMPLE.books[0]), sessions: SAMPLE.sessions.map((s) => new Session({ ...s, day: moved(s.day) })), notes: SAMPLE.notes.map((n) => new Note(n)) });
      for (const b of SAMPLE.books.slice(1)) if (!this.store.book(b.id)) this.store.saveBook(new Book(b));
      // Mismo orden que en el diseño: Meditaciones primero.
      SAMPLE.books.forEach((b, i) => { const x = this.store.book(b.id); if (x) x.createdAt = Date.now() - i * 1000; });
      this.store.save();
      this.go("#/inicio");
      this.fillMissingTones();
      this.toast.show("Ejemplo cargado con las notas de Meditaciones.");
    },
    export() {
      const blob = new Blob([JSON.stringify(this.store, null, 1)], { type: "application/json" });
      const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(blob), download: `sylaba-copia-${toDay()}.json` });
      document.body.append(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    },
    clear() {
      this.sheet.open(`<div class="sheet">${this.sheetHead("¿Borrar todo?")}<p>Se borran tus libros, sesiones y notas de este teléfono. No se puede deshacer.</p>
        <div class="row two"><button class="btn outline" data-action="close">Cancelar</button><button class="btn danger" data-action="confirm-clear">Borrar todo</button></div></div>`);
    },
    // Tras borrar todo se vuelve a empezar: también se pide de nuevo el nombre.
    // (Se abre cuando la hoja de confirmación termina de cerrarse, que llega después.)
    "confirm-clear"() {
      this.store.clear();
      this.sheet.dialog.addEventListener("close", () => this.profileForm(true), { once: true });
      this.sheet.close(); this.go("#/inicio"); this.toast.show("Se borraron todos los datos.");
    },
  };

  // ---------- formularios
  sheetHead(title) {
    return `<div class="sheet-head"><h2>${title}</h2><button type="button" class="icon-btn plain" data-action="close" aria-label="Cerrar">${icon("cerrar", 22)}</button></div>`;
  }

  sheetFoot(kind, id) {
    return `<p class="error" id="f-error" role="alert"></p><div class="row between"><button type="submit" class="btn primary">Guardar</button>${id ? `<button type="button" class="link danger-text" data-action="remove" data-kind="${kind}" data-id="${esc(id)}">Eliminar</button>` : ""}</div>`;
  }

  /**
   * Muestra un error y lo anuncia: el párrafo es role="alert" y está siempre presente (vacío no se ve).
   * Si se indica el campo, queda marcado como inválido, descrito por el error y con el foco.
   */
  /** Muestra un error, marca el campo como inválido, lo une al mensaje y lo enfoca. */
  error(text, fieldId, errorId = "f-error") {
    const el = document.getElementById(errorId), field = fieldId && document.getElementById(fieldId);
    if (el) el.textContent = text;
    if (field) { field.setAttribute("aria-invalid", "true"); field.setAttribute("aria-describedby", errorId); field.focus(); }
  }

  bookSelect(value) {
    return `<label>Libro<select id="f-book" name="bookId" required>${options(Object.fromEntries(this.store.books.map((b) => [b.id, b.title])), value ?? this.store.currentBook()?.id)}</select></label>`;
  }

  /** Si el libro ya se sabe (desde su ficha, la lectura o al editar), no se pregunta: solo se nombra. */
  bookField(fixed, value) {
    return fixed ? `<input type="hidden" name="bookId" value="${esc(fixed.id)}">` : this.bookSelect(value);
  }

  /** Nombre y apodo. Se pide al abrir la app por primera vez y se cambia en Ajustes. */
  profileForm(first = false) {
    const p = this.store.settings.profile ?? {};
    this.sheet.open(`<form data-form="profile" class="sheet">${this.sheetHead(first ? "Te damos la bienvenida" : "Tu perfil")}
      ${first ? "<p>Antes de empezar, cuéntanos cómo te llamas.</p>" : ""}
      <label>Nombre<input id="f-name" name="name" autocomplete="given-name" required value="${esc(p.name ?? "")}"></label>
      <label>¿Cómo te gusta que te digan?<input id="f-nick" name="nick" placeholder="Tu apodo" value="${esc(p.nick ?? "")}"></label>
      <p class="muted">Así te saludaremos cada vez que abras Sylaba.</p>
      <p class="error" id="f-error" role="alert"></p><button type="submit" class="btn primary wide">${first ? "Empezar" : "Guardar"}</button></form>`,
      // Si cierra sin llenar, no se vuelve a preguntar. Puede hacerlo después en Ajustes.
      () => { if (!this.store.settings.profile) this.store.setSettings({ profile: { name: "", nick: "" } }); });
  }

  pickBook(list) {
    this.sheet.open(`<div class="sheet">${this.sheetHead("¿Qué vas a leer?")}<ul class="shelf small">${list.map((b) => `<li><button type="button" data-action="pick" data-id="${esc(b.id)}">${cover(b, "m")}<h3>${esc(b.title)}</h3></button></li>`).join("")}</ul>
      <button class="btn outline" data-action="book-form">Agregar otro libro</button></div>`);
  }

  bookForm(id) {
    const b = this.store.book(id) ?? new Book();
    this.editingCover = b.cover;
    this.sheet.open(`<form data-form="book" data-id="${esc(id ?? "")}" class="sheet">${this.sheetHead(id ? "Editar libro" : "Agregar libro")}
      ${id ? "" : `<div class="finder"><label>Buscar el libro<div class="row"><input id="f-find" type="search" placeholder="Título, autor o ISBN" enterkeyhint="search"><button type="button" class="btn small" data-action="search-book">Buscar</button></div></label><p class="muted" id="find-state">Trae la portada, la sinopsis y las páginas. También puedes llenarlo a mano.</p><div id="find-results"></div></div>`}
      <div class="cover-edit"><span id="cover-preview">${cover(b.title ? b : { title: "Tu libro", author: "" }, "m")}</span>
        <div class="stack"><label class="btn outline small file">Subir foto de portada<input id="f-photo" type="file" accept="image/*"></label>
        <button type="button" class="link" data-action="drop-cover" ${b.cover ? "" : "hidden"} id="drop-cover">Quitar portada</button></div></div>
      <label>Título<input id="f-title" name="title" required value="${esc(b.title)}"></label>
      <label>Autor<input id="f-author" name="author" value="${esc(b.author)}"></label>
      <label>Sinopsis<textarea id="f-synopsis" name="synopsis" rows="5">${esc(b.synopsis)}</textarea></label>
      <div class="row two"><label>Páginas del libro<input id="f-pages" name="pages" type="number" inputmode="numeric" min="1" value="${b.pages ?? ""}"></label>
        <label>Página en la que vas<input id="f-current" name="current" type="number" inputmode="numeric" min="0" value="${id ? this.store.currentPage(b) : ""}"></label></div>
      <label>Estado<select id="f-status" name="status">${options(STATUS, b.status)}</select></label>
      ${this.sheetFoot("book", id)}</form>`);
    const photo = document.getElementById("f-photo");
    photo.addEventListener("change", async () => {
      try {
        this.editingCover = await shrinkImage(photo.files[0]);
        this.previewCover();
      } catch { this.error("No se pudo leer esa foto. Prueba con otra.", "f-photo"); }
    });
    document.getElementById("f-find")?.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); this.searchBook(); } });
    this.actions["drop-cover"] = () => { this.editingCover = null; this.previewCover(); };
  }

  /**
   * Página al pasar un libro de Leído a otro estado desde Editar. Si se marcó como leído a mano, la página en la que iba;
   * si se terminó leyendo, es una relectura y empieza en 0. Las sesiones no se borran.
   */
  reopenPage(b) {
    return b.finishedBy === "lectura" ? 0 : b.pageBefore ?? this.store.currentPage(b);
  }

  previewCover() {
    const title = document.getElementById("f-title").value || "Tu libro", author = document.getElementById("f-author").value;
    document.getElementById("cover-preview").innerHTML = cover({ title, author, cover: this.editingCover }, "m");
    document.getElementById("drop-cover").hidden = !this.editingCover;
  }

  async searchBook() {
    const q = document.getElementById("f-find").value, state = document.getElementById("find-state"), box = document.getElementById("find-results");
    if (!q.trim()) { state.textContent = "Escribe un título o autor."; return; }
    state.textContent = "Buscando…";
    try {
      this.results = await this.search.search(q);
      if (!state.isConnected) return;
      state.textContent = this.results.length ? "Elige tu edición. Puedes corregir los datos después." : asIsbn(q) ? "Ningún catálogo tiene ese ISBN todavía." : "No encontramos ese libro.";
      box.innerHTML = `${this.results.length ? `<ul class="found">${this.results.map((r, i) => `<li><button type="button" data-action="pick-result" data-index="${i}">${cover(r, "xs")}<span><b>${esc(r.title)}</b><span class="muted">${esc([r.author, r.year, r.pages && r.pages + " págs."].filter(Boolean).join(", "))}</span></span></button></li>`).join("")}</ul>` : ""}
        <button type="button" class="btn outline small wide-soft" data-action="not-found">¿No está tu libro?</button>`;
    } catch {
      if (!state.isConnected) return;
      state.textContent = "No se pudo buscar. Revisa tu conexión.";
      box.innerHTML = `<button type="button" class="btn outline small wide-soft" data-action="manual-book">Agregarlo a mano</button>`;
    }
  }

  async fillFromResult(i) {
    const r = this.results?.[i];
    if (!r) return;
    const set = (id, v) => { if (v) document.getElementById(id).value = v; };
    set("f-title", r.title); set("f-author", r.author); set("f-synopsis", r.synopsis); set("f-pages", r.pages);
    if (r.cover) this.editingCover = r.cover;
    this.previewCover();
    document.getElementById("find-results").innerHTML = "";
    const state = document.getElementById("find-state");
    state.textContent = "Listo. Revisa que las páginas coincidan con tu edición.";
    document.getElementById("f-pages").classList.add("check");
    if (r.synopsis) return;
    // La sinopsis se busca sola. Si la persona ya empezó a escribir, no se pisa.
    const box = document.getElementById("f-synopsis");
    box.placeholder = "Buscando la sinopsis…";
    const found = await this.search.synopsis(r);
    if (!box.isConnected) return;
    box.placeholder = found ? "" : "No encontramos la sinopsis. Puedes escribirla tú.";
    if (found && !box.value.trim()) {
      box.value = found.text;
      this.autoSynopsis = found;
      state.textContent = `Listo. La sinopsis viene de ${found.source}, revísala. Confirma también las páginas de tu edición.`;
    }
  }

  /** Ventana para cuando el libro no aparece: buscar por ISBN o agregarlo a mano. */
  notFound() {
    const pop = document.createElement("dialog");
    pop.className = "pop";
    pop.setAttribute("aria-labelledby", "isbn-title");
    pop.innerHTML = `<form class="stack" method="dialog" id="isbn-form">
      <div class="sheet-head"><h2 id="isbn-title">¿No está tu libro?</h2><button type="button" class="icon-btn plain" data-pop="close" aria-label="Cerrar">${icon("cerrar", 22)}</button></div>
      <p>Prueba con el ISBN. Está en la contraportada, junto al código de barras, o en las primeras páginas.</p>
      <div class="row"><input id="f-isbn" inputmode="numeric" placeholder="978…" aria-label="ISBN" autocomplete="off"><button class="btn small primary" value="isbn">Buscar</button></div>
      <p class="error" id="isbn-error" role="alert"></p>
      <div class="or"><span>o</span></div>
      <button type="button" class="btn outline" data-pop="manual">Agregarlo a mano</button>
      <p class="muted">Si quieres que otros lectores lo encuentren, puedes <a class="link" href="https://openlibrary.org/books/add" target="_blank" rel="noopener">sumarlo a Open Library</a>, el catálogo libre que usa Sylaba.</p>
    </form>`;
    document.body.append(pop);
    pop.addEventListener("close", () => pop.remove());
    pop.addEventListener("click", (e) => {
      const k = e.target.closest("[data-pop]")?.dataset.pop;
      if (k === "close") pop.close();
      if (k === "manual") { pop.close(); this.actions["manual-book"].call(this); }
    });
    pop.querySelector("form").addEventListener("submit", (e) => {
      const isbn = asIsbn(pop.querySelector("#f-isbn").value);
      if (!isbn) {
        e.preventDefault();
        this.error("Ese no parece un ISBN. Tiene 10 o 13 cifras.", "f-isbn", "isbn-error");
        return;
      }
      document.getElementById("f-find").value = isbn;
      this.searchBook();
    });
    pop.showModal();
  }

  sessionForm(id, bookId) {
    if (!this.store.books.length) return this.bookForm();
    const s = this.store.sessions.find((x) => x.id === id) ?? new Session();
    const fixed = this.store.book(s.bookId ?? bookId);
    this.sheet.open(`<form data-form="session" data-id="${esc(id ?? "")}" class="sheet">${this.sheetHead(id ? "Editar sesión" : "Registrar sesión")}
      ${fixed ? `<p class="muted sheet-sub">En ${esc(fixed.title)}</p>` : ""}${this.bookField(fixed)}
      <div class="row two"><label>Fecha<input id="f-day" name="day" type="date" required max="${toDay()}" value="${s.day}"></label>
        <label>Momento<select id="f-moment" name="moment">${options({ "": "Sin indicar", madrugada: "Madrugada", mañana: "Mañana", tarde: "Tarde", noche: "Noche" }, s.moment)}</select></label>
        <label>Páginas leídas<input id="f-pages-read" name="pages" type="number" inputmode="numeric" min="0" required value="${id ? s.pages : ""}"></label>
        <label>Minutos<input id="f-minutes" name="minutes" type="number" inputmode="numeric" min="0" value="${s.minutes ?? ""}"></label></div>
      <label>Comentario<textarea id="f-note" name="note">${esc(s.note)}</textarea></label>
      ${this.wordsIn(s.note)}
      ${id ? `<button type="button" class="btn outline" data-action="share-session" data-id="${esc(id)}">${icon("compartir", 20)} Compartir esta sesión</button>` : ""}
      ${this.sheetFoot("session", id)}</form>`);
  }

  noteFields(type, n, isNew) {
    if (type === "palabra") {
      if (!isNew) return `<label>Palabra<input id="f-text" name="text" required value="${esc(n.text)}"></label><label>Frase donde aparece<textarea id="f-context" name="context">${esc(n.context)}</textarea></label><label>Significado<textarea id="f-meaning" name="meaning">${esc(n.meaning)}</textarea></label>`;
      return `<label>Frase donde aparece<textarea id="f-context" name="context" placeholder="Copia la frase del libro"></textarea></label>
        <input type="hidden" id="f-marks" name="marks"><div><p class="muted" id="chips-help">Luego toca cada palabra que no conozcas.</p><div class="chips" id="chips"></div></div>
        <label>O escribe la palabra sola<input id="f-text" name="text"></label>
        <label id="meaning-field">Significado (opcional)<textarea id="f-meaning" name="meaning" rows="2" placeholder="Si ya lo sabes o lo buscaste"></textarea></label>
        <p class="muted" id="meaning-many" hidden>Marcaste varias palabras. Agrega el significado de cada una después, desde Notas.</p>`;
    }
    if (type === "personaje") return `<label>Nombre<input id="f-text" name="text" required value="${esc(n.text)}"></label><label>Relación o papel<input id="f-relation" name="relation" value="${esc(n.relation)}" placeholder="Padre adoptivo del protagonista"></label><label>Quién es<textarea id="f-context" name="context">${esc(n.context)}</textarea></label>`;
    if (type === "idea") return `<label>Idea o cita<textarea id="f-text" name="text" required>${esc(n.text)}</textarea></label>`;
    return `<label>Qué quieres investigar<textarea id="f-text" name="text" required>${esc(n.text)}</textarea></label><label>Lo que encontraste<textarea id="f-meaning" name="meaning">${esc(n.meaning)}</textarea></label>`;
  }

  noteForm(id, bookId, type) {
    if (!this.store.books.length) return this.bookForm();
    const n = this.store.notes.find((x) => x.id === id) ?? new Note({ type: type || this.ui.noteType });
    // Desde un libro o desde la lectura, la nota es de ese libro: no se pregunta.
    const fixed = this.store.book(n.bookId ?? bookId ?? (this.store.active && document.body.dataset.view === "leer" ? this.store.active.bookId : null));
    this.sheet.open(`<form data-form="note" data-id="${esc(id ?? "")}" class="sheet">${this.sheetHead(id ? "Editar nota" : "Anotar")}
      ${fixed ? `<p class="muted sheet-sub">En ${esc(fixed.title)}</p>` : ""}
      ${id ? `<input type="hidden" name="type" value="${n.type}">` : `<label>Tipo<select id="f-type" name="type">${options({ palabra: "Palabra nueva", idea: "Idea o cita", personaje: "Personaje", investigar: "Por investigar" }, n.type)}</select></label>`}
      <div id="type-fields" class="stack">${this.noteFields(n.type, n, !id)}</div>
      ${this.bookField(fixed)}
      <label>Página<input id="f-page" name="page" type="number" inputmode="numeric" min="0" value="${n.page ?? ""}"></label>
      ${this.sheetFoot("note", id)}</form>`);
  }

  /**
   * Cambia los campos al elegir otro tipo de nota sin perder lo escrito: cada valor pasa al campo
   * del mismo nombre y, si el tipo nuevo no lo tiene, al texto principal (la frase o la idea).
   */
  switchNoteType(type) {
    const box = document.getElementById("type-fields");
    const was = Object.fromEntries(["text", "context", "meaning", "relation"].map((k) => [k, box.querySelector(`[name=${k}]`)?.value.trim() ?? ""]));
    box.innerHTML = this.noteFields(type, new Note(), true);
    const main = box.querySelector(type === "palabra" ? "[name=context]" : "[name=text]");
    const left = [];
    for (const [k, v] of Object.entries(was)) {
      if (!v) continue;
      // En una palabra nueva, un texto con espacios es la frase, no la palabra.
      const field = type === "palabra" && k === "text" && /\s/.test(v) ? null : box.querySelector(`[name=${k}]`);
      if (field && !field.value) field.value = v; else left.push(v);
    }
    // Lo que no tiene campo propio se suma al principal, sin borrar lo que ya tenía.
    if (left.length && main) main.value = [main.value, ...left].filter(Boolean).join(main.tagName === "TEXTAREA" ? "\n" : " ");
    if (type === "palabra") this.chips();
  }

  /** Las palabras guardadas que aparecen en un texto, como botones para ver su significado. */
  wordsIn(text) {
    const found = new Map();
    this.words().replace(text, (shown, n) => { found.set(n.id, this.wordButton(n, shown)); return ""; });
    return found.size ? `<div class="words-in" data-words><span class="muted">Tus palabras aquí:</span> ${[...found.values()].join(" ")}<p class="meaning-box" hidden></p></div>` : "";
  }

  /** Palabras nuevas de la ficha: las marcadas y la escrita, sin repetir aunque cambien mayúsculas. */
  newWords(marks, typed) {
    const seen = new Map();
    for (const w of [...(marks ?? "").split("|"), (typed ?? "").trim()]) if (w && !seen.has(lower(w))) seen.set(lower(w), w);
    return [...seen.values()];
  }

  /** El significado se pide si se guarda una sola palabra; con varias se agrega después. */
  meaningField() {
    const field = document.getElementById("meaning-field"), many = document.getElementById("meaning-many");
    if (!field) return;
    const count = this.newWords(document.getElementById("f-marks").value, document.getElementById("f-text").value).length;
    field.hidden = count > 1;
    many.hidden = count <= 1;
  }

  /** Convierte la frase en botones de palabras para marcar las desconocidas. */
  chips() {
    const ctx = document.getElementById("f-context"), marks = document.getElementById("f-marks"), box = document.getElementById("chips");
    const words = [...new Set(ctx.value.match(/[\p{L}\p{M}'’-]+/gu) ?? [])];
    const on = new Set(marks.value.split("|").filter((w) => words.includes(w)));
    marks.value = [...on].join("|");
    this.meaningField();
    box.innerHTML = words.map((w) => `<button type="button" data-action="mark" data-word="${esc(w)}" aria-pressed="${on.has(w)}">${esc(w)}</button>`).join("");
  }

  forms = {
    async book(v, form) {
      const id = form.dataset.id, b = this.store.book(id) ?? new Book();
      const pages = num(v.pages);
      let current = num(v.current) ?? 0;
      // De Leído a otro estado tras terminarlo leyendo: empieza una relectura (la página se fija abajo).
      if (b.status === "leido" && v.status !== "leido" && b.finishedBy === "lectura") this.store.startReread(b, 0);
      if (v.status === "leido" && b.status !== "leido") Object.assign(b, { finishedBy: "mano", pageBefore: current });
      if (v.status !== "leido") Object.assign(b, { finishedBy: null, pageBefore: null });
      if (v.status === "leido" && pages) current = Math.max(current, pages);
      if (this.editingCover !== b.cover || (b.cover && b.tone?.v !== 3)) b.tone = await this.toneReader.fromImage(this.editingCover);
      const synopsis = v.synopsis.trim();
      // Si la persona cambió el texto que llegó solo, la sinopsis ya es suya.
      const source = this.autoSynopsis?.text.trim() === synopsis ? this.autoSynopsis.source : synopsis === b.synopsis ? b.synopsisSource : null;
      this.autoSynopsis = null;
      Object.assign(b, { title: v.title.trim(), author: v.author.trim(), synopsis, synopsisSource: source, pages, status: v.status, cover: this.editingCover });
      this.store.setCurrentPage(b, current);
      this.store.saveBook(b);
      this.sheet.close();
      if (!id) this.go(`#/libro/${b.id}`);
      this.toast.show(id ? "Libro actualizado." : "Libro agregado.");
    },
    profile(v) {
      const name = v.name.trim(), nick = v.nick.trim() || name.split(/\s+/)[0];
      this.store.setSettings({ profile: { name, nick } });
      this.sheet.close();
      this.render();
      this.toast.show(`Listo, ${nick}.`);
    },
    session(v, form) {
      const s = this.store.sessions.find((x) => x.id === form.dataset.id) ?? new Session();
      Object.assign(s, { bookId: v.bookId, day: v.day, moment: v.moment, pages: num(v.pages) ?? 0, minutes: num(v.minutes) || null, note: v.note.trim() });
      this.store.saveItem("sessions", s);
      this.sheet.close();
      this.toast.show("Sesión guardada.");
    },
    finish(v) {
      const a = this.store.active, b = this.store.book(a.bookId), from = this.store.currentPage(b), start = new Date(a.startedAt);
      const s = new Session({ bookId: b.id, day: toDay(start), moment: momentOf(start), pages: Math.max(0, num(v.to) - from), minutes: Math.max(1, Math.round(a.elapsed / 60000)), note: v.note.trim() });
      this.store.active = null;
      this.store.sessions.push(s);
      if (b.pages && num(v.to) >= b.pages) Object.assign(b, { status: "leido", finishedBy: "lectura", pageBefore: null });
      this.store.save();
      if (this.nextBook && this.store.book(this.nextBook)) {
        const next = this.store.book(this.nextBook);
        this.nextBook = null;
        this.sheet.close();
        this.actions.start.call(this, { id: next.id });
        return this.toast.show(`Sesión guardada. Listo para leer ${next.title}.`);
      }
      this.go("#/inicio");
      this.summary(s, b);
    },
    note(v, form) {
      const id = form.dataset.id, base = this.store.notes.find((x) => x.id === id) ?? new Note();
      const common = { type: v.type, bookId: v.bookId, page: num(v.page) || null, context: (v.context ?? "").trim(), meaning: (v.meaning ?? "").trim(), relation: (v.relation ?? "").trim() };
      if (v.type === "palabra" && !id) {
        const words = this.newWords(v.marks, v.text);
        if (!words.length) return this.error("Toca una palabra de la frase o escríbela.", "f-context");
        if (words.length > 1) common.meaning = "";
        words.forEach((w, i) => this.store.notes.push(new Note({ ...common, text: w[0].toUpperCase() + w.slice(1), createdAt: Date.now() + i })));
        this.store.save();
        this.toast.show(plural(words.length, "palabra guardada.", "palabras guardadas."));
      } else {
        if (!(v.text ?? "").trim()) return this.error("Escribe algo antes de guardar.", "f-text");
        Object.assign(base, common, { text: v.text.trim() });
        this.store.saveItem("notes", base);
        this.toast.show("Nota guardada.");
      }
      this.sheet.close();
    },
  };

  /** Resumen al terminar, como la pantalla final de un entrenamiento. */
  summary(s, b) {
    const others = this.store.sessions.filter((x) => x.id !== s.id);
    const lines = [];
    if (others.some((x) => x.minutes) && s.minutes > Math.max(...others.map((x) => x.minutes || 0))) lines.push("Es tu sesión más larga.");
    if (others.length && s.pages > Math.max(...others.map((x) => x.pages || 0))) lines.push("Nunca habías leído tantas páginas de una vez.");
    if (b.status === "leido") lines.push("Terminaste el libro. Una historia más.");
    this.sheet.open(`<div class="sheet"><div class="summary"><p>${esc(b.title)}</p><h2>Lectura registrada</h2>
      <dl class="figures"><div><dt>páginas</dt><dd>${s.pages}</dd></div><div><dt>tiempo</dt><dd>${formatMinutes(s.minutes)}</dd></div><div><dt>págs. por hora</dt><dd>${s.pace ?? "–"}</dd></div><div><dt>racha</dt><dd>${plural(this.stats.streak().days, "día", "días")}</dd></div></dl></div>
      ${lines.map((l) => `<h3>${l}</h3>`).join("")}<div class="row two"><button class="btn outline" data-action="close">Listo</button><button class="btn primary" data-action="share-session" data-id="${esc(s.id)}">${icon("compartir", 20)} Compartir</button></div></div>`);
  }

  /** Color oscuro sacado de la portada (o de la tela si no tiene foto), para el fondo "Portada". */
  deepCoverColor(b) {
    let L, C, h;
    if (b.tone?.v === 3) ({ chroma: C, hue: h } = b.tone);
    else if (!b.cover) ({ C, h } = hexToOklch(b.cloth ?? clothFor(b.title)));
    else return null;
    L = C < 0.03 ? 0.27 : 0.33;
    return oklchToHex(L, Math.min(0.09, Math.max(C, 0.012)), h);
  }

  /** Color claro sacado de la portada, para la tarjeta de frase y palabra. */
  lightCoverColor(b) {
    let C, h;
    if (b.tone?.v === 3) ({ chroma: C, hue: h } = b.tone);
    else if (!b.cover) ({ C, h } = hexToOklch(b.cloth ?? clothFor(b.title)));
    else return "#F7CDB0";
    return C < 0.03 ? oklchToHex(0.86, 0.012, h) : oklchToHex(0.84, Math.min(0.06, C * 0.8), h);
  }

  /** Buscador de las palabras guardadas. Se rehace solo cuando cambian las palabras. */
  /** Buscador de palabras guardadas. Se arma de nuevo solo cuando se guardó algo, no en cada texto. */
  words() {
    const key = `${this.store.rev ?? 0}:${this.store.notes.length}`;
    if (this.wordsKey !== key) { this.wordsKey = key; this.wordMatcher = new WordMatcher(this.store.notes); }
    return this.wordMatcher;
  }

  /**
   * Subraya en un texto las palabras que la persona ya guardó, también en plural o en el otro género.
   * tap: true deja tocarlas para ver su significado; false solo las subraya, para recuadros
   * y filas que ya son un botón (no se pone un botón dentro de otro).
   * self: la nota de la que viene el texto; su propia palabra se resalta en vez de subrayarse.
   */
  underline(text, { tap = true, self = null } = {}) {
    return this.words().replace(text, (shown, n) => {
      if (self && lower(n.text) === lower(self.text)) return `<mark>${esc(shown)}</mark>`;
      return tap ? this.wordButton(n, shown) : `<span class="word-mark">${esc(shown)}</span>`;
    });
  }

  /** Frase de una palabra: la palabra resaltada y las demás palabras guardadas subrayadas. */
  context(n, opts = {}) {
    const html = this.underline(n.context, { ...opts, self: n });
    // Palabras cortas o escritas distinto en la frase: se resalta como antes, por posición.
    return html.includes("<mark>") || !n.context ? html : highlightIn(n.context, n.text);
  }

  wordButton(note, shown = note.text) {
    return `<button type="button" class="word" data-action="word-meaning" data-id="${esc(note.id)}">${esc(shown)}</button>`;
  }

  /** Mensajes según lo que la persona leyó y anotó en este libro. */
  recaps(b) {
    const s = this.store, out = [];
    const sessions = s.sessions.filter((x) => x.bookId === b.id).sort((x, y) => y.day.localeCompare(x.day) || y.createdAt - x.createdAt);
    const notes = s.notes.filter((n) => n.bookId === b.id).sort((x, y) => y.createdAt - x.createdAt);
    const words = notes.filter((n) => n.type === "palabra"), people = notes.filter((n) => n.type === "personaje"), ideas = notes.filter((n) => n.type === "idea");
    const short = (t, max) => (t.length > max ? t.slice(0, max - 3).replace(/\s+\S*$/, "") + "…" : t);
    const last = sessions[0];
    if (last?.pages) out.push(`La última vez avanzaste ${plural(last.pages, "página", "páginas")} y te quedaste en la ${s.currentPage(b)}. ${last.note ? `Anotaste: «${this.underline(short(last.note, 110).replace(/[\s.]+$/, ""))}». ` : ""}¿Qué te traerán las de hoy?`);
    if (words[0]) out.push(words.length >= 3
      ? `Ya sumaste ${words.length} palabras nuevas con este libro, la última fue ${this.wordButton(words[0])}. ¿Cuál será la siguiente?`
      : `Hace poco descubriste ${this.wordButton(words[0])}. Fíjate si vuelve a aparecer hoy.`);
    // Dos palabras anteriores con la frase donde aparecieron, para recordarlas.
    for (const w of words.slice(1).filter(usefulContext).slice(0, 2)) {
      out.push(`¿Recuerdas ${this.wordButton(w)}? La encontraste en «${this.context({ ...w, context: short(w.context, 110) })}».`);
    }
    // Hasta tres personajes: primero los que tienen palabras guardadas en su descripción.
    const w = this.words(), first = people.filter((p) => w.has(p.relation));
    for (const p of [...first, ...people.filter((p) => !first.includes(p))].slice(0, 3)) {
      const rel = p.relation ? `, ${this.underline(p.relation.charAt(0).toLowerCase() + p.relation.slice(1))},` : "";
      out.push(`${esc(p.text)}${rel} sigue en la historia. ¿Qué papel tendrá en las páginas de hoy?`);
    }
    if (ideas[0]) out.push(`Te quedaste con esta idea: «${this.underline(short(ideas[0].text, 140))}». ¿Qué te dejará la lectura de hoy?`);
    const pace = Stats.pace(sessions), left = b.pages ? b.pages - s.currentPage(b) : 0;
    if (left > 0 && pace) out.push(`Te faltan ${plural(left, "página", "páginas")}. A tu ritmo son unas ${formatMinutes((left / pace) * 60)} de lectura.`);
    return out;
  }

  /**
   * La nube: primero los mensajes con palabras que la persona guardó, luego el resto,
   * alternando datos curiosos y mensajes sobre su lectura.
   * Cada libro lleva su propia cuenta: la primera vez que se abre sale la primera burbuja.
   */
  teaser(b) {
    if (!b) return "";
    const facts = (knownFacts(b).length ? knownFacts(b) : b.facts ?? []).map((f) => ({ kind: "fact", html: this.underline(f) }));
    const recaps = this.recaps(b).map((html) => ({ kind: "recap", html }));
    const mixed = [];
    for (let i = 0; i < Math.max(facts.length, recaps.length); i++) {
      if (recaps[i]) mixed.push(recaps[i]);
      if (facts[i]) mixed.push(facts[i]);
    }
    // Primero las burbujas con palabras guardadas (llevan el botón de wordButton()).
    const mine = mixed.filter((it) => it.html.includes('data-action="word-meaning"'));
    const items = [...mine, ...mixed.filter((it) => !mine.includes(it))];
    if (!items.length) return "";
    const it = items[(this.ui.bubble[b.id] ?? 0) % items.length];
    return `<aside class="teaser ${it.kind}" data-words aria-live="polite">
      <div class="teaser-head">${icon(it.kind === "fact" ? "idea" : "marca", 20)}<b>${it.kind === "fact" ? "¿Sabías que…?" : "Tu lectura"}</b>${items.length > 1 ? `<button type="button" class="link" data-action="teaser-next" data-id="${esc(b.id)}">Otro</button>` : ""}</div>
      <p>${it.html}</p><p class="meaning-box" hidden></p></aside>`;
  }

  /** Para libros sin datos escritos a mano, busca su artículo en Wikipedia una sola vez. */
  async loadFacts(b) {
    // Se busca una sola vez por libro: datos curiosos si no los tiene escritos, y sinopsis si le falta.
    if (!b || b.factsTried || (knownFacts(b).length && b.synopsis)) return;
    b.factsTried = true;
    try {
      const article = await this.search.wikiArticle(b.title, b.author);
      if (article) {
        if (!knownFacts(b).length) b.facts = factsFromArticle(article.extract);
        if (!b.synopsis) { b.synopsis = article.extract; b.synopsisSource = "Wikipedia"; }
      }
    } catch { b.factsTried = false; }
    this.store.saveBook(b);
  }

  /**
   * Animación de libro que se abre, con sonido de página, antes de ir a su ficha.
   * El libro se arma en su tamaño final (así no se ve borroso) y parte desde el tamaño de la portada tocada.
   * Las fases se cruzan: mientras vuela al centro ya empieza a abrirse, y al final se acerca a la página
   * mientras aparece la ficha del libro.
   */
  openBook(coverEl, href) {
    if (this.opening) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still || !coverEl.animate) { this.sound.flip(); return this.go(href); }
    this.opening = true;
    const device = document.getElementById("device");
    const framed = device && getComputedStyle(device).display !== "contents";
    const host = framed ? device : document.body;
    const box = framed ? device.getBoundingClientRect() : { left: 0, top: 0, width: innerWidth, height: innerHeight };
    const r = coverEl.getBoundingClientRect();
    const fw = Math.min(box.width * 0.4, (box.height * 0.46) / 1.5), fh = fw * 1.5;
    // El lomo queda en el centro de la pantalla, así el libro abierto queda centrado.
    const fl = box.width / 2, ft = box.height * 0.45 - fh / 2;
    const scrim = Object.assign(document.createElement("div"), { className: "book-scrim" });
    const fly = Object.assign(document.createElement("div"), { className: "book-fly" });
    fly.setAttribute("aria-hidden", "true");
    Object.assign(fly.style, { left: `${fl}px`, top: `${ft}px`, width: `${fw}px`, height: `${fh}px` });
    fly.innerHTML = `<div class="bf-pages"><span class="bf-shade"></span></div><div class="bf-cover"><div class="bf-front">${coverEl.outerHTML}</div><div class="bf-back"></div></div>`;
    host.append(scrim, fly);
    const from = `translate(${r.left - box.left - fl}px, ${r.top - box.top - ft}px) scale(${r.width / fw})`;
    const T = { move: 640, delay: 240, open: 760 };
    const ease = "cubic-bezier(.22, .61, .36, 1)";
    fly.animate([{ transform: from }, { transform: "none" }], { duration: T.move, easing: ease, fill: "both" });
    scrim.animate([{ opacity: 0 }, { opacity: 1 }], { duration: T.move, easing: "ease-out", fill: "both" });
    const turn = { duration: T.open, delay: T.delay, easing: "cubic-bezier(.45, .05, .25, 1)", fill: "both" };
    const open = fly.querySelector(".bf-cover").animate([{ transform: "rotateY(0deg)" }, { transform: "rotateY(-174deg)" }], turn);
    // La luz va en la tapa y no en el giro: un filtro sobre el giro aplana el 3D y la tapa se ve al revés.
    fly.querySelector(".bf-front").animate([{ filter: "brightness(1)" }, { filter: "brightness(.7)" }], { ...turn, duration: T.open / 2 });
    fly.querySelector(".bf-back").animate([{ filter: "brightness(.75)", offset: 0.5 }, { filter: "brightness(1)" }], turn);
    fly.querySelector(".bf-shade").animate([{ opacity: 0.6 }, { opacity: 0 }], { duration: T.open, delay: T.delay, easing: "ease-out", fill: "both" });
    setTimeout(() => this.sound.flip(), T.delay + 80);
    open.finished.then(() => {
      this.go(href);
      this.main.classList.add("arrive");
      const zoom = `translate(0, ${fh / 2}px) scale(1.22) translate(0, ${-fh / 2}px)`;
      scrim.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 420, easing: "ease-in", fill: "forwards" });
      return fly.animate([{ transform: "none", opacity: 1 }, { transform: zoom, opacity: 0 }], { duration: 420, easing: "cubic-bezier(.4, 0, .6, 1)", fill: "forwards" }).finished;
    }).finally(() => {
      fly.remove(); scrim.remove(); this.opening = false;
      setTimeout(() => this.main.classList.remove("arrive"), 450);
    });
  }




  checkGoal() {
    const a = this.store.active, goal = (this.store.settings.dailyMinutes || 30) * 60000;
    if (a?.running && !a.goalReached && a.elapsed >= goal) this.goalReached(goal);
  }

  /** Al llegar a la meta el reloj se detiene, suena un aviso y se pregunta si sigue. */
  goalReached(goal) {
    const a = this.store.active;
    a.stopAt(goal);
    this.store.save();
    this.sound.chime();
    navigator.vibrate?.([120, 80, 120]);
    if (document.body.dataset.view !== "leer") this.go("#/leer");
    this.sheet.open(`<div class="sheet goal">${this.sheetHead("Cumpliste tu meta")}
      <p>Leíste ${formatMinutes(goal / 60000)} de ${esc(this.store.book(a.bookId)?.title ?? "tu libro")}. ¿Sigues un rato más o lo dejas aquí?</p>
      <div class="row two"><button class="btn outline" data-action="keep-reading">Seguir leyendo</button><button class="btn primary" data-action="finish-form">Terminar sesión</button></div></div>`);
  }

  /** Hora de la barra superior del teléfono, solo visible en computadora. */
  statusClock() {
    const el = document.getElementById("sb-time");
    if (!el) return;
    const tick = () => { const d = new Date(); el.textContent = `${d.getHours()}:${String(d.getMinutes()).padStart(2, "0")}`; };
    tick();
    setInterval(tick, 20000);
    const scroller = document.getElementById("scroll"), device = document.getElementById("device");
    scroller?.addEventListener("scroll", () => device.classList.toggle("scrolled", scroller.scrollTop > 24), { passive: true });
  }

  async fillMissingTones() {
    let changed = false;
    for (const b of this.store.books.filter((x) => x.cover && x.tone?.v !== 3)) {
      b.tone = await this.toneReader.fromImage(b.cover);
      changed = changed || !!b.tone;
    }
    if (changed) this.store.save();
  }

  async importFile(file) {
    try {
      const data = JSON.parse(await file.text());
      if (!Array.isArray(data.books)) throw new Error();
      this.store.fromJSON(data);
      this.store.save();
      this.themes.set(this.store.settings);
      this.fillMissingTones();
      this.toast.show("Copia restaurada.");
    } catch {
      this.toast.show("Ese archivo no es una copia de Sylaba.");
    }
  }
}

new App();
