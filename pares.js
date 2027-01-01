/* Panell de pares de Skoleo.
   - PIN de 4 xifres, un per dispositiu (el creen els pares el primer cop).
   - Estadístiques del perfil amb les dades que l'app ja desa al mòbil
     (qstats, lessons) i el temps d'ús que es desa des d'aquesta versió
     (state.temps i state.tempsLlicons, vegeu registraTemps a app.js).
   - Interruptor per obrir totes les lliçons d'una assignatura (state.obertes).
   No s'envia res a cap servidor: tot es calcula al dispositiu.
   S'ha de carregar abans d'app.js; fa servir funcions d'app.js
   (el, render, loadGameState…) només quan s'hi crida. */

const PIN_PARES_KEY = "skoleo_pin_pares";
const PIN_PARES_DATA_KEY = "skoleo_pin_pares_data";
const PIN_MAX_ERRORS = 3;
const PIN_ESPERA_MS = 30000;

/* No és seguretat de veritat (tot és al mateix dispositiu): només evita
   que el PIN es llegeixi a simple vista a l'emmagatzematge. */
function hashPin(pin) {
  let h = 5381;
  const s = "skoleo:" + pin;
  for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0;
  return h.toString(36);
}

function hiHaPinPares() {
  return !!localStorage.getItem(PIN_PARES_KEY);
}

/* Estat de la caixa del PIN a la pantalla de perfils. */
/* Nom visible del panell (un sol lloc per canviar-lo). */
const NOM_PANELL = "Panell d'adults";

let pinPares = null; // { profileId, pas: "entrar"|"crear"|"confirmar"|"oblidat", input, primer, error, esperaFins }
let pinErrors = 0;
let pinBloquejatFins = 0;

/* El panell té pantalla pròpia: primer el PIN, després les estadístiques
   amb una pestanya per perfil. «tornar» diu on es torna en sortir
   (l'inici o «Qui juga avui?»). */
let paresTornar = "profile-select";

function obrePinParesPantalla(profileId) {
  const perfils = loadProfiles();
  const id = profileId || getCurrentProfileId() || (perfils[0] && perfils[0].id);
  if (!id || !getProfileById(id)) return;
  playClick();
  paresTornar = nav.view === "home" && profile ? "home" : "profile-select";
  pinPares = { profileId: id, pas: hiHaPinPares() ? "entrar" : "crear", input: "", primer: "", error: "" };
  nav = { view: "pares-pin", profileId: id };
  render();
  window.scrollTo(0, 0);
  enfocaPin();
}

/* Des de l'inici: el botó «Panell d'adults». */
function obrePanellDesDeInici() {
  obrePinParesPantalla(getCurrentProfileId());
}

function surtPanellPares() {
  playClick();
  pinPares = null;
  nav = { view: paresTornar === "home" && profile ? "home" : "profile-select" };
  render();
  window.scrollTo(0, 0);
}

function enfocaPin() {
  setTimeout(() => {
    const i = document.getElementById("pin-pares-input");
    if (i) i.focus();
  }, 30);
}

function tancaPinPares() {
  surtPanellPares();
}

function enviaPinPares() {
  if (!pinPares) return;
  const pin = (pinPares.input || "").trim();
  if (pinPares.pas !== "oblidat" && !/^\d{4}$/.test(pin)) {
    pinPares.error = "El PIN ha de tenir 4 xifres.";
    pinPares.input = "";
    playWrong();
    render();
    enfocaPin();
    return;
  }
  if (pinPares.pas === "crear") {
    pinPares = { profileId: pinPares.profileId, pas: "confirmar", input: "", primer: pin, error: "" };
    render();
    enfocaPin();
    return;
  }
  if (pinPares.pas === "confirmar") {
    if (pin !== pinPares.primer) {
      pinPares = { profileId: pinPares.profileId, pas: "crear", input: "", primer: "", error: "Els dos PIN no coincideixen. Torna a començar." };
      playWrong();
      render();
      enfocaPin();
      return;
    }
    localStorage.setItem(PIN_PARES_KEY, hashPin(pin));
    localStorage.setItem(PIN_PARES_DATA_KEY, todayISO());
    obrePanellPares(pinPares.profileId);
    return;
  }
  if (pinPares.pas === "entrar") {
    if (Date.now() < pinBloquejatFins) {
      pinPares.error = "Massa intents. Espera uns segons i torna-ho a provar.";
      pinPares.input = "";
      render();
      return;
    }
    if (hashPin(pin) === localStorage.getItem(PIN_PARES_KEY)) {
      pinErrors = 0;
      obrePanellPares(pinPares.profileId);
      return;
    }
    pinErrors += 1;
    playWrong();
    if (pinErrors >= PIN_MAX_ERRORS) {
      pinErrors = 0;
      pinBloquejatFins = Date.now() + PIN_ESPERA_MS;
      pinPares.error = "PIN incorrecte tres vegades. Espera 30 segons.";
    } else {
      pinPares.error = "PIN incorrecte.";
    }
    pinPares.input = "";
    render();
    enfocaPin();
  }
}

function pinOblidat() {
  playClick();
  if (!pinPares) return;
  pinPares = { profileId: pinPares.profileId, pas: "oblidat", input: "", primer: "", error: "" };
  render();
}

/* Esborrar el PIN tanca també les lliçons obertes pels pares a tots els
   perfils: així un nen que el reiniciï no guanya res. */
function esborraPinPares() {
  localStorage.removeItem(PIN_PARES_KEY);
  localStorage.removeItem(PIN_PARES_DATA_KEY);
  loadProfiles().forEach((p) => {
    const st = loadGameState(p.id);
    if (st.obertes && Object.keys(st.obertes).length) {
      st.obertes = {};
      localStorage.setItem(stateKeyFor(p.id), JSON.stringify(st));
      if (profile && profile.id === p.id) state.obertes = {};
    }
  });
  pinPares = { profileId: pinPares ? pinPares.profileId : null, pas: "crear", input: "", primer: "", error: "" };
  playClick();
  render();
  enfocaPin();
}

function caixaPinPares() {
  if (!pinPares) return null;
  const pas = pinPares.pas;
  if (pas === "oblidat") {
    return el("div", { class: "curs-edit-box parent-challenge-box" }, [
      el("div", { class: "curs-edit-label" }, "Vols esborrar el PIN i crear-ne un de nou?"),
      el("div", { class: "pin-nota" }, "Les estadístiques no s'esborren. Les lliçons obertes des del panell es tornaran a tancar a tots els perfils."),
      el("div", { class: "parent-challenge-actions" }, [
        el("button", { class: "btn btn-danger", onclick: esborraPinPares }, "Esborra el PIN"),
        el("button", { class: "reset-link", onclick: () => { playClick(); pinPares.pas = "entrar"; render(); enfocaPin(); } }, "Cancel·la")
      ])
    ]);
  }
  const titol =
    pas === "crear"
      ? "Crea un PIN de 4 xifres. Serveix per a tots els perfils d'aquest dispositiu. Que no el vegin els nens."
      : pas === "confirmar"
        ? "Torna a escriure el PIN per confirmar-lo."
        : "Escriu el PIN per entrar.";
  return el("div", { class: "curs-edit-box parent-challenge-box" }, [
    el("div", { class: "curs-edit-label" }, titol),
    el("input", {
      id: "pin-pares-input",
      class: "profile-input parent-challenge-input pin-input",
      type: "password",
      inputmode: "numeric",
      pattern: "[0-9]*",
      maxlength: "4",
      autocomplete: "off",
      value: pinPares.input,
      oninput: (e) => {
        pinPares.input = e.target.value.replace(/\D/g, "").slice(0, 4);
        e.target.value = pinPares.input;
      },
      onkeydown: (e) => {
        if (e.key === "Enter") enviaPinPares();
      }
    }),
    pinPares.error ? el("div", { class: "parent-challenge-error" }, pinPares.error) : null,
    el("div", { class: "parent-challenge-actions" }, [
      el("button", { class: "btn btn-primary", onclick: enviaPinPares }, pas === "entrar" ? "Entra" : "Següent"),
      pas === "entrar" ? el("button", { class: "reset-link", onclick: pinOblidat }, "He oblidat el PIN") : null
    ])
  ]);
}

function renderParesPin() {
  if (!pinPares) {
    nav = { view: "profile-select" };
    return renderProfileSelect();
  }
  const wrap = el("div", { class: "pares-screen" });
  wrap.appendChild(
    el("div", { class: "lesson-header pantalla-cap" }, [
      el("button", { class: "back-btn", title: "Torna", onclick: surtPanellPares }, "←"),
      el("div", { class: "pantalla-titol" }, `👪 ${NOM_PANELL}`)
    ])
  );
  wrap.appendChild(el("div", { class: "pares-area" }, [caixaPinPares()]));
  return wrap;
}

/* ---------------- Panell ---------------- */

function obrePanellPares(profileId) {
  pinPares = null;
  playClick();
  try {
    mesura("interes_funcio", { dades: { funcio: "panell_pares" } });
  } catch (e) {
    /* res */
  }
  nav = { view: "pares", profileId };
  render();
  window.scrollTo(0, 0);
}

function tancaPanellPares() {
  surtPanellPares();
}

function canviaPestanyaPares(id) {
  playClick();
  nav = { view: "pares", profileId: id };
  render();
}

function canviaObertaPares(profileId, materiaId, oberta) {
  const st = loadGameState(profileId);
  if (!st.obertes) st.obertes = {};
  if (oberta) st.obertes[materiaId] = true;
  else delete st.obertes[materiaId];
  localStorage.setItem(stateKeyFor(profileId), JSON.stringify(st));
  if (profile && profile.id === profileId) state.obertes = Object.assign({}, st.obertes);
  playClick();
  render();
}

function formatTemps(segons) {
  const s = Math.max(0, Math.round(segons || 0));
  if (s < 60) return `${s} s`;
  const m = Math.floor(s / 60);
  if (m < 60) return `${m} min${s % 60 && m < 10 ? ` ${s % 60} s` : ""}`;
  const h = Math.floor(m / 60);
  return `${h} h ${m % 60} min`;
}

function formatData(iso) {
  if (!iso) return "—";
  const [y, mo, d] = iso.split("-");
  return `${d}/${mo}/${y}`;
}

function percent(enc, total) {
  return total ? Math.round((enc / total) * 100) : null;
}

/* Calcula totes les dades del panell per a un perfil. */
function estadistiquesPares(p) {
  const st = loadGameState(p.id);
  const qstats = st.qstats || {};
  const nivell = profileNivell(p);
  const materies = subjectsForCurs(p.curs, nivell);
  const temps = st.temps || { total: 0, dies: {}, materies: {} };
  const tempsLl = st.tempsLlicons || {};

  const perMateria = materies.map((s) => {
    const preg = QUESTIONS.filter((q) => q.curs === p.curs && q.materia === s.id);
    let vistes = 0;
    let errades = 0;
    preg.forEach((q) => {
      const x = qstats[q.id];
      if (x) {
        vistes += x.seen || 0;
        errades += x.wrong || 0;
      }
    });
    const fetes = s.lessons.filter((l) => ((st.lessons || {})[l.key] || {}).stars > 0).length;
    const estrelles = s.lessons.reduce((a, l) => a + (((st.lessons || {})[l.key] || {}).stars || 0), 0);
    const vegades = s.lessons.reduce((a, l) => a + (((st.lessons || {})[l.key] || {}).timesCompleted || 0), 0);
    return {
      id: s.id,
      nom: s.name,
      icona: s.icon,
      color: s.color,
      respostes: vistes,
      encerts: vistes - errades,
      pct: percent(vistes - errades, vistes),
      fetes,
      total: s.lessons.length,
      estrelles,
      vegades,
      temps: (temps.materies || {})[s.id] || 0,
      oberta: !!(st.obertes || {})[s.id]
    };
  });

  const ambDades = perMateria.filter((m) => m.respostes >= 6);
  let costa = null;
  let millor = null;
  if (ambDades.length >= 2) {
    costa = ambDades.reduce((a, b) => (b.pct < a.pct ? b : a));
    millor = ambDades.reduce((a, b) => (b.pct > a.pct ? b : a));
    if (costa.pct === millor.pct) costa = millor = null;
  }
  const mesPracticada = perMateria.filter((m) => m.respostes > 0).reduce((a, b) => (!a || b.respostes > a.respostes ? b : a), null);

  // Preguntes que encara li costen: fallades com a mínim una vegada i que
  // no ha encertat les dues últimes vegades.
  const qPerId = {};
  QUESTIONS.forEach((q) => {
    if (q.curs === p.curs) qPerId[q.id] = q;
  });
  const fallades = Object.entries(qstats)
    .filter(([id, x]) => qPerId[id] && (x.wrong || 0) > 0 && (x.okStreak || 0) < 2)
    .map(([id, x]) => ({ q: qPerId[id], wrong: x.wrong, seen: x.seen }))
    .sort((a, b) => b.wrong - a.wrong || b.wrong / b.seen - a.wrong / a.seen)
    .slice(0, 5);

  // Temps per lliçó (només lliçons acabades, des que es desa el temps).
  const titolPerClau = {};
  ["normal", "dificil"].forEach((lvl) => {
    if (!isNivellAvailable(p.curs, lvl)) return;
    subjectsForCurs(p.curs, lvl).forEach((s) =>
      s.lessons.forEach((l) => {
        titolPerClau[l.key] = { titol: l.title, icona: s.icon, nivell: lvl };
      })
    );
  });
  const llicons = Object.entries(tempsLl)
    .filter(([k, v]) => titolPerClau[k] && v.n > 0)
    .map(([k, v]) => Object.assign({ mitjana: v.s / v.n, n: v.n }, titolPerClau[k]))
    .sort((a, b) => b.mitjana - a.mitjana);
  const totalN = llicons.reduce((a, l) => a + l.n, 0);
  const mitjanaGeneral = totalN ? llicons.reduce((a, l) => a + l.mitjana * l.n, 0) / totalN : null;

  const avui = todayISO();
  let set = 0;
  for (let i = 0; i < 7; i++) set += (temps.dies || {})[addDaysISO(avui, -i)] || 0;
  const respostesTotals = perMateria.reduce((a, m) => a + m.respostes, 0);
  const encertsTotals = perMateria.reduce((a, m) => a + m.encerts, 0);

  return {
    st,
    perMateria,
    costa,
    millor,
    mesPracticada,
    fallades,
    llicons,
    mitjanaGeneral,
    tempsAvui: (temps.dies || {})[avui] || 0,
    tempsSetmana: set,
    tempsTotal: temps.total || 0,
    tempsDes: temps.des || null,
    pctGeneral: percent(encertsTotals, respostesTotals),
    respostesTotals,
    lliconsFetes: perMateria.reduce((a, m) => a + m.fetes, 0),
    lliconsTotals: perMateria.reduce((a, m) => a + m.total, 0)
  };
}

function renderPares() {
  const p = getProfileById(nav.profileId);
  if (!p) {
    nav = { view: "profile-select" };
    return renderProfileSelect();
  }
  const e = estadistiquesPares(p);
  const wrap = el("div", { class: "pares-screen" });

  wrap.appendChild(
    el("div", { class: "lesson-header" }, [
      el("button", { class: "back-btn", title: "Surt del panell", onclick: tancaPanellPares }, "←"),
      el("div", { class: "pares-title" }, `👪 ${NOM_PANELL}`)
    ])
  );
  wrap.appendChild(
    el(
      "div",
      { class: "pares-pestanyes", role: "tablist" },
      loadProfiles().map((x) =>
        el(
          "button",
          { class: `pares-pestanya ${x.id === p.id ? "on" : ""}`, role: "tab", "aria-selected": x.id === p.id ? "true" : "false", onclick: () => canviaPestanyaPares(x.id) },
          x.name
        )
      )
    )
  );

  const area = el("div", { class: "pares-area" });
  wrap.appendChild(area);

  if (!e.respostesTotals) {
    area.appendChild(el("div", { class: "pares-buit" }, `${p.name} encara no ha respost cap pregunta en aquest dispositiu. Quan jugui, aquí veureu com li va.`));
  }

  // Resum general
  area.appendChild(
    el("div", { class: "pares-grid" }, [
      xifra("Encerts", e.pctGeneral === null ? "—" : `${e.pctGeneral} %`, `${e.respostesTotals} respostes`),
      xifra("Lliçons fetes", `${e.lliconsFetes} de ${e.lliconsTotals}`, nivellInfo(profileNivell(p)).label),
      xifra("Temps avui", formatTemps(e.tempsAvui), `Últims 7 dies: ${formatTemps(e.tempsSetmana)}`),
      xifra("Ratxa", `${e.st.streak || 0} ${e.st.streak === 1 ? "dia" : "dies"}`, `Últim dia: ${formatData(e.st.lastPlayISO)}`)
    ])
  );

  // Destacats
  const destacats = [];
  if (e.costa) destacats.push(destacat("🧗", "Li costa més", `${e.costa.icona} ${e.costa.nom}`, `${e.costa.pct} % d'encerts`));
  if (e.millor) destacats.push(destacat("🌟", "On va millor", `${e.millor.icona} ${e.millor.nom}`, `${e.millor.pct} % d'encerts`));
  if (e.mesPracticada) destacats.push(destacat("🔁", "La que més practica", `${e.mesPracticada.icona} ${e.mesPracticada.nom}`, `${e.mesPracticada.respostes} respostes`));
  if (e.llicons.length) {
    const l = e.llicons[0];
    destacats.push(destacat("⏱️", "La lliçó que més temps li porta", `${l.icona} ${l.titol}`, `${formatTemps(l.mitjana)} de mitjana`));
  }
  if (destacats.length) area.appendChild(el("div", { class: "pares-destacats" }, destacats));

  // Per assignatura
  area.appendChild(el("h3", { class: "pares-h" }, "Per assignatura"));
  area.appendChild(
    el(
      "div",
      { class: "pares-materies" },
      e.perMateria.map((m) =>
        el("div", { class: "pares-materia" }, [
          el("div", { class: "pares-materia-top" }, [
            el("span", { class: "pares-materia-icona" }, m.icona),
            el("span", { class: "pares-materia-nom" }, m.nom),
            el("span", { class: "pares-materia-pct" }, m.pct === null ? "—" : `${m.pct} % d'encerts`)
          ]),
          // La barra és l'avanç (lliçons acabades); el percentatge de dalt són
          // els encerts de les respostes, que és una altra cosa.
          el("div", { class: "pares-barra" }, [el("div", { class: "pares-barra-ple", style: `width:${m.total ? Math.round((m.fetes / m.total) * 100) : 0}%;background:${m.color}` })]),
          el(
            "div",
            { class: "pares-materia-info" },
            `${m.fetes} de ${m.total} lliçons · ${m.respostes} ${m.respostes === 1 ? "resposta" : "respostes"} · ${m.estrelles} ⭐ · ${formatTemps(m.temps)}`
          )
        ])
      )
    )
  );

  // Preguntes que li costen
  area.appendChild(el("h3", { class: "pares-h" }, "Preguntes que encara li costen"));
  if (e.fallades.length) {
    area.appendChild(
      el(
        "div",
        { class: "pares-fallades" },
        e.fallades.map((f) => {
          const mat = e.perMateria.find((m) => m.id === f.q.materia);
          return el("div", { class: "pares-fallada" }, [
            el("div", { class: "pares-fallada-q" }, f.q.pregunta),
            el("div", { class: "pares-fallada-info" }, `${mat ? mat.icona + " " + mat.nom : ""} · ${f.q.tema} · fallada ${f.wrong} de ${f.seen} ${f.seen === 1 ? "vegada" : "vegades"}`)
          ]);
        })
      )
    );
  } else {
    area.appendChild(el("div", { class: "pares-nota" }, "Cap de moment. Aquí sortiran les preguntes que falli i que encara no hagi encertat dues vegades seguides."));
  }

  // Temps per lliçó
  area.appendChild(el("h3", { class: "pares-h" }, "Temps per lliçó"));
  if (e.llicons.length) {
    area.appendChild(el("div", { class: "pares-nota" }, `Mitjana per lliçó acabada: ${formatTemps(e.mitjanaGeneral)}.`));
    area.appendChild(
      el(
        "div",
        { class: "pares-llicons" },
        e.llicons.slice(0, 5).map((l) =>
          el("div", { class: "pares-llico" }, [
            el("span", { class: "pares-llico-nom" }, `${l.icona} ${l.titol}${l.nivell === "dificil" ? " (Difícil)" : ""}`),
            el("span", { class: "pares-llico-t" }, `${formatTemps(l.mitjana)}${l.n > 1 ? ` · ${l.n} cops` : ""}`)
          ])
        )
      )
    );
  } else {
    area.appendChild(el("div", { class: "pares-nota" }, "Encara no hi ha dades. El temps es compta des d'aquesta versió de l'app, quan acaba una lliçó."));
  }

  // Obrir lliçons
  area.appendChild(el("h3", { class: "pares-h" }, "Obrir lliçons"));
  area.appendChild(
    el(
      "div",
      { class: "pares-nota" },
      "Normalment cada lliçó s'obre quan s'aprova l'anterior. Si a classe treballen un tema que encara no té obert, podeu obrir totes les lliçons d'una assignatura."
    )
  );
  area.appendChild(
    el(
      "div",
      { class: "pares-obrir" },
      e.perMateria.map((m) =>
        el("label", { class: "pares-switch" }, [
          el("span", {}, `${m.icona} ${m.nom}`),
          el("input", {
            type: "checkbox",
            checked: m.oberta ? "checked" : undefined,
            onchange: (ev) => canviaObertaPares(p.id, m.id, ev.target.checked)
          })
        ])
      )
    )
  );

  const dataPin = localStorage.getItem(PIN_PARES_DATA_KEY);
  area.appendChild(
    el("div", { class: "pares-peu" }, [
      el(
        "div",
        {},
        `Aquestes dades només són en aquest dispositiu i en aquest perfil; no s'envien a ningú.${
          e.tempsDes ? ` El temps es compta des del ${formatData(e.tempsDes)}.` : ""
        }${dataPin ? ` PIN creat el ${formatData(dataPin)}.` : ""}`
      ),
      el("button", { class: "btn btn-outline btn-full", onclick: tancaPanellPares }, "Surt del panell")
    ])
  );
  return wrap;
}

function xifra(etiqueta, valor, sub) {
  return el("div", { class: "pares-xifra" }, [
    el("div", { class: "pares-xifra-lbl" }, etiqueta),
    el("div", { class: "pares-xifra-val" }, valor),
    sub ? el("div", { class: "pares-xifra-sub" }, sub) : null
  ]);
}

function destacat(icona, etiqueta, valor, sub) {
  return el("div", { class: "pares-destacat" }, [
    el("div", { class: "pares-destacat-ico" }, icona),
    el("div", {}, [el("div", { class: "pares-destacat-lbl" }, etiqueta), el("div", { class: "pares-destacat-val" }, valor), el("div", { class: "pares-destacat-sub" }, sub)])
  ]);
}
