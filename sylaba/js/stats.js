import { toDay, fromDay } from "./models.js";

export const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
export const monday = (d) => addDays(d, -((d.getDay() + 6) % 7));

/** Días leídos que forman una "palabra": una semana con un día de descanso permitido. */
export const WORD_DAYS = 6;

/** Cálculos de progreso, como un Strava para lectura. */
export class Stats {
  constructor(store) {
    this.store = store;
  }

  get sessions() {
    return this.store.sessions;
  }

  between(from, to) {
    const a = toDay(from), b = toDay(to);
    return this.sessions.filter((s) => s.day >= a && s.day <= b);
  }

  static sum(list, key) {
    return list.reduce((n, x) => n + (Number(x[key]) || 0), 0);
  }

  /** Páginas por hora, usando solo sesiones con tiempo. */
  static pace(list) {
    const timed = list.filter((s) => s.minutes > 0 && s.pages > 0);
    const min = Stats.sum(timed, "minutes");
    return min ? Math.round((Stats.sum(timed, "pages") / min) * 60) : null;
  }

  pagesByDay() {
    const map = new Map();
    for (const s of this.sessions) map.set(s.day, (map.get(s.day) ?? 0) + (s.pages || 0));
    return map;
  }

  readDays() {
    return new Set(this.sessions.map((s) => s.day));
  }

  /**
   * Racha de días leyendo. Un día sin leer por semana (de lunes a domingo)
   * cuenta como descanso y no rompe la racha. Hoy sin leer tampoco la rompe.
   */
  streak(today = new Date()) {
    const read = this.readDays();
    let day = read.has(toDay(today)) ? today : addDays(today, -1);
    let count = 0;
    const restWeeks = new Set();
    for (let i = 0; i < 3660; i++) {
      const key = toDay(day);
      if (read.has(key)) count++;
      else {
        const week = toDay(monday(day));
        const prevRead = read.has(toDay(addDays(day, -1)));
        if (count > 0 && !restWeeks.has(week) && prevRead) restWeeks.add(week);
        else break;
      }
      day = addDays(day, -1);
    }
    return { days: count, restThisWeek: restWeeks.has(toDay(monday(today))) };
  }

  /**
   * La racha más larga, con la misma regla que la actual: un día de descanso por semana no la rompe.
   * Basta con medir hacia atrás desde cada día leído que cierra un tramo (el siguiente no se leyó).
   */
  bestStreak(today = new Date()) {
    const read = this.readDays();
    let best = this.streak(today).days;
    for (const d of read) {
      const day = fromDay(d);
      if (!read.has(toDay(addDays(day, 1)))) best = Math.max(best, this.streak(day).days);
    }
    return best;
  }

  /** Sílabas de esta semana: los días con lectura. */
  weekSyllables(today = new Date()) {
    const start = monday(today);
    const read = this.readDays();
    return Array.from({ length: 7 }, (_, i) => {
      const d = addDays(start, i);
      return { date: d, read: read.has(toDay(d)), today: toDay(d) === toDay(today), future: d > today };
    });
  }

  /** Palabras formadas: semanas con al menos WORD_DAYS días de lectura. */
  wordsFormed() {
    const weeks = new Map();
    for (const d of this.readDays()) {
      const w = toDay(monday(fromDay(d)));
      weeks.set(w, (weeks.get(w) ?? 0) + 1);
    }
    return [...weeks.values()].filter((n) => n >= WORD_DAYS).length;
  }

  series(period, today = new Date()) {
    const byDay = this.pagesByDay();
    const v = (d) => byDay.get(toDay(d)) ?? 0;
    if (period === "semana") {
      const start = monday(today);
      return Array.from({ length: 7 }, (_, i) => {
        const d = addDays(start, i);
        return { label: "LMXJVSD"[i], name: d.toLocaleDateString("es", { weekday: "long" }), value: v(d), current: toDay(d) === toDay(today) };
      });
    }
    if (period === "mes") {
      const n = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
      return Array.from({ length: n }, (_, i) => {
        const d = new Date(today.getFullYear(), today.getMonth(), i + 1);
        return { label: i === 0 || (i + 1) % 7 === 0 ? String(i + 1) : "", name: `día ${i + 1}`, value: v(d), current: toDay(d) === toDay(today) };
      });
    }
    return Array.from({ length: 12 }, (_, m) => {
      const prefix = `${today.getFullYear()}-${String(m + 1).padStart(2, "0")}`;
      const value = [...byDay].filter(([d]) => d.startsWith(prefix)).reduce((n, [, p]) => n + p, 0);
      return { label: "EFMAMJJASOND"[m], name: new Date(today.getFullYear(), m, 1).toLocaleDateString("es", { month: "long" }), value, current: m === today.getMonth() };
    });
  }

  range(period, today = new Date()) {
    if (period === "semana") return [monday(today), addDays(monday(today), 6)];
    if (period === "mes") return [new Date(today.getFullYear(), today.getMonth(), 1), new Date(today.getFullYear(), today.getMonth() + 1, 0)];
    return [new Date(today.getFullYear(), 0, 1), new Date(today.getFullYear(), 11, 31)];
  }

  records() {
    const byDay = [...this.pagesByDay()].sort((a, b) => b[1] - a[1])[0];
    const longest = [...this.sessions].filter((s) => s.minutes).sort((a, b) => b.minutes - a.minutes)[0];
    const fastest = [...this.sessions].filter((s) => s.minutes >= 10 && s.pages).sort((a, b) => b.pages / b.minutes - a.pages / a.minutes)[0];
    return { bestDay: byDay?.[1] ? byDay : null, longest, fastest };
  }

  /** Mejor día de la semana actual, para el mensaje de récord. */
  weekBest(today = new Date()) {
    const s = this.series("semana", today);
    const max = Math.max(0, ...s.map((x) => x.value));
    return max ? { max, isRecord: max === (this.records().bestDay?.[1] ?? 0), day: s.find((x) => x.value === max) } : null;
  }
}
