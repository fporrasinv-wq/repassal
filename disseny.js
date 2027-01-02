/* Dibuixos del disseny «El quadern» (gener de 2027): medalles, temples,
   torxes, moneda, emblemes de matèria i icones de la interfície. Tot són
   SVG fets a mà, sense dades de l'usuari. Aquí només hi ha dibuix: la
   lògica és a app.js i els estils, a quadern.css. */

const TINTA = "#22305C";
const COLORS_MATERIA = {
  mat: { c: "#1F5FA8", d: "#164680" },
  cat: { c: "#74487F", d: "#573461" },
  cas: { c: "#C2492F", d: "#97341F" },
  eng: { c: "#E3A51F", d: "#B47C0A" },
  nat: { c: "#64792B", d: "#4A5B1C" },
  soc: { c: "#21807F", d: "#155F5E" }
};
function colorMateria(id) {
  return COLORS_MATERIA[id] || { c: "#1F4E96", d: "#17356B" };
}

function svgDis(caixa, cos, classe = "") {
  return `<svg class="${classe}" viewBox="${caixa}" aria-hidden="true" focusable="false">${cos}</svg>`;
}

/* ---------- Medalles ----------
   El metall diu el resultat (estrelles): 3 or, 2 plata, 1 bronze, 0 encara
   per guanyar. La cinta porta el color de la matèria i el dibuix gravat és
   la icona de la lliçó (data/icones.js) en dos tons del metall. */
const METALLS = [
  { base: "#F3EEDF", clar: "#FFFFFF", fosc: "#77705A", brill: "#FFFFFF", nom: "per guanyar" },
  { base: "#CF8F5C", clar: "#E8B98F", fosc: "#6B3A15", brill: "#F8DCC0", nom: "de bronze" },
  { base: "#C3CBD4", clar: "#E4E9EE", fosc: "#4B5768", brill: "#FFFFFF", nom: "de plata" },
  { base: "#E9B83A", clar: "#F8D978", fosc: "#7A5208", brill: "#FFF0B8", nom: "d'or" }
];

function puntPolar(cx, cy, r, a) {
  return `${(cx + r * Math.sin(a)).toFixed(1)} ${(cy - r * Math.cos(a)).toFixed(1)}`;
}

function grecaRodona(cx, cy, r0, r1, n, color, gruix) {
  const passos = [[0.05, 0], [0.05, 1], [0.82, 1], [0.82, 0.34], [0.42, 0.34], [0.42, 0.66]];
  let d = "";
  for (let i = 0; i < n; i++) {
    d += "M" + passos.map(([u, t]) => puntPolar(cx, cy, r0 + (r1 - r0) * t, ((i + u) * 2 * Math.PI) / n)).join("L");
  }
  return `<path d="${d}" fill="none" stroke="${color}" stroke-width="${gruix}"/><circle cx="${cx}" cy="${cy}" r="${r0}" fill="none" stroke="${color}" stroke-width="${gruix}"/>`;
}

function iconaGravada(lesson, m) {
  const perCurs = typeof ICONES_LLICO !== "undefined" ? ICONES_LLICO[lesson.curs] : null;
  const svg = perCurs ? perCurs[lesson.lessonId] : null;
  if (svg) {
    return svg
      .replace(/^<svg[^>]*>/, "")
      .replace(/<\/svg>$/, "")
      .replace(/'Baloo 2'/g, "'Andika'")
      .replace(/#[0-9A-Fa-f]{6}/g, (x) => (x.toUpperCase() === "#0E1442" ? m.fosc : m.clar));
  }
  // Cursos que encara no tenen icona pròpia: l'emblema de la matèria.
  const e = EMBLEMES[lesson.materia];
  return e ? e(m.fosc, m.base) : "";
}

/* gran = true hi posa la sanefa grega; en petit no es veuria. */
function medallaSvg(lesson, estrelles, gran) {
  const m = METALLS[estrelles] || METALLS[0];
  const col = colorMateria(lesson.materia);
  const c1 = estrelles ? col.c : "#FDFAF0";
  const c2 = estrelles ? col.d : "#EFE8D6";
  const r = gran ? 28 : 31;
  return svgDis(
    "0 0 100 128",
    `<path d="M12 2h22l22 40H40z" fill="${c2}" stroke="${TINTA}" stroke-width="2.2" stroke-linejoin="round"/>` +
      `<path d="M88 2H66L44 42h16z" fill="${c1}" stroke="${TINTA}" stroke-width="2.2" stroke-linejoin="round"/>` +
      `<circle cx="50" cy="40" r="5.5" fill="${m.base}" stroke="${TINTA}" stroke-width="2.2"/>` +
      `<circle cx="50" cy="83" r="42.5" fill="${m.base}" stroke="${TINTA}" stroke-width="2.6"/>` +
      (gran ? grecaRodona(50, 83, 31.5, 39, 20, m.fosc, 1.3) : `<circle cx="50" cy="83" r="35" fill="none" stroke="${m.fosc}" stroke-width="2"/>`) +
      `<path d="M${puntPolar(50, 83, r, -1.35)}A${r} ${r} 0 0 1 ${puntPolar(50, 83, r, -0.35)}" stroke="${m.brill}" stroke-width="3" fill="none" stroke-linecap="round"/>` +
      `<g transform="translate(${gran ? "28 61) scale(.917)" : "24.8 57.8) scale(1.05)"}">${iconaGravada(lesson, m)}</g>`,
    "medalla"
  );
}

/* Dues branques d'olivera al voltant de la medalla acabada de guanyar. */
function coronaSvg() {
  const cx = 100, cy = 104, r = 82, n = 11, z = 11, color = "#8A9F4E";
  let s = "";
  [1, -1].forEach((k) => {
    s += `<path d="M${puntPolar(cx, cy, r, k * Math.PI * 0.97)}A${r} ${r} 0 0 ${k > 0 ? 0 : 1} ${puntPolar(cx, cy, r, k * 0.5)}" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round"/>`;
    for (let i = 0; i < n; i++) {
      const a = Math.PI * (0.92 - (0.74 * i) / (n - 1));
      [1, -1].forEach((o) => {
        const x = (cx + k * (r + o * z * 0.62) * Math.sin(a)).toFixed(1);
        const y = (cy - (r + o * z * 0.62) * Math.cos(a)).toFixed(1);
        const gir = (k * ((a * 180) / Math.PI - 90) + k * o * 32).toFixed(1);
        s += `<ellipse cx="${x}" cy="${y}" rx="${z * 0.36}" ry="${z}" fill="${color}" transform="rotate(${gir} ${x} ${y})"/>`;
      });
    }
  });
  return svgDis("0 0 200 200", s, "corona-svg");
}

/* ---------- Temples ---------- estat: 2 acabat (pintat), 1 en curs, 0 per fer. */
function templeSvg(estat) {
  const f = estat === 2 ? ["#FFFDF6", "#F2B92D"] : estat === 1 ? ["#FFFDF6", "#FFFDF6"] : ["#F6F0DF", "#F6F0DF"];
  const t = estat ? TINTA : "#8C8468";
  const g = estat ? "" : 'stroke-dasharray="5 4"';
  const columnes = [16, 38, 60, 82]
    .map((x) => `<path d="M${x + 2} 37h18l-2 33H${x + 4}z" fill="${f[0]}"/><path d="M${x + 8} 42v24M${x + 14} 42v24" stroke-width="1.2" opacity=".5"/>`)
    .join("");
  return svgDis(
    "0 0 120 86",
    `<g stroke="${t}" stroke-width="2.5" stroke-linejoin="round" ${g}><path d="M60 4l54 25H6z" fill="${f[0]}"/><path d="M10 29h100v8H10z" fill="${f[1]}"/>${columnes}<path d="M8 70h104v6H8zM3 76h114v8H3z" fill="${f[1]}"/></g>`,
    "temple-dibuix"
  );
}
function templeMini(fet) {
  return svgDis(
    "0 0 24 18",
    `<path d="M12 1l11 6H1zM3 9h3v5H3zM8 9h3v5H8zM13 9h3v5h-3zM18 9h3v5h-3zM1 15h22v3H1z" fill="${fet ? "currentColor" : "none"}" stroke="currentColor" stroke-width="${fet ? 0 : 1.3}"/>`
  );
}

/* ---------- Torxa de la ratxa, estrella i moneda ---------- */
function torxaSvg(encesa, tinta = TINTA) {
  return svgDis(
    "0 0 24 30",
    `<path d="M12 1c1 5 7 6 6 12-.6 3.6-3 5-6 5s-5.6-1.6-6-5c-.3-3 2-4 2.4-7C10.5 7 11.5 4 12 1z" fill="${encesa ? "#E4572E" : "none"}" stroke="${tinta}" stroke-width="1.5" ${encesa ? "" : 'stroke-dasharray="2 2"'}/>` +
      (encesa ? '<path d="M12 9c.6 2.6 3 3 2.6 5.6C14.3 16.3 13.3 17 12 17s-2.5-.8-2.6-2.4C9.3 12.5 11.4 11.6 12 9z" fill="#FFC93C"/>' : "") +
      `<path d="M7 18h10l-2 4H9z" fill="${tinta}"/><path d="M10 22h4l-1 7h-2z" fill="${tinta}"/>`,
    "torxa"
  );
}
function estrellaSvg(plena) {
  return svgDis(
    "0 0 24 24",
    `<path d="M12 2.2l2.9 6.2 6.8.8-5 4.7 1.3 6.7-6-3.3-6 3.3 1.3-6.7-5-4.7 6.8-.8z" fill="${plena ? "#F2B92D" : "none"}" stroke="${TINTA}" stroke-width="1.8" stroke-linejoin="round"/>`,
    "estrella"
  );
}
const LLETRA_S = "M62 35c-4-8-25-8-25 4 0 13 27 6 27 20 0 12-24 13-29 3";
const MONEDA = svgDis(
  "0 0 100 104",
  `<path d="M4 48v8a46 46 0 0 0 92 0v-8z" fill="#C98A12"/><path d="M4 48v8a46 46 0 0 0 92 0v-8" fill="none" stroke="#5E3A02" stroke-width="4"/>` +
    `<circle cx="50" cy="48" r="46" fill="#FFC933" stroke="#5E3A02" stroke-width="4"/><circle cx="50" cy="48" r="36" fill="#F7B71D" stroke="#D1900F" stroke-width="3"/>` +
    `<path d="M14 39A37 37 0 0 1 50 11" fill="none" stroke="#FFF1B0" stroke-width="5" stroke-linecap="round"/>` +
    `<g transform="translate(50 48) scale(1.15) translate(-50 -48)" fill="none" stroke-linecap="round"><path d="${LLETRA_S}" stroke="#FFF1B0" stroke-width="10" transform="translate(-1.6 -1.6)"/><path d="${LLETRA_S}" stroke="#7A4D05" stroke-width="9"/></g>`,
  "moneda"
);

/* ---------- Emblemes de les matèries (portades de les llibretes) ---------- */
const EMBLEMES = {
  mat: (a) => [[24, 9], [17.5, 20], [30.5, 20], [11, 31], [24, 31], [37, 31]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5.4" fill="${a}"/>`).join("") + `<rect x="5" y="39.5" width="38" height="4" rx="2" fill="${a}"/>`,
  cat: (a, b) => `<path d="M5 7h38v27H24l-9 9v-9H5z" fill="${a}"/><path d="M15 13v15M33 13v15" stroke="${b}" stroke-width="5" stroke-linecap="round"/><circle cx="24" cy="20.5" r="3.4" fill="${b}"/>`,
  cas: (a, b) => `<path d="M5 7h38v27H33v9l-9-9H5z" fill="${a}"/><path d="M17 29V18M17 22c1-4 13-7 13 2v5" fill="none" stroke="${b}" stroke-width="4.6" stroke-linecap="round"/><path d="M17 12.5c3-3 5 2 8 .5 2-1 3-1.5 5-1.5" fill="none" stroke="${b}" stroke-width="3" stroke-linecap="round"/>`,
  eng: (a, b) => `<path d="M5 7h38v27H24l-9 9v-9H5z" fill="${a}"/><path d="M14 13v15M24 13v15M14 20.5h10M33 20v8" stroke="${b}" stroke-width="4.6" stroke-linecap="round" fill="none"/><circle cx="33" cy="13" r="2.8" fill="${b}"/>`,
  nat: (a, b) => `<path d="M7 42C3 20 17 6 43 5c1 25-11 38-31 32z" fill="${a}"/><path d="M6 44C14 31 22 23 33 15M17 31l-1-10M24 24l11 1" stroke="${b}" stroke-width="3" stroke-linecap="round" fill="none"/>`,
  soc: (a, b) => `<path d="M17 4h14v5l-2 3c9 4 11 10 9 17-2 6-6 9-9 11v4H19v-4c-3-2-7-5-9-11-2-7 0-13 9-17l-2-3z" fill="${a}"/><path d="M18 11C8 8 4 14 9 20M30 11c10-3 14 3 9 9" fill="none" stroke="${a}" stroke-width="3.4"/><path d="M11 25l5-4 5 4 5-4 5 4 5-4" fill="none" stroke="${b}" stroke-width="3" stroke-linejoin="round"/>`
};
function emblemaSvg(id, a, b) {
  return EMBLEMES[id] ? svgDis("0 0 48 48", EMBLEMES[id](a, b), "emblema") : "";
}

/* ---------- Icones de la interfície ---------- mateix traç per a totes. */
function traç(d, extra = "") {
  return svgDis("0 0 24 24", `<path d="${d}" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>${extra}`, "ico");
}
const ICO = {
  creu: traç("M5 5l14 14M19 5L5 19"),
  be: traç("M4 13l5.5 6L20 5"),
  enrere: traç("M20 12H5M11 5l-7 7 7 7"),
  repas: traç("M20 11a8 8 0 1 0-2.3 6.3M20 5v6h-6"),
  pista: traç("M9 18h6M10 21.5h4M8.5 15C6.5 13.5 5.5 11.7 5.5 9.3a6.5 6.5 0 0 1 13 0c0 2.4-1 4.2-3 5.7z"),
  so: traç("M4 9.5v5h3.5l5 4V5.5l-5 4zM16 9c1.5 1.7 1.5 4.3 0 6M18.7 6.5c3 3.2 3 7.8 0 11"),
  mut: traç("M4 9.5v5h3.5l5 4V5.5l-5 4zM16.5 9.5l5 5M21.5 9.5l-5 5"),
  perfil: traç("M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.5 20.5c.7-4 3.5-6 7.5-6s6.8 2 7.5 6"),
  adults: traç("M8.5 11a3.3 3.3 0 1 0 0-6.6 3.3 3.3 0 0 0 0 6.6zM2.5 20c.5-3.7 2.7-5.6 6-5.6 2 0 3.7.7 4.7 2.2M17 13.5a2.4 2.4 0 1 0 0-4.8 2.4 2.4 0 0 0 0 4.8zM13.5 20c.4-2.6 1.7-3.8 3.7-3.8s3.3 1.2 3.7 3.8"),
  llapis: traç("M4 20l1-4.5L16 4.5l3.5 3.5L8.5 19zM13.5 7l3.5 3.5"),
  rellotge: traç("M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7.5V12l3.5 2"),
  mes: traç("M12 5v14M5 12h14"),
  missatge: traç("M4 5h16v11h-8l-5 4v-4H4z"),
  paperera: traç("M4 7h16M9 7V4h6v3M6.5 7l1 13h9l1-13M10.5 11v5M13.5 11v5"),
  llibre: svgDis(
    "0 0 40 34",
    `<path d="M20 8C14 3 8 2 2 3v24c6-1 12 0 18 5 6-5 12-6 18-5V3C32 2 26 3 20 8z" fill="#fff" stroke="${TINTA}" stroke-width="2.8" stroke-linejoin="round"/><path d="M20 8v24" stroke="${TINTA}" stroke-width="2.8"/><path d="M7 10c3 0 6 .6 8 2M7 16c3 0 6 .6 8 2M33 10c-3 0-6 .6-8 2M33 16c-3 0-6 .6-8 2" stroke="#D9482B" stroke-width="2.4" stroke-linecap="round" fill="none"/>`,
    "ico ico-llibre"
  )
};
