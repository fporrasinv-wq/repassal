#!/usr/bin/env node
/* Genera els àudios pregravats de la lectura en veu alta (motor «mp3»
   de veu.js) amb la veu Erinome de Google (Gemini 2.5 Flash TTS).

   Ús:
     node tools/generar-veu.js 1r_mat-1 1r_cat-1   (lliçons concretes)
     node tools/generar-veu.js 1r                  (tot un curs)
     node tools/generar-veu.js --sec 1r_mat-1      (només diu què faria)

   Què llegeix: per a cada pregunta, l'enunciat, les opcions, la resposta
   correcta, l'explicació i el text de lectura; i les frases fixes de
   l'app («Molt bé!», «La resposta correcta és:»); i les targetes del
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

  const ctx = carrega(["data/questions.js", "data/explicacions.js", "veu.js"]);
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
  for (const q of triades) {
    afegeix(q.pregunta, q.materia);
    afegeix(q.text, q.materia);
    afegeix(q.explicacio, q.materia);
    (q.opcions || []).forEach((o) => afegeix(typeof o === "object" ? o.text : o, q.materia));
    if (q.tipus === "veritat_fals") ["Cert", "Fals"].forEach((t) => afegeix(t, q.materia));
    if (q.tipus === "resposta_escrita") afegeix(q.resposta_correcta, q.materia);
    if (q.tipus === "ordenar") afegeix((q.elements_ordre_correcte || []).join(" "), q.materia);
    if (q.tipus === "emparellar") afegeix("Repassa totes les parelles correctes.", q.materia);
  }

  // Targetes del Professor Skhole de les lliçons triades (resum i passos).
  const temes = new Set(triades.map((q) => `${q.curs}|${q.materia}|${q.tema}`));
  const ANGLES = "Some words in this Catalan text are English words (for example one, two, apple, hello): say those English words with English pronunciation and the rest in Catalan. ";
  for (const [clauT, e] of Object.entries(explicacions)) {
    if (!temes.has(clauT) || !e || !Array.isArray(e.passos)) continue;
    const materia = clauT.split("|")[1];
    const parts = [e.resum];
    e.passos.forEach((p) => parts.push(p.titol, p.text, p.exemple));
    // Amb frases curtes (títols), la instrucció llarga fa que el model s'inventi text: no la hi posem.
    frasesTargeta(parts, materia).forEach((f) => afegeix(f.text, f.materia, materia === "eng" && f.text.length > 25 ? ANGLES : ""));
  }

  const index = llegeixIndex();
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
