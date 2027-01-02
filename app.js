/* Repassa'l! — motor únic per a totes les apps de repàs a l'estil
   Duolingo (currículum de la Generalitat de Catalunya). Vanilla JS,
   sense dependències. Mascota: Robi, el robot ajudant. Sons generats
   amb Web Audio API. El contingut viu a data/questions.js i les
   metadades de presentació a data/meta.js — aquest fitxer només en
   conté la lògica del joc, els perfils i el rendering. */

const root = document.getElementById("app");

/* Professor Skhole: imatge amb fons transparent (img/skhole.png) i retall del cap per a avatars. */
function skholeImg(cls, full) {
  return el("img", { class: cls, src: full ? "img/skhole.png" : "img/skhole-cap.png", alt: "Professor Skhole", draggable: "false" });
}

/* Frases del Professor Skhole a l'inici (triades per Tico el 17 de desembre).
   La salutació depèn de l'hora; la ratxa i la lliçó que toca només surten
   quan tenen sentit. En obrir l'app surt la salutació; després, a l'atzar. */
const FRASES_FIXES = [
  "Equivocar-se també és aprendre.",
  "Sabies que «escola» ve del grec «skholé»? Volia dir temps lliure!",
  "Als nens de l'antiga Grècia els feien escriure en tauletes de cera."
];

function salutacioSkhole(nom, hora) {
  if (hora >= 6 && hora < 14) return `Bon dia, ${nom}! Som-hi?`;
  if (hora >= 14 && hora < 20) return `Bona tarda, ${nom}! Què aprenem avui?`;
  if (hora >= 20 && hora < 22) return `Bon vespre, ${nom}! Una lliçó curteta abans de sopar?`;
  return null;
}

function frasesSkhole() {
  const frases = [];
  const salutacio = profile ? salutacioSkhole(profile.name, new Date().getHours()) : null;
  if (salutacio) frases.push(salutacio);
  const avui = todayISO();
  const ratxaViva = state.lastPlayISO === avui || state.lastPlayISO === addDaysISO(avui, -1);
  if (ratxaViva && state.streak >= 2) frases.push(`Portes ${state.streak} dies seguits! Ets com un atleta d'Olímpia.`);
  const materia = state.ultimaMateria && subjects.find((s) => s.id === state.ultimaMateria);
  if (materia) {
    const idx = materia.lessons.findIndex((l, i) => lessonProgress(l.key).stars === 0 && isLessonUnlocked(materia, i));
    if (idx !== -1) frases.push(`Avui et toca ${materia.lessons[idx].title}. T'hi apuntes?`);
  }
  return { salutacio, totes: frases.concat(FRASES_FIXES) };
}

let fraseSkhole = null;
let salutacioFeta = false;
function triaFraseSkhole() {
  const { salutacio, totes } = frasesSkhole();
  if (salutacio && !salutacioFeta) {
    salutacioFeta = true;
    fraseSkhole = salutacio;
    return;
  }
  const altres = totes.length > 1 ? totes.filter((f) => f !== fraseSkhole) : totes;
  fraseSkhole = altres[Math.floor(Math.random() * altres.length)];
}


/* ---------------- Sound engine (Web Audio, sense fitxers externs) ---------------- */

let audioCtx = null;
const SOUND_KEY = "repassal_sound_v2";

function loadSoundPref() {
  try {
    return localStorage.getItem(SOUND_KEY) !== "off";
  } catch (e) {
    return true;
  }
}

let soundOn = loadSoundPref();

function toggleSound() {
  soundOn = !soundOn;
  try {
    localStorage.setItem(SOUND_KEY, soundOn ? "on" : "off");
  } catch (e) {}
  if (soundOn) playClick();
  render();
}

function ensureAudio() {
  if (!soundOn) return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    audioCtx = new Ctx();
  }
  if (audioCtx.state === "suspended") audioCtx.resume();
  return audioCtx;
}

function tone(freq, start, dur, type, gain) {
  const ctx = ensureAudio();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = type || "sine";
  osc.frequency.value = freq;
  g.gain.value = 0;
  osc.connect(g);
  g.connect(ctx.destination);
  const t0 = ctx.currentTime + start;
  g.gain.setValueAtTime(0, t0);
  g.gain.linearRampToValueAtTime(gain || 0.15, t0 + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.start(t0);
  osc.stop(t0 + dur + 0.03);
}

function playClick() { tone(600, 0, 0.05, "sine", 0.05); }
function playCorrect() { tone(880, 0, 0.12, "sine", 0.14); tone(1175, 0.09, 0.18, "sine", 0.14); }
function playWrong() { tone(220, 0, 0.16, "square", 0.08); tone(160, 0.11, 0.2, "square", 0.08); }
function playHint() { tone(700, 0, 0.1, "sine", 0.08); tone(950, 0.08, 0.12, "sine", 0.08); }
function playComplete(perfect) {
  const notes = perfect ? [523, 659, 784, 1047, 1319] : [523, 659, 784];
  notes.forEach((f, i) => tone(f, i * 0.11, 0.2, "triangle", 0.13));
}

/* ---------------- Perfils ---------------- */

/* Enllaç al formulari de suggeriments (Google Forms). Buit = el botó surt desactivat amb «(aviat)». */
const FEEDBACK_URL = "https://forms.gle/phFi1P81wyuumGdn8";

function feedbackButton() {
  return FEEDBACK_URL
    ? el("a", { class: "btn btn-outline btn-full feedback-btn", href: FEEDBACK_URL, target: "_blank", rel: "noopener" }, "💬 Suggeriments i errors")
    : el("button", { class: "btn btn-outline btn-full feedback-btn", disabled: "true" }, "💬 Suggeriments (aviat)");
}

const PROFILES_KEY = "repassal_profiles_v1";
const CURRENT_PROFILE_KEY = "repassal_current_profile_v1";

function loadProfiles() {
  try {
    const raw = localStorage.getItem(PROFILES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveProfiles(list) {
  localStorage.setItem(PROFILES_KEY, JSON.stringify(list));
}

function slugify(name) {
  return name
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "") || "nen";
}

function createProfile(name, curs, nivell) {
  const profiles = loadProfiles();
  let base = slugify(name) + "-" + curs;
  let id = base;
  let n = 2;
  while (profiles.some((p) => p.id === id)) {
    id = base + "-" + n;
    n++;
  }
  const profile = { id, name: name.trim(), curs, nivell: nivell || "normal", createdAt: new Date().toISOString() };
  profiles.push(profile);
  saveProfiles(profiles);
  return profile;
}

function profileNivell(p) {
  return (p && p.nivell) || "normal";
}

function nivellInfo(nivellId) {
  return NIVELLS.find((n) => n.id === nivellId) || NIVELLS.find((n) => n.id === "normal");
}

function getCurrentProfileId() {
  try {
    return localStorage.getItem(CURRENT_PROFILE_KEY);
  } catch (e) {
    return null;
  }
}

function setCurrentProfileId(id) {
  try {
    if (id) localStorage.setItem(CURRENT_PROFILE_KEY, id);
    else localStorage.removeItem(CURRENT_PROFILE_KEY);
  } catch (e) {}
}

function getProfileById(id) {
  return loadProfiles().find((p) => p.id === id) || null;
}

function cursInfo(cursId) {
  return CURSOS.find((c) => c.id === cursId) || CURSOS[0];
}

/* Cursos oberts a la prova actual. Un interruptor per curs: true = es
   pot triar i jugar; false = surt al selector en gris amb
   «🔒 Properament». Per reobrir un curs que ja té preguntes (1r, 4t,
   6è) n'hi ha prou de posar-lo a true. Fase 0 (Nadal 2026): només 5è;
   1r queda tancat perquè encara no hi ha lectura en veu alta.
   Un perfil que ja tenia un curs tancat el conserva, amb el progrés, i hi
   pot continuar jugant; només no s'hi pot canviar de nou.
   Branca fase1: 1r obert per provar la lectura en veu alta (veu.js).
   No es pot portar a main sense decisió de Tico. */
const CURSOS_OBERTS = {
  "1r": true,
  "2n": false,
  "3r": false,
  "4t": false,
  "5è": true,
  "6è": false
};

/* Cursos que encara no tenen contingut: només en guardem el nom per
   mostrar-los al selector. Quan tinguin preguntes, s'han d'afegir a
   CURSOS (data/meta.js), treure d'aquí i obrir a CURSOS_OBERTS. */
const CURSOS_PROPERAMENT = [
  { id: "2n", label: "2n de primària", edat: "7-8 anys" },
  { id: "3r", label: "3r de primària", edat: "8-9 anys" }
];

function cursObert(id) {
  return CURSOS_OBERTS[id] === true && CURSOS.some((c) => c.id === id);
}

function primerCursObert() {
  const c = CURSOS.find((x) => cursObert(x.id));
  return (c || CURSOS[0]).id;
}

/* ---------------- Contingut derivat (data/questions.js + data/meta.js) ---------------- */

function lessonKeyFor(curs, materiaId, tema, nivell) {
  const base = `${curs}::${materiaId}::${tema}`;
  return nivell && nivell !== "normal" ? `${base}::${nivell}` : base;
}

function subjectsForCurs(curs, nivell) {
  const lvl = nivell || "normal";
  const lessonsMeta = LESSON_META.filter((l) => l.curs === curs).sort((a, b) => a.ordre - b.ordre);
  const materiaOrder = [];
  lessonsMeta.forEach((l) => {
    if (!materiaOrder.includes(l.materia)) materiaOrder.push(l.materia);
  });

  return materiaOrder.map((materiaId) => {
    const meta = SUBJECTS_META.find((s) => s.materia === materiaId) || { name: materiaId, icon: "❓", color: "#999", colorDark: "#777" };
    const lessons = lessonsMeta
      .filter((l) => l.materia === materiaId)
      .map((l) => ({
        key: lessonKeyFor(curs, materiaId, l.tema, lvl),
        title: l.tema,
        icon: l.icona,
        lessonId: l.lessonId,
        curs,
        questions: QUESTIONS.filter((q) => q.curs === curs && q.materia === materiaId && q.tema === l.tema && q.nivell === lvl)
      }));
    return { id: materiaId, name: meta.name, icon: meta.icon, color: meta.color, colorDark: meta.colorDark, lessons };
  });
}

function isNivellAvailable(curs, nivellId) {
  const lessonsMeta = LESSON_META.filter((l) => l.curs === curs);
  if (lessonsMeta.length === 0) return false;
  return lessonsMeta.every(
    (l) => QUESTIONS.filter((q) => q.curs === curs && q.materia === l.materia && q.tema === l.tema && q.nivell === nivellId).length >= 5
  );
}

function nextAvailableNivell(curs, currentNivell) {
  const order = NIVELLS.map((n) => n.id);
  const idx = order.indexOf(currentNivell);
  for (let i = idx + 1; i < order.length; i++) {
    if (isNivellAvailable(curs, order[i])) return order[i];
  }
  return null;
}

/* ---------------- Estat de joc (per perfil) ---------------- */

function stateKeyFor(profileId) {
  return "repassal_state_v1__" + profileId;
}

function defaultGameState() {
  return { xp: 0, streak: 0, lastPlayISO: null, lessons: {}, obertes: {}, qstats: {}, introsSeen: {} };
}

function loadGameState(profileId) {
  try {
    const raw = localStorage.getItem(stateKeyFor(profileId));
    if (!raw) return defaultGameState();
    return Object.assign(defaultGameState(), JSON.parse(raw));
  } catch (e) {
    return defaultGameState();
  }
}

function saveGameState() {
  if (!profile) return;
  localStorage.setItem(stateKeyFor(profile.id), JSON.stringify(state));
}

/* ---------------- Navegació i estat en memòria ---------------- */

let profile = null;
let state = defaultGameState();
let subjects = [];
let nav = { view: "profile-select" };
let session = null;
let newProfileDraft = { name: "", curs: primerCursObert(), nivell: "normal" };
let editDraft = null; // { id, name, curs, nivell } mentre s'edita un perfil
let confirmaEsborrar = false;

function bootProfile() {
  const id = getCurrentProfileId();
  const found = id ? getProfileById(id) : null;
  if (found) {
    activateProfile(found, { goHomeAfter: false });
    nav = { view: "home" };
  } else {
    nav = { view: "profile-select" };
  }
}

function ensureProfileNivellValid(p) {
  if (isNivellAvailable(p.curs, profileNivell(p))) return p;
  p.nivell = "normal";
  const profiles = loadProfiles();
  const stored = profiles.find((x) => x.id === p.id);
  if (stored) {
    stored.nivell = "normal";
    saveProfiles(profiles);
  }
  return p;
}

function activateProfile(p, opts) {
  profile = p;
  ensureProfileNivellValid(profile);
  state = loadGameState(p.id);
  subjects = subjectsForCurs(p.curs, profileNivell(p));
  setCurrentProfileId(p.id);
  applyCursVisual(p.curs);
  try {
    if (window.SkoleoMesura) window.SkoleoMesura.perfilActiu(p);
  } catch (e) {
    /* res */
  }
  if (!opts || opts.goHomeAfter !== false) {
    fraseSkhole = null;
    salutacioFeta = false;
    nav = { view: "home" };
  }
}

function applyCursVisual(curs) {
  const info = cursInfo(curs);
  document.body.classList.toggle("visual-uppercase", !!(info.visual && info.visual.uppercase));
  document.body.classList.toggle("visual-gran", !!(info.visual && info.visual.mida === "gran"));
}

/* Lectura en veu alta (veu.js): només per als cursos amb "veu": true a
   CURSOS[].visual (de moment, 1r). */
// A «Quina paraula està ben escrita?» les opcions sonen igual («Gerro» i «Jerro»):
// escoltar-les no ajuda i pot confondre, així que no hi posem 🔊.
function esPreguntaOrtografia(q) {
  return /ben escrit|bien escrit/i.test(q.pregunta || "");
}

function veuActiva() {
  if (typeof veuDisponible !== "function" || !veuDisponible() || !profile) return false;
  const info = cursInfo(profile.curs);
  return !!(info.visual && info.visual.veu);
}

/* Llegeix sola l'enunciat quan surt una pregunta nova i, en respondre,
   si és correcte o la resposta bona, i l'explicació. Només un cop per
   pregunta i estat (no torna a llegir en cada render). */
function llegeixPreguntaSiCal(q) {
  if (!veuActiva()) return;
  const clau = `${session.isRepas ? "r" : "l"}|${session.idx}|${session.answered ? 1 : 0}`;
  if (session.veuClau === clau) return;
  session.veuClau = clau;
  if (!session.answered) {
    parla(q.pregunta, q.materia);
  } else {
    // Les frases de l'app són en català; la resposta i l'explicació, en la
    // llengua de la matèria.
    const frases = session.wasCorrect
      ? [{ text: "Molt bé!", materia: "cat" }]
      : [
          { text: "La resposta correcta és:", materia: "cat" },
          // «Cert», «Fals» i «Repassa totes les parelles…» són frases de l'app (en català).
          { text: correctAnswerText(q), materia: q.tipus === "veritat_fals" || q.tipus === "emparellar" ? "cat" : q.materia }
        ];
    frases.push({ text: q.explicacio, materia: q.materia });
    parla(frases);
  }
}

/* Llegeix sola una targeta (resum o pas de l'explicació) un cop cada vegada que surt. */
function llegeixTargetaSiCal(clau, parts) {
  if (!veuActiva() || typeof frasesTargeta !== "function") return;
  if (session.veuClau === clau) return;
  session.veuClau = clau;
  parla(frasesTargeta(parts, session.subjectId));
}

function switchProfile() {
  playClick();
  nav = { view: "profile-select" };
  render();
}

function selectProfile(id) {
  const p = getProfileById(id);
  if (!p) return;
  playClick();
  activateProfile(p);
  render();
}

/* Pantalla «Perfil d'X» (✏️): s'edita una còpia i només es desa amb
   «Desa els canvis». És el mateix perfil: el progrés de cada curs i nivell
   es guarda per separat i es retroba si s'hi torna. */
function obreEditaPerfil(id) {
  const p = getProfileById(id);
  if (!p) return;
  playClick();
  editDraft = { id: p.id, name: p.name, curs: p.curs, nivell: profileNivell(p) };
  confirmaEsborrar = false;
  nav = { view: "profile-edit", profileId: id };
  render();
  window.scrollTo(0, 0);
}

function tornaAPerfils() {
  playClick();
  editDraft = null;
  confirmaEsborrar = false;
  nav = { view: "profile-select" };
  render();
  window.scrollTo(0, 0);
}

function desaEditaPerfil() {
  if (!editDraft) return;
  const name = (editDraft.name || "").trim();
  if (!name) return;
  const profiles = loadProfiles();
  const p = profiles.find((x) => x.id === editDraft.id);
  if (!p) return tornaAPerfils();
  p.name = name;
  if (cursObert(editDraft.curs)) p.curs = editDraft.curs;
  p.nivell = isNivellAvailable(p.curs, editDraft.nivell) ? editDraft.nivell : "normal";
  saveProfiles(profiles);
  if (profile && profile.id === p.id) {
    profile.name = p.name;
    profile.curs = p.curs;
    profile.nivell = p.nivell;
    subjects = subjectsForCurs(p.curs, profileNivell(p));
    applyCursVisual(p.curs);
  }
  editDraft = null;
  playComplete(false);
  nav = { view: "profile-select" };
  render();
  window.scrollTo(0, 0);
}

/* Esborra un perfil i tot el que l'app hi desa al dispositiu. */
function esborraPerfil(id) {
  const profiles = loadProfiles().filter((x) => x.id !== id);
  saveProfiles(profiles);
  try {
    localStorage.removeItem(stateKeyFor(id));
    const prefix = `skoleo_vull__${id}__`;
    Object.keys(localStorage)
      .filter((k) => k.startsWith(prefix))
      .forEach((k) => localStorage.removeItem(k));
  } catch (e) {
    /* res */
  }
  if (profile && profile.id === id) {
    profile = null;
    state = defaultGameState();
    subjects = [];
    setCurrentProfileId(null);
  }
  editDraft = null;
  confirmaEsborrar = false;
  playClick();
  nav = { view: profiles.length ? "profile-select" : "profile-new" };
  render();
  window.scrollTo(0, 0);
}

/* Des de l'inici, quan proposa passar al nivell següent. */
function changeProfileNivell(id, newNivell) {
  const profiles = loadProfiles();
  const p = profiles.find((x) => x.id === id);
  if (!p || profileNivell(p) === newNivell || !isNivellAvailable(p.curs, newNivell)) return;
  p.nivell = newNivell;
  saveProfiles(profiles);
  if (profile && profile.id === id) {
    profile.nivell = newNivell;
    subjects = subjectsForCurs(profile.curs, newNivell);
  }
  playComplete(false);
  render();
}

function obreNouPerfil() {
  playClick();
  newProfileDraft = { name: "", curs: primerCursObert(), nivell: "normal" };
  nav = { view: "profile-new" };
  render();
  window.scrollTo(0, 0);
}

function submitNewProfile() {
  const name = (newProfileDraft.name || "").trim();
  if (!name) return;
  const p = createProfile(name, newProfileDraft.curs, newProfileDraft.nivell);
  newProfileDraft = { name: "", curs: primerCursObert(), nivell: "normal" };
  playComplete(false);
  activateProfile(p);
  render();
}

function goHome() {
  fraseSkhole = null;
  playClick();
  nav = { view: "home" };
  render();
}

function openSubject(subjectId) {
  playClick();
  nav = { view: "path", subjectId };
  render();
}

/* ---------------- Helpers ---------------- */

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

function addDaysISO(iso, days) {
  const d = new Date(iso + "T00:00:00");
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

function getSubject(id) {
  return subjects.find((s) => s.id === id);
}

function findLessonLocation(lessonKey) {
  for (const subject of subjects) {
    const idx = subject.lessons.findIndex((l) => l.key === lessonKey);
    if (idx !== -1) return { subject, lesson: subject.lessons[idx], idx };
  }
  return null;
}

function lessonProgress(lessonKey) {
  return state.lessons[lessonKey] || { stars: 0, bestAccuracy: 0, timesCompleted: 0 };
}

function estrellesPer(encerts, total) {
  if (!total || encerts < encertsPerSuperar(total)) return 0;
  if (encerts === total) return 3;
  return encerts / total >= 0.8 ? 2 : 1;
}

/* Skoleos que val una lliçó segons els encerts: 10 per encert i 20 més si és perfecta. */
function skoleosPer(encerts, total) {
  return encerts * 10 + (total && encerts === total ? 20 : 0);
}

/* Encerts de la millor partida d'una lliçó (es desa com a proporció). */
function millorsEncerts(prog, total) {
  return Math.round((prog.bestAccuracy || 0) * total);
}

/* La lliçó que toca fer ara: la primera oberta i encara no superada. */
function lliçoQueToca(subject) {
  return subject.lessons.find((l, i) => isLessonUnlocked(subject, i) && lessonProgress(l.key).stars === 0) || null;
}

function isLessonUnlocked(subject, idx) {
  if (state.obertes && state.obertes[subject.id]) return true;
  if (idx === 0) return true;
  const prev = subject.lessons[idx - 1];
  return lessonProgress(prev.key).stars > 0;
}

function subjectStats(subject) {
  const total = subject.lessons.length;
  const done = subject.lessons.filter((l) => lessonProgress(l.key).stars > 0).length;
  return { total, done };
}

/* >>> correcció de resposta_escrita (funcions pures, sense DOM: tools/provar-resposta.js n'extreu aquest bloc per provar-lo sense navegador) */
function normalizeAnswer(str) {
  const trimmed = String(str).trim();
  if (trimmed === "?" || trimmed === "!") return trimmed;
  let s = trimmed.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  s = s.replace(/\.\s*$/, "");
  s = s.replace(/\s*,\s*/g, ",");
  return s.replace(/\s+/g, " ").trim();
}

function splitAnswerSet(str) {
  const withCommas = normalizeAnswer(str).replace(/\bi\b/g, ",");
  return withCommas
    .split(/[,\s]+/)
    .map((s) => s.trim())
    .filter(Boolean)
    .sort();
}

function answerSetsMatch(accepted, given) {
  const sa = splitAnswerSet(accepted);
  const sb = splitAnswerSet(given);
  if (sa.length === 0 || sa.length !== sb.length) return false;
  return sa.every((v, i) => v === sb[i]);
}

// Article inicial que s'ignora en comparar (català, castellà i anglès); "l'" va enganxat al nom
const ARTICLE_INICIAL = /^(?:(?:el|la|els|les|los|las|un|una|the|an|a)\s+|l['’])/;

function treuArticleInicial(s) {
  const t = s.replace(ARTICLE_INICIAL, "");
  return t === "" ? s : t;
}

// Unitats que s'ignoren darrere d'un número (cada fila agrupa les formes equivalents)
const UNITATS_RESPOSTA = [["cm²", "cm2"], ["m²", "m2"], ["km"], ["kg"], ["cm"], ["ml"], ["m"], ["g"], ["l"], ["€", "euros", "euro"]];
const UNITATS_PERCENT = ["%", "per cent", "por ciento"];
const NUMERO_I_UNITAT = /^(-?\d+(?:[.,]\d+)*)\s*(cm²|cm2|m²|m2|km|kg|cm|ml|m|g|l|€|euros|%|per cent|por ciento)$/;

// La unitat només val si surt a l'enunciat; si hi ha "(en cm²)", val només aquesta
function unitatPermesa(q, grup) {
  const enunciat = normalizeAnswer(q.pregunta);
  const en = enunciat.match(/\(\s*en\s+([^)]+?)\s*\)/);
  const grupEn = en && UNITATS_RESPOSTA.find((g) => g.includes(en[1]));
  if (grupEn) return grupEn === grup;
  // sense lookbehind: Safari anterior a 16.4 no el suporta
  return grup.some((forma) => new RegExp("(?:^|[^\\p{L}])" + forma + "(?![\\p{L}\\p{N}'’])", "u").test(enunciat));
}

// Si la resposta és un número amb unitat, retorna només el número (o null si no s'ha de tolerar).
// "%" i "per cent" només es toleren quan la clau és un percentatge (acaba en %)
function treuUnitat(q, val) {
  const m = normalizeAnswer(val).match(NUMERO_I_UNITAT);
  if (!m) return null;
  if (UNITATS_PERCENT.includes(m[2])) return /%\s*$/.test(String(q.resposta_correcta).trim()) ? m[1] : null;
  return unitatPermesa(q, UNITATS_RESPOSTA.find((g) => g.includes(m[2]))) ? m[1] : null;
}

function respostaEscritaCorrecta(q, val) {
  if (q.conjunt) return q.respostes_acceptades.some((a) => answerSetsMatch(a, val));
  const donades = [normalizeAnswer(val)];
  const nombre = treuUnitat(q, val);
  if (nombre !== null) donades.push(nombre);
  const acceptades = q.respostes_acceptades.map((a) => treuArticleInicial(normalizeAnswer(a)));
  return donades.some((d) => acceptades.includes(treuArticleInicial(d)));
}
/* <<< fi de la correcció de resposta_escrita */

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* Mesura de les proves amb famílies (telemetria.js). Sense enllaç de
   prova no fa res; i si falla, l'app continua igual. */
function mesura(tipus, extra) {
  try {
    if (window.SkoleoMesura) window.SkoleoMesura.registra(tipus, extra);
  } catch (e) {
    /* res */
  }
}

function recordQuestionStat(id, wasCorrect) {
  mesura("resposta", { materia: session && session.subjectId, dades: { q: id, ok: !!wasCorrect, repas: !!(session && session.isRepas) } });
  if (!state.qstats) state.qstats = {};
  const s = state.qstats[id] || { seen: 0, wrong: 0, okStreak: 0, lastISO: null };
  s.seen += 1;
  if (wasCorrect) s.okStreak = (s.okStreak || 0) + 1;
  else {
    s.wrong += 1;
    s.okStreak = 0;
  }
  s.lastISO = todayISO();
  state.qstats[id] = s;
}

function updateStreakOnFinish() {
  const today = todayISO();
  if (state.lastPlayISO === today) return;
  const yesterday = addDaysISO(today, -1);
  if (state.lastPlayISO === yesterday) {
    state.streak += 1;
  } else {
    state.streak = 1;
  }
  state.lastPlayISO = today;
}

/* ---------------- Sessió de lliçó ---------------- */

function buildQueueItem(question) {
  if (question.tipus === "test") {
    const opts = question.opcions.map((text) => ({ text, isCorrect: text === question.resposta_correcta }));
    return { ...question, shuffledOptions: shuffle(opts) };
  }
  if (question.tipus === "ordenar") {
    const bank = shuffle(question.elements_ordre_correcte.map((text, i) => ({ text, origIndex: i })));
    return { ...question, orderBank: bank };
  }
  if (question.tipus === "emparellar") {
    const leftItems = question.parelles.map((p, i) => ({ text: p.a, pairIdx: i }));
    const rightItems = shuffle(question.parelles.map((p, i) => ({ text: p.b, pairIdx: i })));
    return { ...question, leftItems, rightItems };
  }
  return { ...question };
}

function startLesson(subjectId, lessonKey) {
  const subject = getSubject(subjectId);
  const lesson = subject && subject.lessons.find((l) => l.key === lessonKey);
  if (!lesson || lesson.questions.length === 0) return;
  playClick();
  session = {
    subjectId,
    lessonKey,
    queue: lesson.questions.map(buildQueueItem),
    idx: 0,
    hearts: 5,
    correctCount: 0,
    mistakes: [],
    xp: 0,
    selected: null,
    answered: false,
    wasCorrect: null,
    fillValue: "",
    hintUsed: false,
    hintDisabled: [],
    hintShown: false,
    matchState: null,
    introKey: introKeyFor(subjectId, lesson.title),
    t0: Date.now()
  };
  mesura("leccio_inici", { materia: subjectId, leccio: lesson.title, dades: { nivell: profileNivell(profile) } });
  session.showIntro = !!(session.introKey && !(state.introsSeen || {})[session.introKey]);
  nav = { view: "lesson" };
  render();
}

/* Explicació del Professor Skhole abans de la lliçó (data/intros.js). */
function introKeyFor(subjectId, title) {
  if (!profile) return null;
  const key = `${profile.curs}|${subjectId}|${title}`;
  if (explicacioDe(key)) return key;
  return typeof INTROS !== "undefined" && INTROS[key] ? key : null;
}

/* Explicació per passos (data/explicacions.js). Si una lliçó en té,
   la targeta d'inici mostra el resum i el botó «Explicació» obre els passos. */
function explicacioDe(key) {
  if (typeof EXPLICACIONS === "undefined" || !key) return null;
  const e = EXPLICACIONS[key];
  return e && Array.isArray(e.passos) && e.passos.length ? e : null;
}

function obreExplicacio(desDe) {
  if (!session) return;
  session.expl = { pas: 0, desDe };
  playClick();
  render();
}

function tancaExplicacio() {
  if (!session || !session.expl) return;
  const desDe = session.expl.desDe;
  session.expl = null;
  if (desDe === "intro") session.showIntro = true;
  playClick();
  render();
}

function canviaPas(delta) {
  const e = session && session.expl && explicacioDe(session.introKey);
  if (!e) return;
  const nou = session.expl.pas + delta;
  if (nou < 0 || nou >= e.passos.length) return;
  session.expl.pas = nou;
  render();
  window.scrollTo(0, 0);
}

function acabaExplicacio() {
  if (!session || !session.expl) return;
  const desDe = session.expl.desDe;
  session.expl = null;
  if (desDe === "intro") closeIntro();
  else {
    playClick();
    render();
  }
}

function renderExplicacio() {
  const e = explicacioDe(session.introKey);
  const subject = getSubject(session.subjectId);
  const lesson = subject && subject.lessons.find((l) => l.key === session.lessonKey);
  const n = e.passos.length;
  const i = Math.min(session.expl.pas, n - 1);
  const pas = e.passos[i];
  const ultim = i === n - 1;
  const desDeIntro = session.expl.desDe === "intro";
  llegeixTargetaSiCal(`pas|${session.introKey}|${i}`, partsDelPas(pas, session.subjectId));

  const wrap = el("div", { class: "expl-screen" });
  wrap.appendChild(
    el("div", { class: "lesson-header" }, [
      el("button", { class: "back-btn", title: "Tanca l'explicació", onclick: tancaExplicacio }, "✕"),
      el("div", { class: "expl-header-title" }, "📖 Explicació"),
      el("div", { class: "expl-count" }, `${i + 1} / ${n}`)
    ])
  );

  const card = el("div", { class: "expl-card pop" }, [
    el("div", { class: "expl-card-top" }, [
      el("div", { class: "expl-avatar" }, skholeImg("intro-img")),
      el("div", {}, [
        el("div", { class: "expl-kicker" }, lesson ? lesson.title : ""),
        el("div", { class: "expl-title" }, pas.titol)
      ])
    ]),
    el("div", { class: "expl-text" }, pas.text),
    pas.exemple ? el("div", { class: `expl-example ${pas.mono ? "mono" : ""}` }, pas.exemple) : null
  ]);
  // Lliscar el dit cap a l'esquerra o la dreta també canvia de pas.
  let x0 = null;
  card.addEventListener("touchstart", (ev) => { x0 = ev.touches[0].clientX; }, { passive: true });
  card.addEventListener("touchend", (ev) => {
    if (x0 === null) return;
    const dx = ev.changedTouches[0].clientX - x0;
    x0 = null;
    if (dx < -50) canviaPas(1);
    else if (dx > 50) canviaPas(-1);
  });

  const punts = el(
    "div",
    { class: "expl-dots" },
    e.passos.map((_, k) => el("span", { class: `expl-dot ${k === i ? "on" : ""} ${k < i ? "done" : ""}` }))
  );

  wrap.appendChild(el("div", { class: "expl-area" }, [card, punts]));

  wrap.appendChild(
    el("div", { class: "bottom-bar" }, [
      el("div", { class: "bottom-bar-inner" }, [
        el("button", { class: "btn btn-outline expl-prev", disabled: i === 0 ? "true" : undefined, onclick: () => canviaPas(-1) }, "‹ Enrere"),
        ultim
          ? el("button", { class: "btn btn-primary btn-full", onclick: acabaExplicacio }, desDeIntro ? "Comencem!" : "Torna a la pregunta")
          : el("button", { class: "btn btn-primary btn-full", onclick: () => canviaPas(1) }, "Següent ›")
      ])
    ])
  );
  return wrap;
}

function closeIntro() {
  if (!session) return;
  session.showIntro = false;
  if (!state.introsSeen) state.introsSeen = {};
  state.introsSeen[session.introKey] = true;
  saveGameState();
  playClick();
  render();
}

function renderIntro() {
  const expl = explicacioDe(session.introKey);
  llegeixTargetaSiCal(`intro|${session.introKey}`, [expl ? expl.resum : INTROS[session.introKey]]);
  const subject = getSubject(session.subjectId);
  const lesson = subject && subject.lessons.find((l) => l.key === session.lessonKey);
  const wrap = el("div", {});
  wrap.appendChild(
    el("div", { class: "lesson-header" }, [
      el("button", { class: "back-btn", onclick: surtDeLaLliço }, "✕"),
      el("div", { class: "bar-track" }, [el("div", { class: "bar-fill", style: "width:0%" })]),
      videsIcones(session.hearts)
    ])
  );
  wrap.appendChild(
    el("div", { class: "intro-area" }, [
      el("div", { class: "intro-kicker" }, lesson ? lesson.title : ""),
      el("div", { class: "intro-card pop" }, [
        el("div", { class: "intro-avatar" }, skholeImg("intro-img")),
        el("div", { class: "intro-who" }, "Professor Skhole t'explica"),
        el("div", { class: "intro-text" }, expl ? expl.resum : INTROS[session.introKey])
      ]),
      expl
        ? el("button", { class: "btn btn-outline btn-full expl-open", onclick: () => obreExplicacio("intro") }, `📖 Veure l'explicació (${expl.passos.length} passos)`)
        : null,
      el("button", { class: "btn btn-primary btn-full", onclick: closeIntro }, expl ? "Comencem!" : "Entesos, comencem!")
    ])
  );
  return wrap;
}

/* Vides: mussols d'Atena (els perduts s'adormen i queden en gris). */
function videsIcones(n) {
  const mussol = (lost) =>
    `<svg class="vida${lost ? " lost" : ""}" viewBox="0 0 24 28" width="24" height="28" aria-hidden="true">` +
    `<path class="orelles" d="M5 6l2.5 3M19 6l-2.5 3"/>` +
    `<ellipse class="cos" cx="12" cy="16.5" rx="8" ry="10"/>` +
    `<ellipse class="panxa" cx="12" cy="20" rx="4.6" ry="5.4"/>` +
    (lost
      ? `<path class="ulls-tancats" d="M6.5 13.3h4M13.5 13.3h4"/>`
      : `<circle class="ull" cx="8.6" cy="12.8" r="3"/><circle class="ull" cx="15.4" cy="12.8" r="3"/>` +
        `<circle class="nina" cx="8.9" cy="13" r="1.4"/><circle class="nina" cx="15.1" cy="13" r="1.4"/>`) +
    `<path class="bec" d="M11 15.6l1 1.6 1-1.6z"/>` +
    `</svg>`;
  let html = "";
  for (let i = 0; i < 5; i++) html += mussol(i >= n);
  return el("div", { class: "hearts", role: "img", "aria-label": `${n} vides`, html });
}

function retryLesson() {
  if (session.isRepas) startRepas(session.subjectId);
  else startLesson(session.subjectId, session.lessonKey);
}

function allLessonsCompletedAtLeast(minStars) {
  return subjects.length > 0 && subjects.every((s) => s.lessons.length > 0 && s.lessons.every((l) => lessonProgress(l.key).stars >= minStars));
}

function completedLessons(subjectFilter) {
  const result = [];
  subjects.forEach((subject) => {
    if (subjectFilter && subject.id !== subjectFilter) return;
    subject.lessons.forEach((lesson) => {
      if (lessonProgress(lesson.key).stars > 0) result.push({ subject, lesson });
    });
  });
  return result;
}

function buildRepasQueue(subjectFilter) {
  const pool = [];
  completedLessons(subjectFilter).forEach(({ lesson }) => {
    lesson.questions.forEach((q) => pool.push(q));
  });
  const stats = state.qstats || {};
  // Barregem abans d'ordenar perquè els empats (mateix wrong, mateix
  // lastISO, o cap estadística) quedin en ordre aleatori i no sempre
  // surtin les preguntes de les primeres lliçons.
  const scored = shuffle(pool).map((q) => {
    const s = stats[q.id] || { seen: 0, wrong: 0, okStreak: 0, lastISO: null };
    return { q, wrong: s.wrong || 0, okStreak: s.okStreak || 0, lastISO: s.lastISO || "" };
  });

  const notConsolidated = (s) => s.wrong > 0 && s.okStreak < 2;
  const group0 = scored.filter(notConsolidated);
  const group1 = scored.filter((s) => !notConsolidated(s));

  group0.sort((a, b) => {
    if (b.wrong !== a.wrong) return b.wrong - a.wrong;
    if (a.lastISO !== b.lastISO) return a.lastISO < b.lastISO ? -1 : 1;
    return 0;
  });
  group1.sort((a, b) => (a.lastISO < b.lastISO ? -1 : a.lastISO > b.lastISO ? 1 : 0));

  const ordered = group0.concat(group1);
  return shuffle(ordered.slice(0, 10).map((s) => s.q));
}

function startRepas(subjectFilter) {
  const queue = buildRepasQueue(subjectFilter);
  if (queue.length === 0) return;
  playClick();
  session = {
    subjectId: subjectFilter || null,
    lessonKey: null,
    isRepas: true,
    queue: queue.map(buildQueueItem),
    idx: 0,
    hearts: 5,
    correctCount: 0,
    mistakes: [],
    xp: 0,
    selected: null,
    answered: false,
    wasCorrect: null,
    fillValue: "",
    hintUsed: false,
    hintDisabled: [],
    hintShown: false,
    matchState: null,
    t0: Date.now()
  };
  mesura("leccio_inici", { materia: subjectFilter || "totes", leccio: "repas" });
  nav = { view: "lesson" };
  render();
}

function currentQuestion() {
  return session.queue[session.idx];
}

function ensureMatchState() {
  if (!session.matchState) {
    session.matchState = { selectedLeft: null, matched: new Set(), wrongFlash: null, mistakes: 0 };
  }
  return session.matchState;
}

function selectOption(index) {
  if (session.answered) return;
  if ((session.hintDisabled || []).includes(index)) return;
  session.selected = index;
  playClick();
  render();
}

function selectTF(value) {
  if (session.answered) return;
  session.selected = value;
  playClick();
  render();
}

function selectOrderToken(bankIdx) {
  if (session.answered) return;
  if (!session.selected) session.selected = [];
  if (session.selected.includes(bankIdx)) return;
  session.selected.push(bankIdx);
  playClick();
  render();
}

function removeOrderToken(posInSelected) {
  if (session.answered) return;
  session.selected.splice(posInSelected, 1);
  playClick();
  render();
}

function clickMatchLeft(pairIdx) {
  const ms = ensureMatchState();
  if (ms.matched.has(pairIdx)) return;
  ms.selectedLeft = pairIdx;
  playClick();
  render();
}

function clickMatchRight(pairIdx) {
  const q = currentQuestion();
  const ms = ensureMatchState();
  if (ms.matched.has(pairIdx) || ms.selectedLeft === null) return;

  if (ms.selectedLeft === pairIdx) {
    ms.matched.add(pairIdx);
    ms.selectedLeft = null;
    playCorrect();
    checkMatchCompletion(q, ms);
  } else {
    ms.mistakes += 1;
    ms.selectedLeft = null;
    ms.wrongFlash = pairIdx;
    playWrong();
    setTimeout(() => {
      if (session && session.matchState) {
        session.matchState.wrongFlash = null;
        render();
      }
    }, 450);
  }
  render();
}

function useHint() {
  if (session.answered || session.hintUsed) return;
  const q = currentQuestion();
  session.hintUsed = true;
  if (q.tipus === "test") {
    const disabledSoFar = session.hintDisabled || [];
    const wrongIndexes = q.shuffledOptions
      .map((o, i) => i)
      .filter((i) => !q.shuffledOptions[i].isCorrect && !disabledSoFar.includes(i));
    if (wrongIndexes.length > 0) {
      const pick = wrongIndexes[Math.floor(Math.random() * wrongIndexes.length)];
      session.hintDisabled = [...disabledSoFar, pick];
      if (session.selected === pick) session.selected = null;
    }
  } else if (q.tipus === "resposta_escrita") {
    session.hintShown = true;
  } else if (q.tipus === "ordenar") {
    const placedCount = (session.selected || []).length;
    if (placedCount < q.elements_ordre_correcte.length) {
      const bankIdx = q.orderBank.findIndex((tok) => tok.origIndex === placedCount);
      if (bankIdx !== -1 && !(session.selected || []).includes(bankIdx)) {
        if (!session.selected) session.selected = [];
        session.selected.push(bankIdx);
      }
    }
  } else if (q.tipus === "emparellar") {
    const ms = ensureMatchState();
    const remaining = q.parelles.map((p, i) => i).filter((i) => !ms.matched.has(i));
    if (remaining.length > 0) {
      const pick = remaining[Math.floor(Math.random() * remaining.length)];
      ms.matched.add(pick);
      ms.selectedLeft = null;
      checkMatchCompletion(q, ms);
    }
  }
  playHint();
  render();
}

function checkMatchCompletion(q, ms) {
  if (ms.matched.size === q.parelles.length && !session.answered) {
    session.answered = true;
    session.wasCorrect = ms.mistakes === 0;
    if (session.wasCorrect) {
      session.correctCount += 1;
      session.xp += 10;
    } else {
      session.mistakes.push({ question: q.pregunta, correctText: correctAnswerText(q), text: q.text });
    }
    recordQuestionStat(q.id, session.wasCorrect);
  }
}

function checkAnswer() {
  if (session.answered) return;
  const q = currentQuestion();
  if (q.tipus === "emparellar") return;
  let correct = false;

  if (q.tipus === "test") {
    if (session.selected === null) return;
    correct = q.shuffledOptions[session.selected].isCorrect;
  } else if (q.tipus === "veritat_fals") {
    if (session.selected === null) return;
    correct = session.selected === q.resposta_correcta;
  } else if (q.tipus === "resposta_escrita") {
    const val = (document.getElementById("fill-input") || {}).value || "";
    if (!val.trim()) return;
    session.fillValue = val;
    correct = respostaEscritaCorrecta(q, val);
  } else if (q.tipus === "ordenar") {
    if (!session.selected || session.selected.length !== q.elements_ordre_correcte.length) return;
    const assembled = session.selected.map((i) => q.orderBank[i].text).join(" ");
    correct = assembled === q.elements_ordre_correcte.join(" ");
  }

  session.answered = true;
  session.wasCorrect = correct;

  if (correct) {
    session.correctCount += 1;
    session.xp += 10;
    playCorrect();
  } else {
    session.hearts = Math.max(0, session.hearts - 1);
    session.mistakes.push({ question: q.pregunta, correctText: correctAnswerText(q), text: q.text });
    playWrong();
  }
  recordQuestionStat(q.id, correct);
  render();
}

function correctAnswerText(q) {
  if (q.tipus === "test") return q.resposta_correcta;
  if (q.tipus === "veritat_fals") return q.resposta_correcta ? "Cert" : "Fals";
  if (q.tipus === "resposta_escrita") return q.resposta_correcta;
  if (q.tipus === "ordenar") return q.elements_ordre_correcte.join(" ");
  if (q.tipus === "emparellar") return "Repassa totes les parelles correctes.";
  return "";
}

function hintForFillText(q) {
  const ans = String(q.resposta_correcta);
  const clean = ans.replace(/\s+/g, "");
  if (clean.length <= 3) {
    return `Pista: la resposta té ${clean.length} ${clean.length === 1 ? "caràcter" : "caràcters"}.`;
  }
  return `Pista: comença per «${ans[0].toUpperCase()}»`;
}

function nextQuestion() {
  session.idx += 1;
  session.selected = null;
  session.answered = false;
  session.wasCorrect = null;
  session.fillValue = "";
  session.hintUsed = false;
  session.hintDisabled = [];
  session.hintShown = false;
  session.matchState = null;

  if (session.hearts <= 0) {
    finishLesson({ outOfHearts: true });
  } else if (session.idx >= session.queue.length) {
    finishLesson();
  } else {
    render();
  }
}

/* Temps d'ús per al panell de pares (pares.js). Es compta el temps des que
   s'obre una lliçó o un repàs fins que s'acaba o se surt, amb un màxim de
   30 minuts per si el mòbil es queda obert. */
const TEMPS_MAX_S = 30 * 60;

function registraTemps(acabada) {
  if (!session || !session.t0 || session.tempsDesat) return;
  session.tempsDesat = true;
  const s = Math.min(TEMPS_MAX_S, Math.max(0, Math.round((Date.now() - session.t0) / 1000)));
  if (!s) return;
  if (!state.temps) state.temps = { total: 0, dies: {}, materies: {}, des: todayISO() };
  const t = state.temps;
  const avui = todayISO();
  t.total = (t.total || 0) + s;
  t.dies = t.dies || {};
  t.dies[avui] = (t.dies[avui] || 0) + s;
  const limit = addDaysISO(avui, -90);
  Object.keys(t.dies).forEach((d) => {
    if (d < limit) delete t.dies[d];
  });
  if (session.subjectId) {
    t.materies = t.materies || {};
    t.materies[session.subjectId] = (t.materies[session.subjectId] || 0) + s;
  }
  if (acabada && session.lessonKey && !session.isRepas) {
    if (!state.tempsLlicons) state.tempsLlicons = {};
    const l = state.tempsLlicons[session.lessonKey] || { s: 0, n: 0 };
    l.s += s;
    l.n += 1;
    state.tempsLlicons[session.lessonKey] = l;
  }
  saveGameState();
}

function surtDeLaLliço() {
  if (!session) return;
  if (typeof callaVeu === "function") callaVeu();
  const sid = session.subjectId;
  registraTemps(false);
  session = null;
  sid ? openSubject(sid) : goHome();
}

function finishLesson(opts) {
  const outOfHearts = !!(opts && opts.outOfHearts);
  registraTemps(!outOfHearts);
  const answeredCount = outOfHearts ? session.idx : session.queue.length;
  const total = session.queue.length;
  const accuracy = total ? session.correctCount / total : 0;
  let stars = 0;
  let xpEarned = session.xp;

  if (session.isRepas) {
    // Només el primer repàs de cada dia dona skoleos.
    session.repasJaPagat = state.repasPagatISO === todayISO();
    if (session.repasJaPagat) xpEarned = 0;
    else if (xpEarned > 0) state.repasPagatISO = todayISO();
    state.xp += xpEarned;
    updateStreakOnFinish();
  } else {
    stars = estrellesPer(session.correctCount, total);
    const prev = lessonProgress(session.lessonKey);
    // En repetir una lliçó només es paga el que millora la millor marca.
    const millor = millorsEncerts(prev, total);
    xpEarned = Math.max(0, skoleosPer(session.correctCount, total) - skoleosPer(millor, total));
    session.millorAbans = prev.timesCompleted > 0 ? millor : null;
    session.superada = Math.max(prev.stars, stars) > 0;
    state.ultimaMateria = session.subjectId;
    state.lessons[session.lessonKey] = {
      stars: Math.max(prev.stars, stars),
      bestAccuracy: Math.max(prev.bestAccuracy, accuracy),
      timesCompleted: prev.timesCompleted + 1
    };
    state.xp += xpEarned;
    updateStreakOnFinish();
  }
  saveGameState();

  session.finalStars = stars;
  session.finalAccuracy = accuracy;
  session.xpEarned = xpEarned;
  session.outOfHearts = outOfHearts;
  session.answeredCount = answeredCount;

  const loc = session.lessonKey ? findLessonLocation(session.lessonKey) : null;
  mesura("leccio_fi", {
    materia: session.subjectId || "totes",
    leccio: session.isRepas ? "repas" : loc && loc.lesson ? loc.lesson.title : null,
    dades: {
      encerts: session.correctCount,
      errors: session.mistakes.length,
      preguntes: total,
      respostes: answeredCount,
      estrelles: stars,
      vides: session.hearts,
      sense_vides: outOfHearts,
      durada_s: session.t0 ? Math.round((Date.now() - session.t0) / 1000) : null
    }
  });

  if (!outOfHearts) playComplete(stars === 3);

  nav = { view: "results" };
  render();
  llegeixResultat();
}

/* A 1r, llegeix el resultat i què cal fer, després del so de final de lliçó. */
function llegeixResultat() {
  if (!veuActiva() || session.isRepas) return;
  const total = session.queue.length;
  const frases = [fraseEncerts(session.correctCount, total)];
  if (!session.superada) frases.push(frasePerSuperar(encertsPerSuperar(total)), FRASE_TORNA_HI);
  const s = session;
  setTimeout(() => {
    if (session === s && nav.view === "results") parla(frases, "cat");
  }, 900);
}

function resetProgress() {
  if (!confirm(`Segur que vols esborrar tot el progrés de ${profile.name}? Aquesta acció no es pot desfer.`)) return;
  state = defaultGameState();
  saveGameState();
  goHome();
}

/* ---------------- Rendering ---------------- */

let vistaAnterior = null;
let camiMateria = null;

function render() {
  const entraAlCami = nav.view === "path" && (vistaAnterior !== "path" || camiMateria !== nav.subjectId);
  // En canviar de pantalla (per exemple, de la lliçó a l'inici) es comença
  // per dalt. El camí té el seu propi desplaçament, més avall.
  const canviaVista = vistaAnterior !== nav.view;
  vistaAnterior = nav.view;
  camiMateria = nav.subjectId;
  root.innerHTML = "";
  if (nav.view !== "lesson" && typeof callaVeu === "function") callaVeu();
  if (nav.view === "profile-select") root.appendChild(renderProfileSelect());
  else if (nav.view === "profile-new") root.appendChild(renderNouPerfil());
  else if (nav.view === "profile-edit") root.appendChild(renderEditaPerfil());
  else if (nav.view === "pares-pin") root.appendChild(renderParesPin());
  else if (nav.view === "home") root.appendChild(renderHome());
  else if (nav.view === "path") root.appendChild(renderPath());
  else if (nav.view === "lesson") root.appendChild(renderLesson());
  else if (nav.view === "results") root.appendChild(renderResults());
  else if (nav.view === "pares") root.appendChild(renderPares());

  if (canviaVista && nav.view !== "path") window.scrollTo(0, 0);

  if (nav.view === "path") {
    requestAnimationFrame(() => {
      dibuixaCami();
      if (!entraAlCami) return;
      // El camí puja de baix a dalt: en entrar, es mostra la lliçó que toca
      // (on és Skhole), no el temple. Si ja estan totes fetes, el temple.
      const seguent = document.querySelector(".lesson-node.next");
      if (seguent) seguent.scrollIntoView({ block: "center" });
      else if (!document.querySelector(".temple.reached")) {
        const nodes = document.querySelectorAll(".lesson-node");
        if (nodes.length) nodes[nodes.length - 1].scrollIntoView({ block: "center" });
      } else window.scrollTo(0, 0);
    });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(dibuixaCami);
  }
  requestAnimationFrame(() => {
    const input = document.getElementById("fill-input") || document.getElementById("profile-name-input");
    if (input) input.focus();
  });
}

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === undefined || v === null) continue;
    if (k === "class") node.className = v;
    else if (k.startsWith("on") && typeof v === "function") node.addEventListener(k.slice(2), v);
    else if (k === "html") node.innerHTML = v;
    else if (k === "value") node.value = v;
    else node.setAttribute(k, v);
  }
  (Array.isArray(children) ? children : [children]).forEach((c) => {
    if (c === null || c === undefined) return;
    node.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
  });
  return node;
}

/* ---------------- Icones pròpies (data/icones.js) ---------------- */

/* Torna l'element de la icona: l'SVG propi si n'hi ha, si no l'emoji de
   data/meta.js. Els SVG són estàtics i escrits per nosaltres. */
function iconaEl(svg, emoji, classe = "") {
  if (svg) return el("span", { class: `icona-svg ${classe}`.trim(), "aria-hidden": "true", html: svg });
  return document.createTextNode(emoji || "");
}
function iconaMateria(subject, classe) {
  const svg = typeof ICONES_MATERIA !== "undefined" ? ICONES_MATERIA[subject.id] : null;
  return iconaEl(svg, subject.icon, classe);
}
function iconaLlico(lesson) {
  const perCurs = typeof ICONES_LLICO !== "undefined" ? ICONES_LLICO[lesson.curs] : null;
  return iconaEl(perCurs ? perCurs[lesson.lessonId] : null, lesson.icon);
}
function iconaPropera(f) {
  const svg = typeof ICONES_PROPERAMENT !== "undefined" ? ICONES_PROPERAMENT[f.id] : null;
  return iconaEl(svg, f.icona);
}

/* ---------------- Logo (tauler «Logo B · Ulls al nom» del disseny) ---------------- */

/* «Skoleo» amb les dues «o» com a ulls de mussol (nina daurada). Triat per
   Tico el 17 de desembre: sense icona, perquè la capçalera no quedi plena. */
function logoSkoleo() {
  const ull = '<span class="logo-ull" aria-hidden="true"><span></span></span>';
  return el("div", { class: "brand logo", role: "img", "aria-label": "Skoleo" }, [el("span", { class: "logo-nom", html: `Sk${ull}le${ull}` })]);
}

/* ---------------- Pantalla: selecció de perfil ---------------- */

/* Avís de prova activa (telemetria.js): visible a dalt perquè les
   famílies sàpiguen en tot moment que aquest dispositiu participa en la prova. */
function provaActivaAvis() {
  if (!(window.SkoleoMesura && window.SkoleoMesura.actiu())) return null;
  if (window.SkoleoMesura.acabada()) return provaAcabadaAvis();
  return el("div", { class: "prova-activa" }, `🔬 Prova de Skoleo activa · codi de família ${window.SkoleoMesura.codi()}`);
}

/* Final de la prova (data a telemetria.js, FI_PROVA). Només ho veuen
   les famílies que tenen codi. No bloqueja res: es pot continuar
   jugant igual. Si ENQUESTA_URL té enllaç, mostra el botó de l'enquesta. */
const ENQUESTA_URL = "";
const AVIS_FI_KEY = "skoleo_avis_fi_prova_tancat";

function provaAcabadaAvis() {
  if (localStorage.getItem(AVIS_FI_KEY)) return null;
  return el("div", { class: "avis-fi-prova" }, [
    el("div", { class: "avis-fi-titol" }, "🎉 La prova de Skoleo ha acabat"),
    el(
      "div",
      { class: "avis-fi-text" },
      "Moltes gràcies per participar-hi! Podeu continuar jugant tant com vulgueu. Des d'ara l'app ja no recull cap dada d'ús."
    ),
    ENQUESTA_URL
      ? el("a", { class: "btn btn-primary btn-full", href: ENQUESTA_URL, target: "_blank", rel: "noopener" }, "📝 Responeu l'enquesta final (5 minuts)")
      : null,
    el(
      "button",
      {
        class: "btn btn-outline btn-full avis-fi-tancar",
        onclick: () => {
          localStorage.setItem(AVIS_FI_KEY, "1");
          render();
        }
      },
      "D'acord"
    )
  ]);
}

/* A l'iPhone i l'iPad, Safari pot esborrar les dades d'una web que no
   s'obre en 7 dies, i l'app afegida a la pantalla d'inici té el seu
   propi emmagatzematge. Per això, si s'obre des de Safari, recomanem
   instal·lar-la i obrir-la sempre des de la icona. */
const AVIS_IOS_KEY = "skoleo_avis_ios_tancat";

function esIOSSenseInstallar() {
  try {
    const ua = navigator.userAgent || "";
    const ios = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    const instal = window.navigator.standalone === true || (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches);
    return ios && !instal;
  } catch (e) {
    return false;
  }
}

/* A l'app instal·lada (icona de la pantalla d'inici) sense codi de prova:
   permet escriure'l a mà. Només surt en mode instal·lat i es pot tancar. */
const AVIS_CODI_KEY = "skoleo_avis_codi_tancat";

function esAppInstallada() {
  try {
    return window.navigator.standalone === true || (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches);
  } catch (e) {
    return false;
  }
}

function demanaCodiProva() {
  if (!window.SkoleoMesura || window.SkoleoMesura.actiu() || !esAppInstallada() || localStorage.getItem(AVIS_CODI_KEY) === "1") return null;
  const input = el("input", { class: "codi-prova-input", id: "codi-prova-input", maxlength: "8", autocapitalize: "characters", autocomplete: "off", placeholder: "CODI" });
  const error = el("div", { class: "codi-prova-error" }, "");
  const activa = () => {
    if (window.SkoleoMesura.estableixCodi(input.value)) {
      if (profile) window.SkoleoMesura.perfilActiu(profile);
      render();
    } else {
      error.textContent = "Aquest codi no és vàlid. Copia'l del missatge (6 lletres o xifres).";
    }
  };
  return el("div", { class: "codi-prova" }, [
    el("div", { class: "codi-prova-text" }, [
      el("strong", {}, "🔬 Participeu a la prova de Skoleo?"),
      document.createElement("br"),
      document.createTextNode("Escriviu aquí el codi de família del missatge (és al final de l'enllaç, després de «f=»).")
    ]),
    el("div", { class: "codi-prova-fila" }, [
      input,
      el("button", { class: "btn btn-primary", onclick: activa }, "Activa")
    ]),
    error,
    el("button", { class: "btn btn-outline btn-full", onclick: () => { localStorage.setItem(AVIS_CODI_KEY, "1"); render(); } }, "No participem a la prova")
  ]);
}

function avisInstallarIOS() {
  if (!esIOSSenseInstallar() || localStorage.getItem(AVIS_IOS_KEY) === "1") return null;
  return el("div", { class: "avis-ios" }, [
    el("div", { class: "avis-ios-text" }, [
      el("strong", {}, "📱 Instal·la Skoleo"),
      document.createElement("br"),
      document.createTextNode("Toca el botó de compartir ⬆️ i després «Afegeix a la pantalla d'inici». Obre-la sempre des de la icona: així no es perdrà el progrés.")
    ]),
    el("button", { class: "btn btn-outline avis-ios-btn", onclick: () => { localStorage.setItem(AVIS_IOS_KEY, "1"); render(); } }, "D'acord")
  ]);
}

/* Botons de curs i de nivell, compartits per «Nou perfil» i «Perfil d'X». */
function triaCursINivell(draft) {
  return [
    el("div", { class: "camp-label" }, "Quin curs fa?"),
    el(
      "div",
      { class: "curs-options" },
      cursosAmbProperament().map(({ c, actiu }) =>
        cursButton(c, actiu, draft.curs === c.id, () => {
          draft.curs = c.id;
          if (!isNivellAvailable(c.id, draft.nivell)) draft.nivell = "normal";
          render();
        })
      )
    ),
    el("div", { class: "camp-label" }, "Quin nivell?"),
    el(
      "div",
      { class: "curs-options nivell-options" },
      NIVELLS.map((n) => {
        const available = isNivellAvailable(draft.curs, n.id);
        return el(
          "button",
          {
            class: `curs-btn ${draft.nivell === n.id ? "selected" : ""} ${available ? "" : "disabled"}`,
            disabled: available ? undefined : "true",
            onclick: () => { draft.nivell = n.id; render(); }
          },
          [el("div", { class: "curs-btn-label" }, n.label), !available ? el("div", { class: "curs-btn-sub" }, "Aviat") : null]
        );
      })
    )
  ];
}

function capcaleraAmbTornar(titol, onBack) {
  return el("div", { class: "lesson-header pantalla-cap" }, [
    onBack ? el("button", { class: "back-btn", title: "Torna", onclick: onBack }, "←") : null,
    el("div", { class: "pantalla-titol" }, titol)
  ]);
}

/* Pantalla 1: «Qui juga avui?». Només per triar qui juga. */
function renderProfileSelect() {
  const profiles = loadProfiles();
  if (!profiles.length) return renderNouPerfil();
  const wrap = el("div", { class: "profile-screen" });

  wrap.appendChild(
    el("div", { class: "topbar" }, [
      logoSkoleo(),
      el("button", { class: "stat-pill sound-toggle", onclick: toggleSound, title: "So" }, soundOn ? "🔊" : "🔇")
    ])
  );
  wrap.appendChild(el("div", { class: "hero" }, [el("h1", {}, "Qui juga avui?")]));
  const avisIOS = avisInstallarIOS();
  if (avisIOS) wrap.appendChild(avisIOS);
  const codiProva = demanaCodiProva();
  if (codiProva) wrap.appendChild(codiProva);

  wrap.appendChild(
    el("div", { class: "mascot-box" }, [skholeImg("mascot-img"), el("div", { class: "mascot-text" }, "Toca el teu perfil per començar a jugar.")])
  );

  const list = el("div", { class: "profile-list" });
  profiles.forEach((p) => {
    const info = cursInfo(p.curs);
    const isCurrent = profile && profile.id === p.id;
    list.appendChild(
      el("div", { class: `profile-card ${isCurrent ? "current" : ""}` }, [
        el("button", { class: "profile-card-main", onclick: () => selectProfile(p.id) }, [
          el("div", { class: "profile-avatar" }, "🧒"),
          el("div", { class: "profile-info" }, [
            el("div", { class: "profile-name" }, p.name),
            el("div", { class: "profile-curs" }, `${info.label} · ${nivellInfo(profileNivell(p)).label}`),
            isCurrent ? el("div", { class: "profile-badge" }, "Jugant ara") : null
          ])
        ]),
        el("button", { class: "profile-edit-btn", title: `Edita el perfil de ${p.name}`, "aria-label": `Edita el perfil de ${p.name}`, onclick: () => obreEditaPerfil(p.id) }, "✏️"),
        el("button", { class: "profile-juga-btn", onclick: () => selectProfile(p.id) }, "▶ Juga")
      ])
    );
  });
  wrap.appendChild(list);

  wrap.appendChild(
    el("div", { class: "perfils-accions" }, [
      el("button", { class: "btn btn-outline btn-full afegeix-perfil-btn", onclick: obreNouPerfil }, "➕ Afegeix un perfil"),
      el("button", { class: "btn btn-outline btn-full", onclick: () => obrePinParesPantalla() }, `👪 ${NOM_PANELL}`)
    ])
  );
  wrap.appendChild(el("div", { class: "feedback-box" }, feedbackButton()));
  return wrap;
}

/* Pantalla 2: «Nou perfil». El botó només s'activa amb un nom. */
function renderNouPerfil() {
  const hiHaPerfils = loadProfiles().length > 0;
  const wrap = el("div", { class: "profile-screen" });
  if (hiHaPerfils) {
    wrap.appendChild(capcaleraAmbTornar("Nou perfil", tornaAPerfils));
  } else {
    wrap.appendChild(
      el("div", { class: "topbar" }, [
        logoSkoleo(),
        el("button", { class: "stat-pill sound-toggle", onclick: toggleSound, title: "So" }, soundOn ? "🔊" : "🔇")
      ])
    );
    wrap.appendChild(el("div", { class: "hero" }, [el("h1", {}, "Benvingut o benvinguda!"), el("p", {}, "Crea el teu perfil per començar.")]));
    const avisIOS = avisInstallarIOS();
    if (avisIOS) wrap.appendChild(avisIOS);
    const codiProva = demanaCodiProva();
    if (codiProva) wrap.appendChild(codiProva);
  }
  const boto = el(
    "button",
    { class: "btn btn-primary btn-full", id: "comenca-btn", onclick: submitNewProfile, disabled: newProfileDraft.name.trim() ? undefined : "true" },
    "Comença a jugar"
  );
  const nota = el("div", { class: "camp-nota", id: "comenca-nota" }, newProfileDraft.name.trim() ? "" : "El botó s'activa quan escrius el nom.");
  wrap.appendChild(
    el("div", { class: "new-profile-box" }, [
      el("div", { class: "camp-label" }, "Com es diu?"),
      el("input", {
        id: "profile-name-input",
        class: "profile-input",
        type: "text",
        maxlength: "24",
        placeholder: "Nom del nen o la nena",
        value: newProfileDraft.name,
        oninput: (e) => {
          newProfileDraft.name = e.target.value;
          const ple = !!newProfileDraft.name.trim();
          if (ple) boto.removeAttribute("disabled");
          else boto.setAttribute("disabled", "true");
          nota.textContent = ple ? "" : "El botó s'activa quan escrius el nom.";
        },
        onkeydown: (e) => { if (e.key === "Enter") submitNewProfile(); }
      }),
      ...triaCursINivell(newProfileDraft),
      el("div", { class: "camp-boto" }, [boto, nota])
    ])
  );
  if (!hiHaPerfils) wrap.appendChild(el("div", { class: "feedback-box" }, feedbackButton()));
  return wrap;
}

/* Pantalla 3: «Perfil d'X» (✏️): nom, curs i nivell del mateix perfil + esborrar. */
function renderEditaPerfil() {
  const p = getProfileById(nav.profileId);
  if (!p || !editDraft || editDraft.id !== p.id) {
    nav = { view: "profile-select" };
    return renderProfileSelect();
  }
  const wrap = el("div", { class: "profile-screen" });
  wrap.appendChild(capcaleraAmbTornar(`Perfil d${/^[aeiouàèéíòóúh]/i.test(p.name) ? "'" : "e "}${p.name}`, tornaAPerfils));
  const desa = el("button", { class: "btn btn-primary btn-full", onclick: desaEditaPerfil, disabled: editDraft.name.trim() ? undefined : "true" }, "Desa els canvis");
  wrap.appendChild(
    el("div", { class: "new-profile-box" }, [
      el("div", { class: "camp-label" }, "Nom"),
      el("input", {
        id: "profile-name-input",
        class: "profile-input",
        type: "text",
        maxlength: "24",
        value: editDraft.name,
        oninput: (e) => {
          editDraft.name = e.target.value;
          if (editDraft.name.trim()) desa.removeAttribute("disabled");
          else desa.setAttribute("disabled", "true");
        }
      }),
      ...triaCursINivell(editDraft),
      el("div", { class: "camp-nota info" }, "És el mateix perfil: no se'n crea cap de nou. El progrés de cada nivell es guarda; si tornes a Normal, el retrobes."),
      el("div", { class: "camp-boto" }, [desa, el("button", { class: "btn btn-outline btn-full", onclick: tornaAPerfils }, "Cancel·la")])
    ])
  );
  wrap.appendChild(
    el("div", { class: "esborra-zona" }, [
      el("button", { class: "esborra-perfil-btn", onclick: () => { playClick(); confirmaEsborrar = true; render(); } }, "🗑️ Esborra aquest perfil")
    ])
  );
  if (confirmaEsborrar) {
    wrap.appendChild(
      el("div", { class: "modal-fons", onclick: (e) => { if (e.target === e.currentTarget) { confirmaEsborrar = false; render(); } } }, [
        el("div", { class: "modal-caixa", role: "dialog", "aria-modal": "true" }, [
          el("div", { class: "modal-titol" }, `Esborrar el perfil d${/^[aeiouàèéíòóúh]/i.test(p.name) ? "'" : "e "}${p.name}?`),
          el("div", { class: "modal-text" }, "Se n'esborrarà tot el progrés: lliçons, estrelles, skoleos i estadístiques. No es pot desfer."),
          el("button", { class: "btn btn-danger btn-full btn-vermell", onclick: () => esborraPerfil(p.id) }, "Sí, esborra'l"),
          el("button", { class: "btn btn-outline btn-full", onclick: () => { playClick(); confirmaEsborrar = false; render(); } }, "No, torna enrere")
        ])
      ])
    );
  }
  return wrap;
}

/* ---------------- Pantalla: inici ---------------- */

/* Ratxa: una columna grega que guanya un bloc cada dia (7 dies = columna completa amb capitell). */
function streakColumn(days) {
  const n = Math.max(0, Math.min(7, days | 0));
  const sand = "#E8D2A0", night = "#0E1442", empty = "#F3F1EA";
  let svg = `<svg class="streak-col" viewBox="0 0 24 34" width="20" height="28" aria-hidden="true">`;
  // base
  svg += `<rect x="3" y="30" width="18" height="3" rx="1" fill="${n > 0 ? sand : empty}" stroke="${night}" stroke-width="1.2"/>`;
  // 5 blocs de fust (dies 2-6)
  for (let i = 0; i < 5; i++) {
    const y = 25 - i * 4.4;
    svg += `<rect x="6" y="${y}" width="12" height="4.4" fill="${n >= i + 2 ? sand : empty}" stroke="${night}" stroke-width="1"/>`;
  }
  // capitell (dia 7)
  svg += `<rect x="3" y="1" width="18" height="3.5" rx="1" fill="${n >= 7 ? sand : empty}" stroke="${night}" stroke-width="1.2"/>`;
  svg += `</svg>`;
  return svg;
}

function renderTopStats() {
  return el("div", { class: "stats-row" }, [
    Object.keys(state.obertes || {}).length ? el("div", { class: "stat-pill parent-mode-badge", title: "S'han obert totes les lliçons d'alguna assignatura des del Panell d'adults", "aria-label": "Lliçons obertes des del Panell d'adults" }, "👪") : null,
    el("div", { class: "stat-pill", title: "Ratxa de dies", html: `${streakColumn(state.streak)}<span>${state.streak}</span>` }),
    el("div", { class: "stat-pill", title: "skoleos" }, [(typeof ICONA_MONEDA !== "undefined" ? iconaEl(ICONA_MONEDA, "", "icona-moneda") : el("span", { class: "skoleo-coin" }, "S")), ` ${state.xp}`]),
    el("button", { class: "stat-pill sound-toggle", onclick: toggleSound, title: "So" }, soundOn ? "🔊" : "🔇")
  ]);
}

/* ---------------- Properament ----------------
   Funcionalitats que arribaran en properes fases, en gris. En tocar-ne
   una s'explica què serà i l'infant pot dir «Ho vull!»: queda desat al
   perfil i, si hi ha prova activa, es mesura (interes_funcio).
   No s'hi posen dates ni res que no estigui previst per a les fases 1-2. */
const PROPERAMENT = [
  {
    id: "mascotes",
    icona: "🐱🐉🦊",
    titol: "Les mascotes",
    text: "Guarda els teus skoleos! Aviat podràs adoptar un gat, un drac o una guineu, donar-li menjar i veure com creix amb tu."
  },
  {
    id: "propostes",
    icona: "📚",
    titol: "Les teves propostes",
    text: "Aviat podràs repassar el que fas a classe: la teva família hi pujarà les propostes i Skoleo et prepararà exercicis."
  },
  {
    id: "minijocs",
    icona: "🎮",
    titol: "Minijocs",
    text: "Aviat podràs fer una pausa amb minijocs. Per jugar-hi, faràs servir els skoleos que guanyes fent lliçons."
  }
];

let properamentObert = null;

function cursosAmbProperament() {
  const ordre = ["1r", "2n", "3r", "4t", "5è", "6è"];
  const tots = CURSOS.map((c) => ({ c, actiu: cursObert(c.id) })).concat(
    CURSOS_PROPERAMENT.filter((p) => !CURSOS.some((c) => c.id === p.id)).map((c) => ({ c, actiu: false }))
  );
  const pos = (id) => (ordre.indexOf(id) === -1 ? 99 : ordre.indexOf(id));
  return tots.sort((a, b) => pos(a.c.id) - pos(b.c.id));
}

function cursButton(c, actiu, selected, onPick) {
  if (!actiu) {
    return el("button", { class: `curs-btn disabled curs-properament ${selected ? "selected" : ""}`, disabled: "true" }, [
      el("div", { class: "curs-btn-label" }, c.label),
      el("div", { class: "curs-btn-sub" }, "🔒 Properament")
    ]);
  }
  return el("button", { class: `curs-btn ${selected ? "selected" : ""}`, onclick: onPick }, [
    el("div", { class: "curs-btn-label" }, c.label),
    el("div", { class: "curs-btn-sub" }, c.edat)
  ]);
}

function properamentVolKey(id) {
  return `skoleo_vull__${profile ? profile.id : "cap"}__${id}`;
}

function obrePropera(id) {
  playClick();
  properamentObert = id;
  render();
}

function tancaPropera() {
  properamentObert = null;
  render();
}

function volPropera(id) {
  localStorage.setItem(properamentVolKey(id), "1");
  mesura("interes_funcio", { dades: { funcio: id } });
  playCorrect();
  render();
}

function renderProperament() {
  const box = el("div", { class: "properament" }, [
    el("div", { class: "properament-title" }, "Properament"),
    el(
      "div",
      { class: "subject-grid properament-grid" },
      PROPERAMENT.map((f) =>
        el("button", { class: "subject-card properament-card", onclick: () => obrePropera(f.id) }, [
          el("div", { class: "icon properament-icon" }, iconaPropera(f)),
          el("div", { class: "name" }, f.titol),
          el("div", { class: "sub" }, localStorage.getItem(properamentVolKey(f.id)) === "1" ? "👍 Ho vols!" : "🔒 Aviat")
        ])
      )
    )
  ]);
  return box;
}

function renderProperamentModal() {
  const f = PROPERAMENT.find((x) => x.id === properamentObert);
  if (!f) return null;
  const jaHoVol = localStorage.getItem(properamentVolKey(f.id)) === "1";
  return el("div", { class: "properament-overlay", onclick: (e) => { if (e.target === e.currentTarget) tancaPropera(); } }, [
    el("div", { class: "properament-modal" }, [
      el("div", { class: "properament-modal-icon" }, iconaPropera(f)),
      el("h2", {}, f.titol),
      el("p", {}, f.text),
      jaHoVol
        ? el("div", { class: "properament-fet" }, "👍 Apuntat! Quan arribi, ho veuràs aquí.")
        : el("button", { class: "btn btn-primary btn-full", onclick: () => volPropera(f.id) }, "👍 Ho vull!"),
      el("button", { class: "btn btn-outline btn-full", onclick: tancaPropera }, "Tanca")
    ])
  ]);
}

function renderHome() {
  const wrap = el("div", {});
  wrap.appendChild(
    el("div", { class: "topbar" }, [
      logoSkoleo(),
      renderTopStats()
    ])
  );
  wrap.appendChild(
    el("div", { class: "hero" }, [
      el("h1", {}, `Hola, ${profile.name}!`),
      el("p", {}, `${cursInfo(profile.curs).label} · Currículum de Catalunya`)
    ])
  );
  const avisProva = provaActivaAvis();
  if (avisProva) wrap.appendChild(avisProva);
  const avisIOS = avisInstallarIOS();
  if (avisIOS) wrap.appendChild(avisIOS);
  const codiProva = demanaCodiProva();
  if (codiProva) wrap.appendChild(codiProva);

  wrap.appendChild(
    el("div", { class: "mascot-box" }, [
      skholeImg("mascot-img"),
      el("div", { class: "mascot-text" }, fraseSkhole || (triaFraseSkhole(), fraseSkhole))
    ])
  );

  const upNivell = nextAvailableNivell(profile.curs, profileNivell(profile));
  if (upNivell && allLessonsCompletedAtLeast(2)) {
    wrap.appendChild(
      el("div", { class: "level-up-box" }, [
        el("div", { class: "level-up-text" }, `Has acabat el nivell ${nivellInfo(profileNivell(profile)).label}! Vols passar a ${nivellInfo(upNivell).label}?`),
        el("button", { class: "btn btn-primary", onclick: () => changeProfileNivell(profile.id, upNivell) }, `Passa a ${nivellInfo(upNivell).label}`)
      ])
    );
  }

  if (completedLessons().length >= 3) {
    wrap.appendChild(
      el("div", { class: "whatnext-box" }, [
        el("div", { class: "whatnext-title" }, "Vols repassar el que ja has fet?"),
        el("div", { class: "whatnext-actions" }, [
          el("button", { class: "btn btn-primary", onclick: () => startRepas() }, "🔁 Repàs")
        ])
      ])
    );
  }

  const grid = el("div", { class: "subject-grid" });
  subjects.forEach((subject) => {
    const { total, done } = subjectStats(subject);
    const pct = total ? Math.round((done / total) * 100) : 0;
    const card = el(
      "button",
      { class: "subject-card pop", style: `--card-border:${subject.colorDark}`, onclick: () => openSubject(subject.id) },
      [
        el("div", { class: "icon" }, iconaMateria(subject)),
        el("div", { class: "name" }, subject.name),
        el("div", { class: "progress-track" }, [el("div", { class: "progress-fill", style: `width:${pct}%; background:${subject.color}` })]),
        el("div", { class: "sub" }, `${done}/${total}`)
      ]
    );
    grid.appendChild(card);
  });
  wrap.appendChild(grid);
  wrap.appendChild(renderProperament());

  wrap.appendChild(
    el("div", { class: "inici-botons" }, [
      el("button", { class: "btn btn-outline", onclick: switchProfile }, "👤 Canvia de perfil"),
      el("button", { class: "btn btn-outline", onclick: obrePanellDesDeInici }, `👪 ${NOM_PANELL}`)
    ])
  );
  wrap.appendChild(el("div", { class: "feedback-box" }, feedbackButton()));
  const modal = renderProperamentModal();
  if (modal) wrap.appendChild(modal);
  wrap.appendChild(
    el("div", { class: "footer-note" }, [
      document.createTextNode("Contingut basat en el currículum d'Educació Primària de la Generalitat de Catalunya."),
      document.createElement("br"),
      el("button", { class: "reset-link", onclick: resetProgress }, "Esborra el progrés")
    ])
  );

  return wrap;
}

/* ---------------- Pantalla: recorregut de lliçons ---------------- */

function renderPath() {
  const subject = getSubject(nav.subjectId);
  const wrap = el("div", {});

  wrap.appendChild(
    el("div", { class: "path-header" }, [
      el("button", { class: "back-btn", onclick: goHome }, "←"),
      el("div", { class: "path-title" }, [iconaMateria(subject, "icona-titol"), " ", subject.name]),
      el("div", { style: "flex:1" }),
      (state.obertes || {})[subject.id] ? el("div", { class: "stat-pill parent-mode-badge", title: "S'han obert totes les lliçons d'aquesta assignatura des del panell" }, "👪") : null,
      el("button", { class: "back-btn", onclick: toggleSound, title: "So" }, soundOn ? "🔊" : "🔇")
    ])
  );

  // Camí cap a la Acròpolis: la primera lliçó és a baix de tot i el temple és dalt de tot.
  const path = el("div", { class: "path path-acropolis" });
  const rows = [];
  let nextFound = false;
  subject.lessons.forEach((lesson, idx) => {
    const unlocked = isLessonUnlocked(subject, idx);
    const prog = lessonProgress(lesson.key);
    const isNext = unlocked && prog.stars === 0 && !nextFound;
    if (isNext) nextFound = true;
    const offset = idx % 2 === 0 ? "0" : idx % 4 === 1 ? "70px" : "-70px";

    const node = el(
      "button",
      {
        class: `lesson-node ${unlocked ? "" : "locked"} ${isNext ? "next" : ""}`,
        style: unlocked ? `background:${subject.color}` : "",
        onclick: (e) => (unlocked ? startLesson(subject.id, lesson.key) : avisaTancada(subject, e.currentTarget)),
        "aria-label": unlocked ? undefined : `${lesson.title}, lliçó tancada`
      },
      [
        unlocked ? iconaLlico(lesson) : document.createTextNode("🔒"),
        prog.stars > 0 ? el("div", { class: "stars" }, "⭐".repeat(prog.stars)) : null
      ]
    );

    const rowWrap = el("div", { class: "lesson-wrap", style: `transform: translateX(${offset})` }, [
      isNext ? el("div", { class: "start-bubble" }, textBombolla(lesson, prog)) : null,
      isNext ? el("img", { class: `walker ${offset === "-70px" ? "walker-right" : "walker-left"}`, src: "img/skhole.png", alt: "Professor Skhole", draggable: "false" }) : null,
      node,
      el("div", { class: "lesson-label" }, lesson.title)
    ]);
    rows.push(rowWrap);
  });

  const allDone = subject.lessons.length > 0 && subject.lessons.every((l) => lessonProgress(l.key).stars > 0);
  path.appendChild(templeCard(subject, allDone));
  rows.reverse().forEach((r) => path.appendChild(r));

  wrap.appendChild(path);

  if (completedLessons(subject.id).length >= 3) {
    wrap.appendChild(
      el("div", { class: "subject-repas-box" }, [
        el("button", { class: "btn btn-outline btn-full", onclick: () => startRepas(subject.id) }, `🔁 Repàs de ${subject.name}`)
      ])
    );
  }

  return wrap;
}

/* Bombolla de la lliçó que toca: «Vine!» si és nova; si ja s'ha provat i
   no s'ha superat, la millor marca («2/6 · Torna-hi!»). */
function textBombolla(lesson, prog) {
  if (!prog.timesCompleted) return "Vine!";
  const total = lesson.questions.length;
  return `${millorsEncerts(prog, total)}/${total} · Torna-hi!`;
}

/* En tocar un cadenat, diu quina lliçó cal superar abans. L'avís és una
   bombolla sobre el cadenat que desapareix sola. */
let avisTancadaTimer = null;
function avisaTancada(subject, node) {
  const toca = lliçoQueToca(subject);
  if (!toca) return;
  playClick();
  clearTimeout(avisTancadaTimer);
  document.querySelectorAll(".locked-bubble").forEach((b) => b.remove());
  const bombolla = el("div", { class: "locked-bubble", role: "status" }, `Primer has de superar «${toca.title}»`);
  node.parentNode.appendChild(bombolla);
  avisTancadaTimer = setTimeout(() => bombolla.remove(), 4000);
  if (veuActiva()) parla(FRASE_TANCADA, "cat");
}

/* Camí empedrat que puja de lliçó en lliçó fins al temple. Es dibuixa
   després de pintar la pantalla perquè cal saber on ha quedat cada node.
   El tram ja fet (entre dues lliçons acabades) és daurat. */
function dibuixaCami() {
  const path = document.querySelector(".path-acropolis");
  if (!path) return;
  const vell = path.querySelector(".cami-svg");
  if (vell) vell.remove();
  const pr = path.getBoundingClientRect();
  const punts = [...path.querySelectorAll(".lesson-wrap")].map((w) => {
    const n = w.querySelector(".lesson-node").getBoundingClientRect();
    return { x: n.left + n.width / 2 - pr.left, y: n.top + n.height / 2 - pr.top, fet: w.querySelector(".stars") !== null };
  });
  const temple = path.querySelector(".temple-svg");
  if (!temple || !punts.length) return;
  const tr = temple.getBoundingClientRect();
  punts.unshift({ x: tr.left + tr.width / 2 - pr.left, y: tr.bottom - pr.top - 6, fet: false });
  // Una corba en S de cada node al de sobre (de baix a dalt).
  const trams = [];
  for (let i = punts.length - 1; i > 0; i--) {
    const a = punts[i], b = punts[i - 1], m = (a.y - b.y) / 2;
    trams.push({ d: `M${a.x} ${a.y}C${a.x} ${a.y - m} ${b.x} ${b.y + m} ${b.x} ${b.y}`, fet: a.fet && b.fet });
  }
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("class", "cami-svg");
  svg.setAttribute("width", Math.round(pr.width));
  svg.setAttribute("height", Math.round(path.scrollHeight));
  svg.setAttribute("aria-hidden", "true");
  svg.innerHTML =
    trams.map((t) => `<path class="carretera-vora" d="${t.d}"/>`).join("") +
    trams.map((t) => `<path class="carretera${t.fet ? " feta" : ""}" d="${t.d}"/>`).join("") +
    trams.map((t) => `<path class="carretera-junts" d="${t.d}"/>`).join("");
  path.insertBefore(svg, path.firstChild);
}

window.addEventListener("resize", () => { if (nav && nav.view === "path") dibuixaCami(); });

/* Temple del final del camí (només decoratiu: no es pot prémer). */
function templeCard(subject, reached) {
  const sand = "#E8D2A0", night = "#0E1442";
  const cols = [14, 30, 46, 62, 78].map((x) => `<rect x="${x}" y="30" width="8" height="38" fill="${reached ? sand : "#F3F1EA"}" stroke="${night}" stroke-width="1.6"/>`).join("");
  const svg =
    `<svg viewBox="0 0 100 84" width="120" height="100" aria-hidden="true">` +
    `<polygon points="50,4 96,28 4,28" fill="${reached ? "#FFD23F" : "#F3F1EA"}" stroke="${night}" stroke-width="2" stroke-linejoin="round"/>` +
    cols +
    `<rect x="6" y="68" width="88" height="8" fill="${reached ? sand : "#F3F1EA"}" stroke="${night}" stroke-width="1.6"/>` +
    `<rect x="2" y="76" width="96" height="6" fill="${reached ? sand : "#F3F1EA"}" stroke="${night}" stroke-width="1.6"/>` +
    `</svg>`;
  const name = subject.id === "mat" ? "Temple de Pitàgores" : "Temple final";
  return el("div", { class: `temple ${reached ? "reached" : ""}`, role: "img", "aria-label": name }, [
    el("div", { class: "temple-svg", html: svg }),
    el("div", { class: "temple-name" }, name),
    el("div", { class: "temple-sub" }, reached ? "Has arribat al temple! 🎉" : "Puja fins dalt completant totes les lliçons")
  ]);
}

/* ---------------- Pantalla: lliçó en curs ---------------- */

function renderLesson() {
  if (session.expl && explicacioDe(session.introKey)) return renderExplicacio();
  if (session.showIntro) return renderIntro();
  const q = currentQuestion();
  const total = session.queue.length;
  const pct = Math.round((session.idx / total) * 100);

  const wrap = el("div", {});

  wrap.appendChild(
    el("div", { class: "lesson-header" }, [
      el("button", { class: "back-btn", onclick: surtDeLaLliço }, "✕"),
      el("div", { class: "bar-track" }, [el("div", { class: "bar-fill", style: `width:${pct}%` })]),
      session.introKey && !explicacioDe(session.introKey)
        ? el("button", { class: "intro-btn", title: "Torna a veure l'explicació", onclick: () => { session.showIntro = true; render(); } }, "📜")
        : null,
      videsIcones(session.hearts)
    ])
  );

  const qArea = el("div", { class: "question-area" });
  const kicker = el("div", { class: "q-kicker" }, `${session.isRepas ? "🔁 Repàs — " : ""}Pregunta ${session.idx + 1} de ${total}`);
  qArea.appendChild(
    explicacioDe(session.introKey)
      ? el("div", { class: "q-kicker-row" }, [
          kicker,
          el("button", { class: "expl-btn", title: "Explicació de la lliçó", onclick: () => obreExplicacio("lliçó") }, [el("span", { class: "expl-btn-ico" }, "📖"), el("span", { class: "expl-btn-txt" }, "Explicació")])
        ])
      : kicker
  );
  const ambVeu = veuActiva();
  if (q.text) {
    qArea.appendChild(
      ambVeu
        ? el("div", { class: "text-card amb-veu" }, [botoVeu(q.text, q.materia, "veu-btn-text"), document.createTextNode(q.text)])
        : el("div", { class: "text-card" }, q.text)
    );
  }
  qArea.appendChild(
    ambVeu
      ? el("div", { class: "q-text pop amb-veu" }, [botoVeu(q.pregunta, q.materia, "veu-btn-pregunta"), el("span", {}, q.pregunta)])
      : el("div", { class: "q-text pop" }, q.pregunta)
  );

  if (q.tipus === "test") {
    const opts = el("div", { class: "options" });
    q.shuffledOptions.forEach((opt, i) => {
      const isHintDisabled = (session.hintDisabled || []).includes(i);
      let cls = "option-btn";
      if (session.answered) {
        if (opt.isCorrect) cls += " correct";
        else if (i === session.selected) cls += " incorrect";
      } else {
        if (i === session.selected) cls += " selected";
        if (isHintDisabled) cls += " hint-disabled";
      }
      const boto = el(
        "button",
        { class: cls, disabled: session.answered || isHintDisabled ? "true" : undefined, onclick: () => selectOption(i) },
        [el("span", { class: "option-letter" }, "ABCD"[i] || "•"), document.createTextNode(opt.text)]
      );
      opts.appendChild(ambVeu && !esPreguntaOrtografia(q) ? el("div", { class: "option-row" }, [boto, botoVeu(opt.text, q.materia, "veu-btn-opcio")]) : boto);
    });
    qArea.appendChild(opts);
  } else if (q.tipus === "veritat_fals") {
    const opts = el("div", { class: "tf-options" });
    [
      { label: "✅ Cert", value: true },
      { label: "❌ Fals", value: false }
    ].forEach((opt) => {
      let cls = "option-btn";
      if (session.answered) {
        if (opt.value === q.resposta_correcta) cls += " correct";
        else if (opt.value === session.selected) cls += " incorrect";
      } else if (opt.value === session.selected) cls += " selected";
      opts.appendChild(
        el("button", { class: cls, disabled: session.answered ? "true" : undefined, onclick: () => selectTF(opt.value) }, opt.label)
      );
    });
    qArea.appendChild(opts);
  } else if (q.tipus === "resposta_escrita") {
    let cls = "fill-input";
    if (session.answered) cls += session.wasCorrect ? " correct" : " incorrect";
    const input = el("input", {
      id: "fill-input",
      class: cls,
      type: "text",
      inputmode: "text",
      autocomplete: "off",
      placeholder: "Escriu la resposta...",
      disabled: session.answered ? "true" : undefined,
      onkeydown: (e) => { if (e.key === "Enter") (session.answered ? nextQuestion() : checkAnswer()); }
    });
    if (session.fillValue) input.value = session.fillValue;
    qArea.appendChild(input);
    if (session.hintShown && !session.answered) {
      qArea.appendChild(el("div", { class: "hint-line" }, hintForFillText(q)));
    }
  } else if (q.tipus === "ordenar") {
    const selected = session.selected || [];
    let slotCls = "order-answer";
    if (session.answered) slotCls += session.wasCorrect ? " correct" : " incorrect";
    const answerSlot = el("div", { class: slotCls });
    if (selected.length === 0) {
      answerSlot.appendChild(el("div", { class: "order-placeholder" }, "Toca per respondre..."));
    } else {
      selected.forEach((bankIdx, pos) => {
        answerSlot.appendChild(
          el("button", { class: "order-chip placed", disabled: session.answered ? "true" : undefined, onclick: () => removeOrderToken(pos) }, q.orderBank[bankIdx].text)
        );
      });
    }
    qArea.appendChild(answerSlot);

    const bank = el("div", { class: "order-bank" });
    q.orderBank.forEach((tok, bankIdx) => {
      if (selected.includes(bankIdx)) return;
      bank.appendChild(
        el("button", { class: "order-chip", disabled: session.answered ? "true" : undefined, onclick: () => selectOrderToken(bankIdx) }, tok.text)
      );
    });
    qArea.appendChild(bank);
  } else if (q.tipus === "emparellar") {
    const ms = ensureMatchState();
    const grid = el("div", { class: "match-grid" });
    const leftCol = el("div", { class: "match-col" });
    q.leftItems.forEach((item) => {
      const isMatched = ms.matched.has(item.pairIdx);
      const isSelected = ms.selectedLeft === item.pairIdx;
      let cls = "match-item";
      if (isMatched) cls += " matched";
      else if (isSelected) cls += " selected";
      leftCol.appendChild(
        el("button", { class: cls, disabled: isMatched ? "true" : undefined, onclick: () => clickMatchLeft(item.pairIdx) }, item.text)
      );
    });
    const rightCol = el("div", { class: "match-col" });
    q.rightItems.forEach((item) => {
      const isMatched = ms.matched.has(item.pairIdx);
      let cls = "match-item";
      if (isMatched) cls += " matched";
      if (ms.wrongFlash === item.pairIdx) cls += " wrong-flash";
      rightCol.appendChild(
        el("button", { class: cls, disabled: isMatched ? "true" : undefined, onclick: () => clickMatchRight(item.pairIdx) }, item.text)
      );
    });
    grid.appendChild(leftCol);
    grid.appendChild(rightCol);
    qArea.appendChild(grid);
  }

  wrap.appendChild(qArea);
  wrap.appendChild(renderBottomBar());
  llegeixPreguntaSiCal(q);
  return wrap;
}

function renderBottomBar() {
  const q = currentQuestion();

  if (q.tipus === "emparellar" && !session.answered) {
    const ms = ensureMatchState();
    return el("div", { class: "bottom-bar" }, [
      el("div", { class: "bottom-bar-inner" }, [
        !session.hintUsed ? el("button", { class: "btn btn-hint", onclick: useHint }, "💡 Pista") : null,
        el("div", { class: "match-hint" }, `Aparella-ho tot (${ms.matched.size}/${q.parelles.length})`)
      ])
    ]);
  }

  if (!session.answered) {
    let canCheck = false;
    if (q.tipus === "test" || q.tipus === "veritat_fals") canCheck = session.selected !== null;
    else if (q.tipus === "resposta_escrita") canCheck = true;
    else if (q.tipus === "ordenar") canCheck = session.selected && session.selected.length === q.elements_ordre_correcte.length;

    const showHint = q.tipus !== "veritat_fals" && !session.hintUsed;

    return el("div", { class: "bottom-bar" }, [
      el("div", { class: "bottom-bar-inner" }, [
        showHint ? el("button", { class: "btn btn-hint", onclick: useHint }, "💡 Pista") : null,
        el("button", { class: "btn btn-primary btn-full", disabled: canCheck ? undefined : "true", onclick: checkAnswer }, "Comprova")
      ])
    ]);
  }

  const ok = session.wasCorrect;
  const bar = el("div", { class: `bottom-bar ${ok ? "state-ok" : "state-bad"}` });
  const inner = el("div", { class: "bottom-bar-inner" }, [
    el("div", { class: "feedback-text" }, [
      el("div", { class: `feedback-title ${ok ? "ok" : "bad"}` }, ok ? "Molt bé! 🎉" : "Ui, no és correcte 😕"),
      ok ? null : el("div", { class: "feedback-sub" }, `Resposta correcta: ${correctAnswerText(q)}`),
      q.explicacio ? el("div", { class: "feedback-explain" }, `💡 ${q.explicacio}`) : null
    ]),
    el("button", { class: `btn ${ok ? "btn-primary" : "btn-danger"}`, onclick: nextQuestion }, "Continua")
  ]);
  bar.appendChild(inner);
  return bar;
}

/* ---------------- Pantalla: resultats ---------------- */

/* Què cal per superar la lliçó. Si en superar-la se n'obre una altra, en diu el nom. */
function textPerSuperar(loc, total) {
  const minim = encertsPerSuperar(total);
  const idx = loc ? loc.subject.lessons.indexOf(loc.lesson) : -1;
  const seguent = idx >= 0 ? loc.subject.lessons[idx + 1] : null;
  return seguent && !isLessonUnlocked(loc.subject, idx + 1)
    ? `Per obrir «${seguent.title}» n'has d'encertar ${minim}.`
    : frasePerSuperar(minim);
}

/* En repetir una lliçó, per què els skoleos són menys (o cap). */
function notaSkoleos(total) {
  const abans = session.millorAbans;
  if (!abans) return null;
  if (abans === total) return "Ja tens tots els skoleos d'aquesta lliçó.";
  return session.correctCount > abans
    ? `Has millorat la teva marca (${abans} de ${total}): guanyes els skoleos de la diferència.`
    : `La teva millor marca és ${abans} de ${total}. Si la superes, guanyaràs més skoleos.`;
}

function renderResults() {
  const isRepas = !!session.isRepas;
  const stars = session.finalStars;
  const accuracyPct = Math.round(session.finalAccuracy * 100);
  const loc = isRepas ? null : findLessonLocation(session.lessonKey);
  const outOfHearts = session.outOfHearts;

  const emoji = outOfHearts ? "💔" : isRepas ? "🔁" : stars === 3 ? "🏆" : stars >= 1 ? "🎉" : "💪";
  const title = outOfHearts
    ? "T'has quedat sense vides!"
    : isRepas
    ? "Repàs acabat!"
    : stars === 3
    ? "Perfecte!"
    : stars >= 1
    ? "Molt bé!"
    : "Segueix practicant!";

  const wrap = el("div", { class: "results" });
  wrap.appendChild(el("div", { class: "big-emoji pop" }, [skholeImg("results-img", true), el("div", { class: "results-emoji" }, emoji)]));
  wrap.appendChild(el("h2", {}, title));
  wrap.appendChild(el("div", {}, isRepas ? "🔁 Sessió de repàs" : loc ? loc.lesson.title : ""));
  const total = session.queue.length;
  const noSuperada = !isRepas && !session.superada;
  if (outOfHearts) {
    wrap.appendChild(el("div", { class: "feedback-sub" }, `Has respost ${session.answeredCount} de ${total} preguntes.`));
  }
  if (isRepas) {
    wrap.appendChild(
      el("div", { class: "feedback-sub" }, session.repasJaPagat
        ? "Avui ja has guanyat els skoleos del repàs. Demà en podràs guanyar més!"
        : "Un repàs no canvia les estrelles ni el progrés de cap lliçó, però manté la ratxa. El primer repàs de cada dia suma skoleos.")
    );
  } else {
    wrap.appendChild(el("div", { class: "stars-row" }, "⭐".repeat(stars) + "☆".repeat(3 - stars)));
    wrap.appendChild(
      el("div", { class: `results-encerts${noSuperada ? " no-superada" : ""}` }, [
        el("strong", {}, fraseEncerts(session.correctCount, total)),
        noSuperada ? el("div", {}, textPerSuperar(loc, total)) : null
      ])
    );
    const nota = notaSkoleos(total);
    if (nota) wrap.appendChild(el("div", { class: "feedback-sub" }, nota));
  }

  wrap.appendChild(
    el("div", { class: "results-stats" }, [
      el("div", { class: "results-stat" }, [el("div", { class: "val" }, `+${session.xpEarned}`), el("div", { class: "lbl" }, "skoleos")]),
      el("div", { class: "results-stat" }, [el("div", { class: "val" }, `${accuracyPct}%`), el("div", { class: "lbl" }, "Encert")]),
      el("div", { class: "results-stat" }, [el("div", { class: "val" }, `${session.hearts}`), el("div", { class: "lbl" }, "Vides")])
    ])
  );

  if (session.mistakes.length > 0) {
    const box = el("div", { class: "mistakes-box" }, [el("h3", {}, "Repassa els errors")]);
    session.mistakes.forEach((m) => {
      box.appendChild(
        el("div", { class: "mistake-item" }, [
          m.text ? el("div", { class: "text-card text-card-small" }, m.text) : null,
          el("div", { class: "mq" }, m.question),
          el("div", { class: "ma" }, `✔ ${m.correctText}`)
        ])
      );
    });
    wrap.appendChild(box);
  }

  const surt = () => {
    const subjectId = isRepas ? session.subjectId : loc.subject.id;
    session = null;
    subjectId ? openSubject(subjectId) : goHome();
  };
  // Si no s'ha superat, el botó principal és tornar-ho a provar.
  const actions = el(
    "div",
    { class: "actions-col" },
    noSuperada
      ? [
          el("button", { class: "btn btn-primary btn-full", onclick: retryLesson }, "Torna-ho a provar"),
          el("button", { class: "btn btn-outline btn-full", onclick: surt }, "Torna al camí")
        ]
      : [
          el("button", { class: "btn btn-primary btn-full", onclick: surt }, "Continua"),
          el("button", { class: "btn btn-outline btn-full", onclick: retryLesson }, isRepas ? "Repàs un altre cop" : "Torna-ho a fer")
        ]
  );
  wrap.appendChild(actions);

  return wrap;
}

/* ---------------- Init ---------------- */
bootProfile();
render();
