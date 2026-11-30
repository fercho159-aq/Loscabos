// Traducción ES → EN sobre el DOM. Reescribe `nodeValue` en su sitio, sin mover ni
// envolver nodos, para no romper React ni GSAP. Los textos viven en src/i18n/en.json:
//  - text:  texto → inglés. Un bloque con negritas o itálicas se escribe completo,
//           con sus tramos separados por "¦"; si no está, se traduce tramo por tramo.
//  - split: títulos animados letra por letra, unidades (palabra o línea) separadas por "|".
// Lo que no está en el diccionario (nombres, títulos de películas) se queda igual.

export type EnDict = { text: Record<string, string>; split: Record<string, string> };

const BLOCK = "p,h1,h2,h3,h4,h5,h6,li,blockquote,figcaption";
const SKIP = "script,style,noscript,textarea,[data-no-i18n]";
const ATTRS = ["placeholder", "aria-label", "alt", "title"];
const norm = (s: string) => s.replace(/\s+/g, " ").trim();

const PAISES: Record<string, string> = {
  México: "Mexico", "Estados Unidos": "United States", EEUU: "USA", España: "Spain", Francia: "France",
  Bélgica: "Belgium", Japón: "Japan", "Reino Unido": "United Kingdom", Italia: "Italy", Irán: "Iran",
  Singapur: "Singapore", Brasil: "Brazil", Dinamarca: "Denmark", Polonia: "Poland", Noruega: "Norway",
  Suecia: "Sweden", Canadá: "Canada", "República Dominicana": "Dominican Republic", "Federación Rusa": "Russian Federation",
  "Reino Unido, Estados Unidos e Italia": "United Kingdom, United States and Italy",
};
const DIAS: Record<string, string> = {
  Lunes: "Monday", Martes: "Tuesday", Miércoles: "Wednesday", Jueves: "Thursday", Viernes: "Friday", Sábado: "Saturday", Domingo: "Sunday",
};
const pais = (s: string) => PAISES[s] ?? s.split(", ").map((p) => PAISES[p] ?? p).join(", ");

/** Textos con forma fija (fechas, salas, fichas "Dir. X · País · Año · min"). */
function pattern(s: string): string {
  return s
    .split(/( [·•] )/)
    .map(pais)
    .join("")
    .replace(/^(Lunes|Martes|Miércoles|Jueves|Viernes|Sábado|Domingo) (\d+) de diciembre$/, (_, d, n) => `${DIAS[d]}, December ${n}`)
    .replace(/\bSala (\d)/g, "Screen $1")
    .replace(/\bPrograma (\d)/g, "Program $1")
    .replace(/,? ubicado en Puerto Los Cabos/g, ", located in Puerto Los Cabos")
    .replace("· En la Suite Reserve", "· Suite Reserve")
    .replace("· Anfiteatro", "· Amphitheater")
    .replace("· Terraza Amet", "· Amet Terrace")
    .replace(/^Dir\. (.*) y /, "Dir. $1 and ")
    .replace(/^(.+?) y ([^·•]+) en FICC Los Cabos (\d{4})$/, "$1 and $2 at FICC Los Cabos $3")
    .replace(/ en FICC Los Cabos (\d{4})$/, " at FICC Los Cabos $1")
    .replace(/^(Still|Fotograma) de(l cortometraje| la película)? /, "Still from ")
    .replace(/^Tráiler de /, "Trailer for ")
    .replace(/^(Póster|Poster|Cartel) de /, "Poster for ")
    .replace("— Legado La Baja Inspira", "— La Baja Inspira Legacy,")
    .replace(/^(Póster|Cartel) oficial edición /, "Official poster, edition ")
    .replace(/^Logo de (.*) — prensa que cubre el FICC Los Cabos$/, "$1 logo — press covering FICC Los Cabos")
    .replace(/^Clip de /, "Clip from ")
    .replace(/^Instagram de /, "Instagram: ")
    .replace(/^Ver eventos de /, "View events: ")
    .replace(/^Índice del eje /, "Axis index ")
    .replace(/^Logo de (.*), aliado del FICC Los Cabos$/, "$1 logo, FICC Los Cabos ally")
    .replace(" — sede del Campus FICC Los Cabos", " — FICC Los Cabos Campus venue")
    .replace("— Jurado del Fondo Fílmico Gabriel Figueroa", "— Gabriel Figueroa Film Fund jury")
    .replace("— Jurado de Frequencies of Now", "— Frequencies of Now jury")
    .replace("— Fondo Fílmico Gabriel Figueroa,", "— Gabriel Figueroa Film Fund,")
    .replace(", miembro del comité de selección —", ", selection committee member —")
    .replace(/ \| (Animación|Selección Oficial|Muestra Oficial|Homenaje) 2026/, (_, c) => ` | ${{ Animación: "Animation", "Selección Oficial": "Official Selection", "Muestra Oficial": "Official Showcase", Homenaje: "Tribute" }[c as string]} 2026`)
    .replace(/^(Animación|Muestra Oficial|Programa de cine) 2026 \|/, (_, c) => `${{ Animación: "Animation", "Muestra Oficial": "Official Showcase", "Programa de cine": "Film Program" }[c as string]} 2026 |`)
    .replace(/^Edición (\d{4})/, "$1 Edition")
    .replace(/Programación 2026/g, "2026 Program");
}

export function createTranslator(dict: EnDict) {
  const texts = new Map(Object.entries(dict.text));
  const splits = new Map(Object.entries(dict.split).map(([es, en]) => [es.replace(/[|\s]/g, ""), en.split("|")]));
  const done = new WeakSet<Element>();

  const translate = (s: string) => texts.get(s) ?? pattern(s);

  const write = (node: Text, en: string) => {
    const raw = node.data;
    const value = en && (raw.match(/^\s*/)![0] + en + raw.match(/\s*$/)![0]);
    if (value !== raw) node.data = value;
  };
  const textNode = (node: Text) => {
    const es = norm(node.data);
    if (es.length > 1) {
      const en = translate(es);
      if (en !== es) write(node, en);
    }
  };
  const textsIn = (root: Node) => {
    const out: Text[] = [];
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, (n) =>
      n.parentElement?.closest(`${SKIP},svg`) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT);
    while (walker.nextNode()) out.push(walker.currentNode as Text);
    return out;
  };

  /** Título ya partido en <span> por letra: reparte el inglés entre los mismos nodos. */
  const splitBlock = (nodes: Text[]) => {
    const en = splits.get(nodes.map((n) => n.data).join("").replace(/\s/g, ""));
    if (!en) return false;
    const units = new Map<Element, Text[]>();
    for (const n of nodes) {
      const parent = n.parentElement!;
      // Espacio suelto entre palabras: se respeta. Espacio de una letra (HeroTitle): cuenta como letra.
      if (!n.data.trim() && !parent.closest(".title-char")) continue;
      const unit = parent.tagName === "SPAN" ? parent.parentElement! : parent;
      units.set(unit, [...(units.get(unit) ?? []), n]);
    }
    const groups = [...units.values()];
    groups.forEach((group, u) => {
      const text = u === groups.length - 1 ? en.slice(u).join(" ") : en[u] ?? "";
      const chars = [...text.replace(/ /g, " ")];
      group.forEach((n, i) => (n.data = i === group.length - 1 ? chars.slice(i).join("") : chars[i] ?? ""));
    });
    return true;
  };

  const block = (el: Element) => {
    done.add(el);
    const all = textsIn(el);
    const nodes = all.filter((n) => n.data.trim());
    if (nodes.length > 2 && nodes.filter((n) => n.data.trim().length === 1).length > nodes.length * 0.6) {
      splitBlock(all);
      return;
    }
    const key = nodes.map((n) => norm(n.data)).join("¦");
    const whole = nodes.length > 1 && texts.get(key);
    if (whole) {
      whole.split("¦").forEach((en, i) => write(nodes[i], en));
      return;
    }
    nodes.forEach(textNode);
  };

  const attrs = (el: Element) => {
    for (const a of ATTRS) {
      const es = el.getAttribute(a);
      if (!es) continue;
      const en = translate(norm(es));
      if (en !== norm(es)) el.setAttribute(a, en);
    }
  };

  const tree = (root: Element) => {
    if (root.closest(SKIP)) return;
    attrs(root);
    root.querySelectorAll(ATTRS.map((a) => `[${a}]`).join()).forEach(attrs);
    // Título/párrafo ya traducido que GSAP volvió a partir en letras o palabras.
    const owner = root.parentElement?.closest(BLOCK);
    if (owner && done.has(owner)) return;
    const blocks = [root, ...root.querySelectorAll(BLOCK)].filter((el) => el.matches(BLOCK) && !el.querySelector(BLOCK));
    blocks.forEach((el) => !el.closest(SKIP) && block(el));
    // Texto fuera de bloques (botones, enlaces, etiquetas, celdas).
    for (const n of textsIn(root)) {
      const b = n.parentElement!.closest(BLOCK);
      if (!b || b.querySelector(BLOCK)) textNode(n);
    }
  };

  const title = () => {
    const en = translate(norm(document.title));
    if (en !== document.title) document.title = en;
  };

  return {
    run() {
      tree(document.body);
      title();
    },
    observe() {
      const mo = new MutationObserver((records) => {
        for (const r of records) {
          if (r.type === "characterData") {
            const n = r.target as Text;
            if (n.nodeType === Node.TEXT_NODE && n.parentElement && !n.parentElement.closest(SKIP)) textNode(n);
          } else if (r.type === "attributes") attrs(r.target as Element);
          else
            r.addedNodes.forEach((n) => {
              if (!n.isConnected) return;
              if (n instanceof Element) tree(n);
              else if (n instanceof Text && n.parentElement && !n.parentElement.closest(SKIP)) {
                const owner = n.parentElement.closest(BLOCK);
                if (!owner || !done.has(owner)) textNode(n);
              }
            });
        }
        title();
      });
      mo.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
      return () => mo.disconnect();
    },
  };
}
