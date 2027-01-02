# Repassa'l! 🤖

Una única app web d'estil Duolingo per repassar el currículum
d'Educació Primària de la Generalitat de Catalunya, jugant. Sense
dependències, sense backend: HTML, CSS i JavaScript purs, amb el
progrés desat al navegador (localStorage).

Admet diversos perfils (per exemple, germans que comparteixen el
mateix ordinador) i diversos cursos — actualment **1r de primària**
(6 anys), **4t de primària** (9-10 anys), **5è de primària** (10-11
anys) i **6è de primària** (11-12 anys) — dins d'un sol motor de
joc.

## Com funciona

- **Perfils**: en obrir l'app es demana un nom i un curs. Cada perfil
  desa el seu propi progrés (XP, ratxa, estrelles per lliçó) sota una
  clau de `localStorage` pròpia, de manera que dos perfils no es
  trepitgen. Es pot canviar de perfil en qualsevol moment sense perdre
  res ("Canvia de perfil" a la pantalla d'inici).
- **Mode pares**: un botó discret ("👪") a cada targeta de la pantalla
  de perfils demana resoldre una multiplicació a l'atzar; en encertar,
  activa o desactiva el `parentMode` d'aquell perfil. Amb el mode
  actiu totes les lliçons del curs queden accessibles (sense marcar
  estrelles de les anteriors), útil per repassar qualsevol tema sense
  haver de desbloquejar-lo lliçó a lliçó.
- **Nivells de dificultat**: cada perfil té, a més del curs, un nivell
  (Fàcil / Normal / Difícil, `data/meta.js` → `NIVELLS`), seleccionable
  en crear el perfil i editable des de la caixa ✏️. El progrés de cada
  nivell és independent (claus de `localStorage` separades) i un
  nivell només apareix disponible si totes les lliçons del curs ja
  tenen prou preguntes d'aquell nivell; si no, es mostra desactivat amb
  "Aviat". Quan s'acaben totes les lliçons del nivell actual amb 2+
  estrelles i hi ha un nivell superior disponible, Inici suggereix
  pujar-hi (amb un clic explícit, mai automàtic).
- **Superar una lliçó**: cal encertar el 60 % de les preguntes (4 de 6,
  5 de 8; `ENCERTS_MINIMS` a `data/meta.js`). Això dona la primera
  estrella i obre la lliçó següent; amb el 80 % en són dues i amb tot bé,
  tres. Cada encert val 10 skoleos i la lliçó perfecta, 20 més; en
  repetir-la només es guanya la diferència si es millora la marca.
- **Mode Repàs**: quan un perfil ja ha completat 3 o més lliçons del
  nivell actual, Inici mostra una targeta "🔁 Repàs" per començar una
  sessió de 10 preguntes triades entre totes les lliçons completades
  de totes les matèries. Prioritza primer les preguntes falladas que
  encara no s'han "consolidat" (menys de 2 encerts seguits des de
  l'últim error) i, després, la resta per antiguitat — les mai vistes
  primer. Un error que s'encerta dues vegades seguides deixa de tenir
  prioritat. Reutilitza el mateix motor de lliçó (vides, pistes, els 5
  tipus d'exercici) però no modifica estrelles ni comptador de la
  lliçó: manté la ratxa i només el primer repàs de cada dia suma
  skoleos. També hi ha
  un "Repàs d'aquesta matèria" a cada recorregut.
- Cada matèria té un recorregut de lliçons que es va desbloquejant.
- Mascota "Robi", un robot que dona ànims, reacciona a les respostes i
  pot llegir els missatges en veu alta (síntesi de veu del navegador).
- Sons generats amb Web Audio API (encert, error, pista, lliçó
  completada), amb interruptor de so a la barra superior.
- Preguntes de tipus test, veritat/fals, resposta escrita, ordenar
  elements i emparellar conceptes, amb un botó de pista (💡) en
  algunes.
- **Aparença per curs**: el curs del perfil actiu determina si el text
  es mostra en majúscules i amb lletra/botons més grans (1r) o amb
  l'aparença estàndard (4t). És un paràmetre de dades (`data/meta.js`
  → `CURSOS[].visual`), no dos apps ni dos fulls d'estil diferents.

## Com executar-la

Només cal obrir `index.html` al navegador, o servir la carpeta amb
qualsevol servidor estàtic, per exemple:

```bash
python3 -m http.server 8000
```

I després visitar `http://localhost:8000`.

## Estructura

- `index.html` — punt d'entrada.
- `style.css` — estils visuals. Les diferències entre cursos viuen com
  a variants sota les classes `body.visual-uppercase` /
  `body.visual-gran`, aplicades segons el curs del perfil actiu.
- `app.js` — tot el motor: perfils, navegació, joc, progrés, so i
  mascota.
- `data/questions.js` — banc de preguntes unificat (vegeu més avall).
- `data/meta.js` — metadades de presentació: nom/icona/color de cada
  matèria (`SUBJECTS_META`), icona i ordre de cada lliçó
  (`LESSON_META`), els cursos disponibles amb els seus paràmetres
  visuals (`CURSOS`) i els nivells de dificultat disponibles
  (`NIVELLS`).
- `telemetria.js` — mesura d'ús anònima per a les proves amb famílies.
  Només s'activa amb un enllaç de prova (`?f=CODI`); vegeu
  `documentos/mesura-proves.md`.

## El banc de preguntes (`data/questions.js`)

Totes les preguntes, de tots els cursos, viuen en un únic array pla
`QUESTIONS`. Es va triar un sol fitxer (en lloc d'un per curs) perquè
`curs`, `cicle`, `materia`, etc. són simplement camps d'una mateixa
"taula" de preguntes: mantenir-los junts fa trivial filtrar-los o
consultar-los amb `Array.filter` (p. ex. "totes les preguntes de
matemàtiques de dificultat 3, sigui quin sigui el curs") i afegir
cursos nous en el futur és només afegir-hi objectes, sense haver de
crear ni connectar cap fitxer nou. Amb ~400 preguntes el fitxer no és
prou gran com perquè calgui partir-lo per rendiment.

Cada pregunta té aquests camps comuns:

```
id, curs, cicle, materia, tema, dificultat (1-3), nivell, tipus, origen, explicacio
```

El camp `nivell` ("facil" | "normal" | "dificil") permet tenir
diversos jocs de preguntes per a la mateixa lliçó. Totes les
preguntes actuals són `"normal"`; vegeu
`documentos/esquema-ids-nivells.md` per a l'esquema d'id a seguir en
afegir contingut de nivell fàcil o difícil.

I, segons el `tipus`, aquests camps propis:

| tipus               | camps propis                                              |
|----------------------|-----------------------------------------------------------|
| `test`               | `pregunta`, `opcions[]`, `resposta_correcta`               |
| `veritat_fals`       | `pregunta`, `resposta_correcta` (true/false)                |
| `resposta_escrita`   | `pregunta`, `resposta_correcta`, `respostes_acceptades[]`   |
| `ordenar`            | `pregunta`, `elements_ordre_correcte[]`                     |
| `emparellar`         | `pregunta`, `parelles[]` (`{a, b}`)                          |

El camp `dificultat` es va assignar amb una heurística basada en la
posició de la pregunta dins la lliçó i el seu tipus — no és una
valoració pedagògica exacta, es pot afinar sense tocar el contingut.
(Aquesta heurística només es va fer servir per a 1r i 4t; el contingut
de 5è i 6è porta una dificultat assignada amb criteri pedagògic real,
vegeu més avall.)

### Contingut de cicle superior (5è i 6è)

El banc de preguntes de 5è i 6è es va generar a partir del currículum
oficial (Decret 175/2022, "sabers" de cicle superior), guardat a
`documentos/curriculum-cicle-superior.md` per a referència i traçabilitat.
A diferència de 1r i 4t, aquí el camp `dificultat` es va assignar
llegint la progressió que el propi document mostra dins 5è i 6è (què
és un saber més bàsic i què és més avançat), no amb una heurística de
posició.

Els noms de les matèries es basen en les àrees de l'article 8 del Decret
175/2022, escurçats perquè càpiguen a la targeta: Matemàtiques, Llengua
catalana i Llengua castellana (oficialment "... i Literatura") i Llengua
anglesa (oficialment "Llengua Estrangera"). L'àrea oficial "Coneixement
del medi natural, social i cultural" a l'app es mostra separada en dues
matèries: la part "Cultura científica" és Medi natural (`nat`) i la part
"Societats i territoris" és Medi social i cultural (`soc`). Fins al 15 de desembre de 2026 es deien "Anglès",
"Ciències naturals" i "Ciències socials".

## Ampliar continguts

Per afegir o editar preguntes, edita `data/questions.js` seguint
l'esquema d'aquí sobre. Per afegir una lliçó nova cal, a més, afegir
la seva entrada a `LESSON_META` a `data/meta.js` (icona i ordre). Per
afegir un curs nou, cal afegir-lo a `CURSOS` a `data/meta.js`.

## Verificar el contingut (`tools/`)

La carpeta `tools/` té uns quants scripts de Node (sense dependències)
per revisar `data/questions.js` sense IA: un corrector automàtic
d'errors i avisos, generadors d'exàmens "cecs" per corregir-los contra
les claus reals, i un sistema per sembrar errors de prova i mesurar si
es detecten. Cap d'ells modifica `data/questions.js`. Vegeu
`tools/README.md` per a l'explicació completa de cada script.
