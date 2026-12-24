# Currículum d'Educació Primària — Sabers del cicle mitjà (3r i 4t)

Extracte **literal** de la columna «3r i 4t» dels documents oficials *Sabers de l'educació primària* (Departament d'Educació, Generalitat de Catalunya, portal «Nou currículum»; PDF baixats el 24/12/2026, els mateixos que es van fer servir per al cicle inicial). No s'hi ha afegit, resumit ni reformulat res: només s'han unit els salts de línia de cada saber.

## Com s'ha de llegir (important)

- **El currículum és per cicle, no per curs.** «3r i 4t» és una sola columna. Aquest document **no diu** què es treballa a 3r i què a 4t. Aquesta separació és un criteri pedagògic propi i s'ha de justificar a part; no forma part d'aquest document.
- **Els sabers marquen el *què* i el *fins on*, no les preguntes.** Les xifres (p. ex. «fins al 9.999») són el límit del cicle sencer; un alumne de 3r pot estar encara per sota.
- **Un apartat sense sabers vol dir que el currículum no demana res en aquest cicle** per a aquell tema. Els apartats buits estan marcats amb *(cap saber a 3r i 4t)*. Una pregunta de l'app sobre aquest tema **no té ancoratge** al currículum de 3r i 4t.
- **Llengües:** el document és comú per a Llengua Catalana i Literatura, Llengua Castellana i Literatura i Aranès: els sabers són els mateixos per a cada llengua. **Llengua estrangera:** document propi, no és específic de l'anglès.
- **Coneixement del Medi** inclou el que l'app anomena «Medi natural» i «Medi social i cultural».
- No s'hi inclouen Educació física, Educació artística ni Valors (l'app no té aquestes matèries).

## Codis

Cada saber té un codi estable (`MAT-01`, `LLE-01`, `EST-01`, `MED-01`…) per poder-lo citar en auditories. **Els codis són nostres, no oficials**, i **no coincideixen amb els del cicle inicial** (cada document numera des de l'1 en l'ordre del PDF). En un informe, cal citar sempre el codi **juntament amb el text** del saber i el cicle.

## Verificació de l'extracte

- Columna extreta per posició (x entre 300 i 555 punts de cada pàgina horitzontal) amb `pdfplumber`, i comprovada amb una segona extracció independent (`pdftotext` retallant la mateixa columna): els 204 sabers apareixen sencers i en el mateix ordre al text retallat. El que sobra a la segona extracció són només capçaleres de pàgina («3r i 4t», títols de bloc, peus de pàgina) i finals de títols d'apartat de la columna esquerra que entren a la zona.
- Particularitats que són del PDF i es mantenen tal qual: `MAT-15` i `MAT-16` són el mateix text repetit (p. 5); `MAT-37` i `EST-28` comencen amb un guionet; alguns sabers no acaben en punt.
- Al PDF de Matemàtiques, el títol «Sentit estocàstic» de la pàgina 16 surt dins la columna a la pàgina 15: no s'ha comptat com a saber.

## Fonts

- **Matemàtiques**: https://projectes.xtec.cat/nou-curriculum/wp-content/uploads/usu2072/2024/04/Ed.Primaria_Matematiques_sabers.pdf
- **Llengües (catalana, castellana i aranès)**: https://projectes.xtec.cat/nou-curriculum/wp-content/uploads/usu2072/2024/04/Ed.Primaria_Aranes-i-literatura-a-lAran-llengua-Castellana-i-Literatura-Llengua-Catalana-i-Literatura_sabers.pdf
- **Llengua estrangera**: https://projectes.xtec.cat/nou-curriculum/wp-content/uploads/usu2072/2024/04/Ed.Primaria_Llengua-estrangera_sabers.pdf
- **Coneixement del Medi Natural, Social i Cultural**: https://projectes.xtec.cat/nou-curriculum/wp-content/uploads/usu2072/2024/04/Ed.Primaria_Coneixement-del-Medi_sabers-.pdf

---

# Matemàtiques
*Font: https://projectes.xtec.cat/nou-curriculum/wp-content/uploads/usu2072/2024/04/Ed.Primaria_Matematiques_sabers.pdf*


## Sentit numèric


### Comptatge
- `MAT-01` (p. 2) Ús d’estratègies variades del comptatge, recompte sistemàtic i adaptació del comptatge a la mida dels nombres en situacions de la vida quotidiana amb quantitats de fins al 9.999

### Quantitat
- `MAT-02` (p. 2) Aplicació d’estratègies i tècniques d’interpretació i manipulació de l’ordre de magnitud dels nombres (desenes, centenes i milers).
- `MAT-03` (p. 2) Realització d’estimacions i aproximacions raonades de quantitats en contextos de resolució de problemes.
- `MAT-04` (p. 2) Domini de la lectura, representació (inclosa la recta numèrica), composició, descomposició de nombres naturals fins al 9.999.
- `MAT-05` (p. 3) Familiarització amb les fraccions pròpies amb denominador fins al nombre 10 aprofitant els contextos de la vida quotidiana en què s’ha de descriure una situació.

### Sentit de les operacions
- `MAT-06` (p. 4) Posada en pràctica d’estratègies de càlcul mental amb nombres naturals.
- `MAT-07` (p. 4) Reconeixement d’estratègies de càlcul mental amb fraccions senzilles (½, ⅓ o ¾), com a part d’una col·lecció.
- `MAT-08` (p. 4) Ús estratègic de les operacions (suma, resta, multiplicació, divisió) per resoldre situacions contextualitzades.
- `MAT-09` (p. 4) Construcció de les taules de multiplicar amb el suport de la idea del nombre de vegades, suma repetida o disposició en quadrícules i combinacions diverses.
- `MAT-10` (p. 4) Automatització dels resultats més freqüents i estratègies per trobar la resta.
- `MAT-11` (p. 4) Maneig de la suma, resta, multiplicació i divisió de nombres naturals resoltes amb flexibilitat i sentit, mentalment, de manera escrita o amb calculadora en situacions contextualitzades, usant estratègies i eines de resolució i propietats.
- `MAT-12` (p. 4) Aplicació d’estratègies per fer càlculs aproximats de sumes, restes, multiplicacions i divisions amb nombres naturals.

### Relacions
- `MAT-13` (p. 5) Aplicació de les relacions que es generen en les operacions fent ús del sistema de numeració de base deu fins al 9.999.
- `MAT-14` (p. 5) Comparació i ordenació dels nombres naturals en contextos de la vida quotidiana copsant el patró que segueix el sistema de numeració decimal.
- `MAT-15` (p. 5) Ús de les relacions entre les operacions per ajudar a comprendre-les i per agilitzar el càlcul, mental o escrit.
- `MAT-16` (p. 5) Ús de les relacions entre les operacions per ajudar a comprendre-les i per agilitzar el càlcul, mental o escrit.

### Raonament proporcional

*(cap saber a 3r i 4t)*


### Educació financera
- `MAT-17` (p. 6) Aplicació del càlcul i l’estimació de quantitats i canvi (euros i cèntims d’euro) en la vida quotidiana (ingressos, despeses i estalvi), promovent decisions per a una gestió responsable dels diners.

## Sentit de la mesura


### Magnitud
- `MAT-18` (p. 7) Utilització dels atributs mesurables dels objectes (longitud, massa, capacitat, superfície, volum i amplitud de l’angle).
- `MAT-19` (p. 7) Maneig de les unitats convencionals (km, m, cm, mm; kg, g; l i ml) i no convencionals en situacions de la vida quotidiana.
- `MAT-20` (p. 7) Aplicació de la mesura del temps (any, mes, setmana, dia, hora i minuts) i referències de la durada de períodes de temps.

### Mesura
- `MAT-21` (p. 7) Pràctica d’estratègies per fer mesuraments amb instruments i unitats no convencionals (repetició d’una unitat, ús de quadrícules...) i convencionals.
- `MAT-22` (p. 7) Realització de mesuraments mitjançant instruments convencionals (regla, cinta mètrica, balança, rellotge analògic i digital).

### Estimació i relacions
- `MAT-23` (p. 8) Ús d’estratègies de comparació i ordenació de mesures de la mateixa magnitud (km, m, cm, mm; kg, g; l i m l) i aplicació d’equivalències entre unitats en problemes de la vida quotidiana que impliquin convertir unitats
- `MAT-24` (p. 8) Estimació per comparació de mesures de longitud, massa i capacitat.
- `MAT-25` (p. 8) Avaluació de resultats de mesuraments i estimacions o càlculs de mesures.

## Sentit espacial


### Formes geomètriques de 2D o 3D
- `MAT-26` (p. 9) Identificació i classificació de formes geomètriques de dues o tres dimensions en objectes de la vida quotidiana atenent als seus elements i a les relacions entre ells.
- `MAT-27` (p. 9) Utilització d’estratègies i tècniques de construcció de formes geomètriques de dues dimensions per composició i descomposició, a través de materials manipulables, instruments de dibuix (regle i cartabó) i aplicacions informàtiques
- `MAT-28` (p. 9) Ús del vocabulari geomètric en la descripció verbal dels elements i les propietats de formes geomètriques.
- `MAT-29` (p. 9) Experimentació amb les propietats de les formes geomètriques de dues i tres dimensions amb materials manipulables (quadrícules, geoplans, policubs...) i també amb eines digitals (programes de geometria dinàmica, realitat augmentada, robòtica educativa…).

### Localització i sistemes de representació
- `MAT-30` (p. 10) Descripció de la posició relativa d’objectes en l’espai o representacions d’aquests utilitzant vocabulari geomètric adequat (paral·lel, perpendicular, oblic, dreta, esquerra, etc.).
- `MAT-31` (p. 10) Descripció i interpretació de moviments, amb relació a un mateix o a altres punts de referència utilitzant vocabulari geomètric adequat.
- `MAT-32` (p. 10) Interpretació d’itineraris en plànols fent servir suports físics i virtuals.

### Moviments i transformacions
- `MAT-33` (p. 10) Identificació de figures transformades mitjançant translacions, girs, ampliacions/reduccions i simetries en elements de l’entorn que ens envolta.
- `MAT-34` (p. 10) Generació de figures transformades a partir de simetries i translacions d’un patró inicial i predicció del resultat.

### Raonament, modelització i visualització geomètrica
- `MAT-35` (p. 11) Identificació de models geomètrics en la resolució de problemes semblants.
- `MAT-36` (p. 11) Aplicació d’estratègies en el càlcul de perímetres de figures planes utilitzant-les en la resolució de problemes de la vida quotidiana.
- `MAT-37` (p. 11) - Reconeixement de relacions geomètriques en l’art, les ciències i la vida quotidiana.
- `MAT-38` (p. 11) Ús de punts de referència per indicar una posició o bé un desplaçament fet en un context conegut.
- `MAT-39` (p. 12) Ús de les visualitzacions dels moviments d’un cos per identificar una figura i raonant els resultats obtinguts.

## Sentit algebraic


### Patrons
- `MAT-40` (p. 13) Identificació, descripció verbal, representació i predicció raonada de termes a partir de les regularitats en una col·lecció de nombres, figures o imatges.
- `MAT-41` (p. 13) Exploració i adquisició d’estratègies per identificar, descriure, completar i estendre seqüències a partir de regularitats en una col·lecció de nombres, figures o imatges.

### Model matemàtic
- `MAT-42` (p. 13) Modelització de situacions de la vida quotidiana de forma pautada usant representacions matemàtiques (gràfiques, taules…).

### Relacions i funcions
- `MAT-43` (p. 13) Utilització de relacions d’igualtat i desigualtat i ús dels signes = i ≠ entre expressions que incloguin operacions i les seves propietats.
- `MAT-44` (p. 13) Expressió de la igualtat com a equivalència entre dos elements i obtenció de dades senzilles desconegudes (representades a través d’un símbol) en qualsevol dels dos elements.
- `MAT-45` (p. 13) Representació de la relació major que i menor que, i ús dels signes < i >.
- `MAT-46` (p. 13) Identificació del canvi com a resultat d’una acció i de l’acció que pot revertir-la.

### Pensament computacional
- `MAT-47` (p. 14) Comprensió i aplicació d’estratègies quan s’interpreten, modifiquen o creen algorismes senzills de programació per blocs que incorporen: diferenciació entre processos seqüencials i paral·lels; comprensió de les instruccions de bucle i condicionals; comprensió de la gestió de dades amb variables; ús d’operadors lògics i d’esdeveniments.

## Sentit estocàstic


### Inferència: recollir dades per resoldre preguntes
- `MAT-48` (p. 15) Reconeixement i formulació de preguntes en situacions properes que es resolen recollint dades.
- `MAT-49` (p. 15) Organització i estratègies per a la recollida de dades.
- `MAT-50` (p. 15) Presa de decisions a partir de les dades.

### Distribució: criteris per organitzar dades
- `MAT-51` (p. 15) Representació gràfica i interpretació de les dades recollides (tenint en compte la classificació de les dades, la durada de la recollida i el context)
- `MAT-52` (p. 15) Iniciació en la representació de dades amb eines digitals, entre d’altres
- `MAT-53` (p. 15) Interpretació de la freqüència absoluta i la moda de la situació a analitzar.
- `MAT-54` (p. 15) Utilització de la lectura i de la interpretació de gràfics estadístics de la vida quotidiana (pictogrames, gràfics de barres, histogrames…).

### Predictibilitat i incertesa: atzar i probabilitat
- `MAT-55` (p. 16) Discriminació de situacions susceptibles de ser predites per poder saber si un fenomen és impossible, possible o segur.
- `MAT-56` (p. 16) Comparació de la probabilitat de dos successos de forma intuïtiva.

## Sentit socioemocional


### Creences, actituds i emocions pròpies
- `MAT-57` (p. 17) Identificació de les pròpies emocions i de les dels altres en contextos d’aprenentatge de les matemàtiques, fomentant la iniciativa i tolerància en l’alumnat quan s’enfronten a aquestes situacions.
- `MAT-58` (p. 17) Foment de l’autonomia i estratègies per a la presa de decisions en situacions de resolució de problemes tant per donar resposta a la situació plantejada com per fer-se altres preguntes i continuar aprenent.
- `MAT-59` (p. 17) Valoració de la contribució de les matemàtiques (numeració, geometria, estadística…) als diferents àmbits del coneixement humà des d’una perspectiva de gènere.

### Treball en equip, inclusió, respecte i diversitat
- `MAT-60` (p. 17) Descoberta i ús de les tècniques cooperatives en el treball en equip en matemàtiques, escolta activa i respecte pel treball dels altres.
- `MAT-61` (p. 17) Identificació i rebuig d’actituds discriminatòries mostrant sensibilitat i respecte envers les diferències individuals, també les referents a la diversitat de gènere, presents a l’aula.

*Total Matemàtiques: 61 sabers.*

# Llengües (catalana, castellana i aranès)
*Font: https://projectes.xtec.cat/nou-curriculum/wp-content/uploads/usu2072/2024/04/Ed.Primaria_Aranes-i-literatura-a-lAran-llengua-Castellana-i-Literatura-Llengua-Catalana-i-Literatura_sabers.pdf*


## Les llengües i els seus parlants

- `LLE-01` (p. 2) Presa de consciència de la biografia lingüística personal i del mapa lingüístic de l’aula i de l’escola, de forma autònoma.
- `LLE-02` (p. 2) Explicació de la diversitat lingüística i cultural de l’entorn, com a valor i eina d’aprenentatge.
- `LLE-03` (p. 2) Identificació de prejudicis i estereotips lingüístics i cerca de solucions en l’àmbit personal i escolar
- `LLE-04` (p. 2) Ús d’un llenguatge no discriminatori i respectuós amb les diferències en la vida quotidiana.

## Comunicació oral

- `LLE-05` (p. 3) Interès per expressar-se oralment amb pronunciació i entonació adequades en les situacions d’aprenentatge i en la vida quotidiana del centre.
- `LLE-06` (p. 3) Comprensió de textos orals en diferents contextos: activitats d’aula, situacions d’aprenentatge en qualsevol àrea i en la vida quotidiana i en mitjans de comunicació.
- `LLE-07` (p. 3) Descripció de la incidència dels components (situació, participants, propòsit comunicatiu, canal) en l’acte comunicatiu en diferents situacions comunicatives de l’aula i de l’entorn.
- `LLE-08` (p. 3) Aplicació d’estratègies lingüístiques elementals amb acompanyament, en contextos d’aprenentatge per dotar textos senzills d’adequació, coherència, cohesió i correcció
- `LLE-09` (p. 3) Descripció d’elements bàsics de contingut (tema, fórmules fixes, lèxic) i forma (estructura, format, títol, imatges) en les produccions orals
- `LLE-10` (p. 3) Reproducció de textos orals memoritzats (cançons, poemes, dramatitzacions) en el marc de les propostes didàctiques d’aula.
- `LLE-11` (p. 3) Ús de models textuals elementals (narració, descripció, diàleg i exposició) en les produccions orals, de forma progressivament autònoma.
- `LLE-12` (p. 3) Interacció oral adequada en situacions d’aula i en contextos formals elementals, amb respecte a les normes bàsiques de cortesia lingüística.
- `LLE-13` (p. 4) Aplicació d’estratègies d’escolta activa i assertivitat en la resolució dialogada dels conflictes, tenint en compte la perspectiva de gènere.
- `LLE-14` (p. 4) Detecció de possibles usos discriminatoris del llenguatge verbal i no verbal en diferents contextos comunicatius.
- `LLE-15` (p. 4) Aplicació d’estratègies d’identificació i interpretació del sentit global del text i d’integració de la informació explícita de textos socials orals i multimodals senzills.
- `LLE-16` (p. 4) Aplicació d’estratègies d’interpretació d’elements bàsics de la comunicació no verbal en les situacions comunicatives.
- `LLE-17` (p. 4) Ús d’eines analògiques i digitals bàsiques d’ús comú per a la producció i coproducció oral i multimodal; ús de plataformes virtuals d’interacció i col·laboració educativa en el marc de les situacions d’aprenentatge, de forma guiada.

## Comprensió lectora

- `LLE-18` (p. 5) Lectura en veu alta, amb entonació i ritme adequats al nivell cognitiu, amb preparació prèvia.
- `LLE-19` (p. 5) Ús d’elements gràfics, textuals i paratextuals progressivament complexos que afavoreixen la comprensió abans, durant i després de l’experiència lectora, en textos de la vida quotidiana, mitjans de comunicació, escolars, de fets i esdeveniments d’interès general.
- `LLE-20` (p. 5) Aplicació d’estratègies de comprensió lectora abans, durant i després de la lectura (planificació, anticipació, inferències…), en textos diversos de forma progressivament autònoma.
- `LLE-21` (p. 5) Aplicació d’estratègies per detectar usos discriminatoris del llenguatge verbal i icònic, de forma progressivament autònoma, en tots els contextos.

## Expressió escrita

- `LLE-22` (p. 6) Producció de textos escolars i socials, de tipologia diversa, dirigits a diferents destinataris, de forma progressivament autònoma i amb una intenció concreta.
- `LLE-23` (p. 6) Aplicació d’estratègies elementals, individuals o grupals, de planificació, redacció, revisió i edició de textos escrits i multimodals d’ús escolar i social, en diferents suports, amb diferents propòsits comunicatius i de forma progressivament autònoma.
- `LLE-24` (p. 6) Utilització d’elements gràfics i paratextuals adequats al suport, de forma progressivament autònoma, que facilitin l’organització i la comprensió del text produït a l’aula.
- `LLE-25` (p. 6) Ús de bastides i altres suports, amb acompanyament, tant en paper com digitals, per millorar la producció de textos propis.
- `LLE-26` (p. 6) Presentació acurada i aplicació de les normes ortogràfiques bàsiques de les produccions escrites en qualsevol suport.

## Alfabetització informacional

- `LLE-27` (p. 7) Aplicació d’estratègies bàsiques per a la recerca guiada d’informació en fonts documentals variades i amb diferents suports i formats, reconeixent l’autoria i aplicant criteris de fiabilitat.
- `LLE-28` (p. 7) Distinció entre fets i opinions en informacions de l’entorn proper i dels mitjans de comunicació.
- `LLE-29` (p. 7) Aplicació d’estratègies per comparar i classificar la informació, reelaborar-la i comunicar-la en contextos escolars i amb progressiva autonomia.
- `LLE-30` (p. 7) Comunicació creativa del coneixement, amb respecte a la propietat intel·lectual, de forma progressivament autònoma.
- `LLE-31` (p. 7) Utilització de la biblioteca i els recursos digitals de l’aula i del centre, de forma progressivament autònoma, per dur a terme treballs d’investigació.

## Educació literària

- `LLE-32` (p. 8) Lectura d’obres o fragments variats i diversos de la literatura infantil, adequats als propis interessos i organitzats en itineraris lectors.
- `LLE-33` (p. 8) Anàlisi dels elements constitutius essencials de l’obra literària (tema, protagonista, personatges secundaris, trama, escenari, llenguatge) i dels diferents gèneres literaris, a partir de la lectura compartida i guiada d’obres de qualitat.
- `LLE-34` (p. 8) Establiment de vincles de la literatura amb altres manifestacions artístiques i culturals, de forma guiada.
- `LLE-35` (p. 8) Construcció de la identitat lectora, afavorint l’expressió de gustos i interessos i la valoració argumentada de les obres, mitjançant la lectura autònoma i la lectura compartida i guiada.
- `LLE-36` (p. 8) Ús de la biblioteca de l’aula, del centre i de l’entorn proper com a espai de trobada d’activitats literàries compartides i com a element impulsor de comunitats lectores.
- `LLE-37` (p. 8) Reconeixement de les dades bàsiques d’un llibre (persones autores, traductores, adaptadores, il·lustradores, editorial, col·lecció) en el context de les lectures d’aula i de la biblioteca, de forma progressivament autònoma.
- `LLE-38` (p. 8) Escriptura de textos narratius i poètics a partir de models coneguts i analitzats, utilitzant recursos literaris, amb progressiva autonomia.
- `LLE-39` (p. 9) Exploració i interpretació de les il·lustracions i de la relació que s’estableix amb el text en els àlbums il·lustrats, amb acompanyament.

## Reflexió sobre la llengua

- `LLE-40` (p. 10) Utilització de metallenguatge específic bàsic en el marc de propostes de producció i comprensió de textos orals, escrits o multimodals.
- `LLE-41` (p. 10) Diferències elementals entre llengua oral i llengua escrita en l’ús quotidià.
- `LLE-42` (p. 10) Ús dels signes de puntuació com a mecanisme organitzador del text escrit i en relació amb el significat en les diferents produccions.
- `LLE-43` (p. 10) Identificació de diferents relacions formals, semàntiques i sintàctiques entre les paraules en la lectura i en les diferents produccions escrites.
- `LLE-44` (p. 10) Anàlisi i ús de les modalitats oracionals en relació amb la intenció comunicativa.
- `LLE-45` (p. 10) Formulació i comprovació d’hipòtesis (substitució, canvi d’ordre, manipulació) i establiment de generalitzacions sobre aspectes ortogràfics i gramaticals bàsics, amb especial atenció a la concordança entre els elements de l’oració en les diferents produccions.
- `LLE-46` (p. 10) Anàlisi i ús de mecanismes de cohesió, amb especial atenció a les formes verbals, als connectors textuals explicatius i a les substitucions pronominals com a mecanisme gramatical elemental de referència interna, a partir de la reflexió compartida sobre les produccions escrites.

*Total Llengües (catalana, castellana i aranès): 46 sabers.*

# Llengua estrangera
*Font: https://projectes.xtec.cat/nou-curriculum/wp-content/uploads/usu2072/2024/04/Ed.Primaria_Llengua-estrangera_sabers.pdf*


## Les llengües i els seus parlants

- `EST-01` (p. 2) Presa de consciència de la biografia lingüística personal i del mapa lingüístic de l’aula i de l’escola, de forma autònoma.
- `EST-02` (p. 2) Explicació de la diversitat lingüística i cultural de l’entorn, com a valor i eina d’aprenentatge.
- `EST-03` (p. 2) Identificació de prejudicis i estereotips lingüístics i cerca de solucions en l’àmbit personal i escolar
- `EST-04` (p. 2) Ús d’un llenguatge no discriminatori i respectuós amb les diferències en la vida quotidiana.
- `EST-05` (p. 2) Identificació i ús estratègic dels coneixements que es tenen de les diverses llengües que conformen el repertori lingüístic que permeten superar mancances comunicatives, amb acompanyament.
- `EST-06` (p. 2) Reconeixement d’aspectes socioculturals i sociolingüístics elementals relatius als costums, la vida quotidiana i les relacions interpersonals bàsiques en països on es parla la llengua estrangera.
- `EST-07` (p. 3) Aplicació d’estratègies bàsiques d’ús comú per apreciar la diversitat lingüística, cultural i artística, atenint-nos a valors ecosocials i democràtics.
- `EST-08` (p. 3) Construcció i desenvolupament de coneixements, destreses i actituds elementals que permeten iniciar-se en activitats de mediació en situacions quotidianes bàsiques.

## Comunicació oral

- `EST-09` (p. 4) Ús de la llengua estrangera a l’aula amb autoconfiança progressiva.
- `EST-10` (p. 4) Acceptació de l’error com a part integrant del procés d’aprenentatge.
- `EST-11` (p. 4) Comprensió de textos orals en diferents contextos: activitats d’aula, situacions d’aprenentatge en qualsevol àrea i en la vida quotidiana i en mitjans de comunicació.
- `EST-12` (p. 4) Descripció de la incidència dels components (situació, participants, propòsit comunicatiu, canal) en l’acte comunicatiu en diferents situacions comunicatives de l’aula i de l’entorn.
- `EST-13` (p. 4) Aplicació d’estratègies lingüístiques elementals amb acompanyament, en contextos d’aprenentatge per dotar textos senzills d’adequació, coherència, cohesió i correcció
- `EST-14` (p. 4) Descripció d’elements bàsics de contingut (tema, fórmules fixes, lèxic) i forma (estructura, format, títol, imatges) en les produccions orals
- `EST-15` (p. 4) Reproducció de textos orals memoritzats (cançons, poemes, dramatitzacions) en el marc de les propostes didàctiques d’aula.
- `EST-16` (p. 5) Ús de models textuals elementals (narració, descripció, diàleg i exposició) en les produccions orals, de forma progressivament autònoma.
- `EST-17` (p. 5) Interacció oral adequada en situacions d’aula i en contextos formals elementals, amb respecte a les normes bàsiques de cortesia lingüística.
- `EST-18` (p. 5) Aplicació d’estratègies d’escolta activa i assertivitat en la resolució dialogada dels conflictes, tenint en compte la perspectiva de gènere.
- `EST-19` (p. 5) Detecció de possibles usos discriminatoris del llenguatge verbal i no verbal en diferents contextos comunicatius.
- `EST-20` (p. 5) Aplicació d’estratègies d’identificació i interpretació del sentit global del text i d’integració de la informació explícita de textos socials orals i multimodals senzills.
- `EST-21` (p. 5) Aplicació d’estratègies d’interpretació d’elements bàsics de la comunicació no verbal en les situacions comunicatives.
- `EST-22` (p. 6) Ús d’eines analògiques i digitals bàsiques d’ús comú per a la producció i coproducció oral i multimodal i participació en intercanvis comunicatius planificats amb estudiants de la llengua estrangera: ús de plataformes virtuals d’interacció i col·laboració educativa.

## Comprensió lectora

- `EST-23` (p. 7) Lectura en veu alta, amb entonació i ritme adequats al nivell cognitiu, amb preparació prèvia.
- `EST-24` (p. 7) Ús d’elements gràfics, textuals i paratextuals progressivament complexos que afavoreixen la comprensió abans, durant i després de l’experiència lectora, en textos de la vida quotidiana, mitjans de comunicació, escolars, de fets i esdeveniments d’interès general.
- `EST-25` (p. 7) Aplicació d’estratègies de comprensió lectora abans, durant i després de la lectura (planificació, anticipació, inferències…), en textos diversos de forma progressivament autònoma.
- `EST-26` (p. 7) Aplicació d’estratègies per detectar usos discriminatoris del llenguatge verbal i icònic, de forma progressivament autònoma, en tots els contextos.

## Expressió escrita

- `EST-27` (p. 8) Producció de textos escolars i socials, de tipologia diversa, dirigits a diferents destinataris, de forma progressivament autònoma i amb una intenció concreta.
- `EST-28` (p. 8) - Aplicació d’estratègies elementals, individuals o grupals, de planificació, redacció, revisió i edició de textos escrits i multimodals d’ús escolar i social, en diferents suports, amb diferents propòsits comunicatius i de forma progressivament autònoma.
- `EST-29` (p. 8) Utilització d’elements gràfics i paratextuals adequats al suport, de forma progressivament autònoma, que facilitin l’organització i la comprensió del text produït a l’aula.
- `EST-30` (p. 8) Ús de bastides i altres suports, amb acompanyament, tant en paper com digitals, per millorar la producció de textos propis.
- `EST-31` (p. 8) Presentació acurada i aplicació de les normes ortogràfiques bàsiques de les produccions escrites en qualsevol suport.

## Alfabetització informacional

- `EST-32` (p. 9) Aplicació d’estratègies bàsiques per a la recerca guiada d’informació en fonts documentals variades i amb diferents suports i formats, reconeixent l’autoria i aplicant criteris de fiabilitat.
- `EST-33` (p. 9) Distinció entre fets i opinions en informacions de l’entorn proper i dels mitjans de comunicació.
- `EST-34` (p. 9) Aplicació d’estratègies per comparar i classificar la informació, reelaborar-la i comunicar-la en contextos escolars i amb progressiva autonomia.
- `EST-35` (p. 9) Comunicació creativa del coneixement, amb respecte a la propietat intel·lectual, de forma progressivament autònoma.
- `EST-36` (p. 9) Utilització de la biblioteca i els recursos digitals de l’aula i del centre, de forma progressivament autònoma, per dur a terme treballs d’investigació.

## Educació literària

- `EST-37` (p. 10) Lectura d’obres o fragments variats i diversos de la literatura infantil, adequats als propis interessos i organitzats en itineraris lectors.
- `EST-38` (p. 10) Anàlisi dels elements constitutius essencials de l’obra literària (tema, protagonista, personatges secundaris, trama, escenari, llenguatge) i dels diferents gèneres literaris, a partir de la lectura compartida i guiada d’obres de qualitat.
- `EST-39` (p. 10) Establiment de vincles de la literatura amb altres manifestacions artístiques i culturals, de forma guiada.
- `EST-40` (p. 10) Construcció de la identitat lectora, afavorint l’expressió de gustos i interessos i la valoració argumentada de les obres, mitjançant la lectura autònoma i la lectura compartida i guiada.
- `EST-41` (p. 10) Ús de la biblioteca de l’aula, del centre i de l’entorn proper com a espai de trobada d’activitats literàries compartides i com a element impulsor de comunitats lectores.
- `EST-42` (p. 10) Reconeixement de les dades bàsiques d’un llibre (persones autores, traductores, adaptadores, il·lustradores, editorial, col·lecció) en el context de les lectures d’aula i de la biblioteca, de forma progressivament autònoma.
- `EST-43` (p. 10) Escriptura de textos narratius i poètics a partir de models coneguts i analitzats, utilitzant recursos literaris, amb progressiva autonomia.
- `EST-44` (p. 11) Exploració i interpretació de les il·lustracions i de la relació que s’estableix amb el text en els àlbums il·lustrats, amb acompanyament.

## Reflexió sobre la llengua

- `EST-45` (p. 12) Utilització de metallenguatge específic bàsic en el marc de propostes de producció i comprensió de textos orals, escrits o multimodals.
- `EST-46` (p. 12) Diferències elementals entre llengua oral i llengua escrita en l’ús quotidià.
- `EST-47` (p. 12) Ús dels signes de puntuació com a mecanisme organitzador del text escrit i en relació amb el significat en les diferents produccions.
- `EST-48` (p. 12) Identificació de diferents relacions formals, semàntiques i sintàctiques entre les paraules en la lectura i en les diferents produccions escrites.
- `EST-49` (p. 12) Anàlisi i ús de les modalitats oracionals en relació amb la intenció comunicativa.
- `EST-50` (p. 12) Formulació i comprovació d’hipòtesis (substitució, canvi d’ordre, manipulació) i establiment de generalitzacions sobre aspectes ortogràfics i gramaticals bàsics, amb especial atenció a la concordança entre els elements de l’oració en les diferents produccions.
- `EST-51` (p. 13) Anàlisi i ús de mecanismes de cohesió, amb especial atenció a les formes verbals, als connectors textuals explicatius i a les substitucions pronominals com a mecanisme gramatical elemental de referència interna, a partir de la reflexió compartida sobre les produccions escrites.
- `EST-52` (p. 13) Ús del lèxic elemental i d’interès per a l’alumnat relatiu a relacions interpersonals properes, habitatge, llocs i entorns propers.

*Total Llengua estrangera: 52 sabers.*

# Coneixement del Medi Natural, Social i Cultural
*Font: https://projectes.xtec.cat/nou-curriculum/wp-content/uploads/usu2072/2024/04/Ed.Primaria_Coneixement-del-Medi_sabers-.pdf*


## Cultura científica


### Iniciació a l’activitat científica
- `MED-01` (p. 2) Selecció de tècniques d’indagació (observacions, identificació i classificació, formulació de preguntes i prediccions, planificació i realització d’experiments i recerques, cerca de patrons, creació de models, cerca d’informació i de dades, experiments amb control de variables, comunicació dels resultats…) adequades a les necessitats de la investigació.
- `MED-02` (p. 2) Utilització d’instruments i dispositius (analògics i digitals) apropiats per a l’observació i la mesura precises d’acord amb les necessitats de les diferents preguntes, problemes i investigacions.
- `MED-03` (p. 2) Construcció i ús del vocabulari científic relacionat amb les diferents investigacions i temàtiques estudiades.
- `MED-04` (p. 2) Reconeixement dels avenços en el passat i en el present relacionats amb la ciència i la tecnologia que contribueixen a transformar la nostra societat i tot mostrant models des d’una perspectiva de gènere.
- `MED-05` (p. 2) Valoració de l’ús de la ciència i la tecnologia per ajudar a comprendre les causes de les pròpies accions, prendre decisions raonades i executar tasques de forma més eficient.

### La vida al nostre planeta
- `MED-06` (p. 3) Estudi i anàlisi de les característiques dels diferents ecosistemes com espais, on els factors abiòtics i biòtics es mantenen en equilibri per tal d’entendre i prendre bones decisions respecte a l’ús dels recursos naturals del planeta.
- `MED-07` (p. 3) Identificació de les característiques pròpies de les plantes i els animals que permeten la classificació i diferenciació en subgrups relacionats amb la capacitat adaptativa al medi: obtenció d’energia, relació amb l’entorn i perpetuació de l’espècie, i varietats autòctones.
- `MED-08` (p. 3) Comprensió dels aspectes bàsics de les funcions vitals de l’ésser humà des d’una perspectiva integrada: obtenció d’energia, relació amb l’entorn i perpetuació de l’espècie.
- `MED-09` (p. 3) Aplicació de pautes per a una alimentació saludable: menús saludables i equilibrats amb productes de proximitat, importància del cistell de la compra i de l’etiquetatge dels productes alimentaris per conèixer els nutrients i el suport energètic i així prendre decisions raonades.
- `MED-10` (p. 3) Identificació i ús d’hàbits saludables relacionats amb el benestar emocional i social: estratègies d’identificació i gestió de les pròpies emocions per respectar i acceptar la diversitat present a l’aula i a la societat.

### Matèria, forces i energia
- `MED-11` (p. 4) Reconeixement de les diferents fonts i formes de producció de calor, les interaccions amb diferents materials (conductors i aïllants) i la utilització d’instruments de mesura per aplicar aquests coneixements en la prevenció de riscos a la vida quotidiana.
- `MED-12` (p. 4) Identificació i anàlisi de les propietats de l’aigua a partir de l’experimentació per entendre el seu paper vital en el medi i la necessitat de fer-ne un ús responsable.
- `MED-13` (p. 4) Separació, mitjançant diferents mètodes, de mescles heterogènies distingint aquestes de les mescles homogènies i de substàncies pures identificant-les en el medi ambient.
- `MED-14` (p. 4) Anàlisi de les forces de contacte i distància per entendre el seu efecte sobre els objectes, en funció de la seva mida, massa i forma i la interacció entre si.
- `MED-15` (p. 4) Comprensió de les propietats de les màquines simples i els seus efectes sobre les forces per establir relacions amb la natura i usos en la vida quotidiana.

## Tecnologia i digitalització


### Digitalització de l’entorn personal d’aprenentatge
- `MED-16` (p. 5) Selecció i utilització de dispositius i recursos de digitals d’acord amb les necessitats del context educatiu.
- `MED-17` (p. 5) Utilització de les funcionalitats dels dispositius i recursos digitals d’aprenentatge (cerca d’informació, representació del coneixement, creació de continguts digitals…).
- `MED-18` (p. 5) Aplicació guiada d’estratègies de cerca, fent valoració, discriminació, selecció i organització de les informacions més segures i eficients.
- `MED-19` (p. 5) Utilització de les normes bàsiques de seguretat, protecció i privacitat en navegar per Internet i per protegir l’entorn personal d’aprenentatge (contrasenyes segures, identitat digital…).
- `MED-20` (p. 5) Aplicació de les regles bàsiques d’etiqueta digital, cortesia i respecte en establir comunicació digital amb altres persones.

### Projectes de disseny i pensament computacional
- `MED-21` (p. 6) Identificació i aplicació de les fases del pensament computacional en reptes simples: descomposició d’un repte en parts més senzilles, reconeixement de patrons i elaboració de seqüències per a la resolució del problema o la creació d’un producte.
- `MED-22` (p. 6) Identificació i aplicació de les fases del projecte de disseny: empatitza, defineix, idea, prototipa i avalua per donar resposta a una necessitat concreta.
- `MED-23` (p. 6) Aplicació de tècniques cooperatives per al treball en equip i estratègies per a la gestió de conflictes i promoció de conductes empàtiques i inclusives també en entorns digitals.
- `MED-24` (p. 6) Utilització de materials, d’eines i recursos adequats per a la consecució del projecte.
- `MED-25` (p. 6) Selecció i utilització de materials, objectes, eines i recursos analògics i digitals (plataformes digitals de programació per blocs, robòtica educativa, sensors…) adequats en la consecució del projecte.

## Societats i territoris


### Reptes del món actual
- `MED-26` (p. 7) Relacions entre els diferents elements que componen l’Univers i les seves dinàmiques per interpretar fenòmens físics que afecten la Terra i repercuteixen en la vida diària i l’entorn.
- `MED-27` (p. 7) Representació de l’espai i de la terra en mapes i plànols a diferents escales emprant, entre altres, els recursos digitals. Utilització de diferents tècniques analògiques i digitals i estratègies d’orientació, a partir de l’observació dels elements del medi en la localització espacial.
- `MED-28` (p. 7) Interacció entre la superfície terrestre i els agents externs (aigua, vent, éssers vius…) per entendre com canvien els paisatges en els diferents territoris al llarg del temps i anàlisi de la influència de l’activitat humana.
- `MED-29` (p. 7) Anàlisi i registre de les dades meteorològiques a partir de la representació gràfica i visual i la utilització de les tecnologies de la informació geogràfica per entendre fenòmens i fer prediccions.
- `MED-30` (p. 7) L’organització territorial de Catalunya, Espanya i Europa, estudi de les variables que influeixen en l’ocupació i distribució de la població en l’espai fent representacions gràfiques i cartogràfiques que posin de manifest els principals problemes i reptes demogràfics.
- `MED-31` (p. 8) Comprensió del pas de la supervivència, economia de subsistència, a la sobreproducció, economia de consum global, analitzant les activitats productives, el valor, el control dels diners i mitjans de pagament per tendir a la igualtat social i garantir l’accés universal als recursos com a resposta a les problemàtiques subjacents als objectius de desenvolupament sostenible.

### Lliçons del passat
- `MED-32` (p. 9) Ubicació i relació de fets i esdeveniments de l’entorn proper en eixos cronològics, digitals i analògics, per entendre el temps històric.
- `MED-33` (p. 9) Classificació i ús de les fonts històriques: orals, escrites i patrimonials, com a via per a l’anàlisi dels canvis i les continuïtats a la localitat al llarg de la història.
- `MED-34` (p. 9) Ús de la investigació i els mètodes de treball científic per a la realització projectes que analitzin fets, esdeveniments de la localitat amb perspectiva històrica, contextualitzant-los a l’època corresponent (prehistòria i edat antiga), de la vida quotidiana de l’entorn.
- `MED-35` (p. 9) Coneixement del patrimoni natural i cultural per valorar-lo i preservar-lo.
- `MED-36` (p. 9) Coneixement de les expressions culturals i artístiques de l’entorn per comprendre l’època en què va ser creat com a resultat d’una manera d’entendre el món en el seu context temporal.
- `MED-37` (p. 9) Interpretació de les accions de les persones com a subjectes en la història, dels diferents grups socials, relacions, conflictes, creences i condicionants per entendre que el present és el resultat de les accions del passat.

### Alfabetització cívica
- `MED-38` (p. 10) Aplicació de compromisos i normes per a la vida en societat per promoure una ciutadania que busqui una sortida als conflictes de forma pacífica i dialogada.
- `MED-39` (p. 10) Identificació i valoració dels costums, tradicions i manifestacions etnicoculturals de l’entorn, mostrant respecte per la diversitat cultural que conviu entorn de la cohesió social per afavorir la cultura de pau i no-violència.
- `MED-40` (p. 11) Identificació de l’estructura administrativa de l’Estat a partir de l’anàlisi de les principals institucions i entitats de l’entorn local, regional i nacional i els serveis que presten per entendre l’organització social.
- `MED-41` (p. 11) Identificació de les normes de circulació, senyals i marques viàries, per afavorir una mobilitat segura com a vianants i usuaris dels mitjans de transport col·lectius o personals.

### Consciència ecosocial
- `MED-42` (p. 12) Introducció a les causes i conseqüències del canvi climàtic, el seu impacte en els paisatges de la Terra identificant alhora mesures de mitigació relacionades amb l’activitat de les persones.
- `MED-43` (p. 12) Coneixement de com l’activitat humana actua en la transformació i la degradació dels ecosistemes naturals per aportar mesures de conservació i protecció presents i futures.
- `MED-44` (p. 12) Desenvolupament d’actituds de consum responsable dels recursos naturals i de les fonts d’energia, en diverses facetes de la vida.
- `MED-45` (p. 12) Esment i ús dels hàbits de consum responsable, els avantatges dels productes de proximitats i la defensa dels drets com a consumidor.

*Total Coneixement del Medi Natural, Social i Cultural: 45 sabers.*

---

*Total de sabers del cicle mitjà en aquest document: 204.*
