/* Lectura en veu alta (prototip de la fase 1, només per a 1r).

   Els infants de 1r encara no llegeixen bé: l'app els llegeix
   l'enunciat en veu alta quan surt la pregunta i, després de respondre,
   si l'han encertat i l'explicació «💡». Cada opció té un botó 🔊 per
   sentir-la. El text de les lliçons de comprensió lectora NO es llegeix
   sol (l'objectiu és que el llegeixi l'infant), però té un botó 🔊.

   Motor actual: la veu del mateix mòbil (Web Speech API,
   speechSynthesis). No cal cap fitxer ni cap clau, però la veu canvia
   d'un mòbil a l'altre i, si el mòbil no té veu catalana, pot sonar amb
   accent castellà o no sonar. Per això és un prototip: més endavant es
   pot afegir el motor «mp3» (àudios pregravats) sense canviar app.js,
   perquè app.js només crida parla(), callaVeu() i botoVeu().

   S'activa per curs amb "veu": true a CURSOS[].visual (data/meta.js).
   La pàgina veus.html mostra quines veus té el mòbil. */

const VEU_LLENGUA = { cat: "ca-ES", cas: "es-ES", eng: "en-GB" };

// Paraules per llegir els signes de les operacions de matemàtiques.
const VEU_SIGNES = {
  ca: { mes: "més", menys: "menys", igual: "és igual a", quant: "quant fa?", seguent: "quin ve després?", signeIgual: "igual", gran: "més gran que", petit: "més petit que" },
  es: { mes: "más", menys: "menos", igual: "es igual a", quant: "¿cuánto es?", seguent: "¿cuál va después?", signeIgual: "igual", gran: "mayor que", petit: "menor que" },
  en: { mes: "plus", menys: "minus", igual: "equals", quant: "what is it?", seguent: "what comes next?", signeIgual: "equals", gran: "greater than", petit: "less than" }
};

let veusDelMobil = [];

function veuDisponible() {
  return typeof window !== "undefined" && "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
}

function carregaVeus() {
  if (!veuDisponible()) return;
  veusDelMobil = window.speechSynthesis.getVoices() || [];
}

if (veuDisponible()) {
  carregaVeus();
  // Chrome i Android carreguen la llista de veus més tard.
  if (typeof window.speechSynthesis.addEventListener === "function") {
    window.speechSynthesis.addEventListener("voiceschanged", carregaVeus);
  }
}

function veuLlenguaDe(materia) {
  return VEU_LLENGUA[materia] || "ca-ES";
}

/* Tria la veu del mòbil per a la llengua: primer la que coincideix del
   tot (ca-ES), després qualsevol de la mateixa llengua (ca-AD, ca...).
   Si no n'hi ha cap, torna null i el navegador fa servir la seva veu
   per defecte per a aquella llengua (si en té). */
function triaVeu(lang) {
  const exacta = lang.toLowerCase();
  const base = exacta.split("-")[0];
  const norm = (v) => String(v.lang || "").toLowerCase().replace("_", "-");
  return (
    veusDelMobil.find((v) => norm(v) === exacta) ||
    veusDelMobil.find((v) => norm(v).split("-")[0] === base) ||
    null
  );
}

function teVeuPer(materia) {
  return !!triaVeu(veuLlenguaDe(materia));
}

/* Prepara el text perquè soni bé: treu els emojis i llegeix els signes
   de les operacions («8 + 5 = ?» → «8 més 5, quant fa?»). */
function textPerLlegir(text, lang) {
  const s = VEU_SIGNES[lang.split("-")[0]] || VEU_SIGNES.ca;
  let t = String(text || "");
  t = t.replace(/\p{Extended_Pictographic}|\uFE0F|\u200D/gu, " ");
  t = t.replace(/[«»"]/g, "");
  // Un buit al final d'una sèrie («2, 4, 6, __?») es llegeix com una pregunta;
  // un buit al mig de la frase («She ___ happy»), com una pausa curta.
  t = t.replace(/,?\s*_{2,}\s*\?\s*$/, `, ${s.seguent}`);
  t = t.replace(/\s*_{2,}\s*/g, ", ");
  t = t.replace(/\s*=\s*\?\s*$/, `, ${s.quant}`);
  t = t.replace(/(\d)\s*\+\s*(?=\d)/g, `$1 ${s.mes} `);
  t = t.replace(/(\d)\s*[-−]\s*(?=\d)/g, `$1 ${s.menys} `);
  t = t.replace(/(\d)\s*=\s*(?=\d)/g, `$1 ${s.igual} `);
  // Una opció que és només un signe.
  const sol = t.trim();
  if (sol === "+") t = s.mes;
  else if (sol === "-" || sol === "−") t = s.menys;
  else if (sol === "=") t = s.signeIgual;
  else if (sol === ">") t = s.gran;
  else if (sol === "<") t = s.petit;
  return t.replace(/\s+/g, " ").trim();
}

/* Llegeix un text o una llista de textos, un darrere l'altre. Cada
   element de la llista pot ser un text (en la llengua de «materia») o
   { text, materia } (en la seva pròpia llengua). Talla el que
   s'estigués llegint abans. */
function parla(textos, materia) {
  if (!veuDisponible()) return;
  const llista = (Array.isArray(textos) ? textos : [textos])
    .map((t) => (t && typeof t === "object" ? t : { text: t, materia }))
    .filter((t) => t.text);
  if (!llista.length) return;
  const synth = window.speechSynthesis;
  synth.cancel();
  llista.forEach((t) => {
    const lang = veuLlenguaDe(t.materia);
    const frase = textPerLlegir(t.text, lang);
    if (!frase) return;
    const u = new SpeechSynthesisUtterance(frase);
    u.lang = lang;
    const veu = triaVeu(lang);
    if (veu) u.voice = veu;
    u.rate = 0.9; // una mica més a poc a poc per a 1r
    synth.speak(u);
  });
}

function callaVeu() {
  if (veuDisponible()) window.speechSynthesis.cancel();
}

/* Botó 🔊 que llegeix un text. No propaga el clic, perquè es pot posar
   al costat d'una opció sense triar-la. */
function botoVeu(text, materia, classe) {
  const b = document.createElement("button");
  b.type = "button";
  b.className = `veu-btn ${classe || ""}`.trim();
  b.setAttribute("aria-label", "Escolta");
  b.title = "Escolta";
  b.textContent = "🔊";
  b.addEventListener("click", (e) => {
    e.stopPropagation();
    e.preventDefault();
    parla(text, materia);
  });
  return b;
}
