import { Book, Session, Note, ActiveSession } from "./models.js";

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
  }

  fromJSON(raw) {
    this.books = (raw.books ?? []).map((b) => new Book(b));
    this.sessions = (raw.sessions ?? []).map((s) => new Session(s));
    this.notes = (raw.notes ?? []).map((n) => new Note(n));
    this.active = raw.active ? new ActiveSession(raw.active) : null;
    this.settings = { ...DEFAULT_SETTINGS, ...(raw.settings ?? {}) };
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

  /** Página en la que va: la de inicio más lo leído en sesiones. */
  currentPage(book) {
    const read = this.sessions.filter((s) => s.bookId === book.id).reduce((n, s) => n + (s.pages || 0), 0);
    return Math.max(0, (book.startPage || 0) + read);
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
