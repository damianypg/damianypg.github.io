// Paletas de Sylaba.
// Es el único archivo que hay que tocar para cambiar colores.
// Cada paleta tiene modo claro y oscuro con los mismos nombres de color.
// Cada nombre se convierte en una variable CSS: "heroInk" pasa a ser --hero-ink.

export const PALETTES = {
  A: {
    name: "Bosque y rosa",
    light: {
      acc: "#A83F5A", bar: "#52915B", bg: "#F6F8F3", btn: "#E88FA2", btnInk: "#0F1F17",
      c1: "#8FB793", c2: "#547A58", c3: "#1D4123", card: "#FFFFFF", cover: "#6E2F40",
      field: "#7E8B80", // borde de campos: 3,3:1 sobre el fondo
      fab: "#1E3A2E", fabInk: "#FAF5EC", foil: "#EBD3A0", hero: "#1E3A2E", heroInk: "#F6F8F3",
      heroMut: "#C9D6C5", hi: "#E88FA2", hiInk: "#0F1F17", ink: "#0F1F17", line: "#DCE4D9",
      logo: "#E88FA2", mark: "#F6D3D8", markInk: "#0F1F17", medal: "#D9C7A3", medalInk: "#1E3A2E",
      mut: "#56655A", nav: "#FFFFFF", navOn: "#1E3A2E", rec: "#E46586", ring: "#E88FA2",
      soft: "#E4EBE2", tab: "#1E3A2E", tabInk: "#FAF5EC",
    },
    dark: {
      acc: "#F0A0B0", bar: "#5C9B5E", bg: "#0F1F17", btn: "#E88FA2", btnInk: "#0F1F17",
      c1: "#2C5835", c2: "#6B9973", c3: "#AFE0B6", card: "#162A20", cover: "#6E2F40",
      field: "#667C6D", // borde de campos: 3,8:1 sobre el fondo
      fab: "#8CA98C", fabInk: "#0F1F17", foil: "#EBD3A0", hero: "#1E3A2E", heroInk: "#F3EDDF",
      heroMut: "#C0CFBF", hi: "#E88FA2", hiInk: "#0F1F17", ink: "#F3EDDF", line: "#2D4738",
      logo: "#F0A0B0", mark: "#6B3A47", markInk: "#FCE6EA", medal: "#D9C7A3", medalInk: "#1E3A2E",
      mut: "#A8BAAB", nav: "#12251B", navOn: "#F3EDDF", rec: "#D88094", ring: "#E88FA2",
      soft: "#1C3226", tab: "#8CA98C", tabInk: "#0F1F17",
    },
  },
  B: {
    name: "Salvia y noche",
    light: {
      acc: "#A23A57", bar: "#4C8B55", bg: "#F4F2EA", btn: "#1F2A1F", btnInk: "#F4F2EA",
      c1: "#8FB793", c2: "#59805D", c3: "#284C2D", card: "#FFFFFF", cover: "#6E2F40",
      field: "#7F867D", // borde de campos: 3,3:1 sobre el fondo
      fab: "#1F2A1F", fabInk: "#F4F2EA", foil: "#EBD3A0", hero: "#C8D6C3", heroInk: "#0B0F0D",
      heroMut: "#3F4C41", hi: "#CC6580", hiInk: "#0B0F0D", ink: "#0B0F0D", line: "#DEDFD2",
      logo: "#A23A57", mark: "#F4CFD6", markInk: "#0B0F0D", medal: "#1F2A1F", medalInk: "#D9C7A3",
      mut: "#566058", nav: "#FFFFFF", navOn: "#1F2A1F", rec: "#D46784", ring: "#A23A57",
      soft: "#E3E6DB", tab: "#1F2A1F", tabInk: "#F4F2EA",
    },
    dark: {
      acc: "#F2A3B3", bar: "#5C9B5E", bg: "#0B0F0D", btn: "#F2A3B3", btnInk: "#0B0F0D",
      c1: "#3C5C3D", c2: "#80A380", c3: "#CBF0CB", card: "#141C17", cover: "#6E2F40",
      field: "#637165", // borde de campos: 3,7:1 sobre el fondo
      fab: "#3E5A3F", fabInk: "#F1EADB", foil: "#EBD3A0", hero: "#1B2B21", heroInk: "#F1EADB",
      heroMut: "#B4C2B3", hi: "#F2A3B3", hiInk: "#0B0F0D", ink: "#F1EADB", line: "#28342C",
      logo: "#F2A3B3", mark: "#5C3640", markInk: "#FBE4E8", medal: "#D9C7A3", medalInk: "#1B2B21",
      mut: "#A9B8A8", nav: "#101612", navOn: "#F1EADB", rec: "#D88094", ring: "#F2A3B3",
      soft: "#1D2721", tab: "#3E5A3F", tabInk: "#F1EADB",
    },
  },
  C: {
    name: "Jardín rosa",
    light: {
      acc: "#B03A5B", bar: "#5B9762", bg: "#FFF9F5", btn: "#3E5A3F", btnInk: "#FFFFFF",
      c1: "#EE9CAD", c2: "#B96C7D", c3: "#853D4F", card: "#FFFFFF", cover: "#1E3A2E",
      field: "#84897F", // borde de campos: 3,4:1 sobre el fondo
      fab: "#3E5A3F", fabInk: "#FFFFFF", foil: "#EBD3A0", hero: "#F6D3D6", heroInk: "#1F2A1F",
      heroMut: "#5A4A4C", hi: "#B03A5B", hiInk: "#FFFFFF", ink: "#1F2A1F", line: "#F0E0DC",
      logo: "#B03A5B", mark: "#F6D3D6", markInk: "#1F2A1F", medal: "#3E5A3F", medalInk: "#F6D3D6",
      mut: "#5E6B5E", nav: "#FFFFFF", navOn: "#B03A5B", rec: "#AF3D5C", ring: "#B03A5B",
      soft: "#E9EDE2", tab: "#3E5A3F", tabInk: "#FFFFFF",
    },
    dark: {
      acc: "#F2A0B2", bar: "#63995D", bg: "#1C1215", btn: "#B5CFAE", btnInk: "#1C1215",
      c1: "#783247", c2: "#B86C7F", c3: "#FCA9BC", card: "#281A1E", cover: "#1E3A2E",
      field: "#876A70", // borde de campos: 3,8:1 sobre el fondo
      fab: "#B5CFAE", fabInk: "#1C1215", foil: "#EBD3A0", hero: "#4B2532", heroInk: "#FBEBEA",
      heroMut: "#E3BFC5", hi: "#F2A0B2", hiInk: "#1C1215", ink: "#FBEBEA", line: "#4A2F37",
      logo: "#F6B4C0", mark: "#6E3445", markInk: "#FFE9EC", medal: "#B5CFAE", medalInk: "#4B2532",
      mut: "#C9A9AE", nav: "#23161A", navOn: "#F2A0B2", rec: "#D88095", ring: "#F2A0B2",
      soft: "#33222A", tab: "#B5CFAE", tabInk: "#1C1215",
    },
  },
  D: {
    name: "Papel y durazno",
    light: {
      acc: "#7A2E43", bar: "#68985D", bg: "#FFF2E5", btn: "#7A2E43", btnInk: "#FFF2E5",
      c1: "#94B68D", c2: "#6B8B64", c3: "#43613D", card: "#FFFAF4", cover: "#3E5A3F",
      field: "#9A7C6B", // borde de campos: 3,5:1 sobre el fondo (WCAG 1.4.11)
      fab: "#7A2E43", fabInk: "#FFF2E5", foil: "#EBD3A0", hero: "#F7CDB0", heroInk: "#2B1A1C",
      heroMut: "#6A4640", hi: "#7A2E43", hiInk: "#FFF2E5", ink: "#2B1A1C", line: "#EFD9C5",
      logo: "#7A2E43", mark: "#F9CFD2", markInk: "#2B1A1C", medal: "#3E5A3F", medalInk: "#F7CDB0",
      mut: "#75585A", nav: "#FFFAF4", navOn: "#7A2E43", rec: "#7C3547", ring: "#7A2E43",
      soft: "#F5E1CF", tab: "#7A2E43", tabInk: "#FFF2E5",
    },
    dark: {
      acc: "#F3B58E", bar: "#6A9C54", bg: "#1E1512", btn: "#F3B58E", btnInk: "#1E1512",
      c1: "#46613A", c2: "#8BA97F", c3: "#D6F6CA", card: "#291D18", cover: "#3E5A3F",
      field: "#86695A", // borde de campos: 3,6:1 sobre el fondo
      fab: "#F3B58E", fabInk: "#1E1512", foil: "#EBD3A0", hero: "#432C22", heroInk: "#FBE9DA",
      heroMut: "#DDBFA9", hi: "#E79AA9", hiInk: "#1E1512", ink: "#FBE9DA", line: "#4C372D",
      logo: "#F7B98F", mark: "#6B3440", markInk: "#FFE7E2", medal: "#95AE8B", medalInk: "#432C22",
      mut: "#C7AB9A", nav: "#251A16", navOn: "#F3B58E", rec: "#D88093", ring: "#E79AA9",
      soft: "#35261F", tab: "#F3B58E", tabInk: "#1E1512",
    },
  },
};

export const DEFAULT_PALETTE = "D";

// Tipografía: títulos y números con serifa, el resto sin serifa.
export const TYPOGRAPHY = {
  display: "'Libre Caslon Text', Georgia, serif",
  body: "'Hanken Grotesk', system-ui, sans-serif",
};

// Colores de tela para las portadas dibujadas de libros sin foto.
export const CLOTHS = ["#6E2F40", "#2F4B63", "#8A5A2B", "#4B3A66", "#2E4A3A", "#5A3A2E", "#3B4B52"];
