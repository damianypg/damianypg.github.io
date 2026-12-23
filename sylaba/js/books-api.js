// Búsqueda de libros.
// 1. Google Books: trae sinopsis y portada. Sin clave comparte un cupo diario
//    con todo el mundo y a veces responde "cupo agotado" (error 429).
//    Si creas una clave gratis en Google Cloud, ponla en GOOGLE_BOOKS_KEY.
// 2. Open Library: respaldo gratis y sin clave. No trae sinopsis.
// 3. Wikipedia en español: de ahí sale la sinopsis cuando falta.
// Si todo falla, la persona llena los datos a mano.

const GOOGLE_BOOKS_KEY = "";
const GOOGLE_URL = "https://www.googleapis.com/books/v1/volumes";
const OPEN_LIBRARY_URL = "https://openlibrary.org";
const WIKI_URL = "https://es.wikipedia.org";

/** Devuelve el ISBN limpio si el texto es uno (10 o 13 cifras, con o sin guiones). */
export const asIsbn = (text) => {
  const t = String(text).replace(/[\s-]/g, "").toUpperCase();
  return /^(\d{9}[\dX]|\d{13})$/.test(t) ? t : null;
};

const getJSON = async (url) => {
  const res = await fetch(url);
  if (!res.ok) throw new Error(String(res.status));
  return res.json();
};

// Palabras frecuentes del español, para no ofrecer sinopsis en inglés.
const looksSpanish = (text) => (text.toLowerCase().match(/\b(el|la|los|las|de|que|en|una?|del|por|con|su|se)\b/g) ?? []).length >= 6;

export class BookSearch {
  async search(query) {
    const q = query.trim();
    if (!q) return [];
    const isbn = asIsbn(q);
    try {
      const results = await this.fromGoogle(isbn ? `isbn:${isbn}` : q);
      if (results.length) return results;
    } catch {
      // Google no respondió o se agotó el cupo: se prueba con Open Library.
    }
    return this.fromOpenLibrary(q, isbn);
  }

  async fromGoogle(q) {
    const key = GOOGLE_BOOKS_KEY ? `&key=${GOOGLE_BOOKS_KEY}` : "";
    const data = await getJSON(`${GOOGLE_URL}?q=${encodeURIComponent(q)}&maxResults=6&printType=books${key}`);
    return (data.items ?? []).map((item) => this.googleBook(item.volumeInfo ?? {}));
  }

  async fromOpenLibrary(q, isbn) {
    const fields = "key,title,author_name,number_of_pages_median,cover_i,first_publish_year,isbn";
    const where = isbn ? `isbn=${isbn}` : `q=${encodeURIComponent(q)}`;
    const data = await getJSON(`${OPEN_LIBRARY_URL}/search.json?${where}&limit=6&fields=${fields}`);
    return (data.docs ?? []).map((d) => ({
      title: d.title ?? "",
      author: (d.author_name ?? []).slice(0, 2).join(", "),
      pages: d.number_of_pages_median || null,
      synopsis: "",
      cover: d.cover_i ? `https://covers.openlibrary.org/b/id/${d.cover_i}-M.jpg` : isbn ? `https://covers.openlibrary.org/b/isbn/${isbn}-M.jpg?default=false` : null,
      year: d.first_publish_year ? String(d.first_publish_year) : "",
      workKey: d.key ?? null,
    }));
  }

  googleBook(info) {
    const img = info.imageLinks?.thumbnail ?? info.imageLinks?.smallThumbnail ?? null;
    return {
      title: info.title ?? "",
      author: (info.authors ?? []).join(", "),
      pages: info.pageCount || null,
      synopsis: (info.description ?? "").replace(/<[^>]+>/g, "").trim(),
      cover: img ? img.replace(/^http:/, "https:").replace("&edge=curl", "") : null,
      year: (info.publishedDate ?? "").slice(0, 4),
    };
  }

  /** Busca el artículo de Wikipedia del libro. Devuelve { title, extract } o null. */
  async wikiArticle(title, author) {
    const q = `${title} ${author ?? ""}`.trim();
    const found = await getJSON(`${WIKI_URL}/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(q)}&srlimit=4&format=json&origin=*`);
    const main = title.toLowerCase().split(/\s+/).filter((w) => w.length > 3);
    for (const hit of found.query?.search ?? []) {
      if (!main.some((w) => hit.title.toLowerCase().includes(w))) continue;
      const page = await getJSON(`${WIKI_URL}/api/rest_v1/page/summary/${encodeURIComponent(hit.title.replace(/ /g, "_"))}`);
      // Solo artículos sobre obras, no sobre personas o lugares con el mismo nombre.
      if (page.type === "standard" && /\b(libro|novela|obra|ensayo|cuento|relato|poema|escrit[oa]|public[óo])\b/i.test(page.extract ?? "")) {
        return { title: page.title, extract: page.extract };
      }
    }
    return null;
  }

  /** Sinopsis para un resultado que no la trae. Devuelve { text, source } o null. */
  async synopsis(result) {
    try {
      const wiki = await this.wikiArticle(result.title, result.author);
      if (wiki) return { text: wiki.extract, source: "Wikipedia" };
    } catch {}
    try {
      if (result.workKey) {
        const work = await getJSON(`${OPEN_LIBRARY_URL}${result.workKey}.json`);
        const text = typeof work.description === "string" ? work.description : work.description?.value;
        if (text && looksSpanish(text)) return { text: text.trim(), source: "Open Library" };
      }
    } catch {}
    return null;
  }
}
