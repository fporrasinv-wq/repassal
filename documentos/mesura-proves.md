# Mesura d'ús a les proves amb famílies

Aquest document explica què mesura l'app durant les proves amb
famílies (fase 0: vacances de Nadal 2026-2027), com funciona i com es
consulten o s'esborren les dades.

## Principis

- **Només amb enllaç de prova.** L'app només envia dades si s'ha obert
  amb un enllaç personal del tipus `https://fporrasinv-wq.github.io/repassal/?f=CODI`.
  El codi es desa al dispositiu i la barra d'adreces el manté
  (`?f=CODI`) perquè la icona de la pantalla d'inici també el porti. Sense
  codi, `telemetria.js` no fa res i l'app funciona igual que abans.
- **Anònim.** El codi de família no conté cap dada personal; la
  correspondència codi ↔ família no es desa ni al repositori ni a la
  base de dades. Cada perfil s'identifica amb un número aleatori: el nom
  del perfil no s'envia mai, ni el que l'infant escriu a les respostes,
  ni cap identificador del dispositiu. No hi ha galetes.
- **A la UE.** Les dades van a un projecte de Supabase (`skoleo-proves`,
  regió Frankfurt). La IP no es desa a la taula.
- **Només escriure.** Des de l'app només es poden inserir files, i només
  amb un codi actiu. Ningú no pot llegir, modificar ni esborrar dades
  amb la clau pública (que és pública per disseny i és a `telemetria.js`).
- **Sense trencar res.** Si no hi ha connexió, els esdeveniments queden
  en una cua local (`skoleo_cua_mesura`, màxim 500) i s'envien després.
  Cap error de la mesura pot aturar l'app.
- **Desactivar en un dispositiu:** obrir l'app amb `?f=off`.

## Esdeveniments

| `tipus` | Quan | `dades` |
|---|---|---|
| `obrir` | En activar un perfil (també en arrencar amb el perfil recordat) i en tornar a l'app després de més de 30 minuts | — |
| `tancar` | Quan l'app passa a segon pla | `durada_s` des de l'última obertura o retorn |
| `leccio_inici` | En començar una lliçó o un repàs (`leccio` = `repas`) | `nivell` |
| `resposta` | En cada resposta comprovada | `q` (id de la pregunta), `ok`, `repas` |
| `leccio_fi` | En acabar una lliçó o un repàs | `encerts`, `errors`, `preguntes`, `respostes`, `estrelles`, `vides`, `sense_vides`, `durada_s` |
| `error_app` | Error de JavaScript no controlat (màxim 10 per sessió) | `missatge` (200 caràcters), `fitxer`, `linia` |
| `interes_funcio` | Reservat per a les targetes «Properament» | — |

Totes les files porten també `codi`, `perfil` (aleatori), `curs`,
`materia`, `leccio` (títol de la lliçó), `client_ts` i `versio`.

## Base de dades

Taules a l'esquema `public`:

- `codis (codi, actiu, creat)`: codis vàlids, 4-8 caràcters `A-Z0-9`.
  Els codis de les famílies tenen 6 caràcters. `TEST` és el codi de proves.
- `esdeveniments (id, rebut, codi → codis on delete cascade, perfil, curs, tipus, materia, leccio, dades, client_ts, versio)`.

Seguretat: RLS activat a totes dues taules; `anon` només té permís
d'`INSERT` a les columnes d'`esdeveniments` i una única política que
exigeix un codi actiu (funció `codi_valid`, `SECURITY DEFINER`, a un
esquema no exposat per l'API). Sense permisos de lectura per a `anon`.

## Operacions habituals (des del panell SQL de Supabase)

Afegir una família:

```sql
insert into public.codis (codi) values ('K7Q2XM');
```

Esborrar totes les dades d'una família (i el seu codi):

```sql
delete from public.codis where codi = 'K7Q2XM';  -- esborra també els esdeveniments
```

Aturar una família sense esborrar-ne les dades:

```sql
update public.codis set actiu = false where codi = 'K7Q2XM';
```

Dies actius per perfil:

```sql
select codi, perfil, count(distinct (rebut at time zone 'Europe/Madrid')::date) as dies
from public.esdeveniments where codi <> 'TEST'
group by codi, perfil order by dies desc;
```

## L'app instal·lada a l'iPhone i el codi

- L'app de la icona de la pantalla d'inici té emmagatzematge propi a l'iPhone: el codi ha d'arribar-hi per l'adreça (?f=CODI).
- En una prova real (13 de desembre), la icona va obrir l'app sense el codi. Per això, des de llavors: (1) si el dispositiu té codi, `telemetria.js` substitueix el manifest per un d'igual amb `start_url` que porta `?f=CODI`; (2) si l'app s'obre instal·lada i sense codi, mostra una caixa per escriure'l a mà («Participeu a la prova de Skoleo?»), que es pot tancar amb «No participem a la prova».

## Final de la prova

- La data de final és `FI_PROVA` a `telemetria.js` (ara: 8 de gener de 2027 a les 00:00, hora de Catalunya). Per allargar o escurçar la prova, n'hi ha prou de canviar aquesta data.
- A partir d'aquell moment, les famílies amb codi veuen a la pantalla principal i a la de triar perfil l'avís «🎉 La prova de Skoleo ha acabat», amb un botó «D'acord» que l'amaga per sempre en aquell dispositiu. L'app es pot continuar fent servir igual.
- Des del final ja no es registra cap esdeveniment nou; només s'acaba d'enviar el que hagués quedat a la cua d'abans.
- Si `ENQUESTA_URL` (`app.js`) té un enllaç, l'avís mostra el botó «📝 Responeu l'enquesta final (5 minuts)». Buit, no surt.
- Qui no té codi de família no veu cap avís.

## Conservació

Fins al final de les proves (fase 3) i com a màxim 12 mesos. Després
s'esborren les dades brutes i només es conserva un resum sense codis.

## Proves

`telemetria.js` es prova amb un guió de Playwright que intercepta les
peticions (no es versiona; vegeu `documentos/avances.md`, sessió 35).
