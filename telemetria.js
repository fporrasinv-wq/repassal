/* Mesura d'ús per a les proves amb famílies (fase 0).

   Principis:
   - Només s'envia res si l'app s'ha obert amb un enllaç personal de
     prova (?f=CODI). Sense codi, totes les funcions d'aquest fitxer no
     fan res i l'app funciona exactament igual que abans.
   - El codi de família és anònim. No s'envia mai el nom del perfil, ni
     el que l'infant escriu a les respostes, ni cap identificador del
     dispositiu. Cada perfil s'identifica amb un número aleatori.
   - Els esdeveniments es desen en una cua local i s'envien en lots a
     la taula `esdeveniments` de Supabase (UE). Si no hi ha connexió es
     reintenta més tard. Cap error d'aquest fitxer pot aturar l'app.
   - Per desactivar la mesura en un dispositiu: obrir l'app amb ?f=off.
   - La prova té una data de final (FI_PROVA). A partir d'aquell moment
     ja no es registra res de nou (només s'acaba d'enviar el que hagués
     quedat a la cua) i l'app mostra l'avís de final de prova.

   La base de dades només accepta insercions amb un codi actiu i ningú
   no pot llegir-ne les dades des de fora (vegeu documentos/mesura-proves.md). */

(function () {
  const URL_API = "https://frsbzifciaqvtrefohcc.supabase.co/rest/v1/esdeveniments";
  const CLAU_PUBLICA = "sb_publishable_L0hTrK4_bCswqFucnm-ASw_MwFJFrhV";
  const VERSIO = "f0-2026-12";

  const CLAU_CODI = "skoleo_codi_familia";
  const CLAU_PERFILS = "skoleo_perfils_anonims";
  const CLAU_CUA = "skoleo_cua_mesura";
  const MAX_CUA = 500;
  const MAX_LOT = 50;
  const MAX_ERRORS_SESSIO = 10;
  const PAUSA_NOVA_OBERTURA_MS = 30 * 60 * 1000;

  // Final de la prova de la fase 0: 8 de gener de 2027 a les 00:00, hora de Catalunya.
  const FI_PROVA = new Date("2027-01-08T00:00:00+01:00");

  const TIPUS = ["obrir", "tancar", "leccio_inici", "leccio_fi", "resposta", "error_app", "interes_funcio"];

  function llegeix(clau, perDefecte) {
    try {
      const raw = localStorage.getItem(clau);
      return raw ? JSON.parse(raw) : perDefecte;
    } catch (e) {
      return perDefecte;
    }
  }

  function desa(clau, valor) {
    try {
      localStorage.setItem(clau, JSON.stringify(valor));
    } catch (e) {
      /* emmagatzematge ple o bloquejat: no fem res */
    }
  }

  /* ---- Codi de família: ve de l'enllaç i es recorda al dispositiu ---- */

  function llegeixCodiDeLEnllac() {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.has("f")) {
        const valor = (params.get("f") || "").trim().toUpperCase();
        if (valor === "OFF") {
          localStorage.removeItem(CLAU_CODI);
          localStorage.removeItem(CLAU_CUA);
        } else if (/^[A-Z0-9]{4,8}$/.test(valor)) {
          desa(CLAU_CODI, valor);
        }
      }
      // La barra d'adreces mostra sempre ?f=CODI si el dispositiu en té un
      // (i res si no): si la família afegeix l'app a la pantalla d'inici, la
      // icona obre aquesta adreça i el codi arriba també a l'app instal·lada,
      // que a l'iPhone no comparteix emmagatzematge amb Safari.
      const desat = llegeix(CLAU_CODI, null);
      params.delete("f");
      if (typeof desat === "string" && /^[A-Z0-9]{4,8}$/.test(desat)) params.set("f", desat);
      const resta = params.toString();
      const nova = window.location.pathname + (resta ? "?" + resta : "") + window.location.hash;
      if (nova !== window.location.pathname + window.location.search + window.location.hash) {
        window.history.replaceState(null, "", nova);
      }
    } catch (e) {
      /* res */
    }
  }

  llegeixCodiDeLEnllac();

  /* Algunes versions de l'iPhone, en afegir l'app a la pantalla d'inici,
     obren la icona sense el ?f=CODI. Per reforçar-ho, si el dispositiu té
     codi, substituïm el manifest per un d'igual però amb start_url que
     porta el codi. Si el navegador no ho fa servir, no passa res: queda
     el camí manual (escriure el codi a l'app). */
  function manifestAmbCodi() {
    try {
      const c = llegeix(CLAU_CODI, null);
      const link = document.querySelector('link[rel="manifest"]');
      if (!link || typeof c !== "string" || !/^[A-Z0-9]{4,8}$/.test(c)) return;
      const base = new URL("./", window.location.href).href;
      const icona = (nom, mida, extra) => Object.assign({ src: base + "img/" + nom, sizes: mida, type: "image/png" }, extra || {});
      const m = {
        name: "Skoleo",
        short_name: "Skoleo",
        description: "Repassa el currículum de primària jugant.",
        lang: "ca",
        display: "standalone",
        id: base,
        scope: base,
        start_url: base + "?f=" + c,
        background_color: "#FFFFFF",
        theme_color: "#2A3BDB",
        icons: [icona("icona-192.png", "192x192"), icona("icona-512.png", "512x512"), icona("icona-maskable-512.png", "512x512", { purpose: "maskable" })]
      };
      link.setAttribute("href", "data:application/manifest+json," + encodeURIComponent(JSON.stringify(m)));
    } catch (e) {
      /* res */
    }
  }

  manifestAmbCodi();

  /* Camí manual: la família escriu el codi dins de l'app (p. ex. a l'app
     instal·lada de l'iPhone si la icona no l'ha portat). */
  function estableixCodi(valor) {
    const v = String(valor || "").trim().toUpperCase();
    if (!/^[A-Z0-9]{4,8}$/.test(v)) return false;
    desa(CLAU_CODI, v);
    llegeixCodiDeLEnllac();
    manifestAmbCodi();
    return true;
  }

  function codi() {
    const c = llegeix(CLAU_CODI, null);
    return typeof c === "string" && /^[A-Z0-9]{4,8}$/.test(c) ? c : null;
  }

  function acabada() {
    return Date.now() >= FI_PROVA.getTime();
  }

  function perfilAnonim(perfilId) {
    if (!perfilId) return null;
    const mapa = llegeix(CLAU_PERFILS, {});
    if (!mapa[perfilId]) {
      let id = "";
      const lletres = "abcdefghijkmnpqrstuvwxyz23456789";
      const bytes = new Uint8Array(10);
      (window.crypto || window.msCrypto).getRandomValues(bytes);
      bytes.forEach((b) => (id += lletres[b % lletres.length]));
      mapa[perfilId] = id;
      desa(CLAU_PERFILS, mapa);
    }
    return mapa[perfilId];
  }

  /* ---- Context del perfil actiu (l'app el comunica) ---- */

  let perfilActual = null; // { id, curs }
  let iniciVisible = Date.now();
  let amagatDes = null;
  let obertaPerPerfil = {};
  let errorsSessio = 0;

  function text(valor, max) {
    if (valor === undefined || valor === null) return null;
    return String(valor).slice(0, max);
  }

  /* ---- Cua i enviament ---- */

  let enviant = false;
  let temporitzador = null;

  function afegeix(fila) {
    const cua = llegeix(CLAU_CUA, []);
    cua.push(fila);
    while (cua.length > MAX_CUA) cua.shift();
    desa(CLAU_CUA, cua);
    clearTimeout(temporitzador);
    temporitzador = setTimeout(envia, 2000);
  }

  function envia(alTancar) {
    if (!codi()) return;
    if (enviant && !alTancar) return;
    const cua = llegeix(CLAU_CUA, []);
    if (cua.length === 0) return;
    if (typeof navigator !== "undefined" && navigator.onLine === false) return;
    const lot = cua.slice(0, MAX_LOT);
    enviant = true;
    let resposta;
    try {
      resposta = fetch(URL_API, {
        method: "POST",
        keepalive: !!alTancar,
        headers: {
          apikey: CLAU_PUBLICA,
          "Content-Type": "application/json",
          Prefer: "return=minimal"
        },
        body: JSON.stringify(lot)
      });
    } catch (e) {
      enviant = false;
      return;
    }
    resposta
      .then((r) => {
        // 2xx: enviat. 4xx: el servidor el rebutja (per exemple, codi
        // desactivat) i reintentar no servirà: el descartem igualment.
        // 5xx o sense resposta: es queda a la cua per a més tard.
        if (r.ok || (r.status >= 400 && r.status < 500)) {
          const actual = llegeix(CLAU_CUA, []);
          desa(CLAU_CUA, actual.slice(lot.length));
          enviant = false;
          if (actual.length > lot.length) setTimeout(envia, 500);
        } else {
          enviant = false;
        }
      })
      .catch(() => {
        enviant = false;
      });
  }

  /* ---- API pública ---- */

  function registra(tipus, extra) {
    try {
      if (!codi() || acabada() || TIPUS.indexOf(tipus) === -1) return;
      const e = extra || {};
      // Els errors tècnics poden passar abans de triar perfil.
      const perfil = perfilActual ? perfilAnonim(perfilActual.id) : tipus === "error_app" ? "senseperfil" : null;
      if (!perfil) return;
      afegeix({
        codi: codi(),
        perfil,
        curs: perfilActual ? text(perfilActual.curs, 10) : null,
        tipus,
        materia: text(e.materia, 20),
        leccio: text(e.leccio, 60),
        dades: e.dades || {},
        client_ts: new Date().toISOString(),
        versio: VERSIO
      });
    } catch (err) {
      /* la mesura no pot trencar mai l'app */
    }
  }

  function perfilActiu(perfil) {
    try {
      perfilActual = perfil ? { id: perfil.id, curs: perfil.curs } : null;
      if (!perfilActual || !codi()) return;
      if (!obertaPerPerfil[perfilActual.id]) {
        obertaPerPerfil[perfilActual.id] = true;
        iniciVisible = Date.now();
        registra("obrir");
      }
    } catch (err) {
      /* res */
    }
  }

  document.addEventListener("visibilitychange", () => {
    try {
      if (!codi()) return;
      if (document.visibilityState === "hidden") {
        amagatDes = Date.now();
        if (perfilActual) {
          registra("tancar", { dades: { durada_s: Math.round((Date.now() - iniciVisible) / 1000) } });
        }
        envia(true);
      } else {
        const llarga = amagatDes && Date.now() - amagatDes > PAUSA_NOVA_OBERTURA_MS;
        iniciVisible = Date.now();
        amagatDes = null;
        if (llarga && perfilActual) registra("obrir");
      }
    } catch (err) {
      /* res */
    }
  });

  window.addEventListener("online", () => envia());

  function errorApp(missatge, fitxer, linia) {
    if (!codi() || errorsSessio >= MAX_ERRORS_SESSIO) return;
    // «Script error.» sense fitxer ve de codi d'un altre origen (p. ex. extensions
    // de Safari): el navegador n'amaga el detall i no és un error de Skoleo.
    if (String(missatge || "").trim() === "Script error." && !fitxer) return;
    errorsSessio += 1;
    const nomFitxer = fitxer ? String(fitxer).split("/").pop().split("?")[0] : null;
    registra("error_app", { dades: { missatge: text(missatge, 200), fitxer: text(nomFitxer, 40), linia: linia || null } });
  }

  window.addEventListener("error", (ev) => {
    try {
      errorApp(ev.message, ev.filename, ev.lineno);
    } catch (err) {
      /* res */
    }
  });

  window.addEventListener("unhandledrejection", (ev) => {
    try {
      const r = ev.reason;
      errorApp(r && r.message ? r.message : String(r), null, null);
    } catch (err) {
      /* res */
    }
  });

  window.SkoleoMesura = {
    actiu: () => !!codi(),
    acabada: () => !!codi() && acabada(),
    codi,
    estableixCodi,
    perfilActiu,
    registra,
    envia
  };

  // En obrir, intentem buidar el que hagi quedat pendent d'altres dies.
  setTimeout(envia, 3000);
})();
