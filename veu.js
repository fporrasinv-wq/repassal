/* Lectura en veu alta (prototip de la fase 1, només per a 1r).

   Els infants de 1r encara no llegeixen bé: l'app els llegeix
   l'enunciat en veu alta quan surt la pregunta i, després de respondre,
   si l'han encertat i l'explicació «💡». Cada opció té un botó 🔊 per
   sentir-la. El text de les lliçons de comprensió lectora NO es llegeix
   sol (l'objectiu és que el llegeixi l'infant), però té un botó 🔊.

   Dos motors: àudios pregravats amb la veu Erinome de Google (motor
   «mp3», vegeu més avall) i, per a les frases que encara no en tenen,
   la veu del mateix mòbil (Web Speech API, speechSynthesis), que canvia
   d'un mòbil a l'altre i sona més robòtica. app.js només crida
   parla(), callaVeu() i botoVeu().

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
  t = t.replace(/(\d)\s*>\s*(?=\d)/g, `$1 ${s.gran} `);
  t = t.replace(/(\d)\s*<\s*(?=\d)/g, `$1 ${s.petit} `);
  // Una paraula partida en síl·labes («pi-lo-ta») es llegeix síl·laba a
  // síl·laba; un verb amb pronom («rentar-nos») es deixa com està.
  t = t.replace(/(^|[^\p{L}·-])(\p{L}{1,4}(?:-\p{L}{1,4})+)(?![\p{L}·-])/gu, (m, pre, w) => {
    const parts = w.split("-");
    const clitic = /^(nos|vos|se|me|te|la|les|li|hi|ho|ne|en|los|lo)$/i;
    if (parts.length === 2 && clitic.test(parts[1]) && parts[0].length >= 4) return m;
    return pre + parts.join(", ");
  });
  // Una opció que és només un signe.
  const sol = t.trim();
  if (sol === "+") t = s.mes;
  else if (sol === "-" || sol === "−") t = s.menys;
  else if (sol === "=") t = s.signeIgual;
  else if (sol === ">") t = s.gran;
  else if (sol === "<") t = s.petit;
  return t.replace(/\s+/g, " ").trim();
}

/* Frases de les targetes del Professor Skhole (resum i passos de
   data/explicacions.js). Es llegeixen en català, menys les de castellà;
   a les d'anglès, les paraules angleses van dins del text català. Els
   salts de línia dels exemples es llegeixen com una pausa. */
function frasesTargeta(parts, materia) {
  const llengua = materia === "cas" ? "cas" : "cat";
  return (parts || [])
    .filter((t) => t && (typeof t !== "object" || t.text))
    .map((t) => ({
      text: String(typeof t === "object" ? t.text : t).replace(/[ \t]*(\p{Extended_Pictographic}|\uFE0F|\u200D)+[ \t]*/gu, " ").replace(/[ \t]+\n/g, "\n").replace(/([.,:;!?…])\s*\n+\s*/g, "$1 ").replace(/\s*\n+\s*/g, ". "),
      materia: typeof t === "object" && t.materia ? t.materia : llengua
    }));
}

/* Parts que es llegeixen d'un pas de l'explicació. A anglès, l'exemple
   (frases i paraules en anglès) el llegeix la veu anglesa. */
function partsDelPas(pas, materia) {
  return [pas.titol, pas.text, pas.exemple ? { text: pas.exemple, materia: materia === "eng" ? "eng" : materia === "cas" ? "cas" : "cat" } : null];
}

/* Frases del resultat d'una lliçó i dels cadenats del camí. Són aquí
   perquè tools/generar-veu.js en pregravi els àudios amb el mateix text. */
function fraseEncerts(encerts, total) {
  return `Has encertat ${encerts} ${encerts === 1 ? "pregunta" : "preguntes"} de ${total}.`;
}

function frasePerSuperar(minim) {
  return `Per superar la lliçó n'has d'encertar ${minim}.`;
}

const FRASE_TANCADA = "Aquesta lliçó encara està tancada. Primer has de superar la lliçó d'abans.";
const FRASE_TORNA_HI = "Torna-ho a provar!";

/* Motor «mp3»: si una frase té àudio pregravat (índex VEU_AUDIOS de
   data/veu-audios.js, generat amb tools/generar-veu.js, veu Erinome de
   Google), es reprodueix aquell àudio; si no, es llegeix amb la veu del
   mòbil. Es fa servir un sol element <audio> per a tot (a l'iPhone,
   reutilitzar-lo evita que bloquegi la reproducció automàtica). */
let veuAudio = null;
let veuTorn = 0; // canvia a cada parla()/callaVeu(): atura la cua anterior

function audioPregravat(lang, frase) {
  if (typeof VEU_AUDIOS === "undefined") return null;
  return VEU_AUDIOS[`${lang}|${frase}`] || null;
}

function elementAudio() {
  if (!veuAudio && typeof Audio !== "undefined") veuAudio = new Audio();
  return veuAudio;
}

function parlaAmbMobil(frase, lang, seguent) {
  if (!veuDisponible()) return seguent();
  const u = new SpeechSynthesisUtterance(frase);
  u.lang = lang;
  const veu = triaVeu(lang);
  if (veu) u.voice = veu;
  u.rate = 0.9; // una mica més a poc a poc per a 1r
  u.onend = seguent;
  u.onerror = seguent;
  window.speechSynthesis.speak(u);
}

function parlaAmbAudio(src, frase, lang, seguent, torn) {
  const a = elementAudio();
  if (!a) return parlaAmbMobil(frase, lang, seguent);
  let fet = false;
  const acaba = (ambMobil) => {
    if (fet || torn !== veuTorn) return;
    fet = true;
    a.onended = a.onerror = null;
    // Si l'àudio no es pot carregar o reproduir, la mateixa frase amb la veu del mòbil.
    if (ambMobil) parlaAmbMobil(frase, lang, seguent);
    else seguent();
  };
  a.onended = () => acaba(false);
  a.onerror = () => acaba(true);
  a.src = src;
  const p = a.play();
  if (p && typeof p.catch === "function") p.catch(() => acaba(true));
}

/* Llegeix un text o una llista de textos, un darrere l'altre. Cada
   element de la llista pot ser un text (en la llengua de «materia») o
   { text, materia } (en la seva pròpia llengua). Talla el que
   s'estigués llegint abans. */
function parla(textos, materia) {
  const llista = (Array.isArray(textos) ? textos : [textos])
    .map((t) => (t && typeof t === "object" ? t : { text: t, materia }))
    .filter((t) => t.text)
    .map((t) => {
      const lang = veuLlenguaDe(t.materia);
      const frase = textPerLlegir(t.text, lang);
      return { lang, frase, src: audioPregravat(lang, frase) };
    })
    .filter((t) => t.frase);
  callaVeu();
  if (!llista.length) return;
  const torn = veuTorn;
  let i = 0;
  const seguent = () => {
    if (torn !== veuTorn || i >= llista.length) return;
    const t = llista[i++];
    if (t.src) parlaAmbAudio(t.src, t.frase, t.lang, seguent, torn);
    else parlaAmbMobil(t.frase, t.lang, seguent);
  };
  seguent();
}

function callaVeu() {
  veuTorn++;
  if (veuAudio) {
    veuAudio.onended = veuAudio.onerror = null;
    veuAudio.pause();
  }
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
