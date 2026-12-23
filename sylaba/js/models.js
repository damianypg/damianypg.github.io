// Modelos de datos. Cada objeto sabe convertirse en datos simples para guardarse.

export const newId = (prefix) => prefix + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

/** Fecha local en formato AAAA-MM-DD (no en UTC). */
export const toDay = (date = new Date()) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

export const fromDay = (day) => {
  const [y, m, d] = day.split("-").map(Number);
  return new Date(y, m - 1, d);
};

/** La misma fecha n días después (o antes, con n negativo), en hora local. */
export const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);

export const STATUS = { leyendo: "Leyendo", pendiente: "Pendiente", leido: "Leído" };

export class Book {
  constructor(data = {}) {
    this.id = data.id ?? newId("b");
    this.title = data.title ?? "";
    this.author = data.author ?? "";
    this.pages = data.pages ?? null; // total de páginas del libro
    this.synopsis = data.synopsis ?? "";
    this.cover = data.cover ?? null; // foto reducida o enlace a una portada
    this.tone = data.tone ?? null; // colores de cabecera sacados de la portada
    this.cloth = data.cloth ?? null; // color de tapa dibujada, si se quiere fijar
    this.facts = data.facts ?? null; // datos curiosos sacados de Wikipedia
    this.factsTried = data.factsTried ?? false;
    this.synopsisSource = data.synopsisSource ?? null; // "Wikipedia" si la sinopsis llegó sola
    this.status = data.status ?? "leyendo";
    this.startPage = data.startPage ?? 0; // página en la que iba antes de usar la app
    // Cómo se terminó: "mano" (marcado como leído, con la página en la que iba) o "lectura" (llegó al final).
    this.finishedBy = data.finishedBy ?? null;
    this.pageBefore = data.pageBefore ?? null;
    // Relecturas: desde cuándo (at) y desde qué página (start). Las sesiones anteriores son la lectura pasada.
    this.rereads = data.rereads ?? [];
    this.createdAt = data.createdAt ?? Date.now();
  }
}

export class Session {
  constructor(data = {}) {
    this.id = data.id ?? newId("s");
    this.bookId = data.bookId;
    this.day = data.day ?? toDay();
    this.moment = data.moment ?? ""; // mañana, tarde, noche, madrugada
    this.pages = data.pages ?? 0;
    this.minutes = data.minutes ?? null;
    this.note = data.note ?? "";
    this.createdAt = data.createdAt ?? Date.now();
  }

  /** Páginas por hora, solo si hay tiempo y páginas. */
  get pace() {
    return this.minutes > 0 && this.pages > 0 ? Math.round((this.pages / this.minutes) * 60) : null;
  }
}

export const NOTE_TYPES = {
  palabra: "Palabras",
  idea: "Ideas",
  personaje: "Personajes",
  investigar: "Investigar",
};

export class Note {
  constructor(data = {}) {
    this.id = data.id ?? newId("n");
    this.bookId = data.bookId;
    this.type = data.type ?? "palabra";
    this.text = data.text ?? ""; // la palabra, la idea, el nombre o el tema
    this.context = data.context ?? ""; // la frase donde apareció, o quién es el personaje
    this.meaning = data.meaning ?? ""; // significado o lo que encontró al investigar
    this.relation = data.relation ?? ""; // solo personajes
    this.page = data.page ?? null;
    this.createdAt = data.createdAt ?? Date.now();
  }
}

/** La sesión que está corriendo con el cronómetro. */
export class ActiveSession {
  constructor(data = {}) {
    this.bookId = data.bookId;
    this.startedAt = data.startedAt ?? Date.now();
    this.runningSince = data.runningSince ?? null;
    this.accumulated = data.accumulated ?? 0;
    this.running = data.running ?? false;
    // begun: ya le dio play al menos una vez. goalReached: ya cumplió la meta de minutos.
    this.begun = data.begun ?? (this.running || this.accumulated > 0);
    this.goalReached = data.goalReached ?? false;
  }

  get elapsed() {
    return this.accumulated + (this.running ? Math.max(0, Date.now() - this.runningSince) : 0);
  }

  pause() {
    if (!this.running) return;
    this.accumulated = this.elapsed;
    this.running = false;
  }

  resume() {
    if (this.running) return;
    if (!this.begun) { this.begun = true; this.startedAt = Date.now(); }
    this.runningSince = Date.now();
    this.running = true;
  }

  /** Detiene el reloj justo en la meta, aunque la pantalla haya estado apagada. */
  stopAt(ms) {
    this.pause();
    this.accumulated = Math.min(this.accumulated, ms);
    this.goalReached = true;
  }
}
