// Datos curiosos y mensajes que despiertan las ganas de leer.
// Los libros conocidos tienen datos escritos a mano. Para los demás,
// la app toma frases del artículo del libro en Wikipedia.

const plain = (t) =>
  String(t ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/^(el|la|los|las)\s+/, "").trim();

const KNOWN = [
  {
    keys: ["meditaciones"],
    facts: [
      "Marco Aurelio escribió estas notas en griego, no en latín, aunque era el emperador de Roma.",
      "Nunca pensó publicarlas. Eran apuntes para sí mismo, y el título griego con que se conservaron significa algo como «A sí mismo».",
      "Parte del libro lo escribió durante campañas militares junto al Danubio, entre una batalla y otra.",
      "Admiraba a Epicteto, un filósofo estoico que había sido esclavo antes de enseñar.",
    ],
  },
  {
    keys: ["metamorfosis"],
    facts: [
      "Kafka le pidió a su editor que el insecto no apareciera en la portada, ni siquiera de lejos.",
      "En alemán Kafka usa «Ungeziefer», algo como bicho o alimaña. En ningún momento dice que sea una cucaracha.",
      "La escribió en pocas semanas a finales de 1912, y se publicó en 1915.",
      "Kafka trabajaba en una compañía de seguros y escribía de noche.",
    ],
  },
  {
    keys: ["quijote"],
    facts: [
      "La primera parte salió en 1605 y la segunda en 1615. En medio, otro autor publicó una continuación falsa firmada como Avellaneda.",
      "Cervantes perdió la movilidad de la mano izquierda en la batalla de Lepanto. Por eso lo llamaban «el manco de Lepanto».",
      "Cervantes pasó cinco años cautivo en Argel e intentó fugarse cuatro veces.",
    ],
  },
  {
    keys: ["orgullo y prejuicio"],
    facts: [
      "Jane Austen la llamó primero «Primeras impresiones».",
      "Se publicó en 1813 sin su nombre. La portada decía «por la autora de Sentido y sensibilidad».",
      "En 1797 un editor rechazó el manuscrito sin siquiera leerlo.",
    ],
  },
  {
    keys: ["cumanda"],
    facts: [
      "Juan León Mera, su autor, también escribió la letra del Himno Nacional del Ecuador.",
      "Se publicó en 1879 con el subtítulo «Un drama entre salvajes».",
      "La historia ocurre en la Amazonía ecuatoriana, a orillas de los ríos Palora y Pastaza.",
    ],
  },
];

/** Datos escritos a mano para el libro, o una lista vacía. */
export function knownFacts(book) {
  const t = plain(book.title);
  return KNOWN.find((k) => k.keys.some((key) => t.includes(key)))?.facts ?? [];
}

/** Frases del artículo de Wikipedia que sirven como dato curioso (se salta la definición). */
export function factsFromArticle(extract) {
  const sentences = (extract ?? "").match(/[^.!?]+[.!?]+/g) ?? [];
  return sentences.slice(1).map((s) => s.trim()).filter((s) => s.length > 40 && s.length < 240).slice(0, 3);
}
