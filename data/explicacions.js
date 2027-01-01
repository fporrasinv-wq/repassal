/* Explicacions per passos del Professor Skhole.
   Clau: curs|materia|tema, la mateixa que data/intros.js.
   - resum: el que surt a la targeta curta en començar la lliçó
     (substitueix el text de INTROS per a aquesta lliçó).
   - passos: pantalles de l'explicació completa, que s'obren amb el
     botó «Explicació». Cada pas té títol, text i, si cal, un exemple
     (els salts de línia \n es respecten; amb mono: true es mostra en lletra
     d'amplada fixa, per alinear comptes en columna).
   A 1r la veu les llegeix soles (frasesTargeta() de veu.js); els àudios
   es generen amb tools/generar-veu.js.
   Com les targetes, NO són preguntes: les ha de revisar un mestre. */

const EXPLICACIONS = {
  "1r|mat|Nombres fins a 20": {
    "resum": "Avui comptem fins al 20 i mirem quin número és més gran.",
    "passos": [
      {
        "titol": "Comptar",
        "text": "Quan comptem, cada número és un més que el d'abans.",
        "exemple": "1, 2, 3, 4, 5… fins al 20"
      },
      {
        "titol": "Abans i després",
        "text": "El número d'abans és un menys. El número de després és un més.",
        "exemple": "Abans del 15 hi ha el 14.\nDesprés del 15 hi ha el 16."
      },
      {
        "titol": "Més gran o més petit",
        "text": "El número que arriba més tard quan comptem és més gran.",
        "exemple": "El 17 és més gran que el 12.\nS'escriu així: 17 > 12"
      }
    ]
  },
  "1r|mat|Sumes i restes fins a 20": {
    "resum": "Sumar és ajuntar i restar és treure. Avui fem sumes i restes fins al 20.",
    "passos": [
      {
        "titol": "Sumar",
        "text": "Quan sumem, ajuntem coses i en tenim més.",
        "exemple": "3 + 2 = 5"
      },
      {
        "titol": "Restar",
        "text": "Quan restem, en traiem i en queden menys.",
        "exemple": "7 - 3 = 4"
      },
      {
        "titol": "Un truc: passar pel 10",
        "text": "Per sumar 8 + 5, primer arribem al 10 i després afegim el que falta.",
        "exemple": "8 + 2 = 10\n10 + 3 = 13\nPer tant, 8 + 5 = 13"
      }
    ]
  },
  "1r|mat|El doble i la meitat": {
    "resum": "El doble és sumar el mateix número dues vegades. La meitat és partir en dues parts iguals.",
    "passos": [
      {
        "titol": "El doble",
        "text": "Per fer el doble d'un número, el sumem amb ell mateix.",
        "exemple": "El doble de 4: 4 + 4 = 8"
      },
      {
        "titol": "La meitat",
        "text": "Per fer la meitat, ho repartim en dues parts iguals.",
        "exemple": "La meitat de 10 és 5,\nperquè 5 + 5 = 10."
      },
      {
        "titol": "Doble i meitat van junts",
        "text": "Si el doble de 3 és 6, la meitat de 6 és 3.",
        "exemple": "3 + 3 = 6"
      }
    ]
  },
  "1r|mat|Problemes i mesures": {
    "resum": "Avui resolem problemes petits i parlem de l'hora i dels mesos de l'any.",
    "passos": [
      {
        "titol": "Llegir el problema",
        "text": "Primer pensem: ens en donen més, o en perdem? Si ens en donen, sumem. Si en perdem, restem.",
        "exemple": "Tinc 8 caramels i me'n donen 5: 8 + 5 = 13"
      },
      {
        "titol": "El rellotge",
        "text": "L'agulla petita marca l'hora. Quan l'agulla gran apunta al 12, és l'hora en punt.",
        "exemple": "Agulla petita al 3 i gran al 12:\nsón les 3 en punt."
      },
      {
        "titol": "L'any",
        "text": "Un any té 12 mesos. Comença el gener i acaba el desembre."
      }
    ]
  },
  "1r|mat|Nombres fins al 99": {
    "resum": "Els números grans es fan amb desenes i unitats. Una desena són 10 unitats.",
    "passos": [
      {
        "titol": "La desena",
        "text": "Quan tenim 10 coses, fem un grup: és una desena.",
        "exemple": "10 unitats = 1 desena"
      },
      {
        "titol": "Desenes i unitats",
        "text": "La primera xifra diu les desenes i la segona, les unitats.",
        "exemple": "47 = 4 desenes i 7 unitats"
      },
      {
        "titol": "Comparar",
        "text": "Per saber quin número és més gran, mirem primer les desenes.",
        "exemple": "El 52 és més gran que el 25,\nperquè 5 desenes són més que 2."
      }
    ]
  },
  "1r|mat|Monedes i bitllets d'euro": {
    "resum": "Amb els euros paguem les coses. Hi ha monedes i bitllets.",
    "passos": [
      {
        "titol": "Les monedes",
        "text": "Hi ha monedes de cèntims i monedes d'1 i de 2 euros. Un euro són 100 cèntims.",
        "exemple": "1 euro = 100 cèntims"
      },
      {
        "titol": "Els bitllets",
        "text": "Els bitllets valen més: n'hi ha de 5, de 10, de 20 i de 50 euros.",
        "exemple": "Un bitllet de 5 euros = 5 monedes d'1 euro"
      },
      {
        "titol": "El canvi",
        "text": "Si paguem amb més diners del que costa una cosa, ens tornen la diferència.",
        "exemple": "Costa 3 euros i pago 5:\n5 - 3 = 2. Em tornen 2 euros."
      }
    ]
  },
  "1r|mat|Formes i posicions": {
    "resum": "Avui mirem les formes de les coses i on són: a dalt, a baix, davant o darrere.",
    "passos": [
      {
        "titol": "Les formes",
        "text": "El cercle és rodó. El triangle té 3 costats. El quadrat té 4 costats iguals. El rectangle té 4 costats, dos de llargs i dos de curts."
      },
      {
        "titol": "A dalt i a baix",
        "text": "Damunt vol dir a dalt. Sota vol dir a baix.",
        "exemple": "El llum és a dalt de la taula.\nEl gat és sota la cadira."
      },
      {
        "titol": "Davant i darrere",
        "text": "Davant és la part que veus. Darrere és la part amagada.",
        "exemple": "La motxilla és darrere de la porta."
      }
    ]
  },
  "1r|mat|Sèries i comparar": {
    "resum": "Una sèrie és una cosa que es repeteix seguint una regla. Avui també comparem números.",
    "passos": [
      {
        "titol": "Les sèries",
        "text": "Mirem què es repeteix i continuem igual.",
        "exemple": "vermell, blau, vermell, blau…\nDesprés ve el vermell."
      },
      {
        "titol": "Comptar de 2 en 2 i de 5 en 5",
        "text": "Sumem sempre el mateix número.",
        "exemple": "2, 4, 6, 8…\n5, 10, 15, 20…"
      },
      {
        "titol": "Comparar",
        "text": "El signe > vol dir més gran que. El signe < vol dir més petit que. El signe = vol dir igual.",
        "exemple": "8 > 5\n3 < 7\n4 + 4 = 8"
      }
    ]
  },
  "1r|cat|Síl·labes i lletres": {
    "resum": "Les paraules es parteixen en trossos que es diuen síl·labes. Les lletres poden ser vocals o consonants.",
    "passos": [
      {
        "titol": "Les vocals",
        "text": "Les vocals són cinc: a, e, i, o, u. Les altres lletres són consonants."
      },
      {
        "titol": "Les síl·labes",
        "text": "Picant de mans mentre diem una paraula, cada cop és una síl·laba.",
        "exemple": "pi-lo-ta: 3 síl·labes"
      },
      {
        "titol": "Comptar síl·labes",
        "text": "Hi ha paraules curtes i paraules llargues.",
        "exemple": "sol: 1\ncot-xe: 2\npa-pa-llo-na: 4"
      }
    ]
  },
  "1r|cat|Plurals i paraules": {
    "resum": "Avui passem paraules d'una a moltes, de nen a nena, i busquem contraris.",
    "passos": [
      {
        "titol": "El plural",
        "text": "Quan n'hi ha més d'un, normalment afegim una s.",
        "exemple": "un gat, dos gats\nuna flor, moltes flors"
      },
      {
        "titol": "Paraules que acaben en a",
        "text": "Si la paraula acaba en a, la a es converteix en es.",
        "exemple": "casa, cases"
      },
      {
        "titol": "Nen i nena, gran i petit",
        "text": "Moltes paraules tenen femení. I moltes tenen un contrari.",
        "exemple": "nen, nena\ngran, petit"
      }
    ]
  },
  "1r|cat|Comprensió lectora": {
    "resum": "Avui llegim un text curt i responem preguntes. La resposta sempre és al text.",
    "passos": [
      {
        "titol": "Llegir a poc a poc",
        "text": "Primer llegim tot el text, sense córrer. Si cal, el tornem a llegir."
      },
      {
        "titol": "Buscar la resposta",
        "text": "Mirem què ens pregunten: qui, què, on o com. Després busquem aquella paraula al text."
      },
      {
        "titol": "No inventar",
        "text": "Responem el que diu el text, no el que ens imaginem."
      }
    ]
  },
  "1r|cat|Rimes i categories": {
    "resum": "Dues paraules rimen quan acaben igual. També agrupem paraules: fruites, animals, mobles…",
    "passos": [
      {
        "titol": "Les rimes",
        "text": "Escoltem com acaben les paraules.",
        "exemple": "pastís, anís\ntassa, massa"
      },
      {
        "titol": "Les categories",
        "text": "Les paraules que s'assemblen van juntes en un grup.",
        "exemple": "Fruites: poma, pera, plàtan\nAnimals: gat, peix, ocell"
      },
      {
        "titol": "La que no hi va",
        "text": "Si una paraula no és del grup, és la que sobra.",
        "exemple": "poma, pera, cadira: sobra cadira"
      }
    ]
  },
  "1r|cat|La frase": {
    "resum": "Una frase són paraules ben ordenades que diuen una cosa que s'entén.",
    "passos": [
      {
        "titol": "Les paraules",
        "text": "Una frase té paraules separades per espais. Les podem comptar.",
        "exemple": "El gat dorm: 3 paraules"
      },
      {
        "titol": "L'ordre",
        "text": "Si canviem l'ordre de les paraules, la frase no s'entén.",
        "exemple": "El gos corre: ben ordenada\nGos el corre: desordenada"
      },
      {
        "titol": "Preguntes",
        "text": "Quan preguntem alguna cosa, al final posem un interrogant.",
        "exemple": "Com et dius?"
      }
    ]
  },
  "1r|cat|Sons i lletres: ll, ny, r i rr": {
    "resum": "Hi ha sons que s'escriuen amb dues lletres: ll, ny i rr.",
    "passos": [
      {
        "titol": "La ll i la ny",
        "text": "La ll i la ny són dues lletres que fan un sol so.",
        "exemple": "lluna, cavall\nmuntanya, pinya"
      },
      {
        "titol": "La r suau",
        "text": "Entre dues vocals, una sola r sona suau.",
        "exemple": "pera, cara"
      },
      {
        "titol": "La rr forta",
        "text": "Entre dues vocals, si sona forta, l'escrivim doble: rr.",
        "exemple": "gerro, torre, carro"
      }
    ]
  },
  "1r|cat|Ordenar un conte": {
    "resum": "Els contes tenen un ordre: un principi, un mig i un final.",
    "passos": [
      {
        "titol": "El principi",
        "text": "Al principi coneixem qui hi ha i què fa primer."
      },
      {
        "titol": "El mig",
        "text": "Després passen coses. Paraules com «després» o «cada dia» ens ajuden a ordenar-les."
      },
      {
        "titol": "El final",
        "text": "Al final acaba la història.",
        "exemple": "Primer planta una llavor.\nDesprés la rega.\nAl final surt una flor."
      }
    ]
  },
  "1r|cas|Sílabas y letras": {
    "resum": "Las palabras se dividen en trozos que se llaman sílabas. Las letras pueden ser vocales o consonantes.",
    "passos": [
      {
        "titol": "Las vocales",
        "text": "Las vocales son cinco: a, e, i, o, u. Las demás letras son consonantes."
      },
      {
        "titol": "Las sílabas",
        "text": "Si damos una palmada en cada trozo de la palabra, contamos las sílabas.",
        "exemple": "pe-lo-ta: 3 sílabas"
      },
      {
        "titol": "Contar sílabas",
        "text": "Hay palabras cortas y palabras largas.",
        "exemple": "sol: 1\nco-che: 2\nma-ri-po-sa: 4"
      }
    ]
  },
  "1r|cas|Plurales y palabras": {
    "resum": "Hoy pasamos palabras de una a muchas, de niño a niña, y buscamos contrarios.",
    "passos": [
      {
        "titol": "El plural",
        "text": "Cuando hay más de uno, añadimos una s.",
        "exemple": "un gato, dos gatos"
      },
      {
        "titol": "Palabras que acaban en consonante",
        "text": "Si la palabra acaba en consonante, añadimos -es.",
        "exemple": "una flor, muchas flores"
      },
      {
        "titol": "Niño y niña, grande y pequeño",
        "text": "Muchas palabras tienen femenino. Y muchas tienen un contrario.",
        "exemple": "niño, niña\ngrande, pequeño"
      }
    ]
  },
  "1r|cas|Comprensión lectora": {
    "resum": "Hoy leemos un texto corto y contestamos preguntas. La respuesta siempre está en el texto.",
    "passos": [
      {
        "titol": "Leer despacio",
        "text": "Primero leemos todo el texto, sin correr. Si hace falta, lo leemos otra vez."
      },
      {
        "titol": "Buscar la respuesta",
        "text": "Miramos qué nos preguntan: quién, qué, dónde o cuándo. Después buscamos esa palabra en el texto."
      },
      {
        "titol": "No inventar",
        "text": "Contestamos lo que dice el texto, no lo que imaginamos."
      }
    ]
  },
  "1r|cas|Rimas y categorías": {
    "resum": "Dos palabras riman cuando terminan igual. También agrupamos palabras: frutas, animales, muebles…",
    "passos": [
      {
        "titol": "Las rimas",
        "text": "Escuchamos cómo terminan las palabras.",
        "exemple": "ratón, camión\npan, flan"
      },
      {
        "titol": "Las categorías",
        "text": "Las palabras que se parecen van juntas en un grupo.",
        "exemple": "Frutas: manzana, pera, plátano\nAnimales: gato, pez, pájaro"
      },
      {
        "titol": "La que sobra",
        "text": "Si una palabra no es del grupo, es la que sobra.",
        "exemple": "manzana, pera, silla: sobra silla"
      }
    ]
  },
  "1r|cas|La frase": {
    "resum": "Una frase son palabras bien ordenadas que dicen algo que se entiende.",
    "passos": [
      {
        "titol": "Las palabras",
        "text": "Una frase tiene palabras separadas por espacios. Las podemos contar.",
        "exemple": "El perro ladra: 3 palabras"
      },
      {
        "titol": "El orden",
        "text": "Si cambiamos el orden de las palabras, la frase no se entiende.",
        "exemple": "La casa es grande: bien ordenada\nCasa la grande es: desordenada"
      },
      {
        "titol": "Las preguntas",
        "text": "Las preguntas llevan signos de interrogación: uno al principio y otro al final.",
        "exemple": "¿Cómo te llamas?"
      }
    ]
  },
  "1r|cas|Ca, que, qui y ga, gue, gui": {
    "resum": "Algunos sonidos se escriben de una forma u otra según la vocal que va detrás.",
    "passos": [
      {
        "titol": "Ca, que, qui",
        "text": "Con a y con o escribimos c. Con e y con i escribimos qu.",
        "exemple": "casa, queso, quiero"
      },
      {
        "titol": "Ga, gue, gui",
        "text": "Con a y con o escribimos g. Con e y con i escribimos gu.",
        "exemple": "gato, guerra, guitarra"
      },
      {
        "titol": "La u no suena",
        "text": "En que, qui, gue y gui la u se escribe, pero no se pronuncia."
      }
    ]
  },
  "1r|cas|Ordenar un cuento": {
    "resum": "Los cuentos tienen un orden: un principio, un medio y un final.",
    "passos": [
      {
        "titol": "El principio",
        "text": "Al principio conocemos quién hay y qué hace primero."
      },
      {
        "titol": "El medio",
        "text": "Después pasan cosas. Palabras como «después» nos ayudan a ordenarlas."
      },
      {
        "titol": "El final",
        "text": "Al final termina la historia.",
        "exemple": "Primero se despierta.\nDespués desayuna.\nAl final va al colegio."
      }
    ]
  },
  "1r|eng|Numbers 1-10": {
    "resum": "Avui aprenem a comptar de l'u al deu en anglès.",
    "passos": [
      {
        "titol": "De l'u al cinc",
        "text": "Així comptem en anglès de l'u al cinc:",
        "exemple": "one, two, three, four, five"
      },
      {
        "titol": "Del sis al deu",
        "text": "I així continuem fins al deu:",
        "exemple": "six, seven, eight, nine, ten"
      },
      {
        "titol": "Practica",
        "text": "Compta els dits de les mans en anglès, de l'u al deu.",
        "exemple": "one, two, three, four, five, six, seven, eight, nine, ten"
      }
    ]
  },
  "1r|eng|Family & body": {
    "resum": "Avui aprenem com es diu la família i algunes parts del cos en anglès.",
    "passos": [
      {
        "titol": "La família",
        "text": "Així es diu la família en anglès: la mare, el pare, el germà i la germana.",
        "exemple": "mother 👩\nfather 👨\nbrother 👦\nsister 👧"
      },
      {
        "titol": "El cos",
        "text": "I així es diuen la mà, el peu, el cap i l'ull.",
        "exemple": "hand ✋\nfoot 🦶\nhead 🙂\neye 👁️"
      },
      {
        "titol": "Practica",
        "text": "Toca't cada part del cos mentre en dius el nom en anglès."
      }
    ]
  },
  "1r|eng|Food & animals": {
    "resum": "Avui aprenem menjars i animals en anglès.",
    "passos": [
      {
        "titol": "El menjar",
        "text": "Així es diuen la poma, el pa, la llet i l'aigua.",
        "exemple": "apple 🍎\nbread 🍞\nmilk 🥛\nwater 💧"
      },
      {
        "titol": "Els animals",
        "text": "I així es diuen el cavall, la vaca, el porc i l'ovella.",
        "exemple": "horse 🐴\ncow 🐄\npig 🐷\nsheep 🐑"
      },
      {
        "titol": "Una frase",
        "text": "Per dir que t'agrada una cosa, diem aquesta frase:",
        "exemple": "I like apples."
      }
    ]
  },
  "1r|eng|Simple sentences": {
    "resum": "Avui fem frases curtes en anglès.",
    "passos": [
      {
        "titol": "Parlar de tu",
        "text": "Quan parlem de nosaltres mateixos, comencem així:",
        "exemple": "I am six years old."
      },
      {
        "titol": "Una sola cosa",
        "text": "Quan parlem d'una sola cosa o persona, diem:",
        "exemple": "This is a dog.\nShe is happy."
      },
      {
        "titol": "Moltes coses",
        "text": "Quan parlem de moltes coses, diem:",
        "exemple": "These are cats."
      }
    ]
  },
  "1r|eng|Colours": {
    "resum": "Avui aprenem els colors en anglès.",
    "passos": [
      {
        "titol": "Els primers colors",
        "text": "Així es diuen el vermell, el blau, el groc i el verd.",
        "exemple": "red 🔴\nblue 🔵\nyellow 🟡\ngreen 🟢"
      },
      {
        "titol": "Més colors",
        "text": "I així es diuen el blanc, el negre, el marró i el rosa.",
        "exemple": "white ⚪\nblack ⚫\nbrown 🟤\npink 🩷"
      },
      {
        "titol": "Practica",
        "text": "Mira al teu voltant i digues de quin color són les coses.",
        "exemple": "The sky is blue.\nGrass is green."
      }
    ]
  },
  "1r|eng|School things & toys": {
    "resum": "Avui aprenem com es diuen les coses de l'escola i les joguines en anglès.",
    "passos": [
      {
        "titol": "L'escola",
        "text": "Així es diuen el llapis, el llibre i la motxilla.",
        "exemple": "pencil ✏️\nbook 📖\nbag 🎒"
      },
      {
        "titol": "Les joguines",
        "text": "I així es diuen la pilota, la nina, el cotxe, el tren i l'estel.",
        "exemple": "ball ⚽\ndoll 🪆\ncar 🚗\ntrain 🚂\nkite 🪁"
      },
      {
        "titol": "Una frase",
        "text": "Per dir que tens una cosa, diem:",
        "exemple": "I have a red ball."
      }
    ]
  },
  "1r|eng|Greetings & feelings": {
    "resum": "Avui aprenem a saludar i a dir com estem en anglès.",
    "passos": [
      {
        "titol": "Saludar",
        "text": "Així diem hola, adéu, bon dia i bona nit:",
        "exemple": "Hello!\nGoodbye!\nGood morning!\nGood night!"
      },
      {
        "titol": "Ser amable",
        "text": "Així donem les gràcies i demanem perdó:",
        "exemple": "Thank you!\nSorry!"
      },
      {
        "titol": "Com estàs?",
        "text": "Així preguntem com està algú, i responem si estem contents o tristos:",
        "exemple": "How are you?\nI am happy. 😀\nI am sad. 😢"
      }
    ]
  },
  "1r|soc|La família": {
    "resum": "La família són les persones que ens estimen i amb qui vivim o que són parents nostres.",
    "passos": [
      {
        "titol": "Pares i germans",
        "text": "Els pares són el pare i la mare. Els germans són els altres fills dels teus pares."
      },
      {
        "titol": "Avis i nets",
        "text": "Els avis són els pares dels teus pares. Tu ets el seu net o la seva neta."
      },
      {
        "titol": "Tiets, cosins i nebots",
        "text": "Els germans dels teus pares són els teus tiets. Els fills dels teus tiets són els teus cosins."
      }
    ]
  },
  "1r|soc|L'escola i les normes": {
    "resum": "A l'escola hi ha normes que ens ajuden a aprendre i a estar bé tots junts.",
    "passos": [
      {
        "titol": "Escoltar",
        "text": "Quan algú parla, l'escoltem en silenci i esperem el nostre torn."
      },
      {
        "titol": "Ser amables",
        "text": "Demanem les coses si us plau i diem gràcies."
      },
      {
        "titol": "Demanar ajuda",
        "text": "Si ens fem mal o tenim un problema, ho diem al mestre o a la mestra."
      }
    ]
  },
  "1r|soc|El poble o la ciutat": {
    "resum": "Al poble o a la ciutat hi ha llocs i persones que ens ajuden cada dia.",
    "passos": [
      {
        "titol": "Els llocs",
        "text": "A la biblioteca agafem llibres, al mercat comprem menjar i a l'hospital ens curen."
      },
      {
        "titol": "Les persones",
        "text": "Els bombers apaguen els incendis i el carter o la cartera ens porta les cartes."
      },
      {
        "titol": "El semàfor",
        "text": "Amb el vermell, ens esperem. Amb el verd, podem passar."
      }
    ]
  },
  "1r|soc|Feines i oficis": {
    "resum": "Cada persona fa una feina diferent i totes són importants.",
    "passos": [
      {
        "titol": "Per menjar",
        "text": "El forner fa el pa i el cuiner cuina els plats al restaurant."
      },
      {
        "titol": "Per cuidar-nos",
        "text": "El metge ens cura i el dentista ens cuida les dents."
      },
      {
        "titol": "Per moure'ns i tenir-ho bonic",
        "text": "El conductor condueix l'autobús i el jardiner cuida les plantes."
      }
    ]
  },
  "1r|soc|Els transports i el carrer": {
    "resum": "Avui aprenem els transports i com hem d'anar pel carrer sense perill.",
    "passos": [
      {
        "titol": "Els transports",
        "text": "Hi ha transports que van per terra, per l'aigua i per l'aire.",
        "exemple": "El cotxe, per la carretera.\nEl vaixell, per l'aigua.\nL'avió, per l'aire."
      },
      {
        "titol": "A peu",
        "text": "Caminem per la vorera i travessem pel pas de vianants."
      },
      {
        "titol": "Seguretat",
        "text": "Esperem el verd del semàfor, mirem a banda i banda i, al cotxe, ens posem el cinturó."
      }
    ]
  },
  "1r|soc|El pas del temps": {
    "resum": "El temps passa: els dies fan setmanes, les setmanes fan mesos i els mesos fan anys.",
    "passos": [
      {
        "titol": "Els dies de la setmana",
        "text": "Una setmana té 7 dies.",
        "exemple": "dilluns, dimarts, dimecres, dijous, divendres, dissabte, diumenge"
      },
      {
        "titol": "Ahir, avui i demà",
        "text": "Ahir ja ha passat. Avui és ara. Demà encara ha d'arribar."
      },
      {
        "titol": "Abans i ara",
        "text": "Quan els avis eren petits, no hi havia mòbils ni tauletes. Les coses canvien amb el temps."
      }
    ]
  },
  "1r|soc|Festes i tradicions": {
    "resum": "Al llarg de l'any celebrem festes amb costums que fem des de fa molt de temps.",
    "passos": [
      {
        "titol": "A la tardor i a l'hivern",
        "text": "Per la Castanyada mengem castanyes i panellets. Per Nadal fem cagar el tió."
      },
      {
        "titol": "A la primavera",
        "text": "Per Carnestoltes ens disfressem. Per Pasqua mengem la mona. Per Sant Jordi regalem llibres i roses."
      },
      {
        "titol": "A l'estiu",
        "text": "La nit de Sant Joan es fan fogueres i mengem coca."
      }
    ]
  },
  "1r|nat|Animals i les seves cries": {
    "resum": "Els animals petits que neixen dels grans es diuen cries, i moltes tenen un nom especial.",
    "passos": [
      {
        "titol": "Les cries",
        "text": "La cria del gos és el cadell i la del gat és el gatet."
      },
      {
        "titol": "A la granja",
        "text": "La cria del cavall és el poltre, la de l'ovella és el xai i la de la vaca és el vedell."
      },
      {
        "titol": "Créixer",
        "text": "Les cries creixen i, quan són grans, s'assemblen als seus pares."
      }
    ]
  },
  "1r|nat|On viuen els animals": {
    "resum": "Cada animal viu en un lloc on pot trobar menjar i estar bé.",
    "passos": [
      {
        "titol": "A l'aigua",
        "text": "Els peixos viuen a l'aigua. Al mar, l'aigua és salada. Als rius, és dolça."
      },
      {
        "titol": "A terra",
        "text": "El conill viu en un cau sota terra. El camell viu al desert, on fa molta calor."
      },
      {
        "titol": "Al fred",
        "text": "L'os polar viu als llocs molt freds, on hi ha gel i neu."
      }
    ]
  },
  "1r|nat|El cicle de vida": {
    "resum": "Els éssers vius neixen, creixen, es reprodueixen i moren. Això és el cicle de vida.",
    "passos": [
      {
        "titol": "Néixer",
        "text": "Alguns animals surten d'un ou, com el pollet. Les plantes surten d'una llavor."
      },
      {
        "titol": "Créixer",
        "text": "La llavor, amb aigua, llum i terra, es fa una planta. Després li surten flors."
      },
      {
        "titol": "Canviar",
        "text": "L'eruga es tanca en un capoll i, quan en surt, és una papallona."
      }
    ]
  },
  "1r|nat|El temps i les estacions": {
    "resum": "L'any té quatre estacions i a cada una fa un temps diferent.",
    "passos": [
      {
        "titol": "Les estacions",
        "text": "primavera, estiu, tardor i hivern"
      },
      {
        "titol": "Què passa a cada una",
        "text": "A l'estiu fa calor. A la tardor cauen les fulles. A l'hivern fa fred i pot nevar. A la primavera surten les flors."
      },
      {
        "titol": "La temperatura",
        "text": "El termòmetre ens diu si fa fred o calor."
      }
    ]
  },
  "1r|nat|El cos i els cinc sentits": {
    "resum": "Tenim cinc sentits per conèixer el que ens envolta.",
    "passos": [
      {
        "titol": "Veure i sentir",
        "text": "Veiem amb els ulls: és la vista. Sentim els sons amb les orelles: és l'oïda."
      },
      {
        "titol": "Olorar i tastar",
        "text": "Sentim les olors amb el nas: és l'olfacte. Notem els gustos amb la llengua: és el gust."
      },
      {
        "titol": "Tocar",
        "text": "Notem si una cosa és suau, aspra, freda o calenta amb la pell: és el tacte."
      }
    ]
  },
  "1r|nat|Les plantes": {
    "resum": "Les plantes són éssers vius. Tenen arrel, tija, fulles i, moltes, flors i fruits.",
    "passos": [
      {
        "titol": "Les parts",
        "text": "L'arrel és sota terra. La tija aguanta la planta. Les fulles agafen la llum."
      },
      {
        "titol": "Flors i fruits",
        "text": "Les flors fan les llavors. Moltes plantes tenen fruits, com la poma."
      },
      {
        "titol": "Què necessiten",
        "text": "Les plantes necessiten aigua, llum i aire per viure."
      }
    ]
  },
  "1r|nat|Hàbits saludables": {
    "resum": "Els hàbits saludables són coses que fem cada dia per estar bé.",
    "passos": [
      {
        "titol": "La higiene",
        "text": "Ens rentem les mans abans de menjar i les dents després de cada àpat."
      },
      {
        "titol": "Menjar bé",
        "text": "Mengem fruita i verdura. Les llaminadures i els refrescos, només de tant en tant."
      },
      {
        "titol": "Moure's i descansar",
        "text": "Jugar i córrer fa el cos fort. Dormir bé ens dona forces per a l'endemà."
      }
    ]
  },
  "5è|mat|Nombres decimals": {
    "resum": "Un nombre decimal té una part entera i una part decimal, separades per una coma. Avui repassem com es diuen les xifres de després de la coma i com es comparen dos decimals.",
    "passos": [
      {
        "titol": "Les parts d'un decimal",
        "text": "La coma separa la part entera, a l'esquerra, de la part decimal, a la dreta.",
        "exemple": "6,29\n6 → part entera\n29 → part decimal"
      },
      {
        "titol": "Dècimes, centèsimes i mil·lèsimes",
        "text": "Cada xifra de després de la coma té un nom: la primera són les dècimes, la segona les centèsimes i la tercera les mil·lèsimes.",
        "exemple": "En 8,641:\n6 → dècimes\n4 → centèsimes\n1 → mil·lèsimes"
      },
      {
        "titol": "Comparar decimals",
        "text": "Mira primer la part entera. Si és igual, compara les dècimes; si també són iguals, les centèsimes, i així successivament. Un zero al final no canvia el valor: 1,9 = 1,90.",
        "exemple": "1,9 i 1,35 → les dues tenen 1 unitat\n9 dècimes és més que 3 dècimes\n→ 1,9 és més gran"
      }
    ]
  },
  "5è|mat|Fraccions, decimals i percentatges": {
    "resum": "Una fracció, un decimal i un percentatge poden expressar la mateixa quantitat: 1/2 = 0,5 = 50 %. Avui aprens a passar d'una forma a l'altra.",
    "passos": [
      {
        "titol": "Tres maneres de dir el mateix",
        "text": "La meitat d'una cosa es pot escriure com a fracció, com a decimal o com a percentatge.",
        "exemple": "1/2 = 0,5 = 50 %"
      },
      {
        "titol": "De fracció a decimal",
        "text": "Divideix el numerador (el nombre de dalt) entre el denominador (el de baix).",
        "exemple": "2/5 → 2 ÷ 5 = 0,4"
      },
      {
        "titol": "De decimal a percentatge",
        "text": "Multiplica el decimal per 100 i afegeix-hi el símbol %.",
        "exemple": "0,4 × 100 = 40 %"
      }
    ]
  },
  "5è|mat|Múltiples i divisors": {
    "resum": "Avui repassem què són els múltiples i els divisors d'un nombre, i què vol dir que un nombre sigui primer.",
    "passos": [
      {
        "titol": "Els múltiples",
        "text": "Els múltiples d'un nombre surten de multiplicar-lo per 1, 2, 3, 4…",
        "exemple": "Múltiples de 9:\n9, 18, 27, 36, 45…"
      },
      {
        "titol": "Els divisors",
        "text": "Els divisors d'un nombre són els nombres que el divideixen exactament, sense residu.",
        "exemple": "Divisors de 8: 1, 2, 4 i 8\n8 ÷ 3 no és exacte → el 3 no és divisor de 8"
      },
      {
        "titol": "Els nombres primers",
        "text": "Un nombre és primer si només té dos divisors: l'1 i ell mateix. L'1 no és primer, perquè només té un divisor.",
        "exemple": "7 → divisors 1 i 7 → és primer\n9 → divisors 1, 3 i 9 → no és primer"
      }
    ]
  },
  "5è|mat|Perímetres i àrees": {
    "resum": "El perímetre és la llargada del contorn d'una figura, i l'àrea és la superfície que ocupa. Avui aprens a calcular-los en rectangles i triangles.",
    "passos": [
      {
        "titol": "El perímetre",
        "text": "És la llargada de tot el contorn: es calcula sumant tots els costats. Es mesura en unitats de longitud (cm, m…).",
        "exemple": "Rectangle de 8 cm × 3 cm:\n8 + 3 + 8 + 3 = 22 cm"
      },
      {
        "titol": "L'àrea del rectangle",
        "text": "L'àrea és la superfície que ocupa la figura. En un rectangle, multiplica la base per l'alçada. Es mesura en unitats quadrades (cm², m²…).",
        "exemple": "Rectangle de 8 cm × 3 cm:\n8 × 3 = 24 cm²"
      },
      {
        "titol": "L'àrea del triangle",
        "text": "En un triangle, multiplica la base per l'alçada i divideix el resultat entre 2.",
        "exemple": "Base 12 cm i alçada 5 cm:\n12 × 5 = 60\n60 ÷ 2 = 30 cm²"
      }
    ]
  },
  "5è|mat|Mitjana i moda": {
    "resum": "La mitjana, la moda i la mediana resumeixen un grup de dades amb un sol nombre. Avui aprens a calcular-les.",
    "passos": [
      {
        "titol": "La mitjana",
        "text": "Suma totes les dades i divideix la suma entre el nombre de dades.",
        "exemple": "Dades: 3, 5 i 7\n3 + 5 + 7 = 15\n15 ÷ 3 = 5 → la mitjana és 5"
      },
      {
        "titol": "La moda",
        "text": "És la dada que més es repeteix. Pot haver-hi més d'una moda.",
        "exemple": "Dades: 2, 4, 4, 5, 9\nEl 4 surt dues vegades → la moda és 4"
      },
      {
        "titol": "La mediana",
        "text": "Ordena les dades de més petita a més gran: la mediana és la que queda al mig.",
        "exemple": "Dades: 9, 1, 6\nOrdenades: 1, 6, 9 → la mediana és 6"
      }
    ]
  },
  "5è|mat|Operacions i càlcul": {
    "resum": "Quan hi ha diverses operacions, primer es fan els parèntesis, després les multiplicacions i divisions, i al final les sumes i restes. També repassarem els decimals i les potències.",
    "passos": [
      {
        "titol": "L'ordre de les operacions",
        "text": "Quan hi ha operacions diferents, no es fan en l'ordre en què les llegeixes. Segueix sempre aquest ordre:",
        "exemple": "1r  Parèntesis ( )\n2n  Multiplicacions × i divisions ÷\n3r  Sumes + i restes −"
      },
      {
        "titol": "Pas a pas",
        "text": "Si n'hi ha diverses del mateix tipus, es fan d'esquerra a dreta. Fixa't com canvia el resultat si hi ha parèntesis:",
        "exemple": "15 − 2 × 4 = 15 − 8 = 7\n(15 − 2) × 4 = 13 × 4 = 52\n24 ÷ 4 × 2 = 6 × 2 = 12"
      },
      {
        "titol": "Sumar i restar decimals",
        "text": "Posa les comes una sota l'altra: unitats sota unitats i dècimes sota dècimes. Si cal, omple amb zeros: 7,4 és el mateix que 7,40.",
        "mono": true,
        "exemple": "   7,40\n+  2,35\n───────\n   9,75"
      },
      {
        "titol": "Multiplicar un decimal",
        "text": "Multiplica com si no hi hagués coma. Després, posa al resultat tantes xifres decimals com tenia el nombre.",
        "exemple": "2,3 × 4  →  23 × 4 = 92\n2,3 té 1 decimal  →  9,2"
      },
      {
        "titol": "Les potències",
        "text": "Una potència és una multiplicació de factors iguals. El número petit de dalt (l'exponent) diu quants factors hi ha.",
        "exemple": "4² = 4 × 4 = 16\n(quatre al quadrat)\n\n10³ = 10 × 10 × 10 = 1000\n(deu al cub)"
      }
    ]
  },
  "5è|mat|Resolució de problemes": {
    "resum": "Per resoldre un problema, primer has d'entendre què et pregunta. Avui practiquem els passos per resoldre'l i dos trucs útils: el preu d'una unitat i l'escala d'un plànol.",
    "passos": [
      {
        "titol": "Els passos",
        "text": "Segueix aquest ordre i no te'n saltis cap:",
        "exemple": "1. Llegeix bé i busca què et pregunta\n2. Apunta les dades\n3. Decideix quines operacions cal fer\n4. Calcula\n5. Comprova que el resultat té sentit"
      },
      {
        "titol": "El preu d'una unitat",
        "text": "Si moltes coses costen el mateix, calcula primer el preu d'una.",
        "exemple": "4 entrades costen 20 €\n1 entrada: 20 ÷ 4 = 5 €\n3 entrades: 3 × 5 = 15 €"
      },
      {
        "titol": "L'escala d'un plànol",
        "text": "L'escala diu quant mesura a la realitat cada centímetre del plànol.",
        "exemple": "Escala: 1 cm → 50 m\n3 cm al plànol → 3 × 50 = 150 m a la realitat"
      }
    ]
  },
  "5è|mat|Mesura: unitats i sistema mètric": {
    "resum": "Cada magnitud té la seva unitat: la longitud es mesura en metres, la massa en grams, la capacitat en litres i la superfície en metres quadrats. Avui aprens a passar d'una unitat a una altra.",
    "passos": [
      {
        "titol": "Què mesura cada unitat",
        "text": "Cada cosa es mesura amb una unitat diferent:",
        "exemple": "Longitud → metre (m)\nMassa → gram (g) i quilogram (kg)\nCapacitat → litre (l)\nSuperfície → metre quadrat (m²)"
      },
      {
        "titol": "Les unitats de longitud",
        "text": "De la més petita a la més gran, cada unitat és 10 vegades més gran que la que va just abans:",
        "exemple": "mm → cm → dm → m → dam → hm → km"
      },
      {
        "titol": "Canviar d'unitat",
        "text": "Per passar a una unitat més petita, multiplica per 10, 100 o 1000 segons els salts que facis. Per passar a una de més gran, divideix de la mateixa manera.",
        "exemple": "De m a cm hi ha 2 salts (m → dm → cm):\n4 m = 400 cm  (× 100)\n300 cm = 3 m  (÷ 100)"
      },
      {
        "titol": "Quilo- i mil·li-",
        "text": "El prefix «quilo-» vol dir mil, i el prefix «mil·li-» vol dir la mil·lèsima part.",
        "exemple": "1 km = 1000 m\n1 l = 1000 ml"
      },
      {
        "titol": "Abans de calcular",
        "text": "Tria la unitat segons la mida del que mesures. I abans de sumar o comparar mesures, posa-les totes en la mateixa unitat.",
        "exemple": "1 m + 20 cm\n= 100 cm + 20 cm = 120 cm"
      }
    ]
  },
  "5è|cat|Tipus de textos": {
    "resum": "Cada text s'escriu amb una intenció: explicar fets, descriure, informar, convèncer o donar instruccions. Avui aprens a reconèixer cada tipus.",
    "passos": [
      {
        "titol": "Per a què s'escriu?",
        "text": "Per saber de quin tipus és un text, fixa't en la intenció de qui l'escriu: què vol aconseguir?"
      },
      {
        "titol": "Explicar, descriure i informar",
        "text": "El text narratiu explica fets que passen. El descriptiu diu com és alguna cosa. L'expositiu informa sobre un tema.",
        "exemple": "Narratiu → una novel·la d'aventures\nDescriptiu → com és el teu gos\nExpositiu → un article sobre els volcans"
      },
      {
        "titol": "Convèncer i donar instruccions",
        "text": "L'argumentatiu defensa una opinió amb raons. L'instructiu explica com fer alguna cosa.",
        "exemple": "Argumentatiu → per què cal un parc nou\nInstructiu → les instruccions per muntar un moble"
      }
    ]
  },
  "5è|cat|Gèneres literaris": {
    "resum": "La literatura té tres grans gèneres: la narrativa, la poesia i el teatre. Avui aprens a distingir-los.",
    "passos": [
      {
        "titol": "La narrativa",
        "text": "Explica una història amb personatges i fets. El conte i la novel·la en són exemples."
      },
      {
        "titol": "La poesia",
        "text": "S'escriu en versos (cada línia) que s'agrupen en estrofes.",
        "exemple": "El vent bufa fort,\nles fulles volen;\n→ dos versos"
      },
      {
        "titol": "El teatre",
        "text": "Està fet de diàlegs pensats per ser representats. Les acotacions expliquen què fan i com parlen els personatges.",
        "exemple": "PERE: (cridant) On ets?\n→ «cridant» és una acotació"
      }
    ]
  },
  "5è|cat|Ortografia i gramàtica bàsiques": {
    "resum": "Avui repassem quan s'accentuen les paraules agudes, planes i esdrúixoles, i la diferència entre nom, adjectiu i verb.",
    "passos": [
      {
        "titol": "Les agudes",
        "text": "Les paraules agudes s'accentuen si acaben en vocal, en vocal + s, en -en o en -in.",
        "exemple": "sofà, anglès, entén, magazín"
      },
      {
        "titol": "Les planes i les esdrúixoles",
        "text": "Les planes s'accentuen quan NO acaben en vocal, en vocal + s, en -en ni en -in. Les esdrúixoles s'accentuen sempre.",
        "exemple": "Plana → fàcil\nEsdrúixola → música"
      },
      {
        "titol": "Els monosíl·labs",
        "text": "Les paraules d'una sola síl·laba no s'accentuen, llevat de les que porten accent diacrític.",
        "exemple": "pa, sol → sense accent\nmés → amb accent diacrític"
      },
      {
        "titol": "Nom, adjectiu i verb",
        "text": "El nom anomena una cosa, persona o animal. L'adjectiu diu com és. El verb diu què fa o què passa. L'adverbi diu com, on o quan passa l'acció, i no canvia mai de forma.",
        "exemple": "El gat negre dorm molt.\ngat → nom\nnegre → adjectiu\ndorm → verb\nmolt → adverbi"
      }
    ]
  },
  "5è|cat|Comprensió lectora": {
    "resum": "Llegir bé no és només llegir les paraules: és entendre el text. Avui practiquem què fer abans, durant i després de llegir.",
    "passos": [
      {
        "titol": "Abans de llegir",
        "text": "Mira les primeres línies i pensa de què pot anar el text."
      },
      {
        "titol": "La idea principal",
        "text": "Mentre llegeixes, busca la idea principal: la que resumeix tot el text, no un detall."
      },
      {
        "titol": "Fer inferències",
        "text": "Algunes respostes no surten escrites tal qual: les has de deduir a partir de les pistes del text. Això es diu fer una inferència.",
        "exemple": "«La Marta es va posar l'abric i els guants.»\n→ Podem deduir que feia fred."
      },
      {
        "titol": "Paraules que no entens",
        "text": "Si no entens una paraula, rellegeix la frase: el context t'ajuda a deduir-ne el significat."
      },
      {
        "titol": "Després de llegir",
        "text": "Pensa què n'has après i comprova si la teva idea del principi era encertada."
      }
    ]
  },
  "5è|cat|Comunicació oral": {
    "resum": "Parlar i escoltar bé també s'aprèn. Avui repassem com parlar en públic i com escoltar els altres.",
    "passos": [
      {
        "titol": "Quan parles",
        "text": "Pensa què diràs, parla clar i amb un volum adequat, i mira qui t'escolta."
      },
      {
        "titol": "Els torns de paraula",
        "text": "Respecta els torns: espera que l'altre acabi abans de parlar tu."
      },
      {
        "titol": "Quan escoltes",
        "text": "No interrompis, i si no has entès alguna cosa, demana aclariments."
      }
    ]
  },
  "5è|cat|Ortografia: s, ss, c, ç i z": {
    "resum": "La «s» de «sol» té un so sord i la de «cosa», un so sonor. Avui aprens quan s'escriu «s», «ss», «c», «ç» o «z» per a cada so.",
    "passos": [
      {
        "titol": "Dos sons diferents",
        "text": "La «s» pot tenir dos sons: sord, com a «sol», o sonor, com a «cosa». Segons el so i el lloc de la paraula, s'escriu amb una lletra o una altra."
      },
      {
        "titol": "So sord a principi de paraula",
        "text": "A principi de paraula i després de consonant, normalment s'escriu «s». Però davant de «e» i «i» pot ser «c», i després de consonant, davant de «a», «o», «u», també pot ser «ç».",
        "exemple": "sopa, pensar\ncel, cinc\ndolça, llançar"
      },
      {
        "titol": "So sord entre vocals i al final",
        "text": "Entre vocals s'escriu «ss», però davant de «a», «o», «u» també pot ser «ç», i davant de «e», «i», «c». A final de paraula pot ser «ç».",
        "exemple": "tassa, missatge\nlliçó, decidir\nfeliç"
      },
      {
        "titol": "La «ç» canvia per «c»",
        "text": "La «ç» no va mai davant de «e» ni de «i»: allà es canvia per «c».",
        "exemple": "dolça → dolces\nllançar → llancem"
      },
      {
        "titol": "El so sonor",
        "text": "Entre vocals, s'escriu una sola «s». A principi de paraula o després de consonant, «z». Escriure «s» o «ss» pot canviar el significat, així que fixa't en la paraula i en la seva família.",
        "exemple": "cosa, música\nzona, zoològic, tretze"
      }
    ]
  },
  "5è|cat|Signes de puntuació": {
    "resum": "Els signes de puntuació ens ajuden a llegir i a entendre bé un text. Avui repassem el punt, la coma, els dos punts, els signes d'interrogació i d'exclamació, els punts suspensius i el guió llarg.",
    "passos": [
      {
        "titol": "El punt",
        "text": "El punt (.) tanca una oració. La següent comença amb majúscula.",
        "exemple": "Plou molt. Agafa el paraigua."
      },
      {
        "titol": "La coma",
        "text": "La coma (,) marca una pausa curta. Separa els elements d'una enumeració i el nom de la persona a qui parlem. Davant de la «i» de l'últim element no hi va coma.",
        "exemple": "Compra pomes, peres i taronges.\nNina, mira!"
      },
      {
        "titol": "Els dos punts",
        "text": "Els dos punts (:) anuncien una enumeració o una explicació, i van després de la paraula que l'anuncia.",
        "exemple": "Necessito dues coses: paper i tisores."
      },
      {
        "titol": "Preguntes, exclamacions i dubtes",
        "text": "El signe d'interrogació (?) va al final de les preguntes, i el d'exclamació (!), al final de les exclamacions. En català, normalment només es posen al final. Els punts suspensius (...) deixen una frase sense acabar o mostren dubte.",
        "exemple": "Vens a jugar?\nQuin gol!\nNo sé si..."
      },
      {
        "titol": "El guió llarg",
        "text": "En un diàleg, el guió llarg (—) introdueix el que diu cada personatge i també les paraules del narrador que el segueixen.",
        "exemple": "—Tinc gana —va dir en Marc."
      }
    ]
  },
  "5è|cas|Ortografía: b, v, g, j y h": {
    "resum": "En castellà, la «b» i la «v» sonen igual, i la «g» i la «j» també, davant de «e» i «i». Avui aprens unes quantes regles per saber com s'escriuen, i quan cal una «h» que no sona.",
    "passos": [
      {
        "titol": "Amb «b»",
        "text": "S'escriuen amb «b» els verbs acabats en «-bir» (tret de «vivir», «hervir» i «servir»), les terminacions «-aba», «-abas»… i les paraules que comencen per «bu-», «bur-» i «bus-».",
        "exemple": "«recibir», «saltaba»\n«bueno», «burla», «buscar»"
      },
      {
        "titol": "Amb «j»",
        "text": "S'escriuen amb «j» les paraules acabades en «-aje».",
        "exemple": "«paisaje», «equipaje»"
      },
      {
        "titol": "Amb «g»",
        "text": "S'escriuen amb «g» les paraules acabades en «-gen» i els verbs en «-ger» i «-gir», tret de «tejer» i «crujir».",
        "exemple": "«origen», «margen»\n«proteger», «elegir»"
      },
      {
        "titol": "La «h»",
        "text": "La «h» no sona, però s'escriu. Per exemple, a les paraules que comencen per «hue-», «hie-», «hum-» i moltes que comencen per «hom-», i a les formes del verb «haber».",
        "exemple": "«huerto», «hierba»\n«humo», «hombro»\n«he», «ha», «hemos»"
      }
    ]
  },
  "5è|cas|Géneros literarios": {
    "resum": "En castellà, els gèneres literaris són el «narrativo», el «lírico» i el «dramático». Avui els repassem, i també què és la rima.",
    "passos": [
      {
        "titol": "Narrativo",
        "text": "Explica una història. En són exemples el «cuento» i la «novela»."
      },
      {
        "titol": "Lírico",
        "text": "És la poesia: el «poema», escrit en «versos» que s'agrupen en «estrofas»."
      },
      {
        "titol": "Dramático",
        "text": "És el «teatro». Es divideix en «actos» i «escenas», i està fet de «diálogos» i «acotaciones»."
      },
      {
        "titol": "La rima",
        "text": "La «rima» és la coincidència de sons al final dels versos. És «consonante» si coincideixen tots els sons des de l'última vocal tònica, i «asonante» si només coincideixen les vocals.",
        "exemple": "«consonante» → «casa – masa»\n«asonante» → «mesa – pera»"
      }
    ]
  },
  "5è|cas|La tilde y los signos ¿? ¡!": {
    "resum": "La «tilde» és l'accent gràfic del castellà. Avui repassem quan la porten les paraules i com s'escriuen les preguntes i les exclamacions.",
    "passos": [
      {
        "titol": "Agudas",
        "text": "La síl·laba tònica (la que es pronuncia amb més força) és l'última. Porten «tilde» si acaben en vocal, «-n» o «-s».",
        "exemple": "«sofá», «ratón»"
      },
      {
        "titol": "Llanas i esdrújulas",
        "text": "A les «llanas» la tònica és la penúltima: porten «tilde» si NO acaben en vocal, «-n» o «-s». A les «esdrújulas» és l'antepenúltima: la porten sempre.",
        "exemple": "«fácil», «césped»\n«música»"
      },
      {
        "titol": "La tilde que distingeix",
        "text": "La «tilde» també distingeix paraules iguals. I «qué», «quién», «dónde» o «cómo» la porten quan pregunten o exclamen, encara que la pregunta sigui dins d'una altra frase.",
        "exemple": "«él» (pronom) / «el libro» (article)\n«¿Dónde vives?»\n«No sé dónde vives.»"
      },
      {
        "titol": "¿? i ¡!",
        "text": "En castellà, les preguntes i les exclamacions sempre s'obren i es tanquen.",
        "exemple": "«¿Quieres agua?»\n«¡Qué rico!»"
      }
    ]
  },
  "5è|cas|Comprensión lectora": {
    "resum": "Llegir bé vol dir entendre el text. Avui practiquem què fer abans, durant i després de llegir.",
    "passos": [
      {
        "titol": "Antes de leer",
        "text": "Mira les primeres línies i pensa de què pot anar el text."
      },
      {
        "titol": "La idea principal",
        "text": "Mentre llegeixes, busca la idea principal: la que resumeix tot el text, no un detall."
      },
      {
        "titol": "Inferencias",
        "text": "Algunes respostes no surten escrites tal qual: les has de deduir a partir de les pistes del text. Això es diu fer una inferència («inferencia»).",
        "exemple": "«Ana cogió el paraguas antes de salir.»\n→ Podem deduir que plovia o que podia ploure."
      },
      {
        "titol": "Palabras difíciles",
        "text": "Si no entens una paraula, rellegeix la frase i dedueix-ne el significat pel context."
      },
      {
        "titol": "Después de leer",
        "text": "Pensa què n'has après i comprova si la teva idea del principi era encertada."
      }
    ]
  },
  "5è|cas|Palabras que se confunden": {
    "resum": "Algunes paraules castellanes sonen igual o gairebé igual, però s'escriuen diferent i volen dir coses diferents. Avui aprens a distingir-les.",
    "passos": [
      {
        "titol": "«Por qué», «porque» i «porqué»",
        "text": "«¿Por qué?» (separat i amb «tilde») serveix per preguntar. «Porque» (junt) dona la causa. «El porqué» és un nom que vol dir «la causa».",
        "exemple": "«¿Por qué está cerrado?»\n«Porque es domingo.»\n«Nadie sabe el porqué de la broma.»"
      },
      {
        "titol": "«Hay», «ahí» i «ay»",
        "text": "«Hay» és del verb «haber» i diu que alguna cosa existeix. «Ahí» indica un lloc. «Ay» expressa dolor o sorpresa.",
        "exemple": "«Hay dos gatos en el patio.»\n«Mi casa está ahí.»\n«¡Ay, qué susto!»"
      },
      {
        "titol": "«A ver» i «haber»",
        "text": "«A ver» serveix per mirar o comprovar. «Haber» és un verb.",
        "exemple": "«A ver qué pone.»\n«Debe de haber agua en la nevera.»"
      },
      {
        "titol": "«Hecho» / «echo» i «has» / «haz»",
        "text": "«Hecho» ve de «hacer» i «echo» ve de «echar». «Has» ve de «haber» i «haz», de «hacer».",
        "exemple": "«¿Quién ha hecho este dibujo?»\n«Echo agua a las plantas.»\n«Has visto la película.»\n«Haz la cama.»"
      }
    ]
  },
  "5è|cas|Relaciones entre palabras": {
    "resum": "Les paraules es relacionen entre elles: per significat, per l'arrel que comparteixen o pel tema. Avui repassem els «sinónimos», els «antónimos», les famílies de paraules i els camps semàntics.",
    "passos": [
      {
        "titol": "«Sinónimos» i «antónimos»",
        "text": "Els «sinónimos» volen dir el mateix o gairebé el mateix. Els «antónimos» volen dir el contrari.",
        "exemple": "«alegre» = «contento»\n«alto» ≠ «bajo»"
      },
      {
        "titol": "Antònims amb prefix",
        "text": "De vegades l'antònim es forma afegint un prefix com «in-», «im-» o «des-». Segons la paraula s'usa un prefix o un altre, i només una de les formes existeix.",
        "exemple": "«útil» → «inútil»\n«hacer» → «deshacer»"
      },
      {
        "titol": "«Familia de palabras»",
        "text": "Són les paraules que comparteixen la mateixa arrel. La paraula de la qual surten les altres és la «primitiva», i les altres són «derivadas»: es formen amb prefixos o sufixos, com «-ero», que sovint indica ofici.",
        "exemple": "«libro» (primitiva)\n«librería», «librero», «libreta» (derivadas)"
      },
      {
        "titol": "«Campo semántico»",
        "text": "Agrupa paraules del mateix tema, encara que no comparteixin arrel.",
        "exemple": "«manzana», «pera», «plátano» → fruites\n(però no són de la mateixa família)"
      }
    ]
  },
  "5è|cas|Hechos y opiniones": {
    "resum": "Un «hecho» es pot comprovar; una «opinión» és el que algú pensa. Avui aprens a distingir-los i a reconèixer un bon text d'opinió.",
    "passos": [
      {
        "titol": "Un «hecho»",
        "text": "És una cosa certa que es pot comprovar amb dades, mesures o fonts.",
        "exemple": "«El Ebro pasa por Zaragoza.»"
      },
      {
        "titol": "Una «opinión»",
        "text": "És el que algú pensa o sent, i una altra persona pot pensar d'una altra manera.",
        "exemple": "«El verano es la mejor estación.»"
      },
      {
        "titol": "Com reconèixer una opinió",
        "text": "Les opinions solen portar expressions com «creo que», «pienso que», «en mi opinión», «a mi parecer» o «me parece que», i adjectius que valoren, com «bonito», «aburrido», «mejor» o «horrible». Les recomanacions, com «deberíamos…» o «hay que…», també són opinions."
      },
      {
        "titol": "Un bon text d'opinió",
        "text": "Diu què pensa l'autor, ho justifica amb fets i ordena les raons amb connectors com «en primer lugar», «además» o «por eso». I abans de creure't el que llegeixes, pregunta't: això es pot comprovar?"
      }
    ]
  },
  "5è|eng|Personal identification & free time": {
    "resum": "Avui repasses com presentar-te en anglès i com parlar del que t'agrada fer en el temps lliure.",
    "passos": [
      {
        "titol": "Presentar-te",
        "text": "Per dir com et dius i quants anys tens:",
        "exemple": "«My name is Pol.»\n«I am nine years old.»"
      },
      {
        "titol": "El que t'agrada",
        "text": "Per dir el que t'agrada i el que no, fes servir «I like…» i «I don't like…».",
        "exemple": "«I like music.»\n«I don't like rain.»"
      },
      {
        "titol": "«Like» + -ing",
        "text": "Per parlar de les teves aficions pots posar després de «like» un verb acabat en -ing o un nom.",
        "exemple": "«I like dancing.» (m'agrada ballar)\n«I like basketball.» (m'agrada el bàsquet)"
      }
    ]
  },
  "5è|eng|Places and everyday life": {
    "resum": "Avui aprens vocabulari de llocs i de la vida diària, i a dir on és alguna cosa.",
    "passos": [
      {
        "titol": "Llocs",
        "text": "Paraules per anomenar llocs de la ciutat:",
        "exemple": "«library» → biblioteca\n«supermarket» → supermercat\n«park» → parc\n«school» → escola"
      },
      {
        "titol": "La vida diària",
        "text": "Accions que fem cada dia:",
        "exemple": "«get up» → llevar-se\n«have breakfast» → esmorzar\n«go to school» → anar a l'escola"
      },
      {
        "titol": "«There is» i «There are»",
        "text": "Volen dir «hi ha». «There is» va amb una cosa i «There are», amb més d'una.",
        "exemple": "«There is a park.»\n«There are two shops.»"
      },
      {
        "titol": "On és?",
        "text": "Preposicions per dir on és alguna cosa:",
        "exemple": "«next to» → al costat de\n«behind» → darrere\n«in front of» → davant de"
      }
    ]
  },
  "5è|eng|Present simple": {
    "resum": "El «present simple» serveix per parlar de rutines i de coses que sempre són certes. Avui repassem com canvia el verb i com es fan les negacions i les preguntes.",
    "passos": [
      {
        "titol": "Amb «he», «she» i «it»",
        "text": "El verb porta -s. Compte: «have» fa «has».",
        "exemple": "«I play» → «she plays»\n«I have» → «he has»"
      },
      {
        "titol": "-es i -ies",
        "text": "Si el verb acaba en -s, -sh, -ch, -x o -o, porta -es. Si acaba en consonant + y, passa a -ies.",
        "exemple": "«teach» → «she teaches»\n«fix» → «he fixes»\n«cry» → «she cries»"
      },
      {
        "titol": "Negar",
        "text": "Fes servir «don't» o «doesn't» + el verb sense -s.",
        "exemple": "«I don't swim.»\n«She doesn't play.»"
      },
      {
        "titol": "Preguntar",
        "text": "«Do» o «Does» + subjecte + el verb sense -s.",
        "exemple": "«Do they live in Girona?»\n«Does she play the piano?»"
      }
    ]
  },
  "5è|eng|Reading short texts": {
    "resum": "Per entendre un text en anglès no cal saber totes les paraules. Avui practiquem uns quants trucs de lectura.",
    "passos": [
      {
        "titol": "Llegeix-lo sencer",
        "text": "Llegeix tot el text abans de contestar, i busca les paraules que ja coneixes."
      },
      {
        "titol": "Les paraules de la pregunta",
        "text": "Fixa't en la paraula clau de cada pregunta: et diu què has de buscar al text.",
        "exemple": "«who» → qui\n«where» → on\n«when» → quan\n«what» → què\n«why» → per què\n«how many» → quants"
      },
      {
        "titol": "Paraules noves",
        "text": "Si no entens una paraula, no t'aturis: sovint el context t'ajuda."
      }
    ]
  },
  "5è|eng|Basic writing": {
    "resum": "Escriure bé en anglès vol dir fer servir bé les majúscules, la puntuació i l'ordre de les paraules. Avui ho repassem.",
    "passos": [
      {
        "titol": "Començar i acabar",
        "text": "Comença cada frase amb majúscula i acaba-la amb punt, o amb «?» si és una pregunta.",
        "exemple": "«We live in Girona.»\n«Do you like cats?»"
      },
      {
        "titol": "Les majúscules",
        "text": "Porten majúscula els noms de persones, països, idiomes, dies i mesos, i el pronom «I» (jo). En català, els dies, els mesos i els idiomes van en minúscula.",
        "exemple": "«Marc», «France», «French»\n«Friday», «April», «I»"
      },
      {
        "titol": "L'ordre de la frase",
        "text": "Ordena la frase així: subjecte + verb + la resta.",
        "exemple": "«Tom plays tennis.»"
      },
      {
        "titol": "Unir frases",
        "text": "Per unir dues idees, fes servir connectors: «and» (i), «but» (però), «because» (perquè) i «so» (així que).",
        "exemple": "«I like cats, but I don't like dogs.»"
      }
    ]
  },
  "5è|eng|Present continuous": {
    "resum": "El «present continuous» serveix per dir el que està passant ara mateix. Avui aprens a formar-lo i a saber quan cal fer-lo servir.",
    "passos": [
      {
        "titol": "Com es forma",
        "text": "«am», «is» o «are» + el verb acabat en -ing.",
        "exemple": "«I am reading.»\n«He is cooking.»\n«We are singing.»"
      },
      {
        "titol": "Afegir -ing",
        "text": "Si el verb acaba en -e, la «e» desapareix (però «see» → «seeing»). Si és curt i acaba en vocal + consonant (però no en -w, -x ni -y), la consonant es dobla. Si acaba en -y, només s'afegeix -ing.",
        "exemple": "«write» → «writing»\n«sit» → «sitting», «put» → «putting»\n«say» → «saying»"
      },
      {
        "titol": "Negar i preguntar",
        "text": "Per negar, afegeix «not». Per preguntar, posa «Am», «Is» o «Are» davant del subjecte.",
        "exemple": "«He isn't sleeping.»\n«Is she listening?»"
      },
      {
        "titol": "Ara o sempre?",
        "text": "«now», «right now», «at the moment» o «Look!» demanen el present continuous. «every day», «usually» o «on Mondays» demanen el present simple, que amb «he», «she» i «it» porta -s.",
        "exemple": "«Look! She is reading.»\n«She reads every day.»"
      }
    ]
  },
  "5è|eng|Food, shopping and prices": {
    "resum": "Avui aprens a comprar en anglès: les frases de la botiga, els preus, els aliments, les botigues i les quantitats.",
    "passos": [
      {
        "titol": "A la botiga",
        "text": "Frases que diuen i escolten el venedor i el client:",
        "exemple": "«Can I help you?» → el puc ajudar?\n«Can I have…, please?» → em pot donar…?\n«Anything else?» → alguna cosa més?\n«Here you are.» → aquí té."
      },
      {
        "titol": "Els preus",
        "text": "Per preguntar el preu, digues «How much is it?». Els cèntims són «cents».",
        "exemple": "«It's two euros fifty.» → 2,50 €\n«eighty cents» → 80 cèntims"
      },
      {
        "titol": "Aliments i botigues",
        "text": "Aliments: «bread» (pa), «cheese» (formatge), «milk» (llet), «eggs» (ous), «meat» (carn), «fish» (peix), «fruit» (fruita), «vegetables» (verdures).",
        "exemple": "«bakery» → fleca\n«butcher's» → carnisseria\n«greengrocer's» → fruiteria\n«chemist's» → farmàcia"
      },
      {
        "titol": "Quantitats",
        "text": "Per dir quant en vols:",
        "exemple": "«a bottle of» → una ampolla de\n«a loaf of» → una barra de\n«a bar of» → una rajola de\n«a bowl of» → un bol de\n«a kilo of» → un quilo de"
      },
      {
        "titol": "«How many» o «How much»?",
        "text": "«How many» va amb coses que es poden comptar i «How much», amb coses que no. «How much» també serveix per preguntar el preu.",
        "exemple": "«How many oranges?»\n«How much water?»"
      }
    ]
  },
  "5è|nat|El mètode científic": {
    "resum": "Els científics segueixen uns passos per investigar i respondre preguntes. Avui repassem quins són i per què serveixen.",
    "passos": [
      {
        "titol": "Observar i preguntar",
        "text": "Tot comença observant alguna cosa i fent-se una pregunta.",
        "exemple": "«Per què el glaçó es fon més de pressa a la taula que a la nevera?»"
      },
      {
        "titol": "La hipòtesi",
        "text": "La hipòtesi és una resposta provisional a la pregunta, que encara cal comprovar.",
        "exemple": "«Potser és perquè a la taula fa més calor.»"
      },
      {
        "titol": "Experimentar i anotar",
        "text": "Després es fa un experiment per comprovar la hipòtesi i s'anoten els resultats. En un experiment només canvies una cosa, la variable, i la resta es manté igual. Convé repetir-lo per assegurar-te que els resultats són fiables."
      },
      {
        "titol": "Les conclusions",
        "text": "Amb els resultats es treuen conclusions i es comuniquen als altres. Si no confirmen la hipòtesi, també has après alguna cosa."
      }
    ]
  },
  "5è|nat|Ecosistemes i cadenes alimentàries": {
    "resum": "Un ecosistema està format pels éssers vius, el medi on viuen i les relacions entre ells. Avui repassem qui menja qui en una cadena alimentària.",
    "passos": [
      {
        "titol": "L'ecosistema",
        "text": "És el conjunt format pels éssers vius, el medi on viuen i les relacions que s'hi estableixen."
      },
      {
        "titol": "Productors",
        "text": "Les plantes i les algues fabriquen el seu propi aliment."
      },
      {
        "titol": "Consumidors i descomponedors",
        "text": "Els consumidors s'alimenten d'altres éssers vius. Els descomponedors reciclen la matèria morta."
      },
      {
        "titol": "La cadena alimentària",
        "text": "L'energia passa d'un esglaó de la cadena al següent. La fletxa vol dir «és menjat per».",
        "exemple": "alga → peix petit → peix gran\n(l'alga és menjada pel peix petit)"
      }
    ]
  },
  "5è|nat|Flotabilitat i densitat": {
    "resum": "Per què uns objectes suren i altres s'enfonsen? Depèn de la densitat. Avui aprens què és i com influeix l'aigua.",
    "passos": [
      {
        "titol": "La densitat",
        "text": "És la quantitat de matèria que hi ha en un volum determinat."
      },
      {
        "titol": "Sura o s'enfonsa?",
        "text": "Si un objecte és menys dens que el líquid, sura; si és més dens, s'enfonsa."
      },
      {
        "titol": "L'aigua empeny",
        "text": "L'aigua fa una força cap amunt, l'empenta, sobre tot el que hi posem. Per això costa tant enfonsar una pilota."
      },
      {
        "titol": "La mida no compta, però la forma sí",
        "text": "La densitat d'un material no depèn de la mida del tros. Però un objecte buit per dins, com un vaixell, té molt d'aire i, en conjunt, pot ser menys dens que l'aigua."
      }
    ]
  },
  "5è|nat|El cos humà: funcions vitals": {
    "resum": "El cos humà fa tres funcions vitals: la nutrició, la relació i la reproducció. Avui les repassem.",
    "passos": [
      {
        "titol": "Tres funcions vitals",
        "text": "Tots els éssers vius fan tres funcions vitals.",
        "exemple": "Nutrició → obtenir i aprofitar l'energia dels aliments\nRelació → notar el que passa al voltant i respondre-hi\nReproducció → fer néixer nous éssers vius"
      },
      {
        "titol": "La nutrició",
        "text": "La nutrició inclou la digestió, la respiració, la circulació i l'excreció."
      },
      {
        "titol": "Agafar i eliminar",
        "text": "Amb la nutrició, el cos agafa el que necessita i elimina el que sobra."
      }
    ]
  },
  "5è|nat|Canvis reversibles i irreversibles": {
    "resum": "Alguns canvis de la matèria es poden desfer i d'altres no. Avui aprens a distingir-los.",
    "passos": [
      {
        "titol": "Canvis reversibles",
        "text": "La matèria pot tornar a ser com al principi. Molts canvis d'estat són reversibles.",
        "exemple": "Si fons cera d'espelma i la deixes refredar,\ntorna a ser sòlida."
      },
      {
        "titol": "Canvis irreversibles",
        "text": "Es forma una substància nova i ja no es pot tornar enrere.",
        "exemple": "Si torres pa, la torrada ja no pot\ntornar a ser pa tou."
      },
      {
        "titol": "La pregunta clau",
        "text": "Per saber de quin tipus és un canvi, pregunta't: pot tornar a l'estat inicial?"
      }
    ]
  },
  "5è|nat|Salut emocional i relacions": {
    "resum": "Totes les emocions són normals i ens diuen alguna cosa. Avui parlem de com reconèixer-les, com calmar-nos, com tractar els altres i què fer si algú pateix assetjament.",
    "passos": [
      {
        "titol": "Les emocions bàsiques",
        "text": "Són l'alegria, la tristesa, la por, la ràbia, la sorpresa i el fàstic. Totes són normals i cada una ens diu alguna cosa: la tristesa, que hem perdut una cosa que ens importava, i la por, que ens hem de protegir."
      },
      {
        "titol": "Les emocions es noten al cos",
        "text": "Amb la por, per exemple, pots tremolar o notar el cor més de pressa. El que compta és què en fem."
      },
      {
        "titol": "Calmar-te",
        "text": "Quan estàs molt enfadat, pots fer servir algun d'aquests trucs:",
        "exemple": "Respirar a poc a poc\nComptar fins a deu\nAllunyar-te una estona\nParlar-ne amb algú de confiança"
      },
      {
        "titol": "L'empatia i les maneres d'actuar",
        "text": "L'empatia és posar-se al lloc de l'altre i entendre com se sent. Hi ha tres maneres d'actuar:",
        "exemple": "Assertiu → dir el que penses o necessites amb respecte\nAgressiu → cridar, insultar o fer mal\nPassiu → callar i deixar que decideixin per tu"
      },
      {
        "titol": "Relacions sanes",
        "text": "Una relació sana es basa en el respecte i la confiança: tots dos podeu dir que no, i l'altre ho acaba respectant."
      },
      {
        "titol": "L'assetjament",
        "text": "Si algú molesta, insulta o deixa de banda una persona una vegada i una altra, és assetjament. Tant si et passa a tu com si ho veus, explica-ho a un adult de confiança. No és culpa teva."
      }
    ]
  },
  "5è|nat|Internet segura i ús responsable": {
    "resum": "Internet és molt útil, però cal fer-lo servir amb cura. Avui repassem com protegir les teves dades, com fer una bona contrasenya i què fer si alguna cosa et molesta.",
    "passos": [
      {
        "titol": "Les teves dades",
        "text": "Protegeix el nom complet, l'adreça, el telèfon, l'escola i les fotos teves o de la teva família. No les donis a desconeguts, encara que semblin simpàtics: no pots saber qui hi ha de debò a l'altra banda."
      },
      {
        "titol": "Contrasenyes i paranys",
        "text": "Una contrasenya segura és llarga i barreja lletres, números i símbols. No l'has de dir a ningú, només als teus pares o tutors. Desconfia dels missatges que prometen premis o et demanen dades: no hi facis clic i avisa un adult."
      },
      {
        "titol": "El que publiques",
        "text": "Tot el que publiques deixa rastre i pot quedar guardat molt de temps: és la teva identitat digital. Per publicar una foto d'una altra persona, necessites el seu permís. Abans de creure una notícia, comprova-la en llocs fiables."
      },
      {
        "titol": "Ciberassetjament",
        "text": "Si algú et molesta o t'insulta per internet una vegada i una altra, és ciberassetjament. Però encara que només passi una vegada, fes això:",
        "exemple": "No responguis\nGuarda els missatges\nExplica-ho a un adult de confiança"
      },
      {
        "titol": "Fes pauses",
        "text": "Si fa molta estona que jugues o mires la pantalla, fes una pausa. I deixa les pantalles una estona abans d'anar a dormir: així t'adormiràs més fàcilment."
      }
    ]
  },
  "5è|soc|La Terra com a sistema": {
    "resum": "La Terra funciona com un sistema amb quatre parts que es relacionen entre elles. Avui veiem quines són i com un canvi en una afecta les altres.",
    "passos": [
      {
        "titol": "Les quatre parts",
        "text": "La Terra té quatre parts que es relacionen:",
        "exemple": "atmosfera → l'aire\nhidrosfera → l'aigua\ngeosfera → les roques i el sòl\nbiosfera → la part on hi ha vida"
      },
      {
        "titol": "Tot està connectat",
        "text": "Un canvi en una part afecta les altres.",
        "exemple": "Un volcà llança cendra a l'aire (atmosfera),\nla cendra cau sobre el sòl (geosfera) i els rius (hidrosfera),\ni afecta les plantes i els animals (biosfera)."
      },
      {
        "titol": "I nosaltres?",
        "text": "Les persones també en formem part i, amb el que fem, podem canviar l'aire, l'aigua i el sòl."
      }
    ]
  },
  "5è|soc|El clima i les dades meteorològiques": {
    "resum": "El temps i el clima no són el mateix. Avui aprens la diferència i quines dades es mesuren.",
    "passos": [
      {
        "titol": "Temps o clima?",
        "text": "El temps és l'estat de l'atmosfera en un moment concret. El clima és el comportament habitual al llarg de molts anys.",
        "exemple": "«Avui plou» → temps\n«Aquí els hiverns són freds» → clima"
      },
      {
        "titol": "Què es mesura",
        "text": "Entre altres dades, es mesuren la temperatura, les precipitacions i el vent."
      },
      {
        "titol": "El climograma",
        "text": "Un climograma és un gràfic que mostra, mes a mes, la temperatura (amb una línia) i les precipitacions (amb barres) d'un lloc. Ajuda a interpretar-ne el clima."
      }
    ]
  },
  "5è|soc|L'organització política de l'Estat espanyol": {
    "resum": "Espanya és una monarquia parlamentària i el poder es reparteix en tres. Avui veiem com s'organitza l'Estat i on encaixa Catalunya.",
    "passos": [
      {
        "titol": "Monarquia parlamentària",
        "text": "Espanya és una monarquia parlamentària: el rei és el cap de l'Estat."
      },
      {
        "titol": "Els tres poders",
        "text": "El poder es reparteix en tres:",
        "exemple": "Legislatiu → les Corts fan les lleis\nExecutiu → el Govern les aplica\nJudicial → els jutges i els tribunals jutgen si es compleixen"
      },
      {
        "titol": "Com s'organitza el territori",
        "text": "L'Estat s'organitza en municipis, províncies i comunitats autònomes. Catalunya, com les altres comunitats, té Parlament i Govern propis, que formen part de la Generalitat."
      }
    ]
  },
  "5è|soc|Grans etapes de la Història": {
    "resum": "La història es divideix en grans etapes. Avui les ordenem en una línia del temps.",
    "passos": [
      {
        "titol": "Les etapes",
        "text": "De la més antiga a la més moderna:",
        "exemple": "1. Prehistòria (abans de l'escriptura)\n2. Edat antiga (Grècia i Roma)\n3. Edat mitjana (castells i cavallers)\n4. Edat moderna (des del 1492)\n5. Edat contemporània (des de la Revolució Francesa, el 1789, fins avui)"
      },
      {
        "titol": "Els canvis d'etapa",
        "text": "La invenció de l'escriptura marca el final de la prehistòria. El descobriment d'Amèrica, l'any 1492, marca el començament de l'edat moderna. Ordenar les etapes en una línia del temps t'ajuda a situar els fets."
      }
    ]
  },
  "5è|soc|Institucions i alfabetització cívica": {
    "resum": "Les institucions organitzen la vida en comú, i tots tenim drets i deures. Avui els repassem.",
    "passos": [
      {
        "titol": "Les institucions",
        "text": "Organitzen la vida en comú. Cada una s'ocupa de coses diferents:",
        "exemple": "Ajuntament → el poble o la ciutat (escombraries, carrers)\nGeneralitat → Catalunya (escoles, hospitals); el seu Parlament en fa les lleis\nGovern d'Espanya i Corts Generals → tot l'Estat\nUnió Europea → decisions comunes de països europeus"
      },
      {
        "titol": "Drets i deures",
        "text": "Tens drets i també deures: respectar els altres i les normes, cuidar l'entorn i participar."
      },
      {
        "titol": "La Constitució",
        "text": "La Constitució és la llei més important."
      }
    ]
  },
  "5è|soc|La Terra i l'univers": {
    "resum": "L'univers és tot el que existeix. Avui viatgem de les galàxies al sistema solar, i veiem com es mouen la Terra i la Lluna.",
    "passos": [
      {
        "titol": "L'univers i la Via Làctia",
        "text": "L'univers té milers de milions de galàxies, cadascuna amb milers de milions d'estrelles. La nostra galàxia es diu Via Làctia."
      },
      {
        "titol": "El Sol i els planetes",
        "text": "El Sol és una estrella, i al seu voltant giren vuit planetes. Els interiors són petits i rocosos; els exteriors, gegants i formats sobretot per gasos i gel.",
        "exemple": "Interiors → Mercuri, Venus, la Terra i Mart\nExteriors → Júpiter, Saturn, Urà i Neptú"
      },
      {
        "titol": "Alguns planetes especials",
        "text": "Mercuri és el més proper al Sol; Júpiter, el més gran; Mart té un color vermellós, i Saturn, uns anells molt visibles."
      },
      {
        "titol": "La Lluna i les mides",
        "text": "Un satèl·lit gira al voltant d'un planeta: la Lluna és el satèl·lit de la Terra. La Lluna és més petita que la Terra, i el Sol és molt més gran: hi cabrien més d'un milió de Terres."
      },
      {
        "titol": "La rotació",
        "text": "La Terra fa una volta sobre ella mateixa cada 24 hores. Per això hi ha el dia i la nit: mentre en una banda de la Terra és de dia, a l'altra és de nit.",
        "exemple": "Rotació → 24 hores → dia i nit"
      },
      {
        "titol": "La translació",
        "text": "La Terra fa una volta al voltant del Sol que dura 365 dies i unes 6 hores (un any). Aquest moviment, juntament amb la inclinació de l'eix de la Terra, fa que hi hagi les estacions.",
        "exemple": "Translació + eix inclinat → estacions"
      },
      {
        "titol": "Les fases de la Lluna",
        "text": "La Lluna no fa llum pròpia: reflecteix la del Sol. Segons la posició de la Lluna respecte del Sol i de la Terra, en veiem il·luminada una part més gran o més petita."
      }
    ]
  },
  "5è|soc|Població i migracions": {
    "resum": "La població és el conjunt de persones que viuen en un lloc. Avui aprens com es compta, com creix i per què les persones es traslladen a viure a altres llocs.",
    "passos": [
      {
        "titol": "La població i el padró",
        "text": "La població és el conjunt de persones que viuen en un lloc. El padró municipal és la llista dels habitants de cada municipi."
      },
      {
        "titol": "Naixements i morts",
        "text": "La natalitat és el nombre de naixements, i la mortalitat, el nombre de morts. La diferència entre tots dos és el creixement natural: sense comptar les persones que arriben o se'n van, si neixen més persones de les que moren, la població creix.",
        "exemple": "300 naixements − 200 morts\n= creixement natural de 100"
      },
      {
        "titol": "La densitat de població",
        "text": "Diu quantes persones viuen en cada quilòmetre quadrat. Es calcula dividint els habitants entre la superfície.",
        "exemple": "3000 habitants ÷ 20 km²\n= 150 habitants per km²"
      },
      {
        "titol": "Ciutat i poble",
        "text": "Les zones urbanes (ciutats) tenen molts habitants i serveis. Les rurals (pobles petits) en tenen menys i són més a prop de la natura."
      },
      {
        "titol": "Les migracions",
        "text": "Són els desplaçaments de persones per anar a viure a un altre lloc. Qui arriba és immigrant i qui se'n va, emigrant: la mateixa persona és emigrant per al país que deixa i immigrant per al país on arriba."
      },
      {
        "titol": "Per què es migra",
        "text": "Les persones migren per trobar feina, estudiar, reunir-se amb la família o fugir de guerres i desastres. Moltes també es traslladen dels pobles a les ciutats, on hi ha més feina i serveis."
      },
      {
        "titol": "Catalunya, terra de migracions",
        "text": "Al llarg de la història, moltes persones de Catalunya han emigrat a altres països i moltes d'altres llocs hi han vingut a viure. Avui hi viuen persones de moltes procedències, i aquesta diversitat ens enriqueix."
      }
    ]
  }
};
