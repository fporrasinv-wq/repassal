#!/usr/bin/env node
/* Genera els àudios pregravats de la lectura en veu alta (motor «mp3»
   de veu.js) amb la veu Erinome de Google (Gemini 2.5 Flash TTS).

   Ús:
     node tools/generar-veu.js 1r_mat-1 1r_cat-1   (lliçons concretes)
     node tools/generar-veu.js 1r                  (tot un curs)
     node tools/generar-veu.js --sec 1r_mat-1      (només diu què faria)
     node tools/generar-veu.js --neteja 1r         (i treu els àudios que sobren)

   Què llegeix: per a cada pregunta, l'enunciat, les opcions, la resposta
   correcta, l'explicació i el text de lectura; i les frases fixes de
   l'app («Molt bé!», «La resposta correcta és:», el resultat de la lliçó
   i l'avís dels cadenats); i les targetes del
   Professor Skhole de cada lliçó (data/explicacions.js). El text passa per
   textPerLlegir() de veu.js, el mateix que fa l'app, perquè la clau
   coincideixi exactament.

   On ho deixa: audio/veu/<hash>.mp3 i l'índex data/veu-audios.js
   ({ "ca-ES|frase": "audio/veu/<hash>.mp3" }). Si un àudio ja existeix,
   no el torna a generar (no gasta res). Per regenerar-ne un, esborra'l.

   Genera català (ca-ES), castellà (es-ES) i anglès (en-GB), cada un amb
   el seu estil (ESTILS).

   Clau: la crida va a aiplatform.googleapis.com amb la capçalera
   x-goog-api-key. A l'entorn del núvol la clau la posa el proxy (secret
   de xarxa); aquí s'envia un valor de mostra. Fora d'aquest entorn cal
   definir GOOGLE_API_KEY. Cost aproximat: menys d'un cèntim per frase.
   Requereix curl i ffmpeg. */

const fs = require("fs");
const path = require("path");
const vm = require("vm");
const crypto = require("crypto");
const { execFileSync } = require("child_process");

const ARREL = path.join(__dirname, "..");
const DIR_AUDIO = path.join(ARREL, "audio", "veu");
const INDEX = path.join(ARREL, "data", "veu-audios.js");
const MODEL = "gemini-2.5-flash-tts";
const VEU = "Erinome";
const URL_API = `https://aiplatform.googleapis.com/v1/publishers/google/models/${MODEL}:generateContent`;
// To triat per Tico (25 des 2026): tranquil, neutre, ni infantil ni enèrgic, ritme normal.
// L'anglès, més a poc a poc (30 des: a Tico li semblava massa ràpid).
const COMU = "Not childish, not overly enthusiastic. Clear pronunciation. Say only the text between the quotes, exactly once, and nothing else: ";
const ESTILS = {
  "ca-ES": "Read in Catalan in a calm, natural and neutral tone, like a kind teacher speaking normally to a student. Normal conversational pace. " + COMU,
  "es-ES": "Read in Spanish from Spain (Castilian accent) in a calm, natural and neutral tone, like a kind teacher speaking normally to a student. Normal conversational pace. " + COMU,
  "en-GB": "Read in British English in a calm, natural and neutral tone, like a kind teacher speaking to a young Catalan child who is starting to learn English. Speak a little slower than normal conversation. Say it only once, never repeat any word. " +
    "Words or numbers inside « » that are Catalan must be said in Catalan, with Catalan pronunciation (for example «6» is said 'sis', «pare» is said as the Catalan word); do not translate them. Everything else in English. " + COMU
};
// Una lletra sola es llegeix pel seu nom (com ho diria la mestra).
const NOMS_LLETRES = {
  A: "a", B: "be", C: "ce", D: "de", E: "e", F: "efa", G: "ge", H: "hac", I: "i", J: "jota", K: "ca",
  L: "ela", M: "ema", N: "ena", O: "o", P: "pe", Q: "cu", R: "erra", S: "essa", T: "te", U: "u",
  V: "ve", W: "ve doble", X: "ics", Y: "i grega", Z: "zeta"
};
const UNITATS_CAT = ["zero", "un", "dos", "tres", "quatre", "cinc", "sis", "set", "vuit", "nou", "deu",
  "onze", "dotze", "tretze", "catorze", "quinze", "setze", "disset", "divuit", "dinou"];
const DESENES_CAT = ["", "", "vint", "trenta", "quaranta", "cinquanta", "seixanta", "setanta", "vuitanta", "noranta"];
function numCat(n) {
  if (n === 100) return "cent";
  if (n < 20) return UNITATS_CAT[n];
  const d = Math.floor(n / 10), u = n % 10;
  if (!u) return DESENES_CAT[d];
  return DESENES_CAT[d] + (d === 2 ? "-i-" : "-") + UNITATS_CAT[u];
}
const NOMS_LLETRES_ES = {
  A: "a", B: "be", C: "ce", D: "de", E: "e", F: "efe", G: "ge", H: "hache", I: "i", J: "jota", K: "ka",
  L: "ele", M: "eme", N: "ene", O: "o", P: "pe", Q: "cu", R: "erre", S: "ese", T: "te", U: "u",
  V: "uve", W: "uve doble", X: "equis", Y: "i griega", Z: "zeta"
};
const LLENGUES_GENERADES = new Set(Object.keys(ESTILS));
const FRASES_APP = ["Molt bé!", "La resposta correcta és:"];

function carrega(fitxers) {
  const ctx = { window: undefined, console };
  vm.createContext(ctx);
  for (const f of fitxers) vm.runInContext(fs.readFileSync(path.join(ARREL, f), "utf8"), ctx, { filename: f });
  return ctx;
}

function clauDe(lang, frase) {
  return `${lang}|${frase}`;
}

function nomFitxer(clau) {
  return crypto.createHash("sha1").update(clau).digest("hex").slice(0, 12) + ".mp3";
}

function llegeixIndex() {
  if (!fs.existsSync(INDEX)) return {};
  const ctx = carrega(["data/veu-audios.js"]);
  return vm.runInContext("VEU_AUDIOS", ctx) || {};
}

function escriuIndex(index) {
  const ordenat = Object.fromEntries(Object.entries(index).sort(([a], [b]) => a.localeCompare(b)));
  const cos =
    "/* Índex dels àudios pregravats de la lectura en veu alta (veu.js).\n" +
    "   Generat per tools/generar-veu.js: no l'editis a mà. */\n" +
    `const VEU_AUDIOS = ${JSON.stringify(ordenat, null, 2)};\n`;
  fs.writeFileSync(INDEX, cos);
}

const RETALLA =
  "silenceremove=start_periods=1:start_threshold=-45dB,areverse," +
  "silenceremove=start_periods=1:start_threshold=-45dB,areverse,adelay=100,apad=pad_dur=0.15";

function genera(frase, lang, desti, estilExtra) {
  let dita = lang === "ca-ES" && frase.length === 1 && NOMS_LLETRES[frase.toUpperCase()] ? NOMS_LLETRES[frase.toUpperCase()] : frase;
  if (lang === "es-ES" && frase.length === 1 && NOMS_LLETRES_ES[frase.toUpperCase()]) dita = NOMS_LLETRES_ES[frase.toUpperCase()];
  if (lang === "ca-ES") {
    // Les lletres i els dígrafs solts es diuen pel nom («amb ll» → «amb ela doble»).
    dita = dita
      .replace(/(^|[^\p{L}·])ll(?=[^\p{L}·]|$)/gu, "$1ela doble")
      .replace(/(^|[^\p{L}·])ny(?=[^\p{L}·]|$)/gu, "$1ena i grega")
      .replace(/(^|[^\p{L}·])rr(?=[^\p{L}·]|$)/gu, "$1erra doble")
      .replace(/(\b(?:una sola|una|la|amb) )r(?=[^\p{L}·]|$)/gu, "$1erra")
      .replace(/(\b(?:una sola|una|la|amb) )s(?=[^\p{L}·]|$)/gu, "$1essa");
  }
  if (lang === "ca-ES") {
    // «El signe >» es llegia «el signe més»: diem el nom del signe.
    dita = dita.replace(/signe >/g, "signe «més gran que»").replace(/signe </g, "signe «més petit que»").replace(/signe =/g, "signe «igual»");
  }
  if (lang === "es-ES") {
    // Lletres i dígrafs solts en castellà, pel nom («escribimos qu» → «escribimos cu, u»).
    dita = dita
      .replace(/(^|[^\p{L}])qu(?=[^\p{L}]|$)/gu, "$1cu, u")
      .replace(/(^|[^\p{L}])gu(?=[^\p{L}]|$)/gu, "$1ge, u")
      .replace(/(^|[^\p{L}])c(?=[^\p{L}]|$)/gu, "$1ce")
      .replace(/(^|[^\p{L}])g(?=[^\p{L}]|$)/gu, "$1ge");
  }
  if (lang === "ca-ES" && /\d/.test(dita) && !/^\d+$/.test(dita)) {
    // «2 preguntes» es deia «dos preguntes».
    dita = dita.replace(/\b2 (?=preguntes\b)/g, "dues ");
    // Dins d'una frase, els números en lletres: el model deia «ses» per 6 o «17» per 16.
    // L'1 i el 2 es queden en xifra perquè el model triï «un/una» i «dos/dues».
    dita = dita.replace(/\b(\d{1,2}|100)\b(?!,\d)/g, (m) => (m === "1" || m === "2" ? m : numCat(Number(m))));
  }
  // Una llista de números separats per espais («90 45 19 8»): amb comes, perquè no els llegeixi xifra a xifra.
  if (/^\d+( \d+)+$/.test(dita)) dita = dita.replace(/ /g, ", ");
  // Amb dos punts al final el model s'inventa una continuació: hi posem punt.
  dita = dita.replace(/:\s*$/, ".");
  const cos = {
    contents: [{ role: "user", parts: [{ text: `${estilExtra || ""}${ESTILS[lang]}"${dita}"` }] }],
    generationConfig: {
      responseModalities: ["AUDIO"],
      speechConfig: { languageCode: lang, voiceConfig: { prebuiltVoiceConfig: { voiceName: VEU } } }
    }
  };
  const clau = process.env.GOOGLE_API_KEY || "valor-que-posa-el-proxy";
  const sortida = execFileSync(
    "curl",
    ["-s", "-f", "-X", "POST", URL_API, "-H", "Content-Type: application/json", "-H", `x-goog-api-key: ${clau}`, "--data-binary", "@-"],
    { input: JSON.stringify(cos), maxBuffer: 64 * 1024 * 1024 }
  );
  const resposta = JSON.parse(sortida.toString());
  const part = resposta.candidates?.[0]?.content?.parts?.find((p) => p.inlineData);
  if (!part) throw new Error("La resposta no porta àudio");
  const pcm = Buffer.from(part.inlineData.data, "base64");
  // PCM de 16 bits, mono, 24 kHz → MP3 mono de 48 kbps, sense silencis llargs al principi ni al final.
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-f", "s16le", "-ar", "24000", "-ac", "1", "-i", "pipe:0", "-af", RETALLA, "-b:a", "48k", desti], { input: pcm });
  return pcm.length / 48000;
}

function main() {
  const args = process.argv.slice(2);
  const sec = args.includes("--sec");
  const filtres = args.filter((a) => !a.startsWith("--"));
  if (!filtres.length) {
    console.error("Indica lliçons o curs: node tools/generar-veu.js 1r_mat-1");
    process.exit(1);
  }

  const ctx = carrega(["data/questions.js", "data/meta.js", "data/explicacions.js", "veu.js"]);
  const preguntes = vm.runInContext("QUESTIONS", ctx);
  const textPerLlegir = vm.runInContext("textPerLlegir", ctx);
  const veuLlenguaDe = vm.runInContext("veuLlenguaDe", ctx);
  const frasesTargeta = vm.runInContext("frasesTargeta", ctx);
  const explicacions = vm.runInContext("typeof EXPLICACIONS === 'undefined' ? {} : EXPLICACIONS", ctx);
  const triades = preguntes.filter((q) => filtres.some((f) => q.id === f || q.id.startsWith(f + "_") || q.curs === f));
  if (!triades.length) {
    console.error("Cap pregunta coincideix amb:", filtres.join(" "));
    process.exit(1);
  }

  // Frases a llegir, amb la mateixa llengua i el mateix text que farà servir l'app.
  const frases = new Map();
  const afegeix = (text, materia, estilExtra) => {
    if (!text) return;
    const lang = veuLlenguaDe(materia);
    if (!LLENGUES_GENERADES.has(lang)) return;
    const frase = textPerLlegir(String(text), lang);
    // A l'anglès, el model rep el text amb les «» per saber què és català
    // («How do you say «6»…» → «sis», no «six», que regalaria la resposta).
    const perModel = lang === "en-GB" && /«[^»]+»/.test(text) ? String(text).replace(/\p{Extended_Pictographic}|\uFE0F|\u200D/gu, "").replace(/\s*_{2,}\s*/g, " ... ").trim() : frase;
    if (frase && !frases.has(clauDe(lang, frase))) frases.set(clauDe(lang, frase), { dita: perModel, estilExtra });
  };
  FRASES_APP.forEach((t) => afegeix(t, "cat"));
  // Resultat de la lliçó i cadenats del camí, per a cada mida de lliçó.
  const midesLlico = {};
  triades.forEach((q) => {
    const k = `${q.curs}|${q.materia}|${q.tema}|${q.nivell}`;
    midesLlico[k] = (midesLlico[k] || 0) + 1;
  });
  ctx.MIDES = [...new Set(Object.values(midesLlico))];
  vm.runInContext(
    "MIDES.flatMap((t) => [...Array(t + 1).keys()].map((e) => fraseEncerts(e, t)).concat(frasePerSuperar(encertsPerSuperar(t)))).concat(FRASE_TORNA_HI, FRASE_TANCADA)",
    ctx
  ).forEach((t) => afegeix(t, "cat"));
  for (const q of triades) {
    afegeix(q.pregunta, q.materia);
    afegeix(q.text, q.materia);
    afegeix(q.explicacio, q.materia);
    // Les opcions de «ben escrita» no tenen 🔊 a l'app (esPreguntaOrtografia).
    if (!/ben escrit|bien escrit/i.test(q.pregunta || "")) (q.opcions || []).forEach((o) => afegeix(typeof o === "object" ? o.text : o, q.materia));
    if (q.tipus === "veritat_fals") ["Cert", "Fals"].forEach((t) => afegeix(t, "cat"));
    if (q.tipus === "resposta_escrita" || q.tipus === "test") afegeix(q.resposta_correcta, q.materia);
    if (q.tipus === "ordenar") afegeix((q.elements_ordre_correcte || []).join(" "), q.materia);
    if (q.tipus === "emparellar") afegeix("Repassa totes les parelles correctes.", "cat");
  }

  // Targetes del Professor Skhole de les lliçons triades (resum i passos),
  // amb les mateixes funcions de veu.js que fa servir l'app.
  const partsDelPas = vm.runInContext("partsDelPas", ctx);
  const temes = new Set(triades.map((q) => `${q.curs}|${q.materia}|${q.tema}`));
  for (const [clauT, e] of Object.entries(explicacions)) {
    if (!temes.has(clauT) || !e || !Array.isArray(e.passos)) continue;
    const materia = clauT.split("|")[1];
    const parts = [e.resum];
    e.passos.forEach((p) => parts.push(...partsDelPas(p, materia)));
    frasesTargeta(parts, materia).forEach((f) => afegeix(f.text, f.materia));
  }

  const index = llegeixIndex();
  // --neteja: treu de l'índex (i esborra) els àudios que ja no fa servir cap
  // frase. Només té sentit amb tots els cursos que tenen veu (ara, 1r).
  if (args.includes("--neteja")) {
    let trets = 0;
    for (const clau of Object.keys(index)) {
      if (frases.has(clau)) continue;
      const fitxer = path.join(ARREL, index[clau]);
      delete index[clau];
      trets++;
      if (!sec && !Object.values(index).includes(path.relative(ARREL, fitxer)) && fs.existsSync(fitxer)) fs.unlinkSync(fitxer);
      console.log(`${sec ? "trauria" : "tret"}: ${clau}`);
    }
    console.log(`${trets} àudios que ja no es fan servir.`);
  }
  fs.mkdirSync(DIR_AUDIO, { recursive: true });
  let nous = 0, segons = 0, errors = 0;
  for (const [clau, { dita: frase, estilExtra }] of frases) {
    const fitxer = nomFitxer(clau);
    const desti = path.join(DIR_AUDIO, fitxer);
    index[clau] = `audio/veu/${fitxer}`;
    if (fs.existsSync(desti)) continue;
    if (sec) { console.log("generaria:", frase); nous++; continue; }
    try {
      segons += genera(frase, clau.split("|")[0], desti, estilExtra);
      nous++;
      console.log(`✓ ${fitxer}  ${frase}`);
    } catch (e) {
      errors++;
      delete index[clau];
      console.error(`✗ ${frase}: ${e.message}`);
    }
  }
  if (!sec) escriuIndex(index);
  console.log(`\n${triades.length} preguntes, ${frases.size} frases, ${nous} àudios nous (${segons.toFixed(0)} s), ${errors} errors.`);
  if (errors) process.exit(1);
}

main();
