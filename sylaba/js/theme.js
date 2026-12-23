import { PALETTES, DEFAULT_PALETTE, TYPOGRAPHY } from "./themes.js";

const kebab = (name) => name.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase());

/** Una paleta concreta: su nombre y sus colores de modo claro y oscuro. */
export class Theme {
  constructor(key, { name, light, dark }) {
    this.key = key;
    this.name = name;
    this.modes = { light, dark };
  }

  colors(mode) {
    return this.modes[mode] ?? this.modes.light;
  }

  /** Convierte los colores en variables CSS, por ejemplo { heroInk } en --hero-ink. */
  cssVariables(mode) {
    return Object.entries(this.colors(mode)).map(([name, value]) => [`--${kebab(name)}`, value]);
  }
}

/**
 * Aplica el tema en la página.
 * mode puede ser "auto" (sigue al teléfono), "light" o "dark".
 */
export class ThemeManager {
  constructor() {
    this.themes = Object.fromEntries(Object.entries(PALETTES).map(([k, v]) => [k, new Theme(k, v)]));
    this.paletteKey = DEFAULT_PALETTE;
    this.mode = "light";
    this.media = window.matchMedia("(prefers-color-scheme: dark)");
    this.media.addEventListener("change", () => { this.apply(); this.onChange?.(); });
  }

  get list() {
    return Object.values(this.themes);
  }

  get current() {
    return this.themes[this.paletteKey] ?? this.themes[DEFAULT_PALETTE];
  }

  /** El modo que se ve en pantalla en este momento. */
  get resolvedMode() {
    if (this.mode === "auto") return this.media.matches ? "dark" : "light";
    return this.mode;
  }

  set({ palette, mode } = {}) {
    if (palette && this.themes[palette]) this.paletteKey = palette;
    if (mode) this.mode = mode;
    this.apply();
  }

  apply() {
    const root = document.documentElement;
    const mode = this.resolvedMode;
    for (const [name, value] of this.current.cssVariables(mode)) root.style.setProperty(name, value);
    root.style.setProperty("--font-display", TYPOGRAPHY.display);
    root.style.setProperty("--font-body", TYPOGRAPHY.body);
    root.style.colorScheme = mode;
    root.dataset.mode = mode;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = this.current.colors(mode).bg;
  }
}
