import { Book, Session, Note, ActiveSession } from "./models.js";
import { DEFAULT_PALETTE } from "./themes.js";

const KEY = "sylaba:v2";

const DEFAULT_SETTINGS = { palette: "D", mode: "light", weeklyGoal: null, dailyMinutes: 30 };

/**
 * Guarda todo en el navegador (localStorage).
 * Cada persona tiene sus propios datos en su teléfono.
 */
export class Store {
  constructor() {
    this.listeners = new Set();
    this.load();
  }

  load() {
    let raw = null;
    try {
      raw = JSON.parse(localStorage.getItem(KEY));
    } catch {
      raw = null;
    }
    this.fromJSON(raw ?? {});
    if (this.migrated) this.save();
  }

  fromJSON(raw) {
    this.books = (raw.books ?? []).map((b) => new Book(b));
    this.sessions = (raw.sessions ?? []).map((s) => new Session(s));
    this.notes = (raw.notes ?? []).map((n) => new Note(n));
    this.active = raw.active ? new ActiveSession(raw.active) : null;
    this.settings = { ...DEFAULT_SETTINGS, ...(raw.settings ?? {}) };
    // Sylaba usa una sola paleta (D). Quien había probado otra (A, B o C) pasa a la D.
    this.migrated = this.settings.palette !== DEFAULT_PALETTE;
    this.settings.palette = DEFAULT_PALETTE;
  }

  toJSON() {
    return {
      version: 1,
      books: this.books,
      sessions: this.sessions,
      notes: this.notes,
      active: this.active,
      settings: this.settings,
    };
  }

  save() {
    this.rev = (this.rev ?? 0) + 1; // cambia con cada guardado: sirve para saber si hay que recalcular
    try {
      localStorage.setItem(KEY, JSON.stringify(this));
      this.saveFailed = false;
    } catch {
      this.saveFailed = true; // por ejemplo, sin espacio por fotos muy pesadas
    }
    this.listeners.forEach((fn) => fn());
  }

  onChange(fn) {
    this.listeners.add(fn);
  }

  // ---- libros
  book(id) {
    return this.books.find((b) => b.id === id) ?? null;
  }

  saveBook(book) {
    const i = this.books.findIndex((b) => b.id === book.id);
    if (i >= 0) this.books[i] = book;
    else this.books.push(book);
    this.save();
  }

  removeBook(id) {
    const removed = {
      book: this.book(id),
      sessions: this.sessions.filter((s) => s.bookId === id),
      notes: this.notes.filter((n) => n.bookId === id),
    };
    this.books = this.books.filter((b) => b.id !== id);
    this.sessions = this.sessions.filter((s) => s.bookId !== id);
    this.notes = this.notes.filter((n) => n.bookId !== id);
    if (this.active?.bookId === id) this.active = null;
    this.save();
    return removed;
  }

  restore({ book, sessions = [], notes = [] }) {
    if (book) this.books.push(book);
    this.sessions.push(...sessions);
    this.notes.push(...notes);
    this.save();
  }

  /**
   * Tramo de lectura (la primera o una relectura) que estaba en curso en el momento t:
   * desde cuándo (at), hasta cuándo (end) y desde qué página (start). Sin t, el tramo actual.
   */
  part(book, t = Infinity) {
    const parts = [{ at: -Infinity, start: book.startPage || 0 }, ...(book.rereads ?? [])];
    const i = parts.findLastIndex((p) => p.at <= t);
    return { at: parts[i].at, start: parts[i].start, end: parts[i + 1]?.at ?? Infinity };
  }

  /** Sesiones de un libro dentro de un tramo, de la más vieja a la más nueva. */
  partSessions(book, part = this.part(book)) {
    return this.sessions.filter((s) => s.bookId === book.id && s.createdAt >= part.at && s.createdAt < part.end)
      .sort((x, y) => x.day.localeCompare(y.day) || x.createdAt - y.createdAt);
  }

  /** Páginas leídas en sesiones de un libro creadas desde un momento. */
  readSince(book, at = -Infinity) {
    return this.sessions.filter((s) => s.bookId === book.id && s.createdAt >= at).reduce((n, s) => n + (s.pages || 0), 0);
  }

  /** Página en la que va: el inicio del tramo actual más lo leído en sus sesiones. */
  currentPage(book) {
    const p = this.part(book);
    return Math.max(0, p.start + this.readSince(book, p.at));
  }

  /** Deja el libro en una página cambiando solo el punto de partida del tramo actual. */
  setCurrentPage(book, page) {
    const p = this.part(book), start = page - this.readSince(book, p.at);
    if (book.rereads?.length) book.rereads.at(-1).start = start;
    else book.startPage = start;
  }

  /** Empieza una relectura: las sesiones anteriores quedan como la lectura pasada, sin borrarse. */
  startReread(book, page = 0) {
    book.rereads = [...(book.rereads ?? []), { at: Date.now(), start: page }];
  }

  /** El libro que se muestra en Inicio. */
  currentBook() {
    const recent = [...this.sessions].sort((a, b) => b.createdAt - a.createdAt).map((s) => this.book(s.bookId));
    return (
      recent.find((b) => b?.status === "leyendo") ??
      this.books.find((b) => b.status === "leyendo") ??
      this.books.find((b) => b.status === "pendiente") ??
      null
    );
  }

  // ---- sesiones y notas
  saveItem(list, item) {
    const arr = this[list];
    const i = arr.findIndex((x) => x.id === item.id);
    if (i >= 0) arr[i] = item;
    else arr.push(item);
    this.save();
  }

  removeItem(list, id) {
    const item = this[list].find((x) => x.id === id);
    this[list] = this[list].filter((x) => x.id !== id);
    this.save();
    return item;
  }

  setSettings(patch) {
    this.settings = { ...this.settings, ...patch };
    this.save();
  }

  clear() {
    const { palette, mode } = this.settings;
    this.fromJSON({ settings: { palette, mode } });
    this.save();
  }
}
