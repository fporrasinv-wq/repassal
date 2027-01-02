/* Banc de preguntes unificat de totes les apps "Repassa'l!".

   Cada pregunta és un objecte pla amb aquests camps comuns:
     id, curs, cicle, materia, tema, dificultat (1-3), nivell, tipus, origen, explicacio

   Camp "nivell": "facil" | "normal" | "dificil" (vegeu NIVELLS a
   data/meta.js per a l'etiqueta visible). Les 752 preguntes
   originals són totes "normal"; el Bloc 7 ja permet seleccionar
   nivell per perfil, encara que de moment només "normal" té prou
   contingut (≥5 preguntes per lliçó) per estar disponible als 4
   cursos — "facil" i "dificil" s'activaran quan el Bloc 8 n'afegeixi
   contingut. Esquema d'id per a preguntes noves (no normal):
   "<curs>_<lessonId>_<f|d>_q<1..6>" (p. ex. "5è_mat-5-1_f_q1"); vegeu
   documentos/esquema-ids-nivells.md.

   I, segons el "tipus", aquests camps propis:
     - test:             pregunta, opcions[], resposta_correcta
     - veritat_fals:      pregunta, resposta_correcta (true/false)
     - resposta_escrita:  pregunta, resposta_correcta, respostes_acceptades[]
     - ordenar:           pregunta, elements_ordre_correcte[]
     - emparellar:        pregunta, parelles[] ({a, b})

   Camp opcional "text": només present a les lliçons de comprensió
   lectora (1r_cat-3, 1r_cas-3, i les lliçons de lectura de 5è/6è en
   català, castellà i anglès). Conté el text de lectura complet, igual
   per a totes les preguntes d'una mateixa lliçó — el motor el mostra
   en una targeta diferenciada damunt de l'enunciat (també al repàs
   d'errors). Les preguntes NO repeteixen el text ni frases com "amb
   el mateix text"; quan cal, fan servir "Segons el text" directament.

   Cursos coberts: 1r (cicle inicial), 4t (cicle mitjà), 5è i 6è (cicle
   superior), per a les 6 matèries (mat, cat, cas, eng, soc, nat).

   El contingut de 1r i 4t es va generar a partir dels antics content.js
   (arrel i petits/) sense retocar cap text ni resposta. El contingut de
   5è i 6è es va generar a partir del currículum oficial (Decret
   175/2022, "sabers" de cicle superior), amb la dificultat assignada
   per criteri pedagògic (progressió de sabers dins 5è i 6è), no per
   heurística posicional. Els camps veritat_fals porten sempre
   "explicacio" omplerta amb el fet correcte, tant si la pregunta és
   certa com falsa. */

const QUESTIONS = [
  {
    "id": "1r_mat-1_q1",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "mat",
    "tema": "Nombres fins a 20",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Comptant cap enrere: 15, 14. El número que ve just abans del 15 és el 14.",
    "pregunta": "Quin número ve just abans del 15?",
    "opcions": [
      "14",
      "16",
      "13",
      "17"
    ],
    "resposta_correcta": "14"
  },
  {
    "id": "1r_mat-1_q2",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "mat",
    "tema": "Nombres fins a 20",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El 17 és més gran que el 12: quan comptem, el 17 arriba més tard.",
    "pregunta": "Quin número és més gran: el 17 o el 12?",
    "opcions": [
      "17",
      "12",
      "Són iguals",
      "Cap dels dos"
    ],
    "resposta_correcta": "17"
  },
  {
    "id": "1r_mat-1_q3",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "mat",
    "tema": "Nombres fins a 20",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "El número 20 té dues xifres: el 2 i el 0.",
    "pregunta": "El número 20 té tres xifres.",
    "resposta_correcta": false
  },
  {
    "id": "1r_mat-1_q4",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "mat",
    "tema": "Nombres fins a 20",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Comptem saltant de 2 en 2: 2, 4, 6, 8. Després del 6 ve el 8.",
    "pregunta": "Compta de 2 en 2: 2, 4, 6, __?",
    "opcions": [
      "8",
      "7",
      "10",
      "9"
    ],
    "resposta_correcta": "8"
  },
  {
    "id": "1r_mat-1_q5",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "mat",
    "tema": "Nombres fins a 20",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "Si comptem els ous un per un, n'hi ha 12.",
    "pregunta": "Quants ous hi ha? 🥚🥚🥚🥚🥚🥚🥚🥚🥚🥚🥚🥚",
    "resposta_correcta": "12",
    "respostes_acceptades": [
      "12"
    ]
  },
  {
    "id": "1r_mat-1_q6",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "mat",
    "tema": "Nombres fins a 20",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El signe > vol dir «més gran que». Per exemple: 9 > 4.",
    "pregunta": "Quin signe fem servir quan un número és més gran que un altre?",
    "opcions": [
      ">",
      "+",
      "=",
      "-"
    ],
    "resposta_correcta": ">"
  },
  {
    "id": "1r_mat-1_q7",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "mat",
    "tema": "Nombres fins a 20",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Quan comptem, el 18 arriba més tard que el 15. Per tant, el 18 és més gran.",
    "pregunta": "El 18 és més petit que el 15.",
    "resposta_correcta": false
  },
  {
    "id": "1r_mat-1_q8",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "mat",
    "tema": "Nombres fins a 20",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "Comptant del 7 al 20 trobem primer el 7, després l'11, el 16 i el 20.",
    "pregunta": "Ordena els números de més petit a més gran.",
    "elements_ordre_correcte": [
      "7",
      "11",
      "16",
      "20"
    ]
  },
  {
    "id": "1r_mat-2_q1",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "mat",
    "tema": "Sumes i restes fins a 20",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "8 + 2 = 10, i 10 + 3 = 13. Per tant, 8 + 5 = 13.",
    "pregunta": "8 + 5 = ?",
    "opcions": [
      "13",
      "12",
      "14",
      "11"
    ],
    "resposta_correcta": "13"
  },
  {
    "id": "1r_mat-2_q2",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "mat",
    "tema": "Sumes i restes fins a 20",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "12 - 2 = 10, i 10 - 2 = 8. Per tant, 12 - 4 = 8.",
    "pregunta": "12 - 4 = ?",
    "opcions": [
      "8",
      "9",
      "7",
      "6"
    ],
    "resposta_correcta": "8"
  },
  {
    "id": "1r_mat-2_q3",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "mat",
    "tema": "Sumes i restes fins a 20",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "9 + 1 = 10, i 10 + 6 = 16. Per tant, 9 + 7 = 16.",
    "pregunta": "9 + 7 = ?",
    "resposta_correcta": "16",
    "respostes_acceptades": [
      "16"
    ]
  },
  {
    "id": "1r_mat-2_q4",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "mat",
    "tema": "Sumes i restes fins a 20",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "15 - 5 = 10, i 10 - 1 = 9. Per tant, 15 - 6 = 9.",
    "pregunta": "15 - 6 = ?",
    "opcions": [
      "9",
      "8",
      "10",
      "7"
    ],
    "resposta_correcta": "9"
  },
  {
    "id": "1r_mat-2_q5",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "mat",
    "tema": "Sumes i restes fins a 20",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "10 + 10 = 20, sumant les desenes.",
    "pregunta": "10 + 10 = 20",
    "resposta_correcta": true
  },
  {
    "id": "1r_mat-2_q6",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "mat",
    "tema": "Sumes i restes fins a 20",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "Si de 20 en traiem 5, en queden 15.",
    "pregunta": "20 - 5 = ?",
    "resposta_correcta": "15",
    "respostes_acceptades": [
      "15"
    ]
  },
  {
    "id": "1r_mat-2_q7",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "mat",
    "tema": "Sumes i restes fins a 20",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "6 + 4 = 10. Les altres fan 9, 9 i 11.",
    "pregunta": "Quina suma fa 10?",
    "opcions": [
      "6 + 4",
      "5 + 4",
      "7 + 2",
      "8 + 3"
    ],
    "resposta_correcta": "6 + 4"
  },
  {
    "id": "1r_mat-2_q8",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "mat",
    "tema": "Sumes i restes fins a 20",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "9 + 2 = 11, 18 - 4 = 14, 6 + 6 = 12 i 17 - 7 = 10.",
    "pregunta": "Relaciona cada operació amb el seu resultat.",
    "parelles": [
      {
        "a": "9 + 2",
        "b": "11"
      },
      {
        "a": "18 - 4",
        "b": "14"
      },
      {
        "a": "6 + 6",
        "b": "12"
      },
      {
        "a": "17 - 7",
        "b": "10"
      }
    ]
  },
  {
    "id": "1r_mat-3_q1",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "mat",
    "tema": "El doble i la meitat",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El doble de 4 és 8, perquè 4 + 4 = 8.",
    "pregunta": "Quin és el doble de 4?",
    "opcions": [
      "8",
      "6",
      "4",
      "10"
    ],
    "resposta_correcta": "8"
  },
  {
    "id": "1r_mat-3_q2",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "mat",
    "tema": "El doble i la meitat",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "La meitat de 10 és 5, perquè 5 + 5 = 10.",
    "pregunta": "Quina és la meitat de 10?",
    "opcions": [
      "5",
      "4",
      "6",
      "2"
    ],
    "resposta_correcta": "5"
  },
  {
    "id": "1r_mat-3_q3",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "mat",
    "tema": "El doble i la meitat",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "El doble de 3 és 6, perquè 3 + 3 = 6.",
    "pregunta": "El doble de 3 és 5.",
    "resposta_correcta": false
  },
  {
    "id": "1r_mat-3_q4",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "mat",
    "tema": "El doble i la meitat",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El doble de 6 és 12, perquè 6 + 6 = 12.",
    "pregunta": "Quin és el doble de 6?",
    "opcions": [
      "12",
      "10",
      "8",
      "14"
    ],
    "resposta_correcta": "12"
  },
  {
    "id": "1r_mat-3_q5",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "mat",
    "tema": "El doble i la meitat",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "La meitat de 8 és 4, perquè 4 + 4 = 8.",
    "pregunta": "Quina és la meitat de 8?",
    "opcions": [
      "4",
      "3",
      "5",
      "2"
    ],
    "resposta_correcta": "4"
  },
  {
    "id": "1r_mat-3_q6",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "mat",
    "tema": "El doble i la meitat",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "El doble de 5 és 10, perquè 5 + 5 = 10.",
    "pregunta": "El doble de 5 és quant?",
    "resposta_correcta": "10",
    "respostes_acceptades": [
      "10"
    ]
  },
  {
    "id": "1r_mat-3_q7",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "mat",
    "tema": "El doble i la meitat",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Si repartim 4 en dues parts iguals, a cada part n'hi ha 2.",
    "pregunta": "La meitat de 4 és 2.",
    "resposta_correcta": true
  },
  {
    "id": "1r_mat-3_q8",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "mat",
    "tema": "El doble i la meitat",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "El doble és sumar el número amb ell mateix: 2 + 2 = 4, 7 + 7 = 14, 9 + 9 = 18 i 10 + 10 = 20.",
    "pregunta": "Relaciona cada número amb el seu doble.",
    "parelles": [
      {
        "a": "2",
        "b": "4"
      },
      {
        "a": "7",
        "b": "14"
      },
      {
        "a": "9",
        "b": "18"
      },
      {
        "a": "10",
        "b": "20"
      }
    ]
  },
  {
    "id": "1r_mat-4_q1",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "mat",
    "tema": "Problemes i mesures",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Si en tenia 8 i li'n donen 5 més, sumem: 8 + 5 = 13.",
    "pregunta": "En Joan té 8 caramels i li'n regalen 5 més. Quants en té ara?",
    "opcions": [
      "13",
      "12",
      "14",
      "11"
    ],
    "resposta_correcta": "13"
  },
  {
    "id": "1r_mat-4_q2",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "mat",
    "tema": "Problemes i mesures",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Si en tenia 15 i n'ha perdut 6, restem: 15 - 6 = 9.",
    "pregunta": "La Laia tenia 15 cromos i n'ha perdut 6. Quants li queden?",
    "opcions": [
      "9",
      "8",
      "10",
      "7"
    ],
    "resposta_correcta": "9"
  },
  {
    "id": "1r_mat-4_q3",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "mat",
    "tema": "Problemes i mesures",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Quan les dues agulles apunten al 12, són les 12 en punt.",
    "pregunta": "Quina hora marca un rellotge quan les dues agulles apunten al 12?",
    "opcions": [
      "Les 12 en punt",
      "Les 6 en punt",
      "Les 3 en punt",
      "Les 9 en punt"
    ],
    "resposta_correcta": "Les 12 en punt"
  },
  {
    "id": "1r_mat-4_q4",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "mat",
    "tema": "Problemes i mesures",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Una setmana té 7 dies: de dilluns a diumenge.",
    "pregunta": "Una setmana té 7 dies.",
    "resposta_correcta": true
  },
  {
    "id": "1r_mat-4_q5",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "mat",
    "tema": "Problemes i mesures",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Un any té 12 mesos: de gener a desembre.",
    "pregunta": "Quants mesos té un any?",
    "opcions": [
      "12",
      "10",
      "6",
      "24"
    ],
    "resposta_correcta": "12"
  },
  {
    "id": "1r_mat-4_q6",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "mat",
    "tema": "Problemes i mesures",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "De més petit a més gran: 3, 9, 14 i 18.",
    "pregunta": "Ordena aquests números de més petit a més gran.",
    "elements_ordre_correcte": [
      "3",
      "9",
      "14",
      "18"
    ]
  },
  {
    "id": "1r_mat-4_q7",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "mat",
    "tema": "Problemes i mesures",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Si se'n rebenten, restem: 6 - 2 = 4.",
    "pregunta": "En Nil té 6 globus i se li'n rebenten 2. Quants globus li queden?",
    "opcions": [
      "4",
      "8",
      "5",
      "3"
    ],
    "resposta_correcta": "4"
  },
  {
    "id": "1r_mat-4_q8",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "mat",
    "tema": "Problemes i mesures",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "Si n'arriben més, sumem: 7 + 4 = 11.",
    "pregunta": "Hi ha 7 infants al pati i n'arriben 4 més. Quants infants hi ha ara?",
    "resposta_correcta": "11",
    "respostes_acceptades": [
      "11",
      "onze",
      "11 infants",
      "onze infants"
    ]
  },
  {
    "id": "1r_mat-5_q1",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "mat",
    "tema": "Nombres fins al 99",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "47 són 4 desenes i 7 unitats. Té 4 desenes.",
    "pregunta": "Quantes desenes té el número 47?",
    "opcions": [
      "4",
      "7",
      "40",
      "11"
    ],
    "resposta_correcta": "4"
  },
  {
    "id": "1r_mat-5_q2",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "mat",
    "tema": "Nombres fins al 99",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "3 desenes són 30, i 30 + 5 = 35.",
    "pregunta": "Quin número són 3 desenes i 5 unitats?",
    "opcions": [
      "35",
      "53",
      "8",
      "305"
    ],
    "resposta_correcta": "35"
  },
  {
    "id": "1r_mat-5_q3",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "mat",
    "tema": "Nombres fins al 99",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "60 són 6 desenes, és a dir, 6 vegades 10, i cap unitat.",
    "pregunta": "El número 60 té 6 desenes i cap unitat.",
    "resposta_correcta": true
  },
  {
    "id": "1r_mat-5_q4",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "mat",
    "tema": "Nombres fins al 99",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Després del 59 ve el 60: canviem de desena.",
    "pregunta": "Quin número ve just després del 59?",
    "opcions": [
      "60",
      "58",
      "50",
      "69"
    ],
    "resposta_correcta": "60"
  },
  {
    "id": "1r_mat-5_q5",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "mat",
    "tema": "Nombres fins al 99",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "4 desenes i 6 unitats formen el 46.",
    "pregunta": "Quant fan 40 + 6?",
    "resposta_correcta": "46",
    "respostes_acceptades": [
      "46",
      "quaranta-sis",
      "quarantasis"
    ]
  },
  {
    "id": "1r_mat-5_q6",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "mat",
    "tema": "Nombres fins al 99",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "Mirem primer les desenes: 2, 3, 5 i 7. Ordenats: 23, 32, 57 i 75.",
    "pregunta": "Ordena els números de més petit a més gran.",
    "elements_ordre_correcte": [
      "23",
      "32",
      "57",
      "75"
    ]
  },
  {
    "id": "1r_mat-5_q7",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "mat",
    "tema": "Nombres fins al 99",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "El 82 té 8 desenes i el 28 només en té 2. El 82 és més gran.",
    "pregunta": "El 28 és més gran que el 82.",
    "resposta_correcta": false
  },
  {
    "id": "1r_mat-5_q8",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "mat",
    "tema": "Nombres fins al 99",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Sumem 10 cada vegada: 50 + 10 = 60.",
    "pregunta": "Compta de 10 en 10: 30, 40, 50, __?",
    "opcions": [
      "60",
      "51",
      "55",
      "70"
    ],
    "resposta_correcta": "60"
  },
  {
    "id": "1r_mat-6_q1",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "mat",
    "tema": "Monedes i bitllets d'euro",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Un euro són 100 cèntims.",
    "pregunta": "Quants cèntims té un euro?",
    "opcions": [
      "100",
      "10",
      "50",
      "1000"
    ],
    "resposta_correcta": "100"
  },
  {
    "id": "1r_mat-6_q2",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "mat",
    "tema": "Monedes i bitllets d'euro",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Els bitllets d'euro són de 5, 10, 20, 50 euros… No n'hi ha de 3 euros.",
    "pregunta": "Hi ha bitllets de 3 euros.",
    "resposta_correcta": false
  },
  {
    "id": "1r_mat-6_q3",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "mat",
    "tema": "Monedes i bitllets d'euro",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Cinc monedes d'1 euro fan 5 euros: 1 + 1 + 1 + 1 + 1 = 5.",
    "pregunta": "Un bitllet de 5 euros val el mateix que cinc monedes d'1 euro.",
    "resposta_correcta": true
  },
  {
    "id": "1r_mat-6_q4",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "mat",
    "tema": "Monedes i bitllets d'euro",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "2 + 2 = 4. Tens 4 euros.",
    "pregunta": "Tens dues monedes de 2 euros. Quants euros tens?",
    "opcions": [
      "4 euros",
      "2 euros",
      "3 euros",
      "22 euros"
    ],
    "resposta_correcta": "4 euros"
  },
  {
    "id": "1r_mat-6_q5",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "mat",
    "tema": "Monedes i bitllets d'euro",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "5 - 3 = 2. Et tornen 2 euros.",
    "pregunta": "Un gelat costa 3 euros i pagues amb un bitllet de 5 euros. Quant et tornen?",
    "opcions": [
      "2 euros",
      "3 euros",
      "8 euros",
      "1 euro"
    ],
    "resposta_correcta": "2 euros"
  },
  {
    "id": "1r_mat-6_q6",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "mat",
    "tema": "Monedes i bitllets d'euro",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "1 + 1 = 2, 5 + 5 = 10 i 10 + 10 = 20. I dues monedes de 50 cèntims fan 100 cèntims, que és 1 euro.",
    "pregunta": "Relaciona cada grup de diners amb el que val.",
    "parelles": [
      {
        "a": "Dues monedes d'1 euro",
        "b": "2 euros"
      },
      {
        "a": "Dos bitllets de 5 euros",
        "b": "10 euros"
      },
      {
        "a": "Dos bitllets de 10 euros",
        "b": "20 euros"
      },
      {
        "a": "Dues monedes de 50 cèntims",
        "b": "1 euro"
      }
    ]
  },
  {
    "id": "1r_mat-6_q7",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "mat",
    "tema": "Monedes i bitllets d'euro",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "2 + 1 = 3. Tens 3 euros.",
    "pregunta": "Tens una moneda de 2 euros i una moneda d'1 euro. Quants euros tens?",
    "resposta_correcta": "3",
    "respostes_acceptades": [
      "3",
      "tres",
      "3 euros",
      "tres euros"
    ]
  },
  {
    "id": "1r_mat-6_q8",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "mat",
    "tema": "Monedes i bitllets d'euro",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "5 + 2 = 7. Les altres maneres fan 6, 10 i 6 euros.",
    "pregunta": "Un conte costa 7 euros. Com el pots pagar just, sense que et tornin res?",
    "opcions": [
      "Un bitllet de 5 euros i una moneda de 2 euros",
      "Un bitllet de 5 euros i una moneda d'1 euro",
      "Dos bitllets de 5 euros",
      "Tres monedes de 2 euros"
    ],
    "resposta_correcta": "Un bitllet de 5 euros i una moneda de 2 euros"
  },
  {
    "id": "1r_mat-7_q1",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "mat",
    "tema": "Formes i posicions",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Una roda és rodona: té forma de cercle.",
    "pregunta": "Quina forma té una roda?",
    "opcions": [
      "Un cercle",
      "Un quadrat",
      "Un triangle",
      "Un rectangle"
    ],
    "resposta_correcta": "Un cercle"
  },
  {
    "id": "1r_mat-7_q2",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "mat",
    "tema": "Formes i posicions",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Un triangle té 3 costats i 3 puntes.",
    "pregunta": "Quants costats té un triangle?",
    "opcions": [
      "3",
      "4",
      "2",
      "5"
    ],
    "resposta_correcta": "3"
  },
  {
    "id": "1r_mat-7_q3",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "mat",
    "tema": "Formes i posicions",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "El quadrat té 4 costats i tots fan el mateix.",
    "pregunta": "Un quadrat té els 4 costats iguals.",
    "resposta_correcta": true
  },
  {
    "id": "1r_mat-7_q4",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "mat",
    "tema": "Formes i posicions",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Damunt vol dir a dalt: el llum és a dalt de la taula.",
    "pregunta": "El llum penja del sostre, damunt de la taula. On és el llum?",
    "opcions": [
      "A dalt de la taula",
      "A sota de la taula",
      "Darrere de la taula",
      "Dins de la taula"
    ],
    "resposta_correcta": "A dalt de la taula"
  },
  {
    "id": "1r_mat-7_q5",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "mat",
    "tema": "Formes i posicions",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Sota vol dir a baix: el gat és a baix i la cadira, a dalt.",
    "pregunta": "Si el gat és sota la cadira, el gat és a baix i la cadira és a dalt.",
    "resposta_correcta": true
  },
  {
    "id": "1r_mat-7_q6",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "mat",
    "tema": "Formes i posicions",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "La moneda és un cercle, la porta un rectangle, el senyal de perill un triangle i la casella d'escacs un quadrat.",
    "pregunta": "Relaciona cada objecte amb la seva forma.",
    "parelles": [
      {
        "a": "Una moneda",
        "b": "Cercle"
      },
      {
        "a": "Una porta",
        "b": "Rectangle"
      },
      {
        "a": "Un senyal de perill",
        "b": "Triangle"
      },
      {
        "a": "Una casella d'escacs",
        "b": "Quadrat"
      }
    ]
  },
  {
    "id": "1r_mat-7_q7",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "mat",
    "tema": "Formes i posicions",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El rectangle té 4 costats: dos de llargs i dos de curts.",
    "pregunta": "Quants costats té un rectangle?",
    "opcions": [
      "4",
      "3",
      "5",
      "6"
    ],
    "resposta_correcta": "4"
  },
  {
    "id": "1r_mat-7_q8",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "mat",
    "tema": "Formes i posicions",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "El cercle és rodó, com una roda. No té costats rectes com el quadrat o el triangle.",
    "pregunta": "Un cercle és rodó i no té costats rectes.",
    "resposta_correcta": true
  },
  {
    "id": "1r_mat-8_q1",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "mat",
    "tema": "Sèries i comparar",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Els colors es repeteixen: vermell, blau, vermell, blau… Després del vermell ve el blau.",
    "pregunta": "Continua la sèrie: vermell, blau, vermell, blau, vermell, __?",
    "opcions": [
      "Blau",
      "Vermell",
      "Verd",
      "Groc"
    ],
    "resposta_correcta": "Blau"
  },
  {
    "id": "1r_mat-8_q2",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "mat",
    "tema": "Sèries i comparar",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Sumem 5 cada vegada: 15 + 5 = 20.",
    "pregunta": "Compta de 5 en 5: 5, 10, 15, __?",
    "opcions": [
      "20",
      "16",
      "25",
      "30"
    ],
    "resposta_correcta": "20"
  },
  {
    "id": "1r_mat-8_q3",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "mat",
    "tema": "Sèries i comparar",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "6 + 2 = 8 i 4 + 4 = 8. Les dues sumes fan 8.",
    "pregunta": "6 + 2 fa el mateix que 4 + 4.",
    "resposta_correcta": true
  },
  {
    "id": "1r_mat-8_q4",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "mat",
    "tema": "Sèries i comparar",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El 8 és més gran que el 5, i s'escriu 8 > 5.",
    "pregunta": "Quin signe posem entre el 8 i el 5 per dir que el 8 és més gran?",
    "opcions": [
      ">",
      "<",
      "=",
      "+"
    ],
    "resposta_correcta": ">"
  },
  {
    "id": "1r_mat-8_q5",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "mat",
    "tema": "Sèries i comparar",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "El 30 té 3 desenes i el 13 només en té 1. El 30 és més gran.",
    "pregunta": "El 30 és més petit que el 13.",
    "resposta_correcta": false
  },
  {
    "id": "1r_mat-8_q6",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "mat",
    "tema": "Sèries i comparar",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "De més gran a més petit: 90, 45, 19 i 8.",
    "pregunta": "Ordena els números de més gran a més petit.",
    "elements_ordre_correcte": [
      "90",
      "45",
      "19",
      "8"
    ]
  },
  {
    "id": "1r_mat-8_q7",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "mat",
    "tema": "Sèries i comparar",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Sumem 2 cada vegada: 7 + 2 = 9.",
    "pregunta": "Continua la sèrie: 1, 3, 5, 7, __?",
    "opcions": [
      "9",
      "8",
      "10",
      "11"
    ],
    "resposta_correcta": "9"
  },
  {
    "id": "1r_mat-8_q8",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "mat",
    "tema": "Sèries i comparar",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "3 + 6 = 9 i 5 + 5 = 10. No fan el mateix.",
    "pregunta": "3 + 6 fa el mateix que 5 + 5.",
    "resposta_correcta": false
  },
  {
    "id": "1r_cat-1_q1",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cat",
    "tema": "Síl·labes i lletres",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«Pilota» té tres síl·labes: pi-lo-ta.",
    "pregunta": "Quantes síl·labes té la paraula «Pilota»?",
    "opcions": [
      "3",
      "2",
      "4",
      "1"
    ],
    "resposta_correcta": "3"
  },
  {
    "id": "1r_cat-1_q2",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cat",
    "tema": "Síl·labes i lletres",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«Taula» comença amb la T, que és una consonant. Ocell, elefant i aranya comencen amb vocal.",
    "pregunta": "Quina paraula comença amb consonant?",
    "opcions": [
      "Taula",
      "Ocell",
      "Elefant",
      "Aranya"
    ],
    "resposta_correcta": "Taula"
  },
  {
    "id": "1r_cat-1_q3",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cat",
    "tema": "Síl·labes i lletres",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "«Cotxe» té dues síl·labes: cot-xe.",
    "pregunta": "La paraula «Cotxe» té dues síl·labes.",
    "resposta_correcta": true
  },
  {
    "id": "1r_cat-1_q4",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cat",
    "tema": "Síl·labes i lletres",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Les vocals són a, e, i, o, u. La E és una vocal.",
    "pregunta": "Quina d'aquestes lletres és una vocal?",
    "opcions": [
      "E",
      "T",
      "M",
      "S"
    ],
    "resposta_correcta": "E"
  },
  {
    "id": "1r_cat-1_q5",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cat",
    "tema": "Síl·labes i lletres",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«Papallona» té quatre síl·labes: pa-pa-llo-na.",
    "pregunta": "Quantes síl·labes té «Papallona»?",
    "opcions": [
      "4",
      "3",
      "5",
      "2"
    ],
    "resposta_correcta": "4"
  },
  {
    "id": "1r_cat-1_q6",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cat",
    "tema": "Síl·labes i lletres",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "Pi-lo-ta: primer «pi», després «lo» i al final «ta».",
    "pregunta": "Ordena les síl·labes per formar la paraula «Pilota».",
    "elements_ordre_correcte": [
      "Pi",
      "lo",
      "ta"
    ]
  },
  {
    "id": "1r_cat-1_q7",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cat",
    "tema": "Síl·labes i lletres",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«Pa» es diu d'un sol cop. «Casa», «poma» i «gerro» tenen dues síl·labes.",
    "pregunta": "Quina paraula té una sola síl·laba?",
    "opcions": [
      "Pa",
      "Casa",
      "Poma",
      "Gerro"
    ],
    "resposta_correcta": "Pa"
  },
  {
    "id": "1r_cat-1_q8",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cat",
    "tema": "Síl·labes i lletres",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "«Ull» comença amb la lletra u, que és una vocal.",
    "pregunta": "La paraula «Ull» comença amb vocal.",
    "resposta_correcta": true
  },
  {
    "id": "1r_cat-2_q1",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cat",
    "tema": "Plurals i paraules",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El plural de «casa» és «cases»: la a del final es converteix en es.",
    "pregunta": "Quin és el plural de «Casa»?",
    "opcions": [
      "Cases",
      "Casa",
      "Casos",
      "Caseta"
    ],
    "resposta_correcta": "Cases"
  },
  {
    "id": "1r_cat-2_q2",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cat",
    "tema": "Plurals i paraules",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El plural de «flor» és «flors»: afegim una s al final.",
    "pregunta": "Quin és el plural de «Flor»?",
    "opcions": [
      "Flors",
      "Flores",
      "Flor",
      "Florns"
    ],
    "resposta_correcta": "Flors"
  },
  {
    "id": "1r_cat-2_q3",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cat",
    "tema": "Plurals i paraules",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "El plural de «Llibre» és «Llibres», amb -s al final.",
    "pregunta": "El plural de «Llibre» és «Llibris».",
    "resposta_correcta": false
  },
  {
    "id": "1r_cat-2_q4",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cat",
    "tema": "Plurals i paraules",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«Gats» són molts; si només n'hi ha un, és un «gat».",
    "pregunta": "Quin és el singular de «Gats»?",
    "opcions": [
      "Gat",
      "Gata",
      "Gates",
      "Gat's"
    ],
    "resposta_correcta": "Gat"
  },
  {
    "id": "1r_cat-2_q5",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cat",
    "tema": "Plurals i paraules",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El contrari de «gran» és «petit».",
    "pregunta": "Quina paraula és el contrari de «Gran»?",
    "opcions": [
      "Petit",
      "Alt",
      "Llarg",
      "Fort"
    ],
    "resposta_correcta": "Petit"
  },
  {
    "id": "1r_cat-2_q6",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cat",
    "tema": "Plurals i paraules",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "Nen → nena, gat → gata, gos → gossa, avi → àvia.",
    "pregunta": "Relaciona cada paraula amb la seva forma femenina.",
    "parelles": [
      {
        "a": "Nen",
        "b": "Nena"
      },
      {
        "a": "Gat",
        "b": "Gata"
      },
      {
        "a": "Gos",
        "b": "Gossa"
      },
      {
        "a": "Avi",
        "b": "Àvia"
      }
    ]
  },
  {
    "id": "1r_cat-2_q7",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cat",
    "tema": "Plurals i paraules",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Si una porta no és oberta, és tancada. «Obert» i «tancat» són contraris.",
    "pregunta": "Quina paraula és el contrari d'«Obert»?",
    "opcions": [
      "Tancat",
      "Ple",
      "Nou",
      "Net"
    ],
    "resposta_correcta": "Tancat"
  },
  {
    "id": "1r_cat-2_q8",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cat",
    "tema": "Plurals i paraules",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Una poma, moltes pomes: la a del final es converteix en es.",
    "pregunta": "El plural de «Poma» és «Pomes».",
    "resposta_correcta": true
  },
  {
    "id": "1r_cat-3_q1",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cat",
    "tema": "Comprensió lectora",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El text diu que el gos d'en Pol es diu Bolet.",
    "pregunta": "Com es diu el gos d'en Pol?",
    "opcions": [
      "Bolet",
      "Pol",
      "Pilota",
      "Parc"
    ],
    "resposta_correcta": "Bolet",
    "text": "En Pol té un gos petit que es diu Bolet. Cada tarda van al parc a jugar amb la pilota."
  },
  {
    "id": "1r_cat-3_q2",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cat",
    "tema": "Comprensió lectora",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El text diu que cada tarda van al parc.",
    "pregunta": "On van cada tarda en Pol i el seu gos?",
    "opcions": [
      "Al parc",
      "A l'escola",
      "A la platja",
      "Al riu"
    ],
    "resposta_correcta": "Al parc",
    "text": "En Pol té un gos petit que es diu Bolet. Cada tarda van al parc a jugar amb la pilota."
  },
  {
    "id": "1r_cat-3_q3",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cat",
    "tema": "Comprensió lectora",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Segons el text, en Pol té un gos que es diu Bolet, no un gat.",
    "pregunta": "Segons el text, en Pol té un gat.",
    "resposta_correcta": false,
    "text": "En Pol té un gos petit que es diu Bolet. Cada tarda van al parc a jugar amb la pilota."
  },
  {
    "id": "1r_cat-3_q4",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cat",
    "tema": "Comprensió lectora",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El text diu que al parc juguen amb la pilota.",
    "pregunta": "Amb què juguen al parc en Pol i el seu gos?",
    "opcions": [
      "Amb la pilota",
      "Amb un cotxe",
      "Amb un llibre",
      "Amb un ordinador"
    ],
    "resposta_correcta": "Amb la pilota",
    "text": "En Pol té un gos petit que es diu Bolet. Cada tarda van al parc a jugar amb la pilota."
  },
  {
    "id": "1r_cat-3_q5",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cat",
    "tema": "Comprensió lectora",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El text diu que en Pol té un gos petit.",
    "pregunta": "Quina mida té el gos d'en Pol?",
    "opcions": [
      "Petit",
      "Gran",
      "Gegant",
      "No se sap"
    ],
    "resposta_correcta": "Petit",
    "text": "En Pol té un gos petit que es diu Bolet. Cada tarda van al parc a jugar amb la pilota."
  },
  {
    "id": "1r_cat-3_q6",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cat",
    "tema": "Comprensió lectora",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "El text diu que hi van cada tarda a jugar amb la pilota.",
    "pregunta": "En Pol i el seu gos van al parc cada tarda.",
    "resposta_correcta": true,
    "text": "En Pol té un gos petit que es diu Bolet. Cada tarda van al parc a jugar amb la pilota."
  },
  {
    "id": "1r_cat-3_q7",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cat",
    "tema": "Comprensió lectora",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El text explica què fan en Pol i el seu gos, en Bolet.",
    "pregunta": "De qui parla el text?",
    "opcions": [
      "D'en Pol i el seu gos",
      "D'una nena i el seu gat",
      "D'un mestre",
      "D'un peix"
    ],
    "resposta_correcta": "D'en Pol i el seu gos",
    "text": "En Pol té un gos petit que es diu Bolet. Cada tarda van al parc a jugar amb la pilota."
  },
  {
    "id": "1r_cat-3_q8",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cat",
    "tema": "Comprensió lectora",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Bolet és el nom del gos. El nen es diu Pol.",
    "pregunta": "Segons el text, Bolet és el nom del nen.",
    "resposta_correcta": false,
    "text": "En Pol té un gos petit que es diu Bolet. Cada tarda van al parc a jugar amb la pilota."
  },
  {
    "id": "1r_cat-4_q1",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cat",
    "tema": "Rimes i categories",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "La poma, la pera i el plàtan són fruites. La cadira és un moble.",
    "pregunta": "Quina paraula NO és una fruita?",
    "opcions": [
      "Cadira",
      "Poma",
      "Pera",
      "Plàtan"
    ],
    "resposta_correcta": "Cadira"
  },
  {
    "id": "1r_cat-4_q2",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cat",
    "tema": "Rimes i categories",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«Pastís» i «anís» rimen perquè acaben igual: -ís.",
    "pregunta": "Quina paraula rima amb «Pastís»?",
    "opcions": [
      "Anís",
      "Cadira",
      "Taula",
      "Pilota"
    ],
    "resposta_correcta": "Anís"
  },
  {
    "id": "1r_cat-4_q3",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cat",
    "tema": "Rimes i categories",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "«Gos» i «Os» rimen perquè acaben amb un so semblant; «Pa» no hi rima.",
    "pregunta": "«Gos» i «Pa» rimen.",
    "resposta_correcta": false
  },
  {
    "id": "1r_cat-4_q4",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cat",
    "tema": "Rimes i categories",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El gat, el peix i l'ocell són animals. La cadira és un moble.",
    "pregunta": "Quina paraula NO és un animal?",
    "opcions": [
      "Cadira",
      "Gat",
      "Peix",
      "Ocell"
    ],
    "resposta_correcta": "Cadira"
  },
  {
    "id": "1r_cat-4_q5",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cat",
    "tema": "Rimes i categories",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«Tassa» i «Massa» rimen perquè acaben igual: -assa.",
    "pregunta": "Quina paraula rima amb «Tassa»?",
    "opcions": [
      "Massa",
      "Cotxe",
      "Llibre",
      "Pilota"
    ],
    "resposta_correcta": "Massa"
  },
  {
    "id": "1r_cat-4_q6",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cat",
    "tema": "Rimes i categories",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«Sol» i «sabata» comencen amb la mateixa lletra: la S.",
    "pregunta": "Quina paraula comença amb la mateixa lletra que «Sol»?",
    "opcions": [
      "Sabata",
      "Taula",
      "Cadira",
      "Ocell"
    ],
    "resposta_correcta": "Sabata"
  },
  {
    "id": "1r_cat-4_q7",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cat",
    "tema": "Rimes i categories",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "La poma és una fruita, el gat és un animal, la taula és un moble i el vermell és un color.",
    "pregunta": "Relaciona cada paraula amb el seu grup.",
    "parelles": [
      {
        "a": "Poma",
        "b": "Fruita"
      },
      {
        "a": "Gat",
        "b": "Animal"
      },
      {
        "a": "Taula",
        "b": "Moble"
      },
      {
        "a": "Vermell",
        "b": "Color"
      }
    ]
  },
  {
    "id": "1r_cat-4_q8",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cat",
    "tema": "Rimes i categories",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Totes dues paraules acaben igual: gat, plat.",
    "pregunta": "«Gat» i «Plat» rimen.",
    "resposta_correcta": true
  },
  {
    "id": "1r_cat-5_q1",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cat",
    "tema": "La frase",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El, gat, dorm: són 3 paraules.",
    "pregunta": "Quantes paraules té la frase «El gat dorm»?",
    "opcions": [
      "3",
      "2",
      "4",
      "1"
    ],
    "resposta_correcta": "3"
  },
  {
    "id": "1r_cat-5_q2",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cat",
    "tema": "La frase",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "La frase és: La nena menja pa.",
    "pregunta": "Ordena les paraules per fer una frase.",
    "elements_ordre_correcte": [
      "La",
      "nena",
      "menja",
      "pa"
    ]
  },
  {
    "id": "1r_cat-5_q3",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cat",
    "tema": "La frase",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Les preguntes acaben amb un interrogant.",
    "pregunta": "Què posem al final d'una pregunta?",
    "opcions": [
      "Un interrogant",
      "Un punt",
      "Una coma",
      "Un guió"
    ],
    "resposta_correcta": "Un interrogant"
  },
  {
    "id": "1r_cat-5_q4",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cat",
    "tema": "La frase",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Té paraules ben ordenades i s'entén: és una frase.",
    "pregunta": "«Avui plou molt» és una frase.",
    "resposta_correcta": true
  },
  {
    "id": "1r_cat-5_q5",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cat",
    "tema": "La frase",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Les paraules estan desordenades. Ben ordenada seria: El gos corre.",
    "pregunta": "«Gos el corre» és una frase ben ordenada.",
    "resposta_correcta": false
  },
  {
    "id": "1r_cat-5_q6",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cat",
    "tema": "La frase",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "La frase ben ordenada és: El sol escalfa.",
    "pregunta": "Quina frase està ben ordenada?",
    "opcions": [
      "El sol escalfa.",
      "Escalfa el sol el.",
      "Sol el escalfa.",
      "El escalfa sol."
    ],
    "resposta_correcta": "El sol escalfa."
  },
  {
    "id": "1r_cat-5_q7",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cat",
    "tema": "La frase",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "La frase ben ordenada és: El gos beu aigua.",
    "pregunta": "Ordena les paraules per fer una frase.",
    "elements_ordre_correcte": [
      "El",
      "gos",
      "beu",
      "aigua"
    ]
  },
  {
    "id": "1r_cat-5_q8",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cat",
    "tema": "La frase",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "La frase sencera és: La nena llegeix un conte.",
    "pregunta": "Quina paraula falta? «La nena ___ un conte.»",
    "opcions": [
      "llegeix",
      "taula",
      "vermell",
      "lluny"
    ],
    "resposta_correcta": "llegeix"
  },
  {
    "id": "1r_cat-6_q1",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cat",
    "tema": "Sons i lletres: ll, ny, r i rr",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«Muntanya» s'escriu amb ny: mun-ta-nya.",
    "pregunta": "Quina paraula s'escriu amb «ny»?",
    "opcions": [
      "Muntanya",
      "Cavall",
      "Carro",
      "Pera"
    ],
    "resposta_correcta": "Muntanya"
  },
  {
    "id": "1r_cat-6_q2",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cat",
    "tema": "Sons i lletres: ll, ny, r i rr",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«Cavall» acaba amb ll: ca-vall.",
    "pregunta": "Quina paraula s'escriu amb «ll»?",
    "opcions": [
      "Cavall",
      "Canya",
      "Gerro",
      "Taula"
    ],
    "resposta_correcta": "Cavall"
  },
  {
    "id": "1r_cat-6_q3",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cat",
    "tema": "Sons i lletres: ll, ny, r i rr",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "A «pera» la r sona suau i s'escriu amb una sola r.",
    "pregunta": "«Pera» s'escriu amb una sola r.",
    "resposta_correcta": true
  },
  {
    "id": "1r_cat-6_q4",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cat",
    "tema": "Sons i lletres: ll, ny, r i rr",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Entre dues vocals, la erra forta s'escriu amb rr: ge-rro.",
    "pregunta": "Quina paraula està ben escrita?",
    "opcions": [
      "Gerro",
      "Gero",
      "Jerro",
      "Gerrro"
    ],
    "resposta_correcta": "Gerro"
  },
  {
    "id": "1r_cat-6_q5",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cat",
    "tema": "Sons i lletres: ll, ny, r i rr",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "«Canya» s'escriu amb ny: ca-nya.",
    "pregunta": "«Canya» s'escriu amb «ll».",
    "resposta_correcta": false
  },
  {
    "id": "1r_cat-6_q6",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cat",
    "tema": "Sons i lletres: ll, ny, r i rr",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "«Lluna» té ll, «pinya» té ny, «torre» té rr i «cara» té una sola r.",
    "pregunta": "Relaciona cada paraula amb el so que té.",
    "parelles": [
      {
        "a": "Lluna",
        "b": "ll"
      },
      {
        "a": "Pinya",
        "b": "ny"
      },
      {
        "a": "Torre",
        "b": "rr"
      },
      {
        "a": "Cara",
        "b": "r"
      }
    ]
  },
  {
    "id": "1r_cat-6_q7",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cat",
    "tema": "Sons i lletres: ll, ny, r i rr",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "A «gorra» la erra sona forta entre dues vocals i s'escriu doble.",
    "pregunta": "Quina paraula s'escriu amb «rr»?",
    "opcions": [
      "Gorra",
      "Cara",
      "Pera",
      "Poma"
    ],
    "resposta_correcta": "Gorra"
  },
  {
    "id": "1r_cat-6_q8",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cat",
    "tema": "Sons i lletres: ll, ny, r i rr",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "«Llit» comença amb ll, com «lluna».",
    "pregunta": "La paraula «Llit» comença amb «ny».",
    "resposta_correcta": false
  },
  {
    "id": "1r_cat-7_q1",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cat",
    "tema": "Ordenar un conte",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El conte comença quan la Laia planta una llavor al jardí.",
    "pregunta": "Què fa primer la Laia?",
    "text": "La Laia planta una llavor al jardí. Cada dia la rega amb aigua. Al cap d'unes setmanes, surt una flor vermella.",
    "opcions": [
      "Planta una llavor",
      "Rega la planta",
      "Cull una flor",
      "Compra una flor"
    ],
    "resposta_correcta": "Planta una llavor"
  },
  {
    "id": "1r_cat-7_q2",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cat",
    "tema": "Ordenar un conte",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El text diu que cada dia la rega amb aigua.",
    "pregunta": "Què fa la Laia cada dia?",
    "text": "La Laia planta una llavor al jardí. Cada dia la rega amb aigua. Al cap d'unes setmanes, surt una flor vermella.",
    "opcions": [
      "La rega amb aigua",
      "La pinta",
      "La trepitja",
      "No hi fa res"
    ],
    "resposta_correcta": "La rega amb aigua"
  },
  {
    "id": "1r_cat-7_q3",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cat",
    "tema": "Ordenar un conte",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "La flor surt al cap d'unes setmanes, no el primer dia.",
    "pregunta": "La flor surt el primer dia.",
    "text": "La Laia planta una llavor al jardí. Cada dia la rega amb aigua. Al cap d'unes setmanes, surt una flor vermella.",
    "resposta_correcta": false
  },
  {
    "id": "1r_cat-7_q4",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cat",
    "tema": "Ordenar un conte",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El text diu que surt una flor vermella.",
    "pregunta": "De quin color és la flor?",
    "text": "La Laia planta una llavor al jardí. Cada dia la rega amb aigua. Al cap d'unes setmanes, surt una flor vermella.",
    "opcions": [
      "Vermella",
      "Groga",
      "Blava",
      "Blanca"
    ],
    "resposta_correcta": "Vermella"
  },
  {
    "id": "1r_cat-7_q5",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cat",
    "tema": "Ordenar un conte",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "Primer planta la llavor, després la rega cada dia i, al final, surt una flor.",
    "pregunta": "Ordena el que passa al conte.",
    "text": "La Laia planta una llavor al jardí. Cada dia la rega amb aigua. Al cap d'unes setmanes, surt una flor vermella.",
    "elements_ordre_correcte": [
      "Planta una llavor",
      "Rega cada dia",
      "Surt una flor"
    ]
  },
  {
    "id": "1r_cat-7_q6",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cat",
    "tema": "Ordenar un conte",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "El conte acaba quan surt una flor vermella.",
    "pregunta": "Al final del conte surt una flor.",
    "text": "La Laia planta una llavor al jardí. Cada dia la rega amb aigua. Al cap d'unes setmanes, surt una flor vermella.",
    "resposta_correcta": true
  },
  {
    "id": "1r_cat-7_q7",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cat",
    "tema": "Ordenar un conte",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El text diu que la Laia planta una llavor al jardí.",
    "pregunta": "On planta la llavor la Laia?",
    "opcions": [
      "Al jardí",
      "A l'escola",
      "A la platja",
      "Al bosc"
    ],
    "resposta_correcta": "Al jardí",
    "text": "La Laia planta una llavor al jardí. Cada dia la rega amb aigua. Al cap d'unes setmanes, surt una flor vermella."
  },
  {
    "id": "1r_cat-7_q8",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cat",
    "tema": "Ordenar un conte",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El conte explica com la Laia planta una llavor i en surt una flor.",
    "pregunta": "Quin títol va millor per a aquest conte?",
    "opcions": [
      "La flor de la Laia",
      "El gos perdut",
      "Un dia a la platja",
      "El peix vermell"
    ],
    "resposta_correcta": "La flor de la Laia",
    "text": "La Laia planta una llavor al jardí. Cada dia la rega amb aigua. Al cap d'unes setmanes, surt una flor vermella."
  },
  {
    "id": "1r_cas-1_q1",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cas",
    "tema": "La ñ, la ch y la h",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«Niño» lleva ñ: ni-ño.",
    "pregunta": "¿Qué palabra se escribe con «ñ»?",
    "opcions": [
      "Niño",
      "Nido",
      "Mano",
      "Luna"
    ],
    "resposta_correcta": "Niño"
  },
  {
    "id": "1r_cas-1_q2",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cas",
    "tema": "La ñ, la ch y la h",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "La h es muda: escribimos «hola» y decimos «ola».",
    "pregunta": "La «h» de «hola» no suena.",
    "resposta_correcta": true
  },
  {
    "id": "1r_cas-1_q3",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cas",
    "tema": "La ñ, la ch y la h",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«Chocolate» empieza por ch: cho-co-la-te.",
    "pregunta": "¿Qué palabra empieza por «ch»?",
    "opcions": [
      "Chocolate",
      "Casa",
      "Sopa",
      "Queso"
    ],
    "resposta_correcta": "Chocolate"
  },
  {
    "id": "1r_cas-1_q4",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cas",
    "tema": "La ñ, la ch y la h",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "Araña lleva ñ, leche lleva ch y huevo empieza por h.",
    "pregunta": "Une cada palabra con la letra o las letras especiales que tiene.",
    "parelles": [
      {
        "a": "Araña",
        "b": "ñ"
      },
      {
        "a": "Leche",
        "b": "ch"
      },
      {
        "a": "Huevo",
        "b": "h"
      }
    ]
  },
  {
    "id": "1r_cas-1_q5",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cas",
    "tema": "La ñ, la ch y la h",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "«Noche» se escribe con n y con ch: no-che.",
    "pregunta": "«Noche» se escribe con «ñ».",
    "resposta_correcta": false
  },
  {
    "id": "1r_cas-1_q6",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cas",
    "tema": "La ñ, la ch y la h",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "Mu-ñe-ca: primero «mu», después «ñe» y al final «ca».",
    "pregunta": "Ordena las sílabas para formar la palabra «Muñeca».",
    "elements_ordre_correcte": [
      "Mu",
      "ñe",
      "ca"
    ]
  },
  {
    "id": "1r_cas-1_q7",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cas",
    "tema": "La ñ, la ch y la h",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«Helado» empieza por h, aunque la h no suena.",
    "pregunta": "¿Qué palabra empieza por «h»?",
    "opcions": [
      "Helado",
      "Gato",
      "Silla",
      "Luna"
    ],
    "resposta_correcta": "Helado"
  },
  {
    "id": "1r_cas-1_q8",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cas",
    "tema": "La ñ, la ch y la h",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "«Piña» se escribe con ñ, como «niño».",
    "pregunta": "«Piña» se escribe con «ch».",
    "resposta_correcta": false
  },
  {
    "id": "1r_cas-2_q1",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cas",
    "tema": "El, la, un, una",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Decimos «la mesa». Perro, libro y coche van con «el».",
    "pregunta": "¿Qué palabra va con «la»?",
    "opcions": [
      "Mesa",
      "Perro",
      "Libro",
      "Coche"
    ],
    "resposta_correcta": "Mesa"
  },
  {
    "id": "1r_cas-2_q2",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cas",
    "tema": "El, la, un, una",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Decimos «el sol». Luna, casa y flor van con «la».",
    "pregunta": "¿Qué palabra va con «el»?",
    "opcions": [
      "Sol",
      "Luna",
      "Casa",
      "Flor"
    ],
    "resposta_correcta": "Sol"
  },
  {
    "id": "1r_cas-2_q3",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cas",
    "tema": "El, la, un, una",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Decimos «un gato», porque «gato» va con «un».",
    "pregunta": "Decimos «una gato».",
    "resposta_correcta": false
  },
  {
    "id": "1r_cas-2_q4",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cas",
    "tema": "El, la, un, una",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "El perro, la casa, los perros y las casas.",
    "pregunta": "Une cada palabra con la palabra que va delante.",
    "parelles": [
      {
        "a": "Perro",
        "b": "el"
      },
      {
        "a": "Casa",
        "b": "la"
      },
      {
        "a": "Perros",
        "b": "los"
      },
      {
        "a": "Casas",
        "b": "las"
      }
    ]
  },
  {
    "id": "1r_cas-2_q5",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cas",
    "tema": "El, la, un, una",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Decimos «la niña».",
    "pregunta": "Completa: «___ niña juega en el parque.»",
    "opcions": [
      "La",
      "El",
      "Los",
      "Un"
    ],
    "resposta_correcta": "La"
  },
  {
    "id": "1r_cas-2_q6",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cas",
    "tema": "El, la, un, una",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "La niña come una manzana.",
    "pregunta": "Ordena las palabras para formar una frase.",
    "elements_ordre_correcte": [
      "La",
      "niña",
      "come",
      "una",
      "manzana"
    ]
  },
  {
    "id": "1r_cas-2_q7",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cas",
    "tema": "El, la, un, una",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Decimos «un perro»: Tengo un perro.",
    "pregunta": "Completa: «Tengo ___ perro.»",
    "opcions": [
      "un",
      "una",
      "la",
      "unas"
    ],
    "resposta_correcta": "un"
  },
  {
    "id": "1r_cas-2_q8",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cas",
    "tema": "El, la, un, una",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Una sola es «la flor». Si hay muchas, son «las flores».",
    "pregunta": "Cuando hay muchas flores, decimos «las flores».",
    "resposta_correcta": true
  },
  {
    "id": "1r_cas-3_q1",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cas",
    "tema": "Comprensión lectora",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El texto dice que el pez de Ana se llama Nemo.",
    "pregunta": "¿Cómo se llama el pez de Ana?",
    "opcions": [
      "Nemo",
      "Ana",
      "Colegio",
      "Naranja"
    ],
    "resposta_correcta": "Nemo",
    "text": "Ana tiene un pez de color naranja que se llama Nemo. Cada mañana le da de comer antes de ir al colegio."
  },
  {
    "id": "1r_cas-3_q2",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cas",
    "tema": "Comprensión lectora",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El texto dice que el pez es de color naranja.",
    "pregunta": "¿De qué color es el pez?",
    "opcions": [
      "Naranja",
      "Azul",
      "Verde",
      "Rojo"
    ],
    "resposta_correcta": "Naranja",
    "text": "Ana tiene un pez de color naranja que se llama Nemo. Cada mañana le da de comer antes de ir al colegio."
  },
  {
    "id": "1r_cas-3_q3",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cas",
    "tema": "Comprensión lectora",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "El texto dice que Ana le da de comer cada mañana antes de ir al colegio.",
    "pregunta": "Según el texto, Ana le da de comer al pez cada mañana.",
    "resposta_correcta": true,
    "text": "Ana tiene un pez de color naranja que se llama Nemo. Cada mañana le da de comer antes de ir al colegio."
  },
  {
    "id": "1r_cas-3_q4",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cas",
    "tema": "Comprensión lectora",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El texto dice que le da de comer cada mañana, antes de ir al colegio.",
    "pregunta": "¿Cuándo le da de comer Ana al pez?",
    "opcions": [
      "Antes de ir al colegio",
      "Por la noche",
      "Nunca",
      "Los domingos"
    ],
    "resposta_correcta": "Antes de ir al colegio",
    "text": "Ana tiene un pez de color naranja que se llama Nemo. Cada mañana le da de comer antes de ir al colegio."
  },
  {
    "id": "1r_cas-3_q5",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cas",
    "tema": "Comprensión lectora",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El texto dice que Ana tiene un pez.",
    "pregunta": "¿Qué animal tiene Ana?",
    "opcions": [
      "Un pez",
      "Un perro",
      "Un gato",
      "Un pájaro"
    ],
    "resposta_correcta": "Un pez",
    "text": "Ana tiene un pez de color naranja que se llama Nemo. Cada mañana le da de comer antes de ir al colegio."
  },
  {
    "id": "1r_cas-3_q6",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cas",
    "tema": "Comprensión lectora",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Según el texto, el pez de Ana es de color naranja.",
    "pregunta": "Según el texto, el pez de Ana es azul.",
    "resposta_correcta": false,
    "text": "Ana tiene un pez de color naranja que se llama Nemo. Cada mañana le da de comer antes de ir al colegio."
  },
  {
    "id": "1r_cas-3_q7",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cas",
    "tema": "Comprensión lectora",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El texto dice que le da de comer antes de ir al colegio.",
    "pregunta": "¿Adónde va Ana después de dar de comer al pez?",
    "opcions": [
      "Al colegio",
      "Al parque",
      "A la playa",
      "A la piscina"
    ],
    "resposta_correcta": "Al colegio",
    "text": "Ana tiene un pez de color naranja que se llama Nemo. Cada mañana le da de comer antes de ir al colegio."
  },
  {
    "id": "1r_cas-3_q8",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cas",
    "tema": "Comprensión lectora",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Lo cuida porque le da de comer cada mañana.",
    "pregunta": "Según el texto, Ana cuida a su pez.",
    "resposta_correcta": true,
    "text": "Ana tiene un pez de color naranja que se llama Nemo. Cada mañana le da de comer antes de ir al colegio."
  },
  {
    "id": "1r_cas-4_q1",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cas",
    "tema": "Adivinanzas",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Es el conejo: tiene orejas largas y le gustan las zanahorias.",
    "pregunta": "Adivina: «Tengo orejas largas y como zanahorias. ¿Quién soy?»",
    "opcions": [
      "El conejo",
      "El gato",
      "El pez",
      "El pato"
    ],
    "resposta_correcta": "El conejo"
  },
  {
    "id": "1r_cas-4_q2",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cas",
    "tema": "Adivinanzas",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Es la pera: la pista está escondida en «espera».",
    "pregunta": "Adivina: «Blanca por dentro, verde por fuera. Si quieres que te lo diga, espera.»",
    "opcions": [
      "La pera",
      "La manzana",
      "El plátano",
      "La naranja"
    ],
    "resposta_correcta": "La pera"
  },
  {
    "id": "1r_cas-4_q3",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cas",
    "tema": "Adivinanzas",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Sí: la adivinanza da pistas y nosotros pensamos la respuesta.",
    "pregunta": "En una adivinanza nos dan pistas para descubrir qué es.",
    "resposta_correcta": true
  },
  {
    "id": "1r_cas-4_q4",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cas",
    "tema": "Adivinanzas",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Es el sol: sale de día y nos da luz y calor.",
    "pregunta": "Adivina: «Salgo de día, me escondo de noche, doy luz y calor. ¿Quién soy?»",
    "opcions": [
      "El sol",
      "La luna",
      "La lámpara",
      "La nube"
    ],
    "resposta_correcta": "El sol"
  },
  {
    "id": "1r_cas-4_q5",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cas",
    "tema": "Adivinanzas",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "La respuesta es «la mesa»: tiene cuatro patas y comemos encima.",
    "pregunta": "Adivina: «Tengo cuatro patas y encima comemos cada día.» La respuesta es «la silla».",
    "resposta_correcta": false
  },
  {
    "id": "1r_cas-4_q6",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cas",
    "tema": "Adivinanzas",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "Miau, el gato; mu, la vaca; teclas, el piano; y cuando llueve cae agua.",
    "pregunta": "Une cada pista con su respuesta.",
    "parelles": [
      {
        "a": "Hace miau",
        "b": "El gato"
      },
      {
        "a": "Hace mu y da leche",
        "b": "La vaca"
      },
      {
        "a": "Tiene teclas y suena",
        "b": "El piano"
      },
      {
        "a": "Cae del cielo cuando llueve",
        "b": "El agua"
      }
    ]
  },
  {
    "id": "1r_cas-4_q7",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cas",
    "tema": "Adivinanzas",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El peine tiene dientes, pero no muerde: sirve para peinarse.",
    "pregunta": "Adivina: «Tengo dientes, pero no muerdo. Te ayudo a peinarte. ¿Quién soy?»",
    "opcions": [
      "El peine",
      "El perro",
      "La cuchara",
      "El zapato"
    ],
    "resposta_correcta": "El peine"
  },
  {
    "id": "1r_cas-4_q8",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cas",
    "tema": "Adivinanzas",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Las abejas vuelan de flor en flor y hacen miel.",
    "pregunta": "Adivina: «Vuelo de flor en flor y hago miel.» La respuesta es «la abeja».",
    "resposta_correcta": true
  },
  {
    "id": "1r_cas-5_q1",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cas",
    "tema": "¿Cómo es? Palabras que describen",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«Grande» dice cómo es el elefante.",
    "pregunta": "¿Qué palabra dice cómo es un elefante?",
    "opcions": [
      "Grande",
      "Corre",
      "Come",
      "Casa"
    ],
    "resposta_correcta": "Grande"
  },
  {
    "id": "1r_cas-5_q2",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cas",
    "tema": "¿Cómo es? Palabras que describen",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Sí: «negro» dice de qué color es el gato.",
    "pregunta": "En «El gato negro duerme», la palabra «negro» dice cómo es el gato.",
    "resposta_correcta": true
  },
  {
    "id": "1r_cas-5_q3",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cas",
    "tema": "¿Cómo es? Palabras que describen",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El limón es amarillo.",
    "pregunta": "El limón es…",
    "opcions": [
      "Amarillo",
      "Azul",
      "Rosa",
      "Negro"
    ],
    "resposta_correcta": "Amarillo"
  },
  {
    "id": "1r_cas-5_q4",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cas",
    "tema": "¿Cómo es? Palabras que describen",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "La nieve es fría, el fuego es caliente, la hormiga es pequeña y la jirafa es alta.",
    "pregunta": "Une cada cosa con cómo es.",
    "parelles": [
      {
        "a": "La nieve",
        "b": "Fría"
      },
      {
        "a": "El fuego",
        "b": "Caliente"
      },
      {
        "a": "La hormiga",
        "b": "Pequeña"
      },
      {
        "a": "La jirafa",
        "b": "Alta"
      }
    ]
  },
  {
    "id": "1r_cas-5_q5",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cas",
    "tema": "¿Cómo es? Palabras que describen",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "El contrario de «alto» es «bajo».",
    "pregunta": "El contrario de «alto» es «grande».",
    "resposta_correcta": false
  },
  {
    "id": "1r_cas-5_q6",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cas",
    "tema": "¿Cómo es? Palabras que describen",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«Pequeño» y «marrón» dicen cómo es el perro.",
    "pregunta": "¿Qué frase dice cómo es el perro?",
    "opcions": [
      "El perro es pequeño y marrón.",
      "El perro come.",
      "El perro está en casa.",
      "Hola, perro."
    ],
    "resposta_correcta": "El perro es pequeño y marrón."
  },
  {
    "id": "1r_cas-5_q7",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cas",
    "tema": "¿Cómo es? Palabras que describen",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "La frase es: La flor es muy bonita. «Bonita» dice cómo es la flor.",
    "pregunta": "Ordena las palabras para formar una frase.",
    "elements_ordre_correcte": [
      "La",
      "flor",
      "es",
      "muy",
      "bonita"
    ]
  },
  {
    "id": "1r_cas-5_q8",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cas",
    "tema": "¿Cómo es? Palabras que describen",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El caracol avanza muy despacio: es muy lento.",
    "pregunta": "Completa: «El caracol es muy ___.»",
    "opcions": [
      "lento",
      "rápido",
      "come",
      "alto"
    ],
    "resposta_correcta": "lento"
  },
  {
    "id": "1r_cas-6_q1",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cas",
    "tema": "Ca, que, qui y ga, gue, gui",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El sonido «que» se escribe con qu: que-so.",
    "pregunta": "¿Qué palabra está bien escrita?",
    "opcions": [
      "Queso",
      "Keso",
      "Cueso",
      "Qeso"
    ],
    "resposta_correcta": "Queso"
  },
  {
    "id": "1r_cas-6_q2",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cas",
    "tema": "Ca, que, qui y ga, gue, gui",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Para que suene «gui» escribimos gu: gui-ta-rra.",
    "pregunta": "¿Qué palabra está bien escrita?",
    "opcions": [
      "Guitarra",
      "Gitarra",
      "Guitara",
      "Jitarra"
    ],
    "resposta_correcta": "Guitarra"
  },
  {
    "id": "1r_cas-6_q3",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cas",
    "tema": "Ca, que, qui y ga, gue, gui",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Delante de la e y de la i, el sonido de la c fuerte se escribe qu: quie-ro.",
    "pregunta": "«Quiero» se escribe con «qu».",
    "resposta_correcta": true
  },
  {
    "id": "1r_cas-6_q4",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cas",
    "tema": "Ca, que, qui y ga, gue, gui",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«Casa» empieza por ca: ca-sa.",
    "pregunta": "¿Qué palabra empieza por «ca»?",
    "opcions": [
      "Casa",
      "Queso",
      "Gato",
      "Kilo"
    ],
    "resposta_correcta": "Casa"
  },
  {
    "id": "1r_cas-6_q5",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cas",
    "tema": "Ca, que, qui y ga, gue, gui",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Se escribe «guerra». Sin la u, «ge» suena como en «gente».",
    "pregunta": "«Gerra» es la forma correcta de escribir «guerra».",
    "resposta_correcta": false
  },
  {
    "id": "1r_cas-6_q6",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cas",
    "tema": "Ca, que, qui y ga, gue, gui",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "Casa empieza por ca, queso por que, gato por ga y guisante por gui.",
    "pregunta": "Une cada palabra con su primera sílaba.",
    "parelles": [
      {
        "a": "Casa",
        "b": "ca"
      },
      {
        "a": "Queso",
        "b": "que"
      },
      {
        "a": "Gato",
        "b": "ga"
      },
      {
        "a": "Guisante",
        "b": "gui"
      }
    ]
  },
  {
    "id": "1r_cas-6_q7",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cas",
    "tema": "Ca, que, qui y ga, gue, gui",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«Quieto» y «quince» empiezan por qui.",
    "pregunta": "¿Qué palabra empieza por «qui», como «quince»?",
    "opcions": [
      "Quieto",
      "Casa",
      "Gato",
      "Cuna"
    ],
    "resposta_correcta": "Quieto"
  },
  {
    "id": "1r_cas-6_q8",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cas",
    "tema": "Ca, que, qui y ga, gue, gui",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Delante de la u escribimos c: cuna.",
    "pregunta": "«Cuna» se escribe con «qu».",
    "resposta_correcta": false
  },
  {
    "id": "1r_cas-7_q1",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cas",
    "tema": "Ordenar un cuento",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El cuento empieza cuando Pablo se despierta.",
    "pregunta": "¿Qué hace Pablo primero?",
    "text": "Pablo se despierta muy temprano. Desayuna leche con galletas. Después coge la mochila y va al colegio.",
    "opcions": [
      "Se despierta",
      "Desayuna",
      "Va al colegio",
      "Coge la mochila"
    ],
    "resposta_correcta": "Se despierta"
  },
  {
    "id": "1r_cas-7_q2",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cas",
    "tema": "Ordenar un cuento",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El texto dice que desayuna leche con galletas.",
    "pregunta": "¿Qué desayuna Pablo?",
    "text": "Pablo se despierta muy temprano. Desayuna leche con galletas. Después coge la mochila y va al colegio.",
    "opcions": [
      "Leche con galletas",
      "Zumo con pan",
      "Fruta",
      "Nada"
    ],
    "resposta_correcta": "Leche con galletas"
  },
  {
    "id": "1r_cas-7_q3",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cas",
    "tema": "Ordenar un cuento",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Primero desayuna y después coge la mochila.",
    "pregunta": "Pablo coge la mochila antes de desayunar.",
    "text": "Pablo se despierta muy temprano. Desayuna leche con galletas. Después coge la mochila y va al colegio.",
    "resposta_correcta": false
  },
  {
    "id": "1r_cas-7_q4",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cas",
    "tema": "Ordenar un cuento",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Al final coge la mochila y va al colegio.",
    "pregunta": "¿Adónde va Pablo al final?",
    "text": "Pablo se despierta muy temprano. Desayuna leche con galletas. Después coge la mochila y va al colegio.",
    "opcions": [
      "Al colegio",
      "Al parque",
      "A la playa",
      "A casa de su abuela"
    ],
    "resposta_correcta": "Al colegio"
  },
  {
    "id": "1r_cas-7_q5",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cas",
    "tema": "Ordenar un cuento",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "Primero se despierta, después desayuna y al final va al colegio.",
    "pregunta": "Ordena lo que pasa en el cuento.",
    "text": "Pablo se despierta muy temprano. Desayuna leche con galletas. Después coge la mochila y va al colegio.",
    "elements_ordre_correcte": [
      "Se despierta",
      "Desayuna",
      "Va al colegio"
    ]
  },
  {
    "id": "1r_cas-7_q6",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cas",
    "tema": "Ordenar un cuento",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "El texto dice que se despierta muy temprano.",
    "pregunta": "Pablo se despierta temprano.",
    "text": "Pablo se despierta muy temprano. Desayuna leche con galletas. Después coge la mochila y va al colegio.",
    "resposta_correcta": true
  },
  {
    "id": "1r_cas-7_q7",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cas",
    "tema": "Ordenar un cuento",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El texto dice que coge la mochila y va al colegio.",
    "pregunta": "¿Qué coge Pablo antes de ir al colegio?",
    "opcions": [
      "La mochila",
      "La pelota",
      "El paraguas",
      "Un juguete"
    ],
    "resposta_correcta": "La mochila",
    "text": "Pablo se despierta muy temprano. Desayuna leche con galletas. Después coge la mochila y va al colegio."
  },
  {
    "id": "1r_cas-7_q8",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "cas",
    "tema": "Ordenar un cuento",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Pablo se despierta, desayuna y va al colegio: todo pasa por la mañana.",
    "pregunta": "El cuento pasa por la mañana.",
    "resposta_correcta": true,
    "text": "Pablo se despierta muy temprano. Desayuna leche con galletas. Después coge la mochila y va al colegio."
  },
  {
    "id": "1r_eng-1_q1",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "eng",
    "tema": "Numbers 1-10",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«6» in English is «six».",
    "pregunta": "How do you say «6» in English?",
    "opcions": [
      "Six",
      "Seven",
      "Five",
      "Nine"
    ],
    "resposta_correcta": "Six"
  },
  {
    "id": "1r_eng-1_q2",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "eng",
    "tema": "Numbers 1-10",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«9» in English is «nine».",
    "pregunta": "How do you say «9» in English?",
    "opcions": [
      "Nine",
      "Eight",
      "Ten",
      "Six"
    ],
    "resposta_correcta": "Nine"
  },
  {
    "id": "1r_eng-1_q3",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "eng",
    "tema": "Numbers 1-10",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "«Ten» is number 10; number 9 is «nine».",
    "pregunta": "«Ten» is number 9.",
    "resposta_correcta": false
  },
  {
    "id": "1r_eng-1_q4",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "eng",
    "tema": "Numbers 1-10",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«Eight» is the number 8.",
    "pregunta": "What number is «eight»?",
    "opcions": [
      "8",
      "7",
      "9",
      "6"
    ],
    "resposta_correcta": "8"
  },
  {
    "id": "1r_eng-1_q5",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "eng",
    "tema": "Numbers 1-10",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "«Seven» is the number 7.",
    "pregunta": "Write the number for «seven».",
    "resposta_correcta": "7",
    "respostes_acceptades": [
      "7"
    ]
  },
  {
    "id": "1r_eng-1_q6",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "eng",
    "tema": "Numbers 1-10",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "Three is 3, six is 6, eight is 8 and ten is 10.",
    "pregunta": "Order these numbers from smallest to biggest.",
    "elements_ordre_correcte": [
      "three",
      "six",
      "eight",
      "ten"
    ]
  },
  {
    "id": "1r_eng-1_q7",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "eng",
    "tema": "Numbers 1-10",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "We count: three, four, five. After four comes five.",
    "pregunta": "What number comes after «four»?",
    "opcions": [
      "Five",
      "Three",
      "Six",
      "Two"
    ],
    "resposta_correcta": "Five"
  },
  {
    "id": "1r_eng-1_q8",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "eng",
    "tema": "Numbers 1-10",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "One is 1, four is 4, five is 5 and ten is 10.",
    "pregunta": "Match each number.",
    "parelles": [
      {
        "a": "1",
        "b": "One"
      },
      {
        "a": "4",
        "b": "Four"
      },
      {
        "a": "5",
        "b": "Five"
      },
      {
        "a": "10",
        "b": "Ten"
      }
    ]
  },
  {
    "id": "1r_eng-2_q1",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "eng",
    "tema": "Family & body",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«Pare» in English is «father».",
    "pregunta": "How do you say «pare» in English?",
    "opcions": [
      "Father",
      "Mother",
      "Brother",
      "Sister"
    ],
    "resposta_correcta": "Father"
  },
  {
    "id": "1r_eng-2_q2",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "eng",
    "tema": "Family & body",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«Mà» in English is «hand».",
    "pregunta": "How do you say «mà» in English? ✋",
    "opcions": [
      "Hand",
      "Foot",
      "Head",
      "Eye"
    ],
    "resposta_correcta": "Hand"
  },
  {
    "id": "1r_eng-2_q3",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "eng",
    "tema": "Family & body",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "«Head» means «cap» in Catalan.",
    "pregunta": "«Head» means «cap».",
    "resposta_correcta": true
  },
  {
    "id": "1r_eng-2_q4",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "eng",
    "tema": "Family & body",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«Germana» in English is «sister».",
    "pregunta": "How do you say «germana» in English?",
    "opcions": [
      "Sister",
      "Brother",
      "Mother",
      "Father"
    ],
    "resposta_correcta": "Sister"
  },
  {
    "id": "1r_eng-2_q5",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "eng",
    "tema": "Family & body",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«Peu» in English is «foot».",
    "pregunta": "How do you say «peu» in English? 🦶",
    "opcions": [
      "Foot",
      "Hand",
      "Head",
      "Ear"
    ],
    "resposta_correcta": "Foot"
  },
  {
    "id": "1r_eng-2_q6",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "eng",
    "tema": "Family & body",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "Mare is mother, pare is father, germà is brother and germana is sister.",
    "pregunta": "Match each family word.",
    "parelles": [
      {
        "a": "Mare",
        "b": "Mother"
      },
      {
        "a": "Pare",
        "b": "Father"
      },
      {
        "a": "Germà",
        "b": "Brother"
      },
      {
        "a": "Germana",
        "b": "Sister"
      }
    ]
  },
  {
    "id": "1r_eng-2_q7",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "eng",
    "tema": "Family & body",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«Ull» in English is «eye».",
    "pregunta": "How do you say «ull» in English? 👁️",
    "opcions": [
      "Eye",
      "Ear",
      "Hand",
      "Foot"
    ],
    "resposta_correcta": "Eye"
  },
  {
    "id": "1r_eng-2_q8",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "eng",
    "tema": "Family & body",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "«Brother» means «germà»; «sister» means «germana».",
    "pregunta": "«Brother» means «germana».",
    "resposta_correcta": false
  },
  {
    "id": "1r_eng-3_q1",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "eng",
    "tema": "Food & animals",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«Poma» in English is «apple».",
    "pregunta": "How do you say «poma» in English? 🍎",
    "opcions": [
      "Apple",
      "Bread",
      "Milk",
      "Fish"
    ],
    "resposta_correcta": "Apple"
  },
  {
    "id": "1r_eng-3_q2",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "eng",
    "tema": "Food & animals",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«Pa» in English is «bread».",
    "pregunta": "How do you say «pa» in English? 🍞",
    "opcions": [
      "Bread",
      "Apple",
      "Water",
      "Egg"
    ],
    "resposta_correcta": "Bread"
  },
  {
    "id": "1r_eng-3_q3",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "eng",
    "tema": "Food & animals",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "«Milk» means «llet»; «cheese» means «formatge».",
    "pregunta": "«Milk» means «formatge».",
    "resposta_correcta": false
  },
  {
    "id": "1r_eng-3_q4",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "eng",
    "tema": "Food & animals",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«Cavall» in English is «horse».",
    "pregunta": "How do you say «cavall» in English? 🐴",
    "opcions": [
      "Horse",
      "Cow",
      "Sheep",
      "Pig"
    ],
    "resposta_correcta": "Horse"
  },
  {
    "id": "1r_eng-3_q5",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "eng",
    "tema": "Food & animals",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«Porc» in English is «pig».",
    "pregunta": "How do you say «porc» in English? 🐷",
    "opcions": [
      "Pig",
      "Horse",
      "Cow",
      "Sheep"
    ],
    "resposta_correcta": "Pig"
  },
  {
    "id": "1r_eng-3_q6",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "eng",
    "tema": "Food & animals",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "The sentence is: I like apples.",
    "pregunta": "Order the words to make a sentence.",
    "elements_ordre_correcte": [
      "I",
      "like",
      "apples"
    ]
  },
  {
    "id": "1r_eng-3_q7",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "eng",
    "tema": "Food & animals",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«Aigua» in English is «water».",
    "pregunta": "How do you say «aigua» in English? 💧",
    "opcions": [
      "Water",
      "Milk",
      "Bread",
      "Apple"
    ],
    "resposta_correcta": "Water"
  },
  {
    "id": "1r_eng-3_q8",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "eng",
    "tema": "Food & animals",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "Vaca is cow, ovella is sheep, cavall is horse and porc is pig.",
    "pregunta": "Match each animal.",
    "parelles": [
      {
        "a": "Vaca",
        "b": "Cow"
      },
      {
        "a": "Ovella",
        "b": "Sheep"
      },
      {
        "a": "Cavall",
        "b": "Horse"
      },
      {
        "a": "Porc",
        "b": "Pig"
      }
    ]
  },
  {
    "id": "1r_eng-4_q1",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "eng",
    "tema": "Simple sentences",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "With «this» we use «is»: This is a dog.",
    "pregunta": "Complete: «This ___ a dog.»",
    "opcions": [
      "is",
      "are",
      "am",
      "be"
    ],
    "resposta_correcta": "is"
  },
  {
    "id": "1r_eng-4_q2",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "eng",
    "tema": "Simple sentences",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "With «these» we use «are»: These are cats.",
    "pregunta": "Complete: «These ___ cats.»",
    "opcions": [
      "are",
      "is",
      "am",
      "be"
    ],
    "resposta_correcta": "are"
  },
  {
    "id": "1r_eng-4_q3",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "eng",
    "tema": "Simple sentences",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "«This is a book» follows the correct word order: subject + verb + object.",
    "pregunta": "«This is a book» is correct English.",
    "resposta_correcta": true
  },
  {
    "id": "1r_eng-4_q4",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "eng",
    "tema": "Simple sentences",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "With «I» we use «am»: I am six years old.",
    "pregunta": "Complete: «I ___ six years old.»",
    "opcions": [
      "am",
      "is",
      "are",
      "be"
    ],
    "resposta_correcta": "am"
  },
  {
    "id": "1r_eng-4_q5",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "eng",
    "tema": "Simple sentences",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "With «she» we use «is»: She is happy.",
    "pregunta": "Complete: «She ___ happy.»",
    "opcions": [
      "is",
      "are",
      "am",
      "be"
    ],
    "resposta_correcta": "is"
  },
  {
    "id": "1r_eng-4_q6",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "eng",
    "tema": "Simple sentences",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "The sentence is: He has got a cat.",
    "pregunta": "Order the words to make a sentence.",
    "elements_ordre_correcte": [
      "He",
      "has",
      "got",
      "a",
      "cat"
    ]
  },
  {
    "id": "1r_eng-4_q7",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "eng",
    "tema": "Simple sentences",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "With «I» we use «am»: I am happy.",
    "pregunta": "«I is happy» is correct English.",
    "resposta_correcta": false
  },
  {
    "id": "1r_eng-4_q8",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "eng",
    "tema": "Simple sentences",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "The sentence is: This is a cat.",
    "pregunta": "Complete: «This is ___ cat.»",
    "opcions": [
      "a",
      "am",
      "are",
      "is"
    ],
    "resposta_correcta": "a"
  },
  {
    "id": "1r_eng-5_q1",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "eng",
    "tema": "Colours",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«Vermell» in English is «red».",
    "pregunta": "How do you say «vermell» in English?",
    "opcions": [
      "Red",
      "Blue",
      "Green",
      "Yellow"
    ],
    "resposta_correcta": "Red"
  },
  {
    "id": "1r_eng-5_q2",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "eng",
    "tema": "Colours",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«Groc» in English is «yellow».",
    "pregunta": "How do you say «groc» in English?",
    "opcions": [
      "Yellow",
      "Red",
      "Black",
      "White"
    ],
    "resposta_correcta": "Yellow"
  },
  {
    "id": "1r_eng-5_q3",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "eng",
    "tema": "Colours",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Yes, grass is green.",
    "pregunta": "Grass is green.",
    "resposta_correcta": true
  },
  {
    "id": "1r_eng-5_q4",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "eng",
    "tema": "Colours",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "On a sunny day the sky is blue.",
    "pregunta": "What colour is the sky on a sunny day? ☀️",
    "opcions": [
      "Blue",
      "Red",
      "Brown",
      "Pink"
    ],
    "resposta_correcta": "Blue"
  },
  {
    "id": "1r_eng-5_q5",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "eng",
    "tema": "Colours",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "A banana is yellow, not blue.",
    "pregunta": "A banana is blue. 🍌",
    "resposta_correcta": false
  },
  {
    "id": "1r_eng-5_q6",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "eng",
    "tema": "Colours",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "Blanc is white, negre is black, verd is green and blau is blue.",
    "pregunta": "Match each colour.",
    "parelles": [
      {
        "a": "Blanc",
        "b": "White"
      },
      {
        "a": "Negre",
        "b": "Black"
      },
      {
        "a": "Verd",
        "b": "Green"
      },
      {
        "a": "Blau",
        "b": "Blue"
      }
    ]
  },
  {
    "id": "1r_eng-5_q7",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "eng",
    "tema": "Colours",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«Marró» in English is «brown».",
    "pregunta": "How do you say «marró» in English? 🐻",
    "opcions": [
      "Brown",
      "Pink",
      "Black",
      "White"
    ],
    "resposta_correcta": "Brown"
  },
  {
    "id": "1r_eng-5_q8",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "eng",
    "tema": "Colours",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "The sentence is: The apple is red.",
    "pregunta": "Order the words to make a sentence.",
    "elements_ordre_correcte": [
      "The",
      "apple",
      "is",
      "red"
    ]
  },
  {
    "id": "1r_eng-6_q1",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "eng",
    "tema": "School things & toys",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«Llapis» in English is «pencil».",
    "pregunta": "How do you say «llapis» in English? ✏️",
    "opcions": [
      "Pencil",
      "Book",
      "Ball",
      "Bag"
    ],
    "resposta_correcta": "Pencil"
  },
  {
    "id": "1r_eng-6_q2",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "eng",
    "tema": "School things & toys",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«Llibre» in English is «book».",
    "pregunta": "How do you say «llibre» in English? 📖",
    "opcions": [
      "Book",
      "Pencil",
      "Doll",
      "Chair"
    ],
    "resposta_correcta": "Book"
  },
  {
    "id": "1r_eng-6_q3",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "eng",
    "tema": "School things & toys",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Yes, «bag» means «motxilla».",
    "pregunta": "«Bag» means «motxilla». 🎒",
    "resposta_correcta": true
  },
  {
    "id": "1r_eng-6_q4",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "eng",
    "tema": "School things & toys",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«Pilota» in English is «ball».",
    "pregunta": "How do you say «pilota» in English? ⚽",
    "opcions": [
      "Ball",
      "Car",
      "Book",
      "Kite"
    ],
    "resposta_correcta": "Ball"
  },
  {
    "id": "1r_eng-6_q5",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "eng",
    "tema": "School things & toys",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "Cotxe is car, tren is train, nina is doll and estel is kite.",
    "pregunta": "Match each toy.",
    "parelles": [
      {
        "a": "Cotxe",
        "b": "Car"
      },
      {
        "a": "Tren",
        "b": "Train"
      },
      {
        "a": "Nina",
        "b": "Doll"
      },
      {
        "a": "Estel",
        "b": "Kite"
      }
    ]
  },
  {
    "id": "1r_eng-6_q6",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "eng",
    "tema": "School things & toys",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "The sentence is: I have a red ball.",
    "pregunta": "Order the words to make a sentence.",
    "elements_ordre_correcte": [
      "I",
      "have",
      "a",
      "red",
      "ball"
    ]
  },
  {
    "id": "1r_eng-6_q7",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "eng",
    "tema": "School things & toys",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«Nina» in English is «doll».",
    "pregunta": "How do you say «nina» in English? 🪆",
    "opcions": [
      "Doll",
      "Train",
      "Bag",
      "Pencil"
    ],
    "resposta_correcta": "Doll"
  },
  {
    "id": "1r_eng-6_q8",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "eng",
    "tema": "School things & toys",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Yes, we write with a pencil.",
    "pregunta": "We write with a pencil. ✏️",
    "resposta_correcta": true
  },
  {
    "id": "1r_eng-7_q1",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "eng",
    "tema": "Greetings & feelings",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "In the morning we say «Good morning».",
    "pregunta": "What do you say in the morning?",
    "opcions": [
      "Good morning",
      "Good night",
      "Goodbye",
      "Sorry"
    ],
    "resposta_correcta": "Good morning"
  },
  {
    "id": "1r_eng-7_q2",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "eng",
    "tema": "Greetings & feelings",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "When we get a present, we say «Thank you».",
    "pregunta": "What do you say when someone gives you a present? 🎁",
    "opcions": [
      "Thank you",
      "Goodbye",
      "Sorry",
      "Good night"
    ],
    "resposta_correcta": "Thank you"
  },
  {
    "id": "1r_eng-7_q3",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "eng",
    "tema": "Greetings & feelings",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Yes, «sad» means «trist».",
    "pregunta": "«Sad» means «trist». 😢",
    "resposta_correcta": true
  },
  {
    "id": "1r_eng-7_q4",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "eng",
    "tema": "Greetings & feelings",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«Content» in English is «happy».",
    "pregunta": "How do you say «content» in English? 😀",
    "opcions": [
      "Happy",
      "Sad",
      "Angry",
      "Tired"
    ],
    "resposta_correcta": "Happy"
  },
  {
    "id": "1r_eng-7_q5",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "eng",
    "tema": "Greetings & feelings",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "We say «Hello» when we arrive and «Goodbye» when we leave.",
    "pregunta": "We say «Goodbye» when we arrive.",
    "resposta_correcta": false
  },
  {
    "id": "1r_eng-7_q6",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "eng",
    "tema": "Greetings & feelings",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "The question is: How are you?",
    "pregunta": "Order the words to make a question.",
    "elements_ordre_correcte": [
      "How",
      "are",
      "you"
    ]
  },
  {
    "id": "1r_eng-7_q7",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "eng",
    "tema": "Greetings & feelings",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "When we go to bed, we say «Good night».",
    "pregunta": "What do you say when you go to bed? 🌙",
    "opcions": [
      "Good night",
      "Good morning",
      "Hello",
      "Thank you"
    ],
    "resposta_correcta": "Good night"
  },
  {
    "id": "1r_eng-7_q8",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "eng",
    "tema": "Greetings & feelings",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "Hola is hello, adeu is goodbye, gràcies is thank you and perdó is sorry.",
    "pregunta": "Match each greeting.",
    "parelles": [
      {
        "a": "Hola",
        "b": "Hello"
      },
      {
        "a": "Adeu",
        "b": "Goodbye"
      },
      {
        "a": "Gràcies",
        "b": "Thank you"
      },
      {
        "a": "Perdó",
        "b": "Sorry"
      }
    ]
  },
  {
    "id": "1r_soc-1_q1",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "soc",
    "tema": "La família",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El fill del teu germà o de la teva germana és el teu nebot.",
    "pregunta": "Com es diu el fill del teu germà?",
    "opcions": [
      "Nebot",
      "Cosí",
      "Net",
      "Fillol"
    ],
    "resposta_correcta": "Nebot"
  },
  {
    "id": "1r_soc-1_q2",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "soc",
    "tema": "La família",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Normalment, els avis viuen a casa seva.",
    "pregunta": "On viuen normalment els avis?",
    "opcions": [
      "A casa seva",
      "Al cotxe",
      "A l'escola",
      "Al bosc"
    ],
    "resposta_correcta": "A casa seva"
  },
  {
    "id": "1r_soc-1_q3",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "soc",
    "tema": "La família",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Els cosins són fills dels teus oncles i ties; els fills dels teus avis són els teus pares, oncles i ties.",
    "pregunta": "Els cosins són fills dels teus avis.",
    "resposta_correcta": false
  },
  {
    "id": "1r_soc-1_q4",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "soc",
    "tema": "La família",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "La filla dels teus pares que no ets tu és la teva germana.",
    "pregunta": "Com es diu la filla dels teus pares que no ets tu?",
    "opcions": [
      "Germana",
      "Cosina",
      "Neboda",
      "Tia"
    ],
    "resposta_correcta": "Germana"
  },
  {
    "id": "1r_soc-1_q5",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "soc",
    "tema": "La família",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El pare, la mare i l'avi són família. El veí viu a prop, però no és de la família.",
    "pregunta": "Quin d'aquests NO forma part de la família?",
    "opcions": [
      "El veí",
      "El pare",
      "La mare",
      "L'avi"
    ],
    "resposta_correcta": "El veí"
  },
  {
    "id": "1r_soc-1_q6",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "soc",
    "tema": "La família",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "L'avi és el pare del teu pare o de la teva mare: per això sol ser més gran que el net.",
    "pregunta": "Qui sol ser més gran, l'avi o el net?",
    "opcions": [
      "L'avi",
      "El net",
      "Són iguals",
      "Cap dels dos"
    ],
    "resposta_correcta": "L'avi"
  },
  {
    "id": "1r_soc-1_q7",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "soc",
    "tema": "La família",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "La mare de la mare és l'àvia, el germà del pare és el tiet, el fill del tiet és el cosí i la filla dels teus pares és la germana.",
    "pregunta": "Relaciona cada persona de la família amb el seu nom.",
    "parelles": [
      {
        "a": "La mare de la teva mare",
        "b": "Àvia"
      },
      {
        "a": "El germà del teu pare",
        "b": "Tiet"
      },
      {
        "a": "El fill del teu tiet",
        "b": "Cosí"
      },
      {
        "a": "La filla dels teus pares",
        "b": "Germana"
      }
    ]
  },
  {
    "id": "1r_soc-1_q8",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "soc",
    "tema": "La família",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Els avis són els pares dels teus pares, i tu ets el seu net o la seva neta.",
    "pregunta": "Tu ets el net o la neta dels teus avis.",
    "resposta_correcta": true
  },
  {
    "id": "1r_soc-2_q1",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "soc",
    "tema": "L'escola i les normes",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Quan algú parla, l'escoltem en silenci per entendre el que diu.",
    "pregunta": "Què hem de fer quan algú parla a classe?",
    "opcions": [
      "Escoltar en silenci",
      "Cridar",
      "Sortir corrents",
      "Jugar"
    ],
    "resposta_correcta": "Escoltar en silenci"
  },
  {
    "id": "1r_soc-2_q2",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "soc",
    "tema": "L'escola i les normes",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Si ens fem mal a l'escola, ho diem al mestre o a la mestra, que ens ajudarà.",
    "pregunta": "Qui ens ajuda si ens fem mal a l'escola?",
    "opcions": [
      "El mestre o la mestra",
      "Un desconegut",
      "Ningú",
      "Un altre alumne sol"
    ],
    "resposta_correcta": "El mestre o la mestra"
  },
  {
    "id": "1r_soc-2_q3",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "soc",
    "tema": "L'escola i les normes",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Compartir les joguines ens ajuda a conviure bé amb els companys.",
    "pregunta": "Hem de compartir les joguines amb els companys.",
    "resposta_correcta": true
  },
  {
    "id": "1r_soc-2_q4",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "soc",
    "tema": "L'escola i les normes",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "A la biblioteca llegim llibres en silenci per no molestar ningú.",
    "pregunta": "Què fem a la biblioteca de l'escola?",
    "opcions": [
      "Llegir llibres en silenci",
      "Jugar a futbol",
      "Dormir",
      "Cuinar"
    ],
    "resposta_correcta": "Llegir llibres en silenci"
  },
  {
    "id": "1r_soc-2_q5",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "soc",
    "tema": "L'escola i les normes",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Les coses es demanen amb «si us plau» i després es diu «gràcies».",
    "pregunta": "Com hem de demanar les coses?",
    "opcions": [
      "Si us plau i gràcies",
      "Cridant",
      "Sense dir res",
      "Empenyent"
    ],
    "resposta_correcta": "Si us plau i gràcies"
  },
  {
    "id": "1r_soc-2_q6",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "soc",
    "tema": "L'escola i les normes",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Abans d'entrar a classe fem una fila per entrar amb ordre.",
    "pregunta": "Què fem abans d'entrar a classe?",
    "opcions": [
      "Fer una fila",
      "Córrer",
      "Amagar-nos",
      "Cridar"
    ],
    "resposta_correcta": "Fer una fila"
  },
  {
    "id": "1r_soc-2_q7",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "soc",
    "tema": "L'escola i les normes",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Aixequem la mà i esperem el nostre torn. Així ens podem escoltar tots.",
    "pregunta": "A classe aixequem la mà quan volem parlar.",
    "resposta_correcta": true
  },
  {
    "id": "1r_soc-2_q8",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "soc",
    "tema": "L'escola i les normes",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Quan algú es fa mal, l'ajudem i avisem el mestre o la mestra.",
    "pregunta": "Un company ha caigut al pati i plora. Què fas?",
    "opcions": [
      "L'ajudes i avises la mestra",
      "Te'n rius",
      "Continues jugant com si res",
      "T'amagues darrere d'un arbre"
    ],
    "resposta_correcta": "L'ajudes i avises la mestra"
  },
  {
    "id": "1r_soc-3_q1",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "soc",
    "tema": "El poble o la ciutat",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "A la biblioteca podem agafar llibres en préstec i després els tornem.",
    "pregunta": "On podem agafar llibres en préstec?",
    "opcions": [
      "A la biblioteca",
      "Al forn",
      "A l'hospital",
      "Al riu"
    ],
    "resposta_correcta": "A la biblioteca"
  },
  {
    "id": "1r_soc-3_q2",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "soc",
    "tema": "El poble o la ciutat",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El carter o la cartera porta les cartes i els paquets a les cases.",
    "pregunta": "Qui ens porta les cartes i els paquets a casa?",
    "opcions": [
      "El carter o la cartera",
      "El metge",
      "El mestre",
      "El bomber"
    ],
    "resposta_correcta": "El carter o la cartera"
  },
  {
    "id": "1r_soc-3_q3",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "soc",
    "tema": "El poble o la ciutat",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Els semàfors ens ajuden a creuar el carrer amb seguretat, regulant el pas de vehicles i vianants.",
    "pregunta": "Els semàfors serveixen per aparcar el cotxe.",
    "resposta_correcta": false
  },
  {
    "id": "1r_soc-3_q4",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "soc",
    "tema": "El poble o la ciutat",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Al mercat hi ha parades on venen carn, peix, fruita i verdura.",
    "pregunta": "On comprem la carn i el peix?",
    "opcions": [
      "Al mercat",
      "A la biblioteca",
      "A l'escola",
      "Al riu"
    ],
    "resposta_correcta": "Al mercat"
  },
  {
    "id": "1r_soc-3_q5",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "soc",
    "tema": "El poble o la ciutat",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Els bombers apaguen els incendis.",
    "pregunta": "Qui ens ajuda a apagar un incendi?",
    "opcions": [
      "Els bombers",
      "Els mestres",
      "Els forners",
      "Els jardiners"
    ],
    "resposta_correcta": "Els bombers"
  },
  {
    "id": "1r_soc-3_q6",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "soc",
    "tema": "El poble o la ciutat",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Quan el semàfor és vermell, hem d'esperar. Amb el verd, podem passar.",
    "pregunta": "Quin color té el semàfor quan hem d'esperar?",
    "opcions": [
      "Vermell",
      "Verd",
      "Groc",
      "Blau"
    ],
    "resposta_correcta": "Vermell"
  },
  {
    "id": "1r_soc-3_q7",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "soc",
    "tema": "El poble o la ciutat",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "A la biblioteca agafem llibres, al mercat comprem menjar, a l'hospital ens curen i al parc juguem.",
    "pregunta": "Relaciona cada lloc amb el que hi fem.",
    "parelles": [
      {
        "a": "Biblioteca",
        "b": "Agafem llibres"
      },
      {
        "a": "Mercat",
        "b": "Comprem menjar"
      },
      {
        "a": "Hospital",
        "b": "Ens curen"
      },
      {
        "a": "Parc",
        "b": "Juguem a l'aire lliure"
      }
    ]
  },
  {
    "id": "1r_soc-3_q8",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "soc",
    "tema": "El poble o la ciutat",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Els trens s'aturen a l'estació. Allà hi pugem i en baixem.",
    "pregunta": "On agafem el tren?",
    "opcions": [
      "A l'estació",
      "Al mercat",
      "A la farmàcia",
      "A la biblioteca"
    ],
    "resposta_correcta": "A l'estació"
  },
  {
    "id": "1r_soc-4_q1",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "soc",
    "tema": "Feines i oficis",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El dentista ens cuida les dents.",
    "pregunta": "Qui ens cuida les dents?",
    "opcions": [
      "El dentista",
      "El bomber",
      "El forner",
      "El jardiner"
    ],
    "resposta_correcta": "El dentista"
  },
  {
    "id": "1r_soc-4_q2",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "soc",
    "tema": "Feines i oficis",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El forner o la fornera fa el pa cada dia al forn.",
    "pregunta": "Qui fa el pa cada dia?",
    "opcions": [
      "El forner o la fornera",
      "El dentista",
      "El bomber",
      "El jardiner"
    ],
    "resposta_correcta": "El forner o la fornera"
  },
  {
    "id": "1r_soc-4_q3",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "soc",
    "tema": "Feines i oficis",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "El metge o la metgessa ens cuida i ens ajuda a recuperar la salut.",
    "pregunta": "El metge o la metgessa ens cuida quan estem malalts.",
    "resposta_correcta": true
  },
  {
    "id": "1r_soc-4_q4",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "soc",
    "tema": "Feines i oficis",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El jardiner o la jardinera cuida les plantes i els jardins.",
    "pregunta": "Qui cuida les plantes i els jardins?",
    "opcions": [
      "El jardiner o la jardinera",
      "El dentista",
      "El carter",
      "El forner"
    ],
    "resposta_correcta": "El jardiner o la jardinera"
  },
  {
    "id": "1r_soc-4_q5",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "soc",
    "tema": "Feines i oficis",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El conductor o la conductora condueix l'autobús.",
    "pregunta": "Qui condueix l'autobús?",
    "opcions": [
      "El conductor o la conductora",
      "El mestre",
      "El metge",
      "El forner"
    ],
    "resposta_correcta": "El conductor o la conductora"
  },
  {
    "id": "1r_soc-4_q6",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "soc",
    "tema": "Feines i oficis",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El cuiner o la cuinera cuina els plats al restaurant.",
    "pregunta": "Qui cuina els plats en un restaurant?",
    "opcions": [
      "El cuiner o la cuinera",
      "El dentista",
      "El bomber",
      "El jardiner"
    ],
    "resposta_correcta": "El cuiner o la cuinera"
  },
  {
    "id": "1r_soc-4_q7",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "soc",
    "tema": "Feines i oficis",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "La cuinera treballa al restaurant, el metge a l'hospital, la mestra a l'escola i el forner al forn de pa.",
    "pregunta": "Relaciona cada persona amb el lloc on treballa.",
    "parelles": [
      {
        "a": "La cuinera",
        "b": "Al restaurant"
      },
      {
        "a": "El metge",
        "b": "A l'hospital"
      },
      {
        "a": "La mestra",
        "b": "A l'escola"
      },
      {
        "a": "El forner",
        "b": "Al forn de pa"
      }
    ]
  },
  {
    "id": "1r_soc-4_q8",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "soc",
    "tema": "Feines i oficis",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "El pagès o la pagesa treballa al camp: cultiva fruita i verdura o té animals.",
    "pregunta": "El pagès o la pagesa treballa a l'hospital.",
    "resposta_correcta": false
  },
  {
    "id": "1r_soc-5_q1",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "soc",
    "tema": "Els transports i el carrer",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Les persones que van a peu caminen per la vorera.",
    "pregunta": "Per on hem de caminar pel carrer?",
    "opcions": [
      "Per la vorera",
      "Pel mig de la carretera",
      "Per la via del tren",
      "Per on vulguem"
    ],
    "resposta_correcta": "Per la vorera"
  },
  {
    "id": "1r_soc-5_q2",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "soc",
    "tema": "Els transports i el carrer",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Travessem pel pas de vianants, que és el lloc segur per creuar.",
    "pregunta": "Per on hem de travessar el carrer?",
    "opcions": [
      "Pel pas de vianants",
      "Per qualsevol lloc",
      "Entre dos cotxes aparcats",
      "Corrent pel mig"
    ],
    "resposta_correcta": "Pel pas de vianants"
  },
  {
    "id": "1r_soc-5_q3",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "soc",
    "tema": "Els transports i el carrer",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "El cinturó ens protegeix si el cotxe frena de cop.",
    "pregunta": "Al cotxe ens hem de posar el cinturó de seguretat.",
    "resposta_correcta": true
  },
  {
    "id": "1r_soc-5_q4",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "soc",
    "tema": "Els transports i el carrer",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El vaixell navega per l'aigua.",
    "pregunta": "Quin d'aquests transports va per l'aigua?",
    "opcions": [
      "El vaixell",
      "L'autobús",
      "El tren",
      "L'avió"
    ],
    "resposta_correcta": "El vaixell"
  },
  {
    "id": "1r_soc-5_q5",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "soc",
    "tema": "Els transports i el carrer",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Amb el vermell ens esperem. Travessem amb el verd i mirant a banda i banda.",
    "pregunta": "Podem travessar quan el semàfor dels vianants és vermell.",
    "resposta_correcta": false
  },
  {
    "id": "1r_soc-5_q6",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "soc",
    "tema": "Els transports i el carrer",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "L'avió va per l'aire, el vaixell per l'aigua, el tren per la via i el cotxe per la carretera.",
    "pregunta": "Relaciona cada transport amb per on va.",
    "parelles": [
      {
        "a": "Avió",
        "b": "Per l'aire"
      },
      {
        "a": "Vaixell",
        "b": "Per l'aigua"
      },
      {
        "a": "Tren",
        "b": "Per la via"
      },
      {
        "a": "Cotxe",
        "b": "Per la carretera"
      }
    ]
  },
  {
    "id": "1r_soc-5_q7",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "soc",
    "tema": "Els transports i el carrer",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "L'helicòpter vola, com l'avió.",
    "pregunta": "Quin d'aquests transports va per l'aire?",
    "opcions": [
      "L'helicòpter",
      "El tren",
      "El vaixell",
      "La bicicleta"
    ],
    "resposta_correcta": "L'helicòpter"
  },
  {
    "id": "1r_soc-5_q8",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "soc",
    "tema": "Els transports i el carrer",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Encara que sigui verd, mirem a banda i banda abans de travessar.",
    "pregunta": "Si el semàfor dels vianants és verd, ja no cal mirar si venen cotxes.",
    "resposta_correcta": false
  },
  {
    "id": "1r_soc-6_q1",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "soc",
    "tema": "El pas del temps",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Una setmana té 7 dies: de dilluns a diumenge.",
    "pregunta": "Quants dies té una setmana?",
    "opcions": [
      "7",
      "5",
      "10",
      "12"
    ],
    "resposta_correcta": "7"
  },
  {
    "id": "1r_soc-6_q2",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "soc",
    "tema": "El pas del temps",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Després de dilluns ve dimarts.",
    "pregunta": "Quin dia ve després de dilluns?",
    "opcions": [
      "Dimarts",
      "Diumenge",
      "Dijous",
      "Divendres"
    ],
    "resposta_correcta": "Dimarts"
  },
  {
    "id": "1r_soc-6_q3",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "soc",
    "tema": "El pas del temps",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Ahir és el dia que ja ha passat, just abans d'avui. Demà és el dia de després.",
    "pregunta": "Ahir és el dia d'abans d'avui.",
    "resposta_correcta": true
  },
  {
    "id": "1r_soc-6_q4",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "soc",
    "tema": "El pas del temps",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "L'any comença el gener i acaba el desembre.",
    "pregunta": "Quin és el primer mes de l'any?",
    "opcions": [
      "Gener",
      "Desembre",
      "Març",
      "Setembre"
    ],
    "resposta_correcta": "Gener"
  },
  {
    "id": "1r_soc-6_q5",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "soc",
    "tema": "El pas del temps",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Quan els avis eren petits no hi havia mòbils ni tauletes. Jugaven amb pilotes, baldufes i nines.",
    "pregunta": "Quan els avis eren petits, ja tenien mòbils i tauletes.",
    "resposta_correcta": false
  },
  {
    "id": "1r_soc-6_q6",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "soc",
    "tema": "El pas del temps",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "El dia comença al matí, després ve el migdia, la tarda i, al final, la nit.",
    "pregunta": "Ordena les parts del dia.",
    "elements_ordre_correcte": [
      "El matí",
      "El migdia",
      "La tarda",
      "La nit"
    ]
  },
  {
    "id": "1r_soc-6_q7",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "soc",
    "tema": "El pas del temps",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Després de dijous ve divendres.",
    "pregunta": "Avui és dijous. Quin dia serà demà?",
    "opcions": [
      "Divendres",
      "Dimecres",
      "Dissabte",
      "Dilluns"
    ],
    "resposta_correcta": "Divendres"
  },
  {
    "id": "1r_soc-6_q8",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "soc",
    "tema": "El pas del temps",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Els dos dies del cap de setmana són dissabte i diumenge.",
    "pregunta": "Dissabte i diumenge són el cap de setmana.",
    "resposta_correcta": true
  },
  {
    "id": "1r_soc-7_q1",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "soc",
    "tema": "Festes i tradicions",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Per Sant Jordi, el 23 d'abril, es regalen llibres i roses.",
    "pregunta": "Quin dia es regalen llibres i roses?",
    "opcions": [
      "Sant Jordi",
      "Nadal",
      "Carnestoltes",
      "La Castanyada"
    ],
    "resposta_correcta": "Sant Jordi"
  },
  {
    "id": "1r_soc-7_q2",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "soc",
    "tema": "Festes i tradicions",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Per la Castanyada mengem castanyes i panellets.",
    "pregunta": "Què mengem per la Castanyada?",
    "opcions": [
      "Castanyes i panellets",
      "Torrons",
      "La mona",
      "La coca de Sant Joan"
    ],
    "resposta_correcta": "Castanyes i panellets"
  },
  {
    "id": "1r_soc-7_q3",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "soc",
    "tema": "Festes i tradicions",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "La nit de Sant Joan, a l'estiu, es fan fogueres i revetlles.",
    "pregunta": "La nit de Sant Joan es fan fogueres.",
    "resposta_correcta": true
  },
  {
    "id": "1r_soc-7_q4",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "soc",
    "tema": "Festes i tradicions",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Per Carnestoltes ens disfressem.",
    "pregunta": "En quina festa ens disfressem?",
    "opcions": [
      "Carnestoltes",
      "Sant Jordi",
      "La Castanyada",
      "Sant Joan"
    ],
    "resposta_correcta": "Carnestoltes"
  },
  {
    "id": "1r_soc-7_q5",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "soc",
    "tema": "Festes i tradicions",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "El tió es fa cagar per Nadal, a l'hivern.",
    "pregunta": "El tió es fa cagar a l'estiu.",
    "resposta_correcta": false
  },
  {
    "id": "1r_soc-7_q6",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "soc",
    "tema": "Festes i tradicions",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "Per Nadal fem cagar el tió, per Pasqua mengem la mona, per Sant Joan mengem coca i per Sant Jordi regalem roses.",
    "pregunta": "Relaciona cada festa amb una tradició.",
    "parelles": [
      {
        "a": "Nadal",
        "b": "Fer cagar el tió"
      },
      {
        "a": "Pasqua",
        "b": "Menjar la mona"
      },
      {
        "a": "Sant Joan",
        "b": "Menjar coca"
      },
      {
        "a": "Sant Jordi",
        "b": "Regalar una rosa"
      }
    ]
  },
  {
    "id": "1r_soc-7_q7",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "soc",
    "tema": "Festes i tradicions",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Les torres de persones es diuen castells. Les fan els castellers.",
    "pregunta": "Com es diuen les torres de persones que es fan a les festes majors?",
    "opcions": [
      "Castells",
      "Gegants",
      "Fogueres",
      "Sardanes"
    ],
    "resposta_correcta": "Castells"
  },
  {
    "id": "1r_soc-7_q8",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "soc",
    "tema": "Festes i tradicions",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Cada any, l'11 de setembre celebrem la Diada de Catalunya.",
    "pregunta": "La Diada de Catalunya és l'11 de setembre.",
    "resposta_correcta": true
  },
  {
    "id": "1r_nat-1_q1",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "nat",
    "tema": "Animals i les seves cries",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "La cria del gos es diu cadell.",
    "pregunta": "Com es diu la cria del gos?",
    "opcions": [
      "Cadell",
      "Vedell",
      "Poltre",
      "Xai"
    ],
    "resposta_correcta": "Cadell"
  },
  {
    "id": "1r_nat-1_q2",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "nat",
    "tema": "Animals i les seves cries",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "La cria del gat es diu gatet.",
    "pregunta": "Com es diu la cria del gat?",
    "opcions": [
      "Gatet",
      "Cadell",
      "Vedell",
      "Poltre"
    ],
    "resposta_correcta": "Gatet"
  },
  {
    "id": "1r_nat-1_q3",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "nat",
    "tema": "Animals i les seves cries",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "La cria de la vaca es diu vedell.",
    "pregunta": "La cria de la vaca es diu vedell.",
    "resposta_correcta": true
  },
  {
    "id": "1r_nat-1_q4",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "nat",
    "tema": "Animals i les seves cries",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "La cria del cavall es diu poltre.",
    "pregunta": "Com es diu la cria del cavall?",
    "opcions": [
      "Poltre",
      "Xai",
      "Cadell",
      "Gatet"
    ],
    "resposta_correcta": "Poltre"
  },
  {
    "id": "1r_nat-1_q5",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "nat",
    "tema": "Animals i les seves cries",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "La cria de l'ovella es diu xai.",
    "pregunta": "Com es diu la cria de l'ovella?",
    "opcions": [
      "Xai",
      "Poltre",
      "Vedell",
      "Cadell"
    ],
    "resposta_correcta": "Xai"
  },
  {
    "id": "1r_nat-1_q6",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "nat",
    "tema": "Animals i les seves cries",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "Gos → cadell, gat → gatet, vaca → vedell, cavall → poltre.",
    "pregunta": "Relaciona cada animal amb la seva cria.",
    "parelles": [
      {
        "a": "Gos",
        "b": "Cadell"
      },
      {
        "a": "Gat",
        "b": "Gatet"
      },
      {
        "a": "Vaca",
        "b": "Vedell"
      },
      {
        "a": "Cavall",
        "b": "Poltre"
      }
    ]
  },
  {
    "id": "1r_nat-1_q7",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "nat",
    "tema": "Animals i les seves cries",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "La cria de la gallina és el pollet.",
    "pregunta": "Com es diu la cria de la gallina?",
    "opcions": [
      "Pollet",
      "Xai",
      "Vedell",
      "Gatet"
    ],
    "resposta_correcta": "Pollet"
  },
  {
    "id": "1r_nat-1_q8",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "nat",
    "tema": "Animals i les seves cries",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "El poltre neix petit i va creixent fins que és gran com la seva mare.",
    "pregunta": "Quan neix, el poltre ja és tan gran com la seva mare.",
    "resposta_correcta": false
  },
  {
    "id": "1r_nat-2_q1",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "nat",
    "tema": "On viuen els animals",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Els peixos viuen a l'aigua i respiren dins l'aigua.",
    "pregunta": "On viu el peix?",
    "opcions": [
      "A l'aigua",
      "A l'arbre",
      "Sota terra",
      "A l'aire"
    ],
    "resposta_correcta": "A l'aigua"
  },
  {
    "id": "1r_nat-2_q2",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "nat",
    "tema": "On viuen els animals",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El conill viu en un cau, un forat que fa sota terra.",
    "pregunta": "On viu el conill?",
    "opcions": [
      "En un cau sota terra",
      "A l'aigua",
      "A l'arbre",
      "Al núvol"
    ],
    "resposta_correcta": "En un cau sota terra"
  },
  {
    "id": "1r_nat-2_q3",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "nat",
    "tema": "On viuen els animals",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Molts ocells fan el niu als arbres, no sota l'aigua.",
    "pregunta": "L'ocell fa el niu sota l'aigua.",
    "resposta_correcta": false
  },
  {
    "id": "1r_nat-2_q4",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "nat",
    "tema": "On viuen els animals",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "L'os polar viu a llocs molt freds, on hi ha gel i neu.",
    "pregunta": "On viu l'os polar?",
    "opcions": [
      "A llocs molt freds",
      "A llocs molt calents",
      "Al desert",
      "A l'aigua sempre"
    ],
    "resposta_correcta": "A llocs molt freds"
  },
  {
    "id": "1r_nat-2_q5",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "nat",
    "tema": "On viuen els animals",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El camell viu al desert, on fa molta calor i hi ha poca aigua.",
    "pregunta": "On viu el camell?",
    "opcions": [
      "Al desert",
      "A l'aigua",
      "Als llocs freds",
      "Al bosc humit"
    ],
    "resposta_correcta": "Al desert"
  },
  {
    "id": "1r_nat-2_q6",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "nat",
    "tema": "On viuen els animals",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "L'aigua del mar és salada. L'aigua dels rius és dolça.",
    "pregunta": "On viuen els peixos del mar?",
    "opcions": [
      "A l'aigua salada",
      "A l'aigua dolça",
      "A la terra",
      "A l'aire"
    ],
    "resposta_correcta": "A l'aigua salada"
  },
  {
    "id": "1r_nat-2_q7",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "nat",
    "tema": "On viuen els animals",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "L'abella viu en un rusc, el conill en un cau, l'ocell en un niu i el camell al desert.",
    "pregunta": "Relaciona cada animal amb el lloc on viu.",
    "parelles": [
      {
        "a": "Abella",
        "b": "En un rusc"
      },
      {
        "a": "Conill",
        "b": "En un cau"
      },
      {
        "a": "Ocell",
        "b": "En un niu"
      },
      {
        "a": "Camell",
        "b": "Al desert"
      }
    ]
  },
  {
    "id": "1r_nat-2_q8",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "nat",
    "tema": "On viuen els animals",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "L'esquirol viu al bosc. El dofí viu al mar, el camell al desert i l'os polar als llocs molt freds.",
    "pregunta": "Quin d'aquests animals viu al bosc?",
    "opcions": [
      "L'esquirol",
      "El dofí",
      "El camell",
      "L'os polar"
    ],
    "resposta_correcta": "L'esquirol"
  },
  {
    "id": "1r_nat-3_q1",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "nat",
    "tema": "El cicle de vida",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Un pollet surt d'un ou que ha post la gallina.",
    "pregunta": "D'on surt un pollet?",
    "opcions": [
      "D'un ou",
      "D'una llavor",
      "D'una fulla",
      "D'una arrel"
    ],
    "resposta_correcta": "D'un ou"
  },
  {
    "id": "1r_nat-3_q2",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "nat",
    "tema": "El cicle de vida",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Una llavor necessita aigua, llum i terra per créixer.",
    "pregunta": "Què necessita una llavor per créixer?",
    "opcions": [
      "Aigua, llum i terra",
      "Només fosca",
      "Res",
      "Sorra seca"
    ],
    "resposta_correcta": "Aigua, llum i terra"
  },
  {
    "id": "1r_nat-3_q3",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "nat",
    "tema": "El cicle de vida",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Les granotes comencen la seva vida com a capgrossos abans de transformar-se.",
    "pregunta": "Una granota comença sent capgròs.",
    "resposta_correcta": true
  },
  {
    "id": "1r_nat-3_q4",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "nat",
    "tema": "El cicle de vida",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "L'eruga es tanca en un capoll i, quan en surt, és una papallona.",
    "pregunta": "Què es converteix en una papallona?",
    "opcions": [
      "Una eruga",
      "Un peix",
      "Un ocell",
      "Una granota"
    ],
    "resposta_correcta": "Una eruga"
  },
  {
    "id": "1r_nat-3_q5",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "nat",
    "tema": "El cicle de vida",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Primer hi ha la llavor, després creix la planta i després surt la flor.",
    "pregunta": "Quin és l'ordre correcte de creixement d'una planta?",
    "opcions": [
      "Llavor → Planta → Flor",
      "Flor → Llavor → Planta",
      "Planta → Flor → Llavor",
      "Flor → Planta → Llavor"
    ],
    "resposta_correcta": "Llavor → Planta → Flor"
  },
  {
    "id": "1r_nat-3_q6",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "nat",
    "tema": "El cicle de vida",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Aquest és el cicle de vida dels éssers humans.",
    "pregunta": "Els humans neixen, creixen, es fan grans i envelleixen.",
    "resposta_correcta": true
  },
  {
    "id": "1r_nat-3_q7",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "nat",
    "tema": "El cicle de vida",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "De l'ou surt una eruga, l'eruga es tanca en un capoll i del capoll surt la papallona.",
    "pregunta": "Ordena la vida d'una papallona.",
    "elements_ordre_correcte": [
      "Ou",
      "Eruga",
      "Capoll",
      "Papallona"
    ]
  },
  {
    "id": "1r_nat-3_q8",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "nat",
    "tema": "El cicle de vida",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Les tortugues surten d'un ou. El gos, el cavall i el gat neixen de la panxa de la mare.",
    "pregunta": "Quin d'aquests animals surt d'un ou?",
    "opcions": [
      "La tortuga",
      "El gos",
      "El cavall",
      "El gat"
    ],
    "resposta_correcta": "La tortuga"
  },
  {
    "id": "1r_nat-4_q1",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "nat",
    "tema": "El temps i les estacions",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El termòmetre mesura la temperatura: si fa fred o calor.",
    "pregunta": "Quin instrument mesura la temperatura?",
    "opcions": [
      "El termòmetre",
      "El rellotge",
      "La balança",
      "El regle"
    ],
    "resposta_correcta": "El termòmetre"
  },
  {
    "id": "1r_nat-4_q2",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "nat",
    "tema": "El temps i les estacions",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "A la tardor les fulles de molts arbres es tornen grogues i cauen.",
    "pregunta": "A quina estació els arbres es queden sense fulles?",
    "opcions": [
      "Tardor",
      "Estiu",
      "Primavera",
      "Totes"
    ],
    "resposta_correcta": "Tardor"
  },
  {
    "id": "1r_nat-4_q3",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "nat",
    "tema": "El temps i les estacions",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "A l'hivern les temperatures són més baixes que a l'estiu.",
    "pregunta": "A l'hivern sol fer més fred que a l'estiu.",
    "resposta_correcta": true
  },
  {
    "id": "1r_nat-4_q4",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "nat",
    "tema": "El temps i les estacions",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "L'aigua dels mars i dels rius s'evapora, puja i forma els núvols.",
    "pregunta": "Què fa que es formin els núvols?",
    "opcions": [
      "L'aigua que s'evapora",
      "El foc",
      "La terra",
      "Els arbres"
    ],
    "resposta_correcta": "L'aigua que s'evapora"
  },
  {
    "id": "1r_nat-4_q5",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "nat",
    "tema": "El temps i les estacions",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "L'ordre de les estacions és primavera, estiu, tardor i hivern. Just abans de l'estiu ve la primavera.",
    "pregunta": "Quina estació ve just abans de l'estiu?",
    "opcions": [
      "Primavera",
      "Hivern",
      "Tardor",
      "Cap"
    ],
    "resposta_correcta": "Primavera"
  },
  {
    "id": "1r_nat-4_q6",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "nat",
    "tema": "El temps i les estacions",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "A l'hivern fa més fred i és quan és més probable que nevi.",
    "pregunta": "Quan és més probable que nevi?",
    "opcions": [
      "A l'hivern",
      "A l'estiu",
      "A la primavera",
      "Mai"
    ],
    "resposta_correcta": "A l'hivern"
  },
  {
    "id": "1r_nat-4_q7",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "nat",
    "tema": "El temps i les estacions",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "Després de la primavera ve l'estiu, després la tardor i després l'hivern.",
    "pregunta": "Ordena les estacions. Comença per la primavera.",
    "elements_ordre_correcte": [
      "Primavera",
      "Estiu",
      "Tardor",
      "Hivern"
    ]
  },
  {
    "id": "1r_nat-4_q8",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "nat",
    "tema": "El temps i les estacions",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "L'impermeable no deixa passar l'aigua.",
    "pregunta": "Què ens posem per no mullar-nos quan plou?",
    "opcions": [
      "Un impermeable",
      "Un banyador",
      "Unes ulleres de sol",
      "Unes sandàlies"
    ],
    "resposta_correcta": "Un impermeable"
  },
  {
    "id": "1r_nat-5_q1",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "nat",
    "tema": "El cos i els cinc sentits",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Veiem amb els ulls: és el sentit de la vista.",
    "pregunta": "Amb quina part del cos veiem?",
    "opcions": [
      "Amb els ulls",
      "Amb les orelles",
      "Amb el nas",
      "Amb les mans"
    ],
    "resposta_correcta": "Amb els ulls"
  },
  {
    "id": "1r_nat-5_q2",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "nat",
    "tema": "El cos i els cinc sentits",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Tenim cinc sentits: vista, oïda, olfacte, gust i tacte.",
    "pregunta": "Quants sentits tenim?",
    "opcions": [
      "5",
      "3",
      "10",
      "2"
    ],
    "resposta_correcta": "5"
  },
  {
    "id": "1r_nat-5_q3",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "nat",
    "tema": "El cos i els cinc sentits",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "El nas és la part del cos de l'olfacte: amb ell sentim les olors.",
    "pregunta": "Amb el nas sentim les olors.",
    "resposta_correcta": true
  },
  {
    "id": "1r_nat-5_q4",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "nat",
    "tema": "El cos i els cinc sentits",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El gust ens diu si una cosa és dolça, salada o àcida. Ho notem amb la llengua.",
    "pregunta": "Amb quin sentit notem si una sopa és salada?",
    "opcions": [
      "El gust",
      "La vista",
      "L'oïda",
      "El tacte"
    ],
    "resposta_correcta": "El gust"
  },
  {
    "id": "1r_nat-5_q5",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "nat",
    "tema": "El cos i els cinc sentits",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "La música la sentim amb l'oïda, amb les orelles.",
    "pregunta": "Sentim la música amb el tacte.",
    "resposta_correcta": false
  },
  {
    "id": "1r_nat-5_q6",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "nat",
    "tema": "El cos i els cinc sentits",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "Veiem amb els ulls, sentim els sons amb les orelles, les olors amb el nas i tot el que toquem amb la pell.",
    "pregunta": "Relaciona cada sentit amb la part del cos.",
    "parelles": [
      {
        "a": "Vista",
        "b": "Ulls"
      },
      {
        "a": "Oïda",
        "b": "Orelles"
      },
      {
        "a": "Olfacte",
        "b": "Nas"
      },
      {
        "a": "Tacte",
        "b": "Pell"
      }
    ]
  },
  {
    "id": "1r_nat-5_q7",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "nat",
    "tema": "El cos i els cinc sentits",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Ho notem amb la pell. És el sentit del tacte.",
    "pregunta": "Amb què notem si l'aigua és freda o calenta?",
    "opcions": [
      "Amb la pell",
      "Amb els ulls",
      "Amb les orelles",
      "Amb el nas"
    ],
    "resposta_correcta": "Amb la pell"
  },
  {
    "id": "1r_nat-5_q8",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "nat",
    "tema": "El cos i els cinc sentits",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "La llengua ens diu si una cosa és dolça, salada, àcida o amarga.",
    "pregunta": "Quan mengem un gelat, notem el gust amb la llengua.",
    "resposta_correcta": true
  },
  {
    "id": "1r_nat-6_q1",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "nat",
    "tema": "Les plantes",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Les arrels són sota terra.",
    "pregunta": "Quina part de la planta és sota terra?",
    "opcions": [
      "L'arrel",
      "La flor",
      "La fulla",
      "El fruit"
    ],
    "resposta_correcta": "L'arrel"
  },
  {
    "id": "1r_nat-6_q2",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "nat",
    "tema": "Les plantes",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Les arrels aguanten la planta i agafen l'aigua de la terra.",
    "pregunta": "Què fan les arrels?",
    "opcions": [
      "Agafen l'aigua de la terra",
      "Fan flors",
      "Fan olor",
      "Volen"
    ],
    "resposta_correcta": "Agafen l'aigua de la terra"
  },
  {
    "id": "1r_nat-6_q3",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "nat",
    "tema": "Les plantes",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Les plantes neixen, creixen, s'alimenten i fan llavors: són éssers vius.",
    "pregunta": "Les plantes són éssers vius.",
    "resposta_correcta": true
  },
  {
    "id": "1r_nat-6_q4",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "nat",
    "tema": "Les plantes",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "La poma és el fruit de la pomera.",
    "pregunta": "Quina d'aquestes coses és un fruit?",
    "opcions": [
      "La poma",
      "L'arrel",
      "La tija",
      "La fulla"
    ],
    "resposta_correcta": "La poma"
  },
  {
    "id": "1r_nat-6_q5",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "nat",
    "tema": "Les plantes",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Les plantes necessiten llum per viure i créixer.",
    "pregunta": "Una planta pot viure sempre a les fosques, sense llum.",
    "resposta_correcta": false
  },
  {
    "id": "1r_nat-6_q6",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "nat",
    "tema": "Les plantes",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "L'arrel agafa l'aigua, la tija aguanta la planta, les fulles agafen la llum i les flors fan les llavors.",
    "pregunta": "Relaciona cada part de la planta amb el que fa.",
    "parelles": [
      {
        "a": "Arrel",
        "b": "Agafa l'aigua de la terra"
      },
      {
        "a": "Tija",
        "b": "Aguanta les fulles i les flors"
      },
      {
        "a": "Fulla",
        "b": "Agafa la llum del sol"
      },
      {
        "a": "Flor",
        "b": "Fa les llavors"
      }
    ]
  },
  {
    "id": "1r_nat-6_q7",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "nat",
    "tema": "Les plantes",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Les fulles solen ser verdes i agafen la llum del sol.",
    "pregunta": "Quina part de la planta sol ser verda i agafa la llum?",
    "opcions": [
      "La fulla",
      "L'arrel",
      "La flor",
      "La llavor"
    ],
    "resposta_correcta": "La fulla"
  },
  {
    "id": "1r_nat-6_q8",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "nat",
    "tema": "Les plantes",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Les pomes creixen a les branques d'un arbre, la pomera.",
    "pregunta": "Les pomes creixen sota terra.",
    "resposta_correcta": false
  },
  {
    "id": "1r_nat-7_q1",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "nat",
    "tema": "Hàbits saludables",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Ens rentem les mans abans de menjar i després d'anar al lavabo.",
    "pregunta": "Quan ens hem de rentar les mans?",
    "opcions": [
      "Abans de menjar",
      "Només a l'estiu",
      "Mai",
      "Un cop l'any"
    ],
    "resposta_correcta": "Abans de menjar"
  },
  {
    "id": "1r_nat-7_q2",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "nat",
    "tema": "Hàbits saludables",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "La fruita i el pa ens donen energia sana. Les llaminadures i els refrescos tenen massa sucre.",
    "pregunta": "Quin d'aquests esmorzars és més saludable?",
    "opcions": [
      "Fruita i pa amb tomàquet",
      "Llaminadures",
      "Patates de bossa",
      "Un refresc"
    ],
    "resposta_correcta": "Fruita i pa amb tomàquet"
  },
  {
    "id": "1r_nat-7_q3",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "nat",
    "tema": "Hàbits saludables",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Quan dormim, el cos descansa i l'endemà tenim forces.",
    "pregunta": "Dormir bé ens ajuda a estar bé l'endemà.",
    "resposta_correcta": true
  },
  {
    "id": "1r_nat-7_q4",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "nat",
    "tema": "Hàbits saludables",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Ens rentem les dents després de cada àpat perquè no es facin malbé.",
    "pregunta": "Quan ens hem de rentar les dents?",
    "opcions": [
      "Després de cada àpat",
      "Un cop a la setmana",
      "Mai",
      "Només quan anem al dentista"
    ],
    "resposta_correcta": "Després de cada àpat"
  },
  {
    "id": "1r_nat-7_q5",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "nat",
    "tema": "Hàbits saludables",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Córrer, saltar i jugar fa que el cos estigui fort i sa.",
    "pregunta": "Per estar sans és millor no moure's gaire.",
    "resposta_correcta": false
  },
  {
    "id": "1r_nat-7_q6",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "nat",
    "tema": "Hàbits saludables",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "Primer ens mullem les mans, després hi posem sabó, ens esbandim i, al final, ens eixuguem.",
    "pregunta": "Ordena els passos per rentar-nos les mans.",
    "elements_ordre_correcte": [
      "Mullar-nos les mans",
      "Posar-nos sabó",
      "Esbandir-nos",
      "Eixugar-nos"
    ]
  },
  {
    "id": "1r_nat-7_q7",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "nat",
    "tema": "Hàbits saludables",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "L'aigua és la millor beguda quan tenim set.",
    "pregunta": "Què és millor beure quan tenim set?",
    "opcions": [
      "Aigua",
      "Un refresc",
      "Cafè",
      "Un batut de xocolata"
    ],
    "resposta_correcta": "Aigua"
  },
  {
    "id": "1r_nat-7_q8",
    "curs": "1r",
    "cicle": "inicial",
    "materia": "nat",
    "tema": "Hàbits saludables",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Les pantalles fan que costi més adormir-se. És millor mirar un conte i anar a dormir d'hora.",
    "pregunta": "Per dormir bé, és bo mirar la tauleta al llit fins tard.",
    "resposta_correcta": false
  },
  {
    "id": "4t_mat-1_q1",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "mat",
    "tema": "Nombres fins a 999.999",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quin és el valor posicional del 7 en el nombre 47.208?",
    "opcions": [
      "Unitats de miler",
      "Centenes",
      "Desenes de miler",
      "Unitats"
    ],
    "resposta_correcta": "Unitats de miler"
  },
  {
    "id": "4t_mat-1_q2",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "mat",
    "tema": "Nombres fins a 999.999",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Com s'escriu amb xifres «trenta-quatre mil dos-cents setze»?",
    "opcions": [
      "34.216",
      "34.126",
      "3.416",
      "340.216"
    ],
    "resposta_correcta": "34.216"
  },
  {
    "id": "4t_mat-1_q3",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "mat",
    "tema": "Nombres fins a 999.999",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "12.435 és més gran que 12.345.",
    "pregunta": "El nombre 12.345 és més gran que 12.435.",
    "resposta_correcta": false
  },
  {
    "id": "4t_mat-1_q4",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "mat",
    "tema": "Nombres fins a 999.999",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quin nombre és el més gran?",
    "opcions": [
      "45.982",
      "45.928",
      "45.899",
      "45.980"
    ],
    "resposta_correcta": "45.982"
  },
  {
    "id": "4t_mat-1_q5",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "mat",
    "tema": "Nombres fins a 999.999",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Escriu amb xifres el nombre «vuit mil noranta».",
    "resposta_correcta": "8090",
    "respostes_acceptades": [
      "8090",
      "8.090"
    ]
  },
  {
    "id": "4t_mat-1_q6",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "mat",
    "tema": "Nombres fins a 999.999",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Arrodoneix 4.678 a la centena més propera.",
    "opcions": [
      "4.700",
      "4.600",
      "4.680",
      "5.000"
    ],
    "resposta_correcta": "4.700"
  },
  {
    "id": "4t_mat-1_q7",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "mat",
    "tema": "Nombres fins a 999.999",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quantes desenes hi ha en 350?",
    "opcions": [
      "35",
      "350",
      "3",
      "5"
    ],
    "resposta_correcta": "35"
  },
  {
    "id": "4t_mat-1_q8",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "mat",
    "tema": "Nombres fins a 999.999",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Relaciona cada nombre escrit amb lletres amb les seves xifres.",
    "parelles": [
      {
        "a": "Quatre mil",
        "b": "4.000"
      },
      {
        "a": "Deu mil cinc-cents",
        "b": "10.500"
      },
      {
        "a": "Dos-cents tres",
        "b": "203"
      },
      {
        "a": "Setanta mil",
        "b": "70.000"
      }
    ]
  },
  {
    "id": "4t_mat-2_q1",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "mat",
    "tema": "Suma i resta",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "4.325 + 1.876 = ?",
    "resposta_correcta": "6201",
    "respostes_acceptades": [
      "6201",
      "6.201"
    ]
  },
  {
    "id": "4t_mat-2_q2",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "mat",
    "tema": "Suma i resta",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "9.004 − 2.568 = ?",
    "resposta_correcta": "6436",
    "respostes_acceptades": [
      "6436",
      "6.436"
    ]
  },
  {
    "id": "4t_mat-2_q3",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "mat",
    "tema": "Suma i resta",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "En Marc té 245 cromos i en compra 178 més. Quants cromos té ara?",
    "opcions": [
      "423",
      "413",
      "433",
      "313"
    ],
    "resposta_correcta": "423"
  },
  {
    "id": "4t_mat-2_q4",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "mat",
    "tema": "Suma i resta",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Vendre suma diners (600 + 235) i el lloguer en resta (− 90).",
    "pregunta": "Una botiga tenia 600 € a la caixa. Ven productes per 235 € i gasta 90 € en lloguer. Quants diners hi ha ara a la caixa?",
    "opcions": [
      "745 €",
      "275 €",
      "925 €",
      "455 €"
    ],
    "resposta_correcta": "745 €"
  },
  {
    "id": "4t_mat-2_q5",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "mat",
    "tema": "Suma i resta",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Si sumem i després restem la mateixa quantitat, tornem al nombre inicial.",
    "pregunta": "La resta és l'operació inversa de la suma.",
    "resposta_correcta": true
  },
  {
    "id": "4t_mat-2_q6",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "mat",
    "tema": "Suma i resta",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quin és el resultat de 999 + 1?",
    "opcions": [
      "1.000",
      "990",
      "1.090",
      "900"
    ],
    "resposta_correcta": "1.000"
  },
  {
    "id": "4t_mat-2_q7",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "mat",
    "tema": "Suma i resta",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "7.200 − 3.450 = ?",
    "resposta_correcta": "3750",
    "respostes_acceptades": [
      "3750",
      "3.750"
    ]
  },
  {
    "id": "4t_mat-2_q8",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "mat",
    "tema": "Suma i resta",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Ordena aquests nombres de més petit a més gran.",
    "elements_ordre_correcte": [
      "120",
      "450",
      "980",
      "1.200"
    ]
  },
  {
    "id": "4t_mat-3_q1",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "mat",
    "tema": "Multiplicació",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "7 × 8 = ?",
    "opcions": [
      "56",
      "54",
      "64",
      "48"
    ],
    "resposta_correcta": "56"
  },
  {
    "id": "4t_mat-3_q2",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "mat",
    "tema": "Multiplicació",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "9 × 6 = ?",
    "opcions": [
      "54",
      "45",
      "56",
      "63"
    ],
    "resposta_correcta": "54"
  },
  {
    "id": "4t_mat-3_q3",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "mat",
    "tema": "Multiplicació",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "124 × 3 = ?",
    "resposta_correcta": "372",
    "respostes_acceptades": [
      "372"
    ]
  },
  {
    "id": "4t_mat-3_q4",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "mat",
    "tema": "Multiplicació",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "En una caixa hi ha 12 pomes. Quantes pomes hi ha en 15 caixes?",
    "opcions": [
      "180",
      "170",
      "190",
      "160"
    ],
    "resposta_correcta": "180"
  },
  {
    "id": "4t_mat-3_q5",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "mat",
    "tema": "Multiplicació",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Per exemple, 23 × 10 = 230.",
    "pregunta": "Multiplicar un nombre enter per 10 és afegir un zero al final del nombre.",
    "resposta_correcta": true
  },
  {
    "id": "4t_mat-3_q6",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "mat",
    "tema": "Multiplicació",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "45 × 20 = ?",
    "resposta_correcta": "900",
    "respostes_acceptades": [
      "900"
    ]
  },
  {
    "id": "4t_mat-3_q7",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "mat",
    "tema": "Multiplicació",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quin és el resultat de 8 × 0?",
    "opcions": [
      "0",
      "8",
      "80",
      "1"
    ],
    "resposta_correcta": "0"
  },
  {
    "id": "4t_mat-3_q8",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "mat",
    "tema": "Multiplicació",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Relaciona cada multiplicació amb el seu resultat.",
    "parelles": [
      {
        "a": "6 × 7",
        "b": "42"
      },
      {
        "a": "8 × 9",
        "b": "72"
      },
      {
        "a": "5 × 5",
        "b": "25"
      },
      {
        "a": "4 × 6",
        "b": "24"
      }
    ]
  },
  {
    "id": "4t_mat-4_q1",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "mat",
    "tema": "Divisió",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "84 : 4 = ?",
    "resposta_correcta": "21",
    "respostes_acceptades": [
      "21"
    ]
  },
  {
    "id": "4t_mat-4_q2",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "mat",
    "tema": "Divisió",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "45 : 9 = ?",
    "opcions": [
      "5",
      "6",
      "4",
      "9"
    ],
    "resposta_correcta": "5"
  },
  {
    "id": "4t_mat-4_q3",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "mat",
    "tema": "Divisió",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Reparteixo 72 caramels entre 8 nens i nenes. Quants en toquen a cadascú?",
    "opcions": [
      "9",
      "8",
      "7",
      "10"
    ],
    "resposta_correcta": "9"
  },
  {
    "id": "4t_mat-4_q4",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "mat",
    "tema": "Divisió",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "El residu ha de ser més petit que el divisor, no el doble ni més gran.",
    "pregunta": "En una divisió, el residu ha de ser el doble del divisor.",
    "resposta_correcta": false
  },
  {
    "id": "4t_mat-4_q5",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "mat",
    "tema": "Divisió",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "96 : 6 = ?",
    "resposta_correcta": "16",
    "respostes_acceptades": [
      "16"
    ]
  },
  {
    "id": "4t_mat-4_q6",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "mat",
    "tema": "Divisió",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quin és el divisor a l'operació 63 : 7 = 9?",
    "opcions": [
      "7",
      "9",
      "63",
      "0"
    ],
    "resposta_correcta": "7"
  },
  {
    "id": "4t_mat-4_q7",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "mat",
    "tema": "Divisió",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "100 : 5 = ?",
    "opcions": [
      "20",
      "25",
      "15",
      "10"
    ],
    "resposta_correcta": "20"
  },
  {
    "id": "4t_mat-4_q8",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "mat",
    "tema": "Divisió",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Relaciona cada divisió amb el seu quocient.",
    "parelles": [
      {
        "a": "36 : 6",
        "b": "6"
      },
      {
        "a": "49 : 7",
        "b": "7"
      },
      {
        "a": "81 : 9",
        "b": "9"
      },
      {
        "a": "64 : 8",
        "b": "8"
      }
    ]
  },
  {
    "id": "4t_mat-5_q1",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "mat",
    "tema": "Fraccions i decimals",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quina fracció representa la meitat d'un pastís?",
    "opcions": [
      "1/2",
      "1/4",
      "2/1",
      "1/3"
    ],
    "resposta_correcta": "1/2"
  },
  {
    "id": "4t_mat-5_q2",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "mat",
    "tema": "Fraccions i decimals",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "En una pizza tallada en 8 trossos, si en menges 3, quina fracció has menjat?",
    "opcions": [
      "3/8",
      "8/3",
      "3/5",
      "5/8"
    ],
    "resposta_correcta": "3/8"
  },
  {
    "id": "4t_mat-5_q3",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "mat",
    "tema": "Fraccions i decimals",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Una unitat partida en dues parts iguals, 0,5 i 1/2, representa la meitat.",
    "pregunta": "0,5 és el mateix que 1/2.",
    "resposta_correcta": true
  },
  {
    "id": "4t_mat-5_q4",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "mat",
    "tema": "Fraccions i decimals",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quin nombre decimal representa «tres unitats i quatre dècimes»?",
    "opcions": [
      "3,4",
      "3,04",
      "34",
      "0,34"
    ],
    "resposta_correcta": "3,4"
  },
  {
    "id": "4t_mat-5_q5",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "mat",
    "tema": "Fraccions i decimals",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quina fracció és més gran: 1/3 o 1/5?",
    "opcions": [
      "1/3",
      "1/5",
      "Són iguals",
      "Cap de les dues"
    ],
    "resposta_correcta": "1/3"
  },
  {
    "id": "4t_mat-5_q6",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "mat",
    "tema": "Fraccions i decimals",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Escriu en xifres «cinc dècimes» com a nombre decimal.",
    "resposta_correcta": "0,5",
    "respostes_acceptades": [
      "0,5",
      "0.5"
    ]
  },
  {
    "id": "4t_mat-5_q7",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "mat",
    "tema": "Fraccions i decimals",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "2/4 és equivalent a...",
    "opcions": [
      "1/2",
      "1/4",
      "2/8",
      "3/4"
    ],
    "resposta_correcta": "1/2"
  },
  {
    "id": "4t_mat-5_q8",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "mat",
    "tema": "Fraccions i decimals",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Relaciona cada fracció amb el seu decimal.",
    "parelles": [
      {
        "a": "1/2",
        "b": "0,5"
      },
      {
        "a": "1/4",
        "b": "0,25"
      },
      {
        "a": "3/4",
        "b": "0,75"
      },
      {
        "a": "1/10",
        "b": "0,1"
      }
    ]
  },
  {
    "id": "4t_mat-6_q1",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "mat",
    "tema": "Mesures i geometria",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quants centímetres té un metre?",
    "opcions": [
      "100",
      "10",
      "1.000",
      "50"
    ],
    "resposta_correcta": "100"
  },
  {
    "id": "4t_mat-6_q2",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "mat",
    "tema": "Mesures i geometria",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quin instrument es fa servir per mesurar angles?",
    "opcions": [
      "El transportador d'angles",
      "El regle",
      "La balança",
      "El rellotge"
    ],
    "resposta_correcta": "El transportador d'angles"
  },
  {
    "id": "4t_mat-6_q3",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "mat",
    "tema": "Mesures i geometria",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Calcula el perímetre d'un quadrat de costat 5 cm (en cm).",
    "resposta_correcta": "20",
    "respostes_acceptades": [
      "20"
    ]
  },
  {
    "id": "4t_mat-6_q4",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "mat",
    "tema": "Mesures i geometria",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quants grams té un quilogram?",
    "opcions": [
      "1.000",
      "100",
      "10",
      "10.000"
    ],
    "resposta_correcta": "1.000"
  },
  {
    "id": "4t_mat-6_q5",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "mat",
    "tema": "Mesures i geometria",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Un angle recte mesura 90°; un angle de 180° és un angle pla.",
    "pregunta": "Un angle recte mesura 180°.",
    "resposta_correcta": false
  },
  {
    "id": "4t_mat-6_q6",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "mat",
    "tema": "Mesures i geometria",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quina figura té tres costats?",
    "opcions": [
      "El triangle",
      "El quadrat",
      "El pentàgon",
      "L'hexàgon"
    ],
    "resposta_correcta": "El triangle"
  },
  {
    "id": "4t_mat-6_q7",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "mat",
    "tema": "Mesures i geometria",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Calcula l'àrea d'un rectangle de 4 cm de base i 3 cm d'alçada (en cm²).",
    "resposta_correcta": "12",
    "respostes_acceptades": [
      "12"
    ]
  },
  {
    "id": "4t_mat-6_q8",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "mat",
    "tema": "Mesures i geometria",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Ordena aquestes longituds de la més petita a la més gran.",
    "elements_ordre_correcte": [
      "5 mm",
      "5 cm",
      "5 dm",
      "5 m"
    ]
  },
  {
    "id": "4t_cat-1_q1",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cat",
    "tema": "Ortografia: dígrafs",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quina paraula porta l·l (ela geminada)?",
    "opcions": [
      "novel·la",
      "cavall",
      "milió",
      "carrer"
    ],
    "resposta_correcta": "novel·la"
  },
  {
    "id": "4t_cat-1_q2",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cat",
    "tema": "Ortografia: dígrafs",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Com s'escriu correctament el mes que ve després de l'abril?",
    "opcions": [
      "maig",
      "matx",
      "maitx",
      "mag"
    ],
    "resposta_correcta": "maig"
  },
  {
    "id": "4t_cat-1_q3",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cat",
    "tema": "Ortografia: dígrafs",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "«Any» s'escriu amb el dígraf ny.",
    "pregunta": "La paraula «any» s'escriu amb ny.",
    "resposta_correcta": true
  },
  {
    "id": "4t_cat-1_q4",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cat",
    "tema": "Ortografia: dígrafs",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quina paraula està ben escrita?",
    "opcions": [
      "cel·la",
      "cela",
      "cel.la",
      "cella"
    ],
    "resposta_correcta": "cel·la"
  },
  {
    "id": "4t_cat-1_q5",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cat",
    "tema": "Ortografia: dígrafs",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Com sona el dígraf l·l?",
    "opcions": [
      "Es pronuncien les dues eles",
      "Sona com una ela sola",
      "Sona com una ena",
      "No es pronuncia"
    ],
    "resposta_correcta": "Es pronuncien les dues eles"
  },
  {
    "id": "4t_cat-1_q6",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cat",
    "tema": "Ortografia: dígrafs",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quina paraula NO porta erra doble (rr)?",
    "opcions": [
      "cotxe",
      "carro",
      "terra",
      "gorra"
    ],
    "resposta_correcta": "cotxe"
  },
  {
    "id": "4t_cat-1_q7",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cat",
    "tema": "Ortografia: dígrafs",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quina paraula porta ny?",
    "opcions": [
      "canya",
      "cana",
      "cania",
      "cañia"
    ],
    "resposta_correcta": "canya"
  },
  {
    "id": "4t_cat-1_q8",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cat",
    "tema": "Ortografia: dígrafs",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Ordena les paraules per formar una frase.",
    "elements_ordre_correcte": [
      "El",
      "gat",
      "dorm",
      "a",
      "la",
      "cadira"
    ]
  },
  {
    "id": "4t_cat-2_q1",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cat",
    "tema": "Accentuació i síl·labes",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quina paraula porta accent obert (è)?",
    "opcions": [
      "cafè",
      "més",
      "també",
      "número"
    ],
    "resposta_correcta": "cafè"
  },
  {
    "id": "4t_cat-2_q2",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cat",
    "tema": "Accentuació i síl·labes",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quina d'aquestes paraules és aguda (l'accent tònic va a l'última síl·laba)?",
    "opcions": [
      "camió",
      "taula",
      "cadira",
      "arbre"
    ],
    "resposta_correcta": "camió"
  },
  {
    "id": "4t_cat-2_q3",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cat",
    "tema": "Accentuació i síl·labes",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Només porten accent gràfic les paraules que ho necessiten segons les regles d'accentuació, no segons el nombre de síl·labes.",
    "pregunta": "Les paraules catalanes porten accent gràfic quan tenen més de cinc síl·labes.",
    "resposta_correcta": false
  },
  {
    "id": "4t_cat-2_q4",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cat",
    "tema": "Accentuació i síl·labes",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quina és la síl·laba tònica de la paraula «pàgina»?",
    "opcions": [
      "PÀ (primera)",
      "GI (segona)",
      "NA (tercera)"
    ],
    "resposta_correcta": "PÀ (primera)"
  },
  {
    "id": "4t_cat-2_q5",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cat",
    "tema": "Accentuació i síl·labes",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quantes síl·labes té la paraula «biblioteca»?",
    "opcions": [
      "5",
      "4",
      "6",
      "3"
    ],
    "resposta_correcta": "5"
  },
  {
    "id": "4t_cat-2_q6",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cat",
    "tema": "Accentuació i síl·labes",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quina paraula és plana (l'accent va a la penúltima síl·laba)?",
    "opcions": [
      "taula",
      "camió",
      "sofà",
      "ordinador"
    ],
    "resposta_correcta": "taula"
  },
  {
    "id": "4t_cat-2_q7",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cat",
    "tema": "Accentuació i síl·labes",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quina paraula porta accent diacrític per diferenciar-se d'una altra amb el mateix so?",
    "opcions": [
      "món",
      "casa",
      "llibre",
      "cadira"
    ],
    "resposta_correcta": "món"
  },
  {
    "id": "4t_cat-2_q8",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cat",
    "tema": "Accentuació i síl·labes",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Relaciona cada paraula amb el nombre de síl·labes que té.",
    "parelles": [
      {
        "a": "Sol",
        "b": "1"
      },
      {
        "a": "Taula",
        "b": "2"
      },
      {
        "a": "Ordinador",
        "b": "4"
      },
      {
        "a": "Biblioteca",
        "b": "5"
      }
    ]
  },
  {
    "id": "4t_cat-3_q1",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cat",
    "tema": "Gramàtica: nom, adjectiu i verb",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quina paraula és un nom (substantiu)?",
    "opcions": [
      "gos",
      "córrer",
      "ràpid",
      "molt"
    ],
    "resposta_correcta": "gos"
  },
  {
    "id": "4t_cat-3_q2",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cat",
    "tema": "Gramàtica: nom, adjectiu i verb",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quina paraula és un adjectiu?",
    "opcions": [
      "bonic",
      "casa",
      "cantar",
      "amb"
    ],
    "resposta_correcta": "bonic"
  },
  {
    "id": "4t_cat-3_q3",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cat",
    "tema": "Gramàtica: nom, adjectiu i verb",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "A la frase «El gat negre dorm», quina paraula és el verb?",
    "opcions": [
      "dorm",
      "gat",
      "negre",
      "el"
    ],
    "resposta_correcta": "dorm"
  },
  {
    "id": "4t_cat-3_q4",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cat",
    "tema": "Gramàtica: nom, adjectiu i verb",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quin determinant acompanya un nom femení plural?",
    "opcions": [
      "les",
      "el",
      "els",
      "un"
    ],
    "resposta_correcta": "les"
  },
  {
    "id": "4t_cat-3_q5",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cat",
    "tema": "Gramàtica: nom, adjectiu i verb",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "L'adjectiu concorda en gènere i nombre amb el nom que acompanya, no amb el verb.",
    "pregunta": "L'adjectiu concorda en gènere i nombre amb el verb.",
    "resposta_correcta": false
  },
  {
    "id": "4t_cat-3_q6",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cat",
    "tema": "Gramàtica: nom, adjectiu i verb",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quin és el plural de «flor»?",
    "opcions": [
      "flors",
      "flores",
      "flor",
      "florns"
    ],
    "resposta_correcta": "flors"
  },
  {
    "id": "4t_cat-3_q7",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cat",
    "tema": "Gramàtica: nom, adjectiu i verb",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quina paraula és un article?",
    "opcions": [
      "la",
      "casa",
      "gran",
      "córrer"
    ],
    "resposta_correcta": "la"
  },
  {
    "id": "4t_cat-3_q8",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cat",
    "tema": "Gramàtica: nom, adjectiu i verb",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Ordena les paraules per formar una frase.",
    "elements_ordre_correcte": [
      "La",
      "nena",
      "llegeix",
      "un",
      "conte"
    ]
  },
  {
    "id": "4t_cat-4_q1",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cat",
    "tema": "Sinònims i antònims",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quin és un sinònim de «content»?",
    "opcions": [
      "alegre",
      "trist",
      "cansat",
      "enfadat"
    ],
    "resposta_correcta": "alegre"
  },
  {
    "id": "4t_cat-4_q2",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cat",
    "tema": "Sinònims i antònims",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quin és l'antònim de «gran»?",
    "opcions": [
      "petit",
      "alt",
      "fort",
      "ample"
    ],
    "resposta_correcta": "petit"
  },
  {
    "id": "4t_cat-4_q3",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cat",
    "tema": "Sinònims i antònims",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quin és un sinònim de «ràpid»?",
    "opcions": [
      "veloç",
      "lent",
      "petit",
      "fosc"
    ],
    "resposta_correcta": "veloç"
  },
  {
    "id": "4t_cat-4_q4",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cat",
    "tema": "Sinònims i antònims",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quin és l'antònim de «dia»?",
    "opcions": [
      "nit",
      "sol",
      "matí",
      "tarda"
    ],
    "resposta_correcta": "nit"
  },
  {
    "id": "4t_cat-4_q5",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cat",
    "tema": "Sinònims i antònims",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quin és un sinònim de «bonic»?",
    "opcions": [
      "maco",
      "lleig",
      "vell",
      "petit"
    ],
    "resposta_correcta": "maco"
  },
  {
    "id": "4t_cat-4_q6",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cat",
    "tema": "Sinònims i antònims",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "«Fosc» i «clar» tenen significats oposats.",
    "pregunta": "«Fosc» i «clar» són antònims.",
    "resposta_correcta": true
  },
  {
    "id": "4t_cat-4_q7",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cat",
    "tema": "Sinònims i antònims",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quin és l'antònim d'«obrir»?",
    "opcions": [
      "tancar",
      "entrar",
      "sortir",
      "pujar"
    ],
    "resposta_correcta": "tancar"
  },
  {
    "id": "4t_cat-4_q8",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cat",
    "tema": "Sinònims i antònims",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Relaciona cada paraula amb el seu sinònim.",
    "parelles": [
      {
        "a": "Content",
        "b": "Alegre"
      },
      {
        "a": "Ràpid",
        "b": "Veloç"
      },
      {
        "a": "Bonic",
        "b": "Maco"
      },
      {
        "a": "Gran",
        "b": "Enorme"
      }
    ]
  },
  {
    "id": "4t_cat-5_q1",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cat",
    "tema": "Comprensió i puntuació",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quin signe de puntuació es fa servir al final d'una pregunta?",
    "opcions": [
      "?",
      ".",
      ",",
      ";"
    ],
    "resposta_correcta": "?"
  },
  {
    "id": "4t_cat-5_q2",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cat",
    "tema": "Comprensió i puntuació",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quin signe s'utilitza per separar elements d'una llista dins una frase?",
    "opcions": [
      "la coma (,)",
      "el punt (.)",
      "l'interrogant (?)",
      "el guió (-)"
    ],
    "resposta_correcta": "la coma (,)"
  },
  {
    "id": "4t_cat-5_q3",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cat",
    "tema": "Comprensió i puntuació",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "El punt (.) indica el final de la frase; la coma (,) separa elements dins la frase.",
    "pregunta": "Una coma (,) indica que la frase ha acabat.",
    "resposta_correcta": false
  },
  {
    "id": "4t_cat-5_q4",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cat",
    "tema": "Comprensió i puntuació",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quin signe s'utilitza al final d'una frase exclamativa?",
    "opcions": [
      "!",
      "?",
      ".",
      ":"
    ],
    "resposta_correcta": "!"
  },
  {
    "id": "4t_cat-5_q5",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cat",
    "tema": "Comprensió i puntuació",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quina és la funció dels dos punts (:) abans d'una llista?",
    "opcions": [
      "Introduir una enumeració",
      "Acabar la frase",
      "Fer una pregunta",
      "Separar paràgrafs"
    ],
    "resposta_correcta": "Introduir una enumeració"
  },
  {
    "id": "4t_cat-5_q6",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cat",
    "tema": "Comprensió i puntuació",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "On has de posar majúscula sempre?",
    "opcions": [
      "A l'inici de frase",
      "Al mig de la paraula",
      "Al final de la frase",
      "Mai"
    ],
    "resposta_correcta": "A l'inici de frase"
  },
  {
    "id": "4t_cat-5_q7",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cat",
    "tema": "Comprensió i puntuació",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quin signe indica que algú parla en un diàleg?",
    "opcions": [
      "el guió (—)",
      "la coma (,)",
      "l'interrogant (?)",
      "el punt (.)"
    ],
    "resposta_correcta": "el guió (—)"
  },
  {
    "id": "4t_cat-5_q8",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cat",
    "tema": "Comprensió i puntuació",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Ordena les paraules per formar una frase.",
    "elements_ordre_correcte": [
      "El",
      "meu",
      "gos",
      "es",
      "diu",
      "Rex"
    ]
  },
  {
    "id": "4t_cas-1_q1",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cas",
    "tema": "Ortografía: b, v y h",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "¿Cómo se escribe correctamente?",
    "opcions": [
      "árbol",
      "árvol",
      "albol",
      "álbol"
    ],
    "resposta_correcta": "árbol"
  },
  {
    "id": "4t_cas-1_q2",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cas",
    "tema": "Ortografía: b, v y h",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "¿Qué letra es muda al principio de «huevo»?",
    "opcions": [
      "la h",
      "la u",
      "la e",
      "la v"
    ],
    "resposta_correcta": "la h"
  },
  {
    "id": "4t_cas-1_q3",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cas",
    "tema": "Ortografía: b, v y h",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "«Jirafa» se escribe con j, no con g.",
    "pregunta": "La palabra «jirafa» se escribe con g.",
    "resposta_correcta": false
  },
  {
    "id": "4t_cas-1_q4",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cas",
    "tema": "Ortografía: b, v y h",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "¿Cuál de estas palabras está bien escrita?",
    "opcions": [
      "coger",
      "cojer",
      "coyer",
      "cojel"
    ],
    "resposta_correcta": "coger"
  },
  {
    "id": "4t_cas-1_q5",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cas",
    "tema": "Ortografía: b, v y h",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Completa: «El pájaro vuela por el ___.»",
    "resposta_correcta": "cielo",
    "respostes_acceptades": [
      "cielo",
      "aire"
    ]
  },
  {
    "id": "4t_cas-1_q6",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cas",
    "tema": "Ortografía: b, v y h",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "¿Cuál de estas palabras se escribe con v?",
    "opcions": [
      "ventana",
      "bonito",
      "burro",
      "abrigo"
    ],
    "resposta_correcta": "ventana"
  },
  {
    "id": "4t_cas-1_q7",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cas",
    "tema": "Ortografía: b, v y h",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Ordena las palabras para formar una frase.",
    "elements_ordre_correcte": [
      "El",
      "perro",
      "ladra",
      "fuerte"
    ]
  },
  {
    "id": "4t_cas-1_q8",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cas",
    "tema": "Ortografía: b, v y h",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Relaciona cada palabra en singular con su plural.",
    "parelles": [
      {
        "a": "Flor",
        "b": "Flores"
      },
      {
        "a": "Lápiz",
        "b": "Lápices"
      },
      {
        "a": "Pez",
        "b": "Peces"
      },
      {
        "a": "Luz",
        "b": "Luces"
      }
    ]
  },
  {
    "id": "4t_cas-2_q1",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cas",
    "tema": "Gramática: sustantivo, adjetivo y verbo",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "¿Cuál de estas palabras es un sustantivo?",
    "opcions": [
      "perro",
      "correr",
      "bonito",
      "con"
    ],
    "resposta_correcta": "perro"
  },
  {
    "id": "4t_cas-2_q2",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cas",
    "tema": "Gramática: sustantivo, adjetivo y verbo",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "¿Cuál de estas palabras es un adjetivo?",
    "opcions": [
      "alto",
      "casa",
      "comer",
      "muy"
    ],
    "resposta_correcta": "alto"
  },
  {
    "id": "4t_cas-2_q3",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cas",
    "tema": "Gramática: sustantivo, adjetivo y verbo",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "En la frase «El niño come manzanas», ¿cuál es el verbo?",
    "opcions": [
      "come",
      "niño",
      "manzanas",
      "el"
    ],
    "resposta_correcta": "come"
  },
  {
    "id": "4t_cas-2_q4",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cas",
    "tema": "Gramática: sustantivo, adjetivo y verbo",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "El adjetivo debe concordar en género y número con el sustantivo al que acompaña.",
    "pregunta": "El adjetivo concuerda en género y número con el sustantivo.",
    "resposta_correcta": true
  },
  {
    "id": "4t_cas-2_q5",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cas",
    "tema": "Gramática: sustantivo, adjetivo y verbo",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Escribe el plural de «flor».",
    "resposta_correcta": "flores",
    "respostes_acceptades": [
      "flores"
    ]
  },
  {
    "id": "4t_cas-2_q6",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cas",
    "tema": "Gramática: sustantivo, adjetivo y verbo",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "¿Cuál de estas palabras es un artículo?",
    "opcions": [
      "la",
      "casa",
      "gran",
      "correr"
    ],
    "resposta_correcta": "la"
  },
  {
    "id": "4t_cas-2_q7",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cas",
    "tema": "Gramática: sustantivo, adjetivo y verbo",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Ordena las palabras para formar una frase.",
    "elements_ordre_correcte": [
      "La",
      "gata",
      "negra",
      "duerme"
    ]
  },
  {
    "id": "4t_cas-2_q8",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cas",
    "tema": "Gramática: sustantivo, adjetivo y verbo",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Relaciona cada palabra con su categoría gramatical.",
    "parelles": [
      {
        "a": "Casa",
        "b": "Sustantivo"
      },
      {
        "a": "Bonito",
        "b": "Adjetivo"
      },
      {
        "a": "Saltar",
        "b": "Verbo"
      },
      {
        "a": "Rápidamente",
        "b": "Adverbio"
      }
    ]
  },
  {
    "id": "4t_cas-3_q1",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cas",
    "tema": "Acentuación: agudas, llanas y esdrújulas",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "¿Cómo se llaman las palabras que llevan el acento en la última sílaba?",
    "opcions": [
      "agudas",
      "llanas",
      "esdrújulas",
      "sobresdrújulas"
    ],
    "resposta_correcta": "agudas"
  },
  {
    "id": "4t_cas-3_q2",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cas",
    "tema": "Acentuación: agudas, llanas y esdrújulas",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "¿Cuál de estas palabras es esdrújula?",
    "opcions": [
      "página",
      "camión",
      "pared",
      "reloj"
    ],
    "resposta_correcta": "página"
  },
  {
    "id": "4t_cas-3_q3",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cas",
    "tema": "Acentuación: agudas, llanas y esdrújulas",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "«Árbol» es llana (grave) porque el acento cae en la penúltima sílaba (ár-bol).",
    "pregunta": "La palabra «árbol» es aguda.",
    "resposta_correcta": false
  },
  {
    "id": "4t_cas-3_q4",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cas",
    "tema": "Acentuación: agudas, llanas y esdrújulas",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "¿Cuántas sílabas tiene la palabra «mariposa»?",
    "opcions": [
      "4",
      "3",
      "5",
      "2"
    ],
    "resposta_correcta": "4"
  },
  {
    "id": "4t_cas-3_q5",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cas",
    "tema": "Acentuación: agudas, llanas y esdrújulas",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "¿Cuántas sílabas tiene la palabra «sol»? Escribe el número.",
    "resposta_correcta": "1",
    "respostes_acceptades": [
      "1"
    ]
  },
  {
    "id": "4t_cas-3_q6",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cas",
    "tema": "Acentuación: agudas, llanas y esdrújulas",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "¿Cuál de estas palabras es aguda?",
    "opcions": [
      "camión",
      "mesa",
      "música",
      "lápiz"
    ],
    "resposta_correcta": "camión"
  },
  {
    "id": "4t_cas-3_q7",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cas",
    "tema": "Acentuación: agudas, llanas y esdrújulas",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Ordena estas palabras de menos a más sílabas.",
    "elements_ordre_correcte": [
      "sol",
      "casa",
      "ventana",
      "mariposa"
    ]
  },
  {
    "id": "4t_cas-3_q8",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cas",
    "tema": "Acentuación: agudas, llanas y esdrújulas",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Relaciona cada palabra con su tipo de acentuación.",
    "parelles": [
      {
        "a": "Camión",
        "b": "Aguda"
      },
      {
        "a": "Mesa",
        "b": "Llana"
      },
      {
        "a": "Música",
        "b": "Esdrújula"
      }
    ]
  },
  {
    "id": "4t_cas-4_q1",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cas",
    "tema": "Sinónimos y antónimos",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "¿Cuál es un sinónimo de «contento»?",
    "opcions": [
      "alegre",
      "triste",
      "cansado",
      "enfadado"
    ],
    "resposta_correcta": "alegre"
  },
  {
    "id": "4t_cas-4_q2",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cas",
    "tema": "Sinónimos y antónimos",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "¿Cuál es el antónimo de «grande»?",
    "opcions": [
      "pequeño",
      "alto",
      "fuerte",
      "ancho"
    ],
    "resposta_correcta": "pequeño"
  },
  {
    "id": "4t_cas-4_q3",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cas",
    "tema": "Sinónimos y antónimos",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "¿Cuál es un sinónimo de «rápido»?",
    "opcions": [
      "veloz",
      "lento",
      "pequeño",
      "oscuro"
    ],
    "resposta_correcta": "veloz"
  },
  {
    "id": "4t_cas-4_q4",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cas",
    "tema": "Sinónimos y antónimos",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "«Oscuro» y «claro» tienen significados opuestos.",
    "pregunta": "«Oscuro» y «claro» son antónimos.",
    "resposta_correcta": true
  },
  {
    "id": "4t_cas-4_q5",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cas",
    "tema": "Sinónimos y antónimos",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Escribe un antónimo de «abrir».",
    "resposta_correcta": "cerrar",
    "respostes_acceptades": [
      "cerrar"
    ]
  },
  {
    "id": "4t_cas-4_q6",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cas",
    "tema": "Sinónimos y antónimos",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "¿Cuál es el antónimo de «subir»?",
    "opcions": [
      "bajar",
      "correr",
      "saltar",
      "andar"
    ],
    "resposta_correcta": "bajar"
  },
  {
    "id": "4t_cas-4_q7",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cas",
    "tema": "Sinónimos y antónimos",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Ordena las palabras para formar una frase.",
    "elements_ordre_correcte": [
      "El",
      "sol",
      "brilla",
      "mucho"
    ]
  },
  {
    "id": "4t_cas-4_q8",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cas",
    "tema": "Sinónimos y antónimos",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Relaciona cada palabra con su sinónimo.",
    "parelles": [
      {
        "a": "Bonito",
        "b": "Hermoso"
      },
      {
        "a": "Feliz",
        "b": "Contento"
      },
      {
        "a": "Veloz",
        "b": "Rápido"
      },
      {
        "a": "Enorme",
        "b": "Grande"
      }
    ]
  },
  {
    "id": "4t_cas-5_q1",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cas",
    "tema": "Comprensión y puntuación",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "¿Qué signo se usa al final de una pregunta?",
    "opcions": [
      "?",
      ".",
      ",",
      ";"
    ],
    "resposta_correcta": "?"
  },
  {
    "id": "4t_cas-5_q2",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cas",
    "tema": "Comprensión y puntuación",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "¿Qué signo se usa al final de una exclamación?",
    "opcions": [
      "!",
      "?",
      ".",
      ":"
    ],
    "resposta_correcta": "!"
  },
  {
    "id": "4t_cas-5_q3",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cas",
    "tema": "Comprensión y puntuación",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "En español se escribe «¿» al principio de la pregunta y «?» al final, no al revés.",
    "pregunta": "En español, las preguntas llevan el signo «?» al principio y el signo «¿» al final.",
    "resposta_correcta": false
  },
  {
    "id": "4t_cas-5_q4",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cas",
    "tema": "Comprensión y puntuación",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "¿Qué se usa para separar los elementos de una lista?",
    "opcions": [
      "la coma",
      "el punto",
      "el guion",
      "los dos puntos"
    ],
    "resposta_correcta": "la coma"
  },
  {
    "id": "4t_cas-5_q5",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cas",
    "tema": "Comprensión y puntuación",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "¿Con qué tipo de letra se escribe siempre el principio de una frase?",
    "resposta_correcta": "mayuscula",
    "respostes_acceptades": [
      "mayuscula",
      "mayúscula"
    ]
  },
  {
    "id": "4t_cas-5_q6",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cas",
    "tema": "Comprensión y puntuación",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "¿Qué signos rodean una pregunta en español?",
    "opcions": [
      "¿ y ?",
      "¡ y !",
      ": y ;",
      "( y )"
    ],
    "resposta_correcta": "¿ y ?"
  },
  {
    "id": "4t_cas-5_q7",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cas",
    "tema": "Comprensión y puntuación",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Ordena las palabras para formar una frase.",
    "elements_ordre_correcte": [
      "Mi",
      "perro",
      "se",
      "llama",
      "Rex"
    ]
  },
  {
    "id": "4t_cas-5_q8",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "cas",
    "tema": "Comprensión y puntuación",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Relaciona cada signo con su función.",
    "parelles": [
      {
        "a": "?",
        "b": "Pregunta"
      },
      {
        "a": "!",
        "b": "Exclamación"
      },
      {
        "a": ",",
        "b": "Separar elementos"
      },
      {
        "a": ".",
        "b": "Final de frase"
      }
    ]
  },
  {
    "id": "4t_eng-1_q1",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "eng",
    "tema": "Greetings & colours",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "How do you say «hola» in English?",
    "opcions": [
      "Hello",
      "Goodbye",
      "Please",
      "Thanks"
    ],
    "resposta_correcta": "Hello"
  },
  {
    "id": "4t_eng-1_q2",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "eng",
    "tema": "Greetings & colours",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "What colour is the sky?",
    "opcions": [
      "Blue",
      "Red",
      "Green",
      "Black"
    ],
    "resposta_correcta": "Blue"
  },
  {
    "id": "4t_eng-1_q3",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "eng",
    "tema": "Greetings & colours",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "«Goodbye» means «adéu»; «hola» means «hello».",
    "pregunta": "«Goodbye» means «hola».",
    "resposta_correcta": false
  },
  {
    "id": "4t_eng-1_q4",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "eng",
    "tema": "Greetings & colours",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "What colour is a banana?",
    "opcions": [
      "Yellow",
      "Purple",
      "Blue",
      "Grey"
    ],
    "resposta_correcta": "Yellow"
  },
  {
    "id": "4t_eng-1_q5",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "eng",
    "tema": "Greetings & colours",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Translate to English: «vermell»",
    "resposta_correcta": "red",
    "respostes_acceptades": [
      "red"
    ]
  },
  {
    "id": "4t_eng-1_q6",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "eng",
    "tema": "Greetings & colours",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "How do you say «si us plau» in English?",
    "opcions": [
      "Please",
      "Sorry",
      "Thanks",
      "Hello"
    ],
    "resposta_correcta": "Please"
  },
  {
    "id": "4t_eng-1_q7",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "eng",
    "tema": "Greetings & colours",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Order the words to make a sentence.",
    "elements_ordre_correcte": [
      "My",
      "name",
      "is",
      "Anna"
    ]
  },
  {
    "id": "4t_eng-1_q8",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "eng",
    "tema": "Greetings & colours",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Match each Catalan colour with its English word.",
    "parelles": [
      {
        "a": "Verd",
        "b": "Green"
      },
      {
        "a": "Groc",
        "b": "Yellow"
      },
      {
        "a": "Vermell",
        "b": "Red"
      },
      {
        "a": "Blau",
        "b": "Blue"
      }
    ]
  },
  {
    "id": "4t_eng-2_q1",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "eng",
    "tema": "Numbers 1-20",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "How do you say «set» in English?",
    "opcions": [
      "Seven",
      "Six",
      "Eight",
      "Five"
    ],
    "resposta_correcta": "Seven"
  },
  {
    "id": "4t_eng-2_q2",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "eng",
    "tema": "Numbers 1-20",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "What number is «twelve»?",
    "opcions": [
      "12",
      "11",
      "13",
      "20"
    ],
    "resposta_correcta": "12"
  },
  {
    "id": "4t_eng-2_q3",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "eng",
    "tema": "Numbers 1-20",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "«Ten» is the English word for the number 10.",
    "pregunta": "«Ten» is number 10.",
    "resposta_correcta": true
  },
  {
    "id": "4t_eng-2_q4",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "eng",
    "tema": "Numbers 1-20",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "How do you say «quinze» in English?",
    "opcions": [
      "Fifteen",
      "Fourteen",
      "Fifty",
      "Sixteen"
    ],
    "resposta_correcta": "Fifteen"
  },
  {
    "id": "4t_eng-2_q5",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "eng",
    "tema": "Numbers 1-20",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Write the number for «three».",
    "resposta_correcta": "3",
    "respostes_acceptades": [
      "3"
    ]
  },
  {
    "id": "4t_eng-2_q6",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "eng",
    "tema": "Numbers 1-20",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "How do you say «vint» in English?",
    "opcions": [
      "Twenty",
      "Twelve",
      "Ten",
      "Two"
    ],
    "resposta_correcta": "Twenty"
  },
  {
    "id": "4t_eng-2_q7",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "eng",
    "tema": "Numbers 1-20",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Order these numbers from smallest to biggest.",
    "elements_ordre_correcte": [
      "two",
      "five",
      "nine",
      "twelve"
    ]
  },
  {
    "id": "4t_eng-2_q8",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "eng",
    "tema": "Numbers 1-20",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Match each number with its word.",
    "parelles": [
      {
        "a": "4",
        "b": "Four"
      },
      {
        "a": "8",
        "b": "Eight"
      },
      {
        "a": "10",
        "b": "Ten"
      },
      {
        "a": "20",
        "b": "Twenty"
      }
    ]
  },
  {
    "id": "4t_eng-3_q1",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "eng",
    "tema": "Animals & family",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "How do you say «gos» in English?",
    "opcions": [
      "Dog",
      "Cat",
      "Bird",
      "Fish"
    ],
    "resposta_correcta": "Dog"
  },
  {
    "id": "4t_eng-3_q2",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "eng",
    "tema": "Animals & family",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "What is «mare» in English?",
    "opcions": [
      "Mother",
      "Father",
      "Sister",
      "Brother"
    ],
    "resposta_correcta": "Mother"
  },
  {
    "id": "4t_eng-3_q3",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "eng",
    "tema": "Animals & family",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "«Cat» means «gat» in Catalan.",
    "pregunta": "«Cat» means «gat».",
    "resposta_correcta": true
  },
  {
    "id": "4t_eng-3_q4",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "eng",
    "tema": "Animals & family",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "How do you say «germà» in English?",
    "opcions": [
      "Brother",
      "Sister",
      "Mother",
      "Father"
    ],
    "resposta_correcta": "Brother"
  },
  {
    "id": "4t_eng-3_q5",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "eng",
    "tema": "Animals & family",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Translate to English: «peix»",
    "resposta_correcta": "fish",
    "respostes_acceptades": [
      "fish"
    ]
  },
  {
    "id": "4t_eng-3_q6",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "eng",
    "tema": "Animals & family",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "How do you say «ocell» in English?",
    "opcions": [
      "Bird",
      "Fish",
      "Dog",
      "Cat"
    ],
    "resposta_correcta": "Bird"
  },
  {
    "id": "4t_eng-3_q7",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "eng",
    "tema": "Animals & family",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Order the words to make a sentence.",
    "elements_ordre_correcte": [
      "I",
      "have",
      "got",
      "a",
      "dog"
    ]
  },
  {
    "id": "4t_eng-3_q8",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "eng",
    "tema": "Animals & family",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Match each family member.",
    "parelles": [
      {
        "a": "Pare",
        "b": "Father"
      },
      {
        "a": "Germana",
        "b": "Sister"
      },
      {
        "a": "Avi",
        "b": "Grandfather"
      },
      {
        "a": "Fill",
        "b": "Son"
      }
    ]
  },
  {
    "id": "4t_eng-4_q1",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "eng",
    "tema": "Days & classroom objects",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "What day comes after «Monday»?",
    "opcions": [
      "Tuesday",
      "Wednesday",
      "Sunday",
      "Friday"
    ],
    "resposta_correcta": "Tuesday"
  },
  {
    "id": "4t_eng-4_q2",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "eng",
    "tema": "Days & classroom objects",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "How do you say «llibre» in English?",
    "opcions": [
      "Book",
      "Pencil",
      "Table",
      "Chair"
    ],
    "resposta_correcta": "Book"
  },
  {
    "id": "4t_eng-4_q3",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "eng",
    "tema": "Days & classroom objects",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "«Sunday» is a day of the week, not a month.",
    "pregunta": "«Sunday» is a month of the year.",
    "resposta_correcta": false
  },
  {
    "id": "4t_eng-4_q4",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "eng",
    "tema": "Days & classroom objects",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "How do you say «cadira» in English?",
    "opcions": [
      "Chair",
      "Table",
      "Door",
      "Window"
    ],
    "resposta_correcta": "Chair"
  },
  {
    "id": "4t_eng-4_q5",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "eng",
    "tema": "Days & classroom objects",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Translate to English: «llapis»",
    "resposta_correcta": "pencil",
    "respostes_acceptades": [
      "pencil"
    ]
  },
  {
    "id": "4t_eng-4_q6",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "eng",
    "tema": "Days & classroom objects",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "How do you say «taula» in English?",
    "opcions": [
      "Table",
      "Chair",
      "Book",
      "Door"
    ],
    "resposta_correcta": "Table"
  },
  {
    "id": "4t_eng-4_q7",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "eng",
    "tema": "Days & classroom objects",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Order the days of the week.",
    "elements_ordre_correcte": [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday"
    ]
  },
  {
    "id": "4t_eng-4_q8",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "eng",
    "tema": "Days & classroom objects",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Match each object with its Catalan word.",
    "parelles": [
      {
        "a": "Book",
        "b": "Llibre"
      },
      {
        "a": "Pencil",
        "b": "Llapis"
      },
      {
        "a": "Table",
        "b": "Taula"
      },
      {
        "a": "Door",
        "b": "Porta"
      }
    ]
  },
  {
    "id": "4t_eng-5_q1",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "eng",
    "tema": "The verb «to be»",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Complete: «I ___ a student.»",
    "opcions": [
      "am",
      "is",
      "are",
      "be"
    ],
    "resposta_correcta": "am"
  },
  {
    "id": "4t_eng-5_q2",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "eng",
    "tema": "The verb «to be»",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Complete: «She ___ happy.»",
    "opcions": [
      "is",
      "am",
      "are",
      "be"
    ],
    "resposta_correcta": "is"
  },
  {
    "id": "4t_eng-5_q3",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "eng",
    "tema": "The verb «to be»",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "«They are» is used with plural subjects in the verb «to be».",
    "pregunta": "«They are» is correct for a plural subject.",
    "resposta_correcta": true
  },
  {
    "id": "4t_eng-5_q4",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "eng",
    "tema": "The verb «to be»",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Complete: «We ___ friends.»",
    "opcions": [
      "are",
      "is",
      "am",
      "be"
    ],
    "resposta_correcta": "are"
  },
  {
    "id": "4t_eng-5_q5",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "eng",
    "tema": "The verb «to be»",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Complete: «You ___ tall.»",
    "resposta_correcta": "are",
    "respostes_acceptades": [
      "are"
    ]
  },
  {
    "id": "4t_eng-5_q6",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "eng",
    "tema": "The verb «to be»",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Complete: «It ___ a big dog.»",
    "opcions": [
      "is",
      "am",
      "are",
      "be"
    ],
    "resposta_correcta": "is"
  },
  {
    "id": "4t_eng-5_q7",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "eng",
    "tema": "The verb «to be»",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Order the words to make a sentence.",
    "elements_ordre_correcte": [
      "He",
      "is",
      "my",
      "friend"
    ]
  },
  {
    "id": "4t_eng-5_q8",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "eng",
    "tema": "The verb «to be»",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Match each pronoun with its form of «to be».",
    "parelles": [
      {
        "a": "I",
        "b": "am"
      },
      {
        "a": "He",
        "b": "is"
      },
      {
        "a": "You",
        "b": "are"
      }
    ]
  },
  {
    "id": "4t_soc-1_q1",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "soc",
    "tema": "El relleu de Catalunya",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quina serralada forma la frontera nord de Catalunya?",
    "opcions": [
      "els Pirineus",
      "la Serralada Litoral",
      "la Serralada Prelitoral",
      "els Alps"
    ],
    "resposta_correcta": "els Pirineus"
  },
  {
    "id": "4t_soc-1_q2",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "soc",
    "tema": "El relleu de Catalunya",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quina depressió se situa al centre de Catalunya, entre els Pirineus i les serralades costaneres?",
    "opcions": [
      "la Depressió Central",
      "la Depressió Litoral",
      "la Serralada Litoral",
      "el Pla de Lleida"
    ],
    "resposta_correcta": "la Depressió Central"
  },
  {
    "id": "4t_soc-1_q3",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "soc",
    "tema": "El relleu de Catalunya",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quina és la muntanya més alta de Catalunya?",
    "opcions": [
      "la Pica d'Estats",
      "el Montseny",
      "Montserrat",
      "el Puigmal"
    ],
    "resposta_correcta": "la Pica d'Estats"
  },
  {
    "id": "4t_soc-1_q4",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "soc",
    "tema": "El relleu de Catalunya",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Catalunya té costa al mar Mediterrani, no a l'oceà Atlàntic.",
    "pregunta": "Catalunya té costa a l'oceà Atlàntic.",
    "resposta_correcta": false
  },
  {
    "id": "4t_soc-1_q5",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "soc",
    "tema": "El relleu de Catalunya",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Com es diuen les muntanyes properes a la costa, entre el mar i la Depressió Central?",
    "opcions": [
      "la Serralada Litoral i la Prelitoral",
      "els Pirineus",
      "els Pirineus Orientals",
      "la Serralada Cantàbrica"
    ],
    "resposta_correcta": "la Serralada Litoral i la Prelitoral"
  },
  {
    "id": "4t_soc-1_q6",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "soc",
    "tema": "El relleu de Catalunya",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Montserrat és...",
    "opcions": [
      "una muntanya emblemàtica de Catalunya",
      "un riu",
      "una comarca",
      "una platja"
    ],
    "resposta_correcta": "una muntanya emblemàtica de Catalunya"
  },
  {
    "id": "4t_soc-1_q7",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "soc",
    "tema": "El relleu de Catalunya",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quin tipus de costa predomina a la Costa Brava?",
    "opcions": [
      "platges i cales",
      "grans glaceres",
      "dunes de desert",
      "volcans actius"
    ],
    "resposta_correcta": "platges i cales"
  },
  {
    "id": "4t_soc-1_q8",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "soc",
    "tema": "El relleu de Catalunya",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Relaciona cada element del relleu amb la seva descripció.",
    "parelles": [
      {
        "a": "Pica d'Estats",
        "b": "Muntanya més alta"
      },
      {
        "a": "Montserrat",
        "b": "Muntanya emblemàtica"
      },
      {
        "a": "Pirineus",
        "b": "Frontera nord"
      },
      {
        "a": "Costa Brava",
        "b": "Costa amb cales"
      }
    ]
  },
  {
    "id": "4t_soc-2_q1",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "soc",
    "tema": "El clima i les aigües",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quin és el riu més llarg que passa per Catalunya?",
    "opcions": [
      "l'Ebre",
      "el Ter",
      "el Llobregat",
      "el Segre"
    ],
    "resposta_correcta": "l'Ebre"
  },
  {
    "id": "4t_soc-2_q2",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "soc",
    "tema": "El clima i les aigües",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quin clima predomina a la costa catalana?",
    "opcions": [
      "el clima mediterrani",
      "el clima polar",
      "el clima tropical",
      "el clima desèrtic"
    ],
    "resposta_correcta": "el clima mediterrani"
  },
  {
    "id": "4t_soc-2_q3",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "soc",
    "tema": "El clima i les aigües",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Als Pirineus, per l'altitud, és habitual que nevi a l'hivern.",
    "pregunta": "Als Pirineus, a l'hivern, sol nevar.",
    "resposta_correcta": true
  },
  {
    "id": "4t_soc-2_q4",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "soc",
    "tema": "El clima i les aigües",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quins rius passen per Barcelona?",
    "opcions": [
      "el Llobregat i el Besòs",
      "el Segre i el Cinca",
      "el Ter i el Fluvià",
      "l'Ebre i el Sió"
    ],
    "resposta_correcta": "el Llobregat i el Besòs"
  },
  {
    "id": "4t_soc-2_q5",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "soc",
    "tema": "El clima i les aigües",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Com es diuen els llacs d'origen glacial que trobem als Pirineus?",
    "opcions": [
      "estanys",
      "aiguamolls",
      "deltes",
      "embassaments"
    ],
    "resposta_correcta": "estanys"
  },
  {
    "id": "4t_soc-2_q6",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "soc",
    "tema": "El clima i les aigües",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "On es troba el delta de l'Ebre?",
    "opcions": [
      "a la desembocadura del riu Ebre, al sud de Catalunya",
      "als Pirineus",
      "a Barcelona ciutat",
      "al Maresme"
    ],
    "resposta_correcta": "a la desembocadura del riu Ebre, al sud de Catalunya"
  },
  {
    "id": "4t_soc-2_q7",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "soc",
    "tema": "El clima i les aigües",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "A l'estiu, el clima mediterrani sol ser...",
    "opcions": [
      "càlid i sec",
      "fred i plujós",
      "nevat",
      "molt humit tot l'any"
    ],
    "resposta_correcta": "càlid i sec"
  },
  {
    "id": "4t_soc-2_q8",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "soc",
    "tema": "El clima i les aigües",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Relaciona cada paraula amb la seva definició.",
    "parelles": [
      {
        "a": "Ebre",
        "b": "Riu més llarg"
      },
      {
        "a": "Besòs",
        "b": "Passa per Barcelona"
      },
      {
        "a": "Delta",
        "b": "Desembocadura d'un riu"
      },
      {
        "a": "Estany",
        "b": "Llac d'origen glacial"
      }
    ]
  },
  {
    "id": "4t_soc-3_q1",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "soc",
    "tema": "La població i els municipis",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quina és la capital de Catalunya?",
    "opcions": [
      "Barcelona",
      "Girona",
      "Lleida",
      "Tarragona"
    ],
    "resposta_correcta": "Barcelona"
  },
  {
    "id": "4t_soc-3_q2",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "soc",
    "tema": "La població i els municipis",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Com s'anomena el conjunt de persones que viuen en un mateix territori?",
    "opcions": [
      "la població",
      "el municipi",
      "la comarca",
      "el govern"
    ],
    "resposta_correcta": "la població"
  },
  {
    "id": "4t_soc-3_q3",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "soc",
    "tema": "La població i els municipis",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "L'ajuntament, dirigit per l'alcalde o alcaldessa, governa el municipi.",
    "pregunta": "Un municipi el governa l'ajuntament, dirigit per l'alcalde o alcaldessa.",
    "resposta_correcta": true
  },
  {
    "id": "4t_soc-3_q4",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "soc",
    "tema": "La població i els municipis",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quines són les quatre capitals de província de Catalunya?",
    "opcions": [
      "Barcelona, Girona, Lleida i Tarragona",
      "Barcelona, Reus, Sabadell i Mataró",
      "Girona, Figueres, Vic i Manresa",
      "Lleida, Balaguer, Tremp i Sort"
    ],
    "resposta_correcta": "Barcelona, Girona, Lleida i Tarragona"
  },
  {
    "id": "4t_soc-3_q5",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "soc",
    "tema": "La població i els municipis",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Com es diu el registre on s'inscriuen els habitants d'un municipi?",
    "opcions": [
      "el padró municipal",
      "el DNI",
      "el mapa",
      "el cens escolar"
    ],
    "resposta_correcta": "el padró municipal"
  },
  {
    "id": "4t_soc-3_q6",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "soc",
    "tema": "La població i els municipis",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quina és la ciutat més poblada de Catalunya?",
    "opcions": [
      "Barcelona",
      "Girona",
      "Tarragona",
      "Lleida"
    ],
    "resposta_correcta": "Barcelona"
  },
  {
    "id": "4t_soc-3_q7",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "soc",
    "tema": "La població i els municipis",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Qui governa un ajuntament?",
    "opcions": [
      "l'alcalde o alcaldessa i els regidors",
      "el rei",
      "el mestre",
      "el president de l'Estat"
    ],
    "resposta_correcta": "l'alcalde o alcaldessa i els regidors"
  },
  {
    "id": "4t_soc-3_q8",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "soc",
    "tema": "La població i els municipis",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Relaciona cada concepte amb la seva definició.",
    "parelles": [
      {
        "a": "Alcalde o alcaldessa",
        "b": "Governa l'ajuntament"
      },
      {
        "a": "Padró",
        "b": "Registre d'habitants"
      },
      {
        "a": "Barcelona",
        "b": "Capital de Catalunya"
      },
      {
        "a": "Municipi",
        "b": "Unitat administrativa bàsica"
      }
    ]
  },
  {
    "id": "4t_soc-4_q1",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "soc",
    "tema": "Les comarques de Catalunya",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "A quina comarca pertany la ciutat de Barcelona?",
    "opcions": [
      "el Barcelonès",
      "el Bages",
      "el Vallès Oriental",
      "el Maresme"
    ],
    "resposta_correcta": "el Barcelonès"
  },
  {
    "id": "4t_soc-4_q2",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "soc",
    "tema": "Les comarques de Catalunya",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quina és la capital de la comarca del Bages?",
    "opcions": [
      "Manresa",
      "Vic",
      "Igualada",
      "Berga"
    ],
    "resposta_correcta": "Manresa"
  },
  {
    "id": "4t_soc-4_q3",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "soc",
    "tema": "Les comarques de Catalunya",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Catalunya es divideix en comarques i aquestes, al seu torn, en municipis.",
    "pregunta": "Catalunya està dividida en municipis i aquests, en comarques.",
    "resposta_correcta": false
  },
  {
    "id": "4t_soc-4_q4",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "soc",
    "tema": "Les comarques de Catalunya",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quina comarca té Girona com a capital?",
    "opcions": [
      "el Gironès",
      "l'Alt Empordà",
      "la Selva",
      "la Garrotxa"
    ],
    "resposta_correcta": "el Gironès"
  },
  {
    "id": "4t_soc-4_q5",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "soc",
    "tema": "Les comarques de Catalunya",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quina comarca té Lleida com a capital?",
    "opcions": [
      "el Segrià",
      "l'Urgell",
      "la Noguera",
      "el Pla d'Urgell"
    ],
    "resposta_correcta": "el Segrià"
  },
  {
    "id": "4t_soc-4_q6",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "soc",
    "tema": "Les comarques de Catalunya",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quina comarca té Tarragona com a capital?",
    "opcions": [
      "el Tarragonès",
      "el Baix Camp",
      "l'Alt Camp",
      "el Priorat"
    ],
    "resposta_correcta": "el Tarragonès"
  },
  {
    "id": "4t_soc-4_q7",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "soc",
    "tema": "Les comarques de Catalunya",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quantes comarques té Catalunya aproximadament?",
    "opcions": [
      "unes 42",
      "unes 10",
      "unes 100",
      "unes 4"
    ],
    "resposta_correcta": "unes 42"
  },
  {
    "id": "4t_soc-4_q8",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "soc",
    "tema": "Les comarques de Catalunya",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Relaciona cada capital amb la seva comarca.",
    "parelles": [
      {
        "a": "Manresa",
        "b": "Bages"
      },
      {
        "a": "Vic",
        "b": "Osona"
      },
      {
        "a": "Igualada",
        "b": "Anoia"
      },
      {
        "a": "Berga",
        "b": "Berguedà"
      }
    ]
  },
  {
    "id": "4t_soc-5_q1",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "soc",
    "tema": "Els sectors econòmics",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "A quin sector pertanyen l'agricultura i la ramaderia?",
    "opcions": [
      "el sector primari",
      "el sector secundari",
      "el sector terciari",
      "el sector agrari"
    ],
    "resposta_correcta": "el sector primari"
  },
  {
    "id": "4t_soc-5_q2",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "soc",
    "tema": "Els sectors econòmics",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "A quin sector pertany la indústria (fabricar productes)?",
    "opcions": [
      "el sector secundari",
      "el sector primari",
      "el sector terciari",
      "cap"
    ],
    "resposta_correcta": "el sector secundari"
  },
  {
    "id": "4t_soc-5_q3",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "soc",
    "tema": "Els sectors econòmics",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "A quin sector pertanyen serveis com l'ensenyament, el comerç o la sanitat?",
    "opcions": [
      "el sector terciari",
      "el sector primari",
      "el sector secundari",
      "el sector agrari"
    ],
    "resposta_correcta": "el sector terciari"
  },
  {
    "id": "4t_soc-5_q4",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "soc",
    "tema": "Els sectors econòmics",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "La pesca, com l'agricultura i la ramaderia, pertany al sector primari.",
    "pregunta": "La pesca forma part del sector primari.",
    "resposta_correcta": true
  },
  {
    "id": "4t_soc-5_q5",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "soc",
    "tema": "Els sectors econòmics",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quina activitat és pròpia del sector secundari?",
    "opcions": [
      "construir cotxes en una fàbrica",
      "collir olives",
      "vendre roba en una botiga",
      "cuidar pacients a l'hospital"
    ],
    "resposta_correcta": "construir cotxes en una fàbrica"
  },
  {
    "id": "4t_soc-5_q6",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "soc",
    "tema": "Els sectors econòmics",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "El turisme, molt important a Catalunya, pertany a quin sector?",
    "opcions": [
      "el terciari",
      "el primari",
      "el secundari",
      "cap"
    ],
    "resposta_correcta": "el terciari"
  },
  {
    "id": "4t_soc-5_q7",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "soc",
    "tema": "Els sectors econòmics",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quina d'aquestes és una feina del sector primari?",
    "opcions": [
      "pagès o pagesa",
      "mestre o mestra",
      "metge o metgessa",
      "informàtic o informàtica"
    ],
    "resposta_correcta": "pagès o pagesa"
  },
  {
    "id": "4t_soc-5_q8",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "soc",
    "tema": "Els sectors econòmics",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Relaciona cada activitat amb el seu sector econòmic.",
    "parelles": [
      {
        "a": "Pescar",
        "b": "Sector primari"
      },
      {
        "a": "Fabricar cotxes",
        "b": "Sector secundari"
      },
      {
        "a": "Ensenyar",
        "b": "Sector terciari"
      }
    ]
  },
  {
    "id": "4t_nat-1_q1",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "nat",
    "tema": "Animals vertebrats i invertebrats",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quins animals tenen esquelet intern amb columna vertebral?",
    "opcions": [
      "els vertebrats",
      "els invertebrats",
      "els insectes",
      "les meduses"
    ],
    "resposta_correcta": "els vertebrats"
  },
  {
    "id": "4t_nat-1_q2",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "nat",
    "tema": "Animals vertebrats i invertebrats",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "A quin grup de vertebrats pertany la granota?",
    "opcions": [
      "els amfibis",
      "els rèptils",
      "els mamífers",
      "els peixos"
    ],
    "resposta_correcta": "els amfibis"
  },
  {
    "id": "4t_nat-1_q3",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "nat",
    "tema": "Animals vertebrats i invertebrats",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quin grup de vertebrats respira per brànquies?",
    "opcions": [
      "els peixos",
      "els mamífers",
      "els ocells",
      "els rèptils"
    ],
    "resposta_correcta": "els peixos"
  },
  {
    "id": "4t_nat-1_q4",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "nat",
    "tema": "Animals vertebrats i invertebrats",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Els insectes no tenen columna vertebral, per això són invertebrats.",
    "pregunta": "Els insectes són animals vertebrats.",
    "resposta_correcta": false
  },
  {
    "id": "4t_nat-1_q5",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "nat",
    "tema": "Animals vertebrats i invertebrats",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quina característica tenen tots els mamífers?",
    "opcions": [
      "alimenten les cries amb llet",
      "posen ous sempre",
      "tenen plomes",
      "viuen només a l'aigua"
    ],
    "resposta_correcta": "alimenten les cries amb llet"
  },
  {
    "id": "4t_nat-1_q6",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "nat",
    "tema": "Animals vertebrats i invertebrats",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quin d'aquests animals és un rèptil?",
    "opcions": [
      "la serp",
      "el gos",
      "el tauró",
      "l'àguila"
    ],
    "resposta_correcta": "la serp"
  },
  {
    "id": "4t_nat-1_q7",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "nat",
    "tema": "Animals vertebrats i invertebrats",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quin grup d'invertebrats té el cos tou, com el cargol?",
    "opcions": [
      "els mol·luscs",
      "els insectes",
      "els aràcnids",
      "els crustacis"
    ],
    "resposta_correcta": "els mol·luscs"
  },
  {
    "id": "4t_nat-1_q8",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "nat",
    "tema": "Animals vertebrats i invertebrats",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Relaciona cada animal amb el seu grup.",
    "parelles": [
      {
        "a": "Granota",
        "b": "Amfibi"
      },
      {
        "a": "Serp",
        "b": "Rèptil"
      },
      {
        "a": "Tauró",
        "b": "Peix"
      },
      {
        "a": "Gat",
        "b": "Mamífer"
      }
    ]
  },
  {
    "id": "4t_nat-2_q1",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "nat",
    "tema": "Les plantes i la fotosíntesi",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quina part de la planta absorbeix l'aigua i les sals minerals del sòl?",
    "opcions": [
      "l'arrel",
      "la tija",
      "la fulla",
      "la flor"
    ],
    "resposta_correcta": "l'arrel"
  },
  {
    "id": "4t_nat-2_q2",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "nat",
    "tema": "Les plantes i la fotosíntesi",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Com es diu el procés pel qual les plantes fabriquen el seu propi aliment amb la llum del sol?",
    "opcions": [
      "la fotosíntesi",
      "la respiració",
      "la reproducció",
      "la digestió"
    ],
    "resposta_correcta": "la fotosíntesi"
  },
  {
    "id": "4t_nat-2_q3",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "nat",
    "tema": "Les plantes i la fotosíntesi",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quin gas alliberen les plantes durant la fotosíntesi?",
    "opcions": [
      "l'oxigen",
      "el diòxid de carboni",
      "el nitrogen",
      "l'hidrogen"
    ],
    "resposta_correcta": "l'oxigen"
  },
  {
    "id": "4t_nat-2_q4",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "nat",
    "tema": "Les plantes i la fotosíntesi",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Les arrels, la tija i les fulles són alguns dels òrgans principals de la planta.",
    "pregunta": "Les arrels, la tija i les fulles són òrgans de la planta.",
    "resposta_correcta": true
  },
  {
    "id": "4t_nat-2_q5",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "nat",
    "tema": "Les plantes i la fotosíntesi",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quina part de la planta es transforma en fruit després de la pol·linització?",
    "opcions": [
      "la flor",
      "l'arrel",
      "la tija",
      "la fulla"
    ],
    "resposta_correcta": "la flor"
  },
  {
    "id": "4t_nat-2_q6",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "nat",
    "tema": "Les plantes i la fotosíntesi",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Per què les plantes necessiten la llum del sol?",
    "opcions": [
      "per fer la fotosíntesi",
      "només per créixer les arrels",
      "no la necessiten",
      "per respirar oxigen"
    ],
    "resposta_correcta": "per fer la fotosíntesi"
  },
  {
    "id": "4t_nat-2_q7",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "nat",
    "tema": "Les plantes i la fotosíntesi",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quina part de la planta transporta la saba des de l'arrel fins a les fulles?",
    "opcions": [
      "la tija",
      "la flor",
      "el fruit",
      "la llavor"
    ],
    "resposta_correcta": "la tija"
  },
  {
    "id": "4t_nat-2_q8",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "nat",
    "tema": "Les plantes i la fotosíntesi",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Ordena aquestes parts de la planta de sota (arrel) a dalt (flor).",
    "elements_ordre_correcte": [
      "Arrel",
      "Tija",
      "Fulla",
      "Flor"
    ]
  },
  {
    "id": "4t_nat-3_q1",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "nat",
    "tema": "Ecosistemes i biodiversitat",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Què és un ecosistema?",
    "opcions": [
      "el conjunt d'éssers vius i el medi on viuen",
      "només els animals d'un lloc",
      "només les plantes",
      "un tipus de roca"
    ],
    "resposta_correcta": "el conjunt d'éssers vius i el medi on viuen"
  },
  {
    "id": "4t_nat-3_q2",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "nat",
    "tema": "Ecosistemes i biodiversitat",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Com s'anomenen els éssers vius que fabriquen el seu propi aliment, com les plantes?",
    "opcions": [
      "productors",
      "consumidors",
      "descomponedors",
      "depredadors"
    ],
    "resposta_correcta": "productors"
  },
  {
    "id": "4t_nat-3_q3",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "nat",
    "tema": "Ecosistemes i biodiversitat",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Com s'anomenen els animals que es mengen altres animals?",
    "opcions": [
      "carnívors",
      "herbívors",
      "productors",
      "descomponedors"
    ],
    "resposta_correcta": "carnívors"
  },
  {
    "id": "4t_nat-3_q4",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "nat",
    "tema": "Ecosistemes i biodiversitat",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Els descomponedors, com els bolets i alguns bacteris, reciclen la matèria orgànica morta.",
    "pregunta": "Els bolets i alguns bacteris són descomponedors que reciclen la matèria orgànica.",
    "resposta_correcta": true
  },
  {
    "id": "4t_nat-3_q5",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "nat",
    "tema": "Ecosistemes i biodiversitat",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quin ecosistema trobem als Pirineus?",
    "opcions": [
      "un ecosistema de muntanya",
      "un ecosistema marí",
      "un desert",
      "una selva tropical"
    ],
    "resposta_correcta": "un ecosistema de muntanya"
  },
  {
    "id": "4t_nat-3_q6",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "nat",
    "tema": "Ecosistemes i biodiversitat",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Què és una cadena alimentària?",
    "opcions": [
      "la relació de qui es menja a qui dins un ecosistema",
      "un tipus de planta",
      "un aparell del cos",
      "un instrument de mesura"
    ],
    "resposta_correcta": "la relació de qui es menja a qui dins un ecosistema"
  },
  {
    "id": "4t_nat-3_q7",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "nat",
    "tema": "Ecosistemes i biodiversitat",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Per què és important protegir la biodiversitat?",
    "opcions": [
      "perquè manté l'equilibri dels ecosistemes",
      "perquè així hi ha més espai per construir cases",
      "només per motius estètics",
      "perquè així es poden caçar més animals"
    ],
    "resposta_correcta": "perquè manté l'equilibri dels ecosistemes"
  },
  {
    "id": "4t_nat-3_q8",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "nat",
    "tema": "Ecosistemes i biodiversitat",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Relaciona cada concepte amb la seva definició.",
    "parelles": [
      {
        "a": "Productors",
        "b": "Fabriquen el seu aliment"
      },
      {
        "a": "Consumidors",
        "b": "Es mengen altres éssers vius"
      },
      {
        "a": "Descomponedors",
        "b": "Reciclen la matèria orgànica"
      },
      {
        "a": "Ecosistema",
        "b": "Éssers vius i el medi"
      }
    ]
  },
  {
    "id": "4t_nat-4_q1",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "nat",
    "tema": "El cos humà",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quin aparell s'encarrega de portar l'oxigen de l'aire cap a la sang?",
    "opcions": [
      "l'aparell respiratori",
      "l'aparell digestiu",
      "l'aparell circulatori",
      "l'aparell locomotor"
    ],
    "resposta_correcta": "l'aparell respiratori"
  },
  {
    "id": "4t_nat-4_q2",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "nat",
    "tema": "El cos humà",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quin òrgan bombeja la sang per tot el cos?",
    "opcions": [
      "el cor",
      "el pulmó",
      "l'estómac",
      "el fetge"
    ],
    "resposta_correcta": "el cor"
  },
  {
    "id": "4t_nat-4_q3",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "nat",
    "tema": "El cos humà",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "On es fa la primera digestió dels aliments?",
    "opcions": [
      "a la boca",
      "a l'estómac",
      "als pulmons",
      "al cor"
    ],
    "resposta_correcta": "a la boca"
  },
  {
    "id": "4t_nat-4_q4",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "nat",
    "tema": "El cos humà",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "L'aparell locomotor està format pels ossos i els músculs; el cor i els pulmons formen part d'altres aparells.",
    "pregunta": "L'aparell locomotor està format pel cor i els pulmons.",
    "resposta_correcta": false
  },
  {
    "id": "4t_nat-4_q5",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "nat",
    "tema": "El cos humà",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quants ossos té aproximadament l'esquelet d'una persona adulta?",
    "opcions": [
      "206",
      "50",
      "1.000",
      "20"
    ],
    "resposta_correcta": "206"
  },
  {
    "id": "4t_nat-4_q6",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "nat",
    "tema": "El cos humà",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quin aparell permet moure el cos gràcies als ossos i els músculs?",
    "opcions": [
      "l'aparell locomotor",
      "l'aparell digestiu",
      "l'aparell respiratori",
      "l'aparell circulatori"
    ],
    "resposta_correcta": "l'aparell locomotor"
  },
  {
    "id": "4t_nat-4_q7",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "nat",
    "tema": "El cos humà",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "On van a parar els aliments després de l'estómac?",
    "opcions": [
      "a l'intestí",
      "als pulmons",
      "al cor",
      "al cervell"
    ],
    "resposta_correcta": "a l'intestí"
  },
  {
    "id": "4t_nat-4_q8",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "nat",
    "tema": "El cos humà",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Relaciona cada òrgan amb la seva funció.",
    "parelles": [
      {
        "a": "Cor",
        "b": "Bombeja la sang"
      },
      {
        "a": "Pulmons",
        "b": "Intercanvien l'oxigen"
      },
      {
        "a": "Estómac",
        "b": "Fa la digestió"
      },
      {
        "a": "Ossos",
        "b": "Formen l'esquelet"
      }
    ]
  },
  {
    "id": "4t_nat-5_q1",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "nat",
    "tema": "Matèria i energia",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quins són els tres estats de la matèria?",
    "opcions": [
      "sòlid, líquid i gasós",
      "calent, fred i tebi",
      "dur, tou i elàstic",
      "gran, mitjà i petit"
    ],
    "resposta_correcta": "sòlid, líquid i gasós"
  },
  {
    "id": "4t_nat-5_q2",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "nat",
    "tema": "Matèria i energia",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quin procés fa que l'aigua líquida es converteixi en gel?",
    "opcions": [
      "la solidificació",
      "l'evaporació",
      "la fusió",
      "la condensació"
    ],
    "resposta_correcta": "la solidificació"
  },
  {
    "id": "4t_nat-5_q3",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "nat",
    "tema": "Matèria i energia",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Com es diu el pas de l'aigua líquida a vapor d'aigua?",
    "opcions": [
      "l'evaporació",
      "la solidificació",
      "la fusió",
      "la condensació"
    ],
    "resposta_correcta": "l'evaporació"
  },
  {
    "id": "4t_nat-5_q4",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "nat",
    "tema": "Matèria i energia",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "El gel és aigua que s'ha solidificat per efecte del fred.",
    "pregunta": "El gel és aigua en estat sòlid.",
    "resposta_correcta": true
  },
  {
    "id": "4t_nat-5_q5",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "nat",
    "tema": "Matèria i energia",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quina font d'energia prové directament del Sol?",
    "opcions": [
      "l'energia solar",
      "l'energia del carbó",
      "l'energia nuclear",
      "l'energia del petroli"
    ],
    "resposta_correcta": "l'energia solar"
  },
  {
    "id": "4t_nat-5_q6",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "nat",
    "tema": "Matèria i energia",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quina d'aquestes és una font d'energia renovable?",
    "opcions": [
      "l'energia eòlica (del vent)",
      "el petroli",
      "el carbó",
      "el gas natural"
    ],
    "resposta_correcta": "l'energia eòlica (del vent)"
  },
  {
    "id": "4t_nat-5_q7",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "nat",
    "tema": "Matèria i energia",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Com es diu el pas de vapor d'aigua a aigua líquida, per exemple als núvols?",
    "opcions": [
      "la condensació",
      "l'evaporació",
      "la solidificació",
      "la fusió"
    ],
    "resposta_correcta": "la condensació"
  },
  {
    "id": "4t_nat-5_q8",
    "curs": "4t",
    "cicle": "mitjà",
    "materia": "nat",
    "tema": "Matèria i energia",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Ordena les fases del cicle de l'aigua.",
    "elements_ordre_correcte": [
      "Evaporació",
      "Condensació",
      "Precipitació",
      "Recollida"
    ]
  },
  {
    "id": "5è_mat-5-1_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Nombres decimals",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "En 4,573 el 5 són dècimes, el 7 centèsimes i el 3 mil·lèsimes.",
    "pregunta": "En el nombre 4,573, quin ordre decimal ocupa la xifra 7?",
    "opcions": [
      "Dècimes",
      "Centèsimes",
      "Mil·lèsimes",
      "Unitats"
    ],
    "resposta_correcta": "Centèsimes"
  },
  {
    "id": "5è_mat-5-1_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Nombres decimals",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Les centèsimes ocupen la segona xifra després de la coma: 3 unitats i 2 centèsimes s'escriu 3,02.",
    "pregunta": "Com s'escriu en xifres «tres unitats i dues centèsimes»?",
    "opcions": [
      "3,02",
      "3,2",
      "3,002",
      "32"
    ],
    "resposta_correcta": "3,02"
  },
  {
    "id": "5è_mat-5-1_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Nombres decimals",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "0,5 (=0,50) és més gran que 0,45.",
    "pregunta": "0,5 és més petit que 0,45.",
    "resposta_correcta": false
  },
  {
    "id": "5è_mat-5-1_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Nombres decimals",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "2,8 té 8 dècimes; 2,08 només té 0 dècimes i 8 centèsimes, que és menys.",
    "pregunta": "Quin nombre és més gran, 2,08 o 2,8?",
    "resposta_correcta": "2,8",
    "respostes_acceptades": [
      "2,8",
      "2.8",
      "el 2,8",
      "2,80"
    ]
  },
  {
    "id": "5è_mat-5-1_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Nombres decimals",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "Les mil·lèsimes són la tercera xifra després de la coma. Per això, després de la coma escrivim 0, 0 i 3: 12,003.",
    "pregunta": "Escriu en xifres «dotze unitats i tres mil·lèsimes».",
    "resposta_correcta": "12,003",
    "respostes_acceptades": [
      "12,003",
      "12.003"
    ]
  },
  {
    "id": "5è_mat-5-1_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Nombres decimals",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "3/4 vol dir 3 ÷ 4 = 0,75. També ho pots pensar així: 1/4 és 0,25 i tres vegades 0,25 fan 0,75.",
    "pregunta": "Quin nombre decimal és equivalent a la fracció 3/4?",
    "opcions": [
      "0,75",
      "0,34",
      "0,43",
      "0,25"
    ],
    "resposta_correcta": "0,75"
  },
  {
    "id": "5è_mat-5-1_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Nombres decimals",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Afegir un zero al final de la part decimal no canvia el valor: 3,70 = 3,7.",
    "pregunta": "3,70 i 3,7 són el mateix nombre.",
    "resposta_correcta": true
  },
  {
    "id": "5è_mat-5-1_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Nombres decimals",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "Una dècima és 0,1. Per tant, 2,9 + 0,1 = 3.",
    "pregunta": "Quin nombre és una dècima més gran que 2,9?",
    "resposta_correcta": "3",
    "respostes_acceptades": [
      "3",
      "3,0",
      "3.0",
      "tres"
    ]
  },
  {
    "id": "5è_mat-5-2_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Fraccions, decimals i percentatges",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "50 % vol dir 50 de cada 100, que és la meitat: 1/2.",
    "pregunta": "Quina fracció representa el 50 %?",
    "opcions": [
      "1/2",
      "1/4",
      "1/5",
      "1/3"
    ],
    "resposta_correcta": "1/2"
  },
  {
    "id": "5è_mat-5-2_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Fraccions, decimals i percentatges",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "0,25 equival a 25 centèsimes, és a dir, 25 %.",
    "pregunta": "0,25 és equivalent a quin percentatge?",
    "resposta_correcta": "25%",
    "respostes_acceptades": [
      "25%",
      "25 %",
      "25",
      "el 25%",
      "el 25 %",
      "25 per cent",
      "vint-i-cinc per cent"
    ]
  },
  {
    "id": "5è_mat-5-2_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Fraccions, decimals i percentatges",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "3/4 equival a 75 %, ja que 3 ÷ 4 = 0,75.",
    "pregunta": "3/4 i 75 % representen la mateixa quantitat.",
    "resposta_correcta": true
  },
  {
    "id": "5è_mat-5-2_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Fraccions, decimals i percentatges",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "0,2 són 2 dècimes, és a dir, 2/10. Si simplifiquem dividint per 2, queda 1/5.",
    "pregunta": "Quina fracció és equivalent a 0,2?",
    "opcions": [
      "1/5",
      "1/4",
      "1/2",
      "1/8"
    ],
    "resposta_correcta": "1/5"
  },
  {
    "id": "5è_mat-5-2_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Fraccions, decimals i percentatges",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "Un percentatge diu quantes parts de 100 són. 1/4 és 1 part de cada 4, i 100 ÷ 4 = 25. Per tant, 1/4 = 25 %.",
    "pregunta": "Escriu com a percentatge la fracció 1/4.",
    "resposta_correcta": "25%",
    "respostes_acceptades": [
      "25%",
      "25 %",
      "25",
      "el 25%",
      "el 25 %",
      "25 per cent",
      "vint-i-cinc per cent"
    ]
  },
  {
    "id": "5è_mat-5-2_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Fraccions, decimals i percentatges",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "Per passar una fracció a percentatge, pensa quantes parts de 100 són: la meitat és 50, la desena part és 10.",
    "pregunta": "Relaciona cada fracció amb el seu percentatge.",
    "parelles": [
      {
        "a": "1/2",
        "b": "50 %"
      },
      {
        "a": "1/4",
        "b": "25 %"
      },
      {
        "a": "3/4",
        "b": "75 %"
      },
      {
        "a": "1/10",
        "b": "10 %"
      }
    ]
  },
  {
    "id": "5è_mat-5-2_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Fraccions, decimals i percentatges",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "40 % vol dir 40 de cada 100: 40 ÷ 100 = 0,40 = 0,4.",
    "pregunta": "Quin nombre decimal correspon al 40 %?",
    "opcions": [
      "0,4",
      "4,0",
      "0,04",
      "0,14"
    ],
    "resposta_correcta": "0,4"
  },
  {
    "id": "5è_mat-5-2_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Fraccions, decimals i percentatges",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "El 50 % és la meitat: 20 ÷ 2 = 10 alumnes.",
    "pregunta": "En una classe de 20 alumnes, el 50 % porta ulleres. Quants alumnes porten ulleres?",
    "resposta_correcta": "10",
    "respostes_acceptades": [
      "10",
      "deu",
      "10 alumnes",
      "deu alumnes"
    ]
  },
  {
    "id": "5è_mat-5-3_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Múltiples i divisors",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Els múltiples de 5 acaben en 0 o en 5: 30 = 5 × 6.",
    "pregunta": "Quin d'aquests nombres és múltiple de 5?",
    "opcions": [
      "30",
      "27",
      "32",
      "19"
    ],
    "resposta_correcta": "30"
  },
  {
    "id": "5è_mat-5-3_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Múltiples i divisors",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Un divisor de 12 el divideix sense que sobri res: 12 ÷ 4 = 3, exacte.",
    "pregunta": "Quin és un divisor de 12?",
    "opcions": [
      "4",
      "5",
      "7",
      "9"
    ],
    "resposta_correcta": "4"
  },
  {
    "id": "5è_mat-5-3_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Múltiples i divisors",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Tots els nombres parells es poden dividir exactament per 2.",
    "pregunta": "El 2 és divisor de tots els nombres parells.",
    "resposta_correcta": true
  },
  {
    "id": "5è_mat-5-3_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Múltiples i divisors",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "10 es pot dividir exactament per 1, 2, 5 i 10.",
    "pregunta": "Quins són tots els divisors de 10?",
    "resposta_correcta": "1, 2, 5, 10",
    "conjunt": true,
    "respostes_acceptades": [
      "1, 2, 5, 10",
      "1,2,5,10",
      "1, 2, 5 i 10"
    ]
  },
  {
    "id": "5è_mat-5-3_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Múltiples i divisors",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "Els múltiples de 7 són 7, 14, 21, 28… El primer que passa de 20 és el 21 (7 × 3).",
    "pregunta": "Escriu el primer múltiple de 7 més gran que 20.",
    "resposta_correcta": "21",
    "respostes_acceptades": [
      "21",
      "vint-i-u"
    ]
  },
  {
    "id": "5è_mat-5-3_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Múltiples i divisors",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "12 és a la taula del 3 (3 × 4) i també a la del 4 (4 × 3).",
    "pregunta": "Quin nombre és múltiple de 3 i de 4 alhora?",
    "opcions": [
      "12",
      "10",
      "15",
      "8"
    ],
    "resposta_correcta": "12"
  },
  {
    "id": "5è_mat-5-3_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Múltiples i divisors",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "6 × 4 = 24. Per tant, 24 és múltiple de 6.",
    "pregunta": "El 24 és múltiple de 6.",
    "resposta_correcta": true
  },
  {
    "id": "5è_mat-5-3_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Múltiples i divisors",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "9 × 4 = 36, 9 × 5 = 45 i 9 × 6 = 54. Entre 40 i 50 només hi ha el 45.",
    "pregunta": "Quin múltiple de 9 hi ha entre 40 i 50?",
    "resposta_correcta": "45",
    "respostes_acceptades": [
      "45",
      "quaranta-cinc"
    ]
  },
  {
    "id": "5è_mat-5-4_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Perímetres i àrees",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "El perímetre és la vora (sumem costats); l'àrea és la superfície. El triangle és la meitat d'un rectangle, per això dividim per 2.",
    "pregunta": "Relaciona cada mesura amb la seva fórmula.",
    "parelles": [
      {
        "a": "Perímetre d'un rectangle",
        "b": "Suma dels quatre costats"
      },
      {
        "a": "Àrea d'un rectangle",
        "b": "Base × alçada"
      },
      {
        "a": "Àrea d'un triangle",
        "b": "(Base × alçada) ÷ 2"
      }
    ]
  },
  {
    "id": "5è_mat-5-4_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Perímetres i àrees",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "El perímetre és la suma dels quatre costats: 6 + 3 + 6 + 3 = 18 cm.",
    "pregunta": "Calcula el perímetre d'un rectangle de 6 cm de base i 3 cm d'alçada (en cm).",
    "resposta_correcta": "18",
    "respostes_acceptades": [
      "18",
      "18 cm",
      "18cm"
    ]
  },
  {
    "id": "5è_mat-5-4_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Perímetres i àrees",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "L'àrea d'un rectangle és el nombre de quadrets que hi caben: files × columnes, és a dir, base × alçada.",
    "pregunta": "Com es calcula l'àrea d'un rectangle?",
    "opcions": [
      "Base × alçada",
      "Base + alçada",
      "(Base + alçada) × 2",
      "Base ÷ alçada"
    ],
    "resposta_correcta": "Base × alçada"
  },
  {
    "id": "5è_mat-5-4_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Perímetres i àrees",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "Àrea = base × alçada = 5 × 4 = 20 cm².",
    "pregunta": "Calcula l'àrea d'un rectangle de 5 cm de base i 4 cm d'alçada (en cm²).",
    "resposta_correcta": "20",
    "respostes_acceptades": [
      "20",
      "20 cm²",
      "20cm²",
      "20 cm2",
      "20cm2"
    ]
  },
  {
    "id": "5è_mat-5-4_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Perímetres i àrees",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Un quadrat té quatre costats iguals, no cinc.",
    "pregunta": "Un quadrat té cinc costats iguals.",
    "resposta_correcta": false
  },
  {
    "id": "5è_mat-5-4_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Perímetres i àrees",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Àrea del triangle = (base × alçada) ÷ 2 = (8 × 5) ÷ 2 = 40 ÷ 2 = 20 cm².",
    "pregunta": "Quina és l'àrea d'un triangle de base 8 cm i alçada 5 cm?",
    "opcions": [
      "20 cm²",
      "40 cm²",
      "13 cm²",
      "10 cm²"
    ],
    "resposta_correcta": "20 cm²"
  },
  {
    "id": "5è_mat-5-4_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Perímetres i àrees",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "El perímetre és la suma dels quatre costats: 5 × 4 = 20 cm. El 25 és l'àrea (25 cm²).",
    "pregunta": "El perímetre d'un quadrat de 5 cm de costat és de 25 cm.",
    "resposta_correcta": false
  },
  {
    "id": "5è_mat-5-4_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Perímetres i àrees",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "Sumem els tres costats: 7 + 7 + 7 = 21 cm.",
    "pregunta": "Un triangle té els tres costats iguals, de 7 cm cadascun. Quin és el seu perímetre (en cm)?",
    "resposta_correcta": "21",
    "respostes_acceptades": [
      "21",
      "21 cm",
      "vint-i-u"
    ]
  },
  {
    "id": "5è_mat-5-5_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Mitjana i moda",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "Mitjana: repartir a parts iguals. Moda: la dada que està «de moda», la que surt més. Mediana: la del mig.",
    "pregunta": "Relaciona cada mesura estadística amb la seva definició.",
    "parelles": [
      {
        "a": "Mitjana",
        "b": "Sumar totes les dades i dividir pel nombre de dades"
      },
      {
        "a": "Moda",
        "b": "La dada que es repeteix més vegades"
      },
      {
        "a": "Mediana",
        "b": "La dada que queda al mig quan s'ordenen les dades"
      }
    ]
  },
  {
    "id": "5è_mat-5-5_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Mitjana i moda",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "Sumem les dades i dividim pel nombre de dades: (4 + 6 + 8) ÷ 3 = 18 ÷ 3 = 6.",
    "pregunta": "Calcula la mitjana de 4, 6 i 8.",
    "resposta_correcta": "6",
    "respostes_acceptades": [
      "6",
      "sis"
    ]
  },
  {
    "id": "5è_mat-5-5_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Mitjana i moda",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "La moda és la dada que es repeteix més vegades, com la cosa que està «de moda» i surt a tot arreu.",
    "pregunta": "Com s'anomena la dada que es repeteix més vegades en un conjunt?",
    "opcions": [
      "Moda",
      "Mitjana",
      "Mediana",
      "Freqüència"
    ],
    "resposta_correcta": "Moda"
  },
  {
    "id": "5è_mat-5-5_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Mitjana i moda",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "El 2 és la dada que es repeteix més vegades, per tant és la moda.",
    "pregunta": "En les dades 2, 2, 3, 5, la moda és 2.",
    "resposta_correcta": true
  },
  {
    "id": "5è_mat-5-5_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Mitjana i moda",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El 7 surt dues vegades i les altres notes només una: la moda és 7.",
    "pregunta": "Quina és la moda d'aquestes notes: 6, 7, 7, 8, 9?",
    "opcions": [
      "7",
      "6",
      "8",
      "9"
    ],
    "resposta_correcta": "7"
  },
  {
    "id": "5è_mat-5-5_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Mitjana i moda",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "Sumem i dividim pel nombre de dades: (10 + 20 + 30) ÷ 3 = 60 ÷ 3 = 20.",
    "pregunta": "Calcula la mitjana de 10, 20 i 30.",
    "resposta_correcta": "20",
    "respostes_acceptades": [
      "20",
      "vint"
    ]
  },
  {
    "id": "5è_mat-5-5_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Mitjana i moda",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "La moda és la dada que es repeteix més: el 4. El 9 és la dada més gran.",
    "pregunta": "En les dades 1, 4, 4, 9, la moda és 9.",
    "resposta_correcta": false
  },
  {
    "id": "5è_mat-5-5_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Mitjana i moda",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Sumem i dividim pel nombre de salts: 90 + 100 + 110 = 300, i 300 ÷ 3 = 100 cm.",
    "pregunta": "La Berta ha fet tres salts: 90 cm, 100 cm i 110 cm. Quina és la mitjana?",
    "opcions": [
      "100 cm",
      "110 cm",
      "90 cm",
      "300 cm"
    ],
    "resposta_correcta": "100 cm"
  },
  {
    "id": "5è_mat-5-6_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Operacions i càlcul",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "Posa les comes una sota l'altra i suma: 12,50 + 3,75 = 16,25.",
    "pregunta": "12,5 + 3,75 = ?",
    "resposta_correcta": "16,25",
    "respostes_acceptades": [
      "16,25",
      "16.25"
    ]
  },
  {
    "id": "5è_mat-5-6_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Operacions i càlcul",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "4,6 × 3 = 13,8. Multiplica 46 × 3 = 138 i després posa la coma deixant una xifra decimal.",
    "pregunta": "4,6 × 3 = ?",
    "resposta_correcta": "13,8",
    "respostes_acceptades": [
      "13,8",
      "13.8",
      "13,80",
      "13.80"
    ]
  },
  {
    "id": "5è_mat-5-6_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Operacions i càlcul",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Primer es fa la multiplicació i després la resta: 3 × 4 = 12, i 20 − 12 = 8.",
    "pregunta": "Quin és el resultat de 20 − 3 × 4?",
    "opcions": [
      "8",
      "68",
      "17",
      "12"
    ],
    "resposta_correcta": "8"
  },
  {
    "id": "5è_mat-5-6_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Operacions i càlcul",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Primer es fa el que hi ha dins del parèntesi: 5 + 3 = 8, i després 8 × 2 = 16.",
    "pregunta": "Quin és el resultat de (5 + 3) × 2?",
    "opcions": [
      "16",
      "11",
      "13",
      "10"
    ],
    "resposta_correcta": "16"
  },
  {
    "id": "5è_mat-5-6_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Operacions i càlcul",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "Una potència és una multiplicació repetida: 5² = 5 × 5 = 25 i 2³ = 2 × 2 × 2 = 8.",
    "pregunta": "Relaciona cada potència amb el seu valor.",
    "parelles": [
      {
        "a": "5²",
        "b": "25"
      },
      {
        "a": "2³",
        "b": "8"
      },
      {
        "a": "10²",
        "b": "100"
      },
      {
        "a": "3³",
        "b": "27"
      }
    ]
  },
  {
    "id": "5è_mat-5-6_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Operacions i càlcul",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Elevar al quadrat és multiplicar dos factors iguals al nombre: 6² = 6 × 6 = 36. No és 6 × 2 = 12.",
    "pregunta": "6² (sis al quadrat) és igual a 36.",
    "resposta_correcta": true
  },
  {
    "id": "5è_mat-5-6_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Operacions i càlcul",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "7 és el mateix que 7,0. I 7,0 − 2,4 = 4,6.",
    "pregunta": "7 − 2,4 = ?",
    "resposta_correcta": "4,6",
    "respostes_acceptades": [
      "4,6",
      "4.6",
      "4,60"
    ]
  },
  {
    "id": "5è_mat-5-6_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Operacions i càlcul",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Primer la divisió: 36 ÷ 4 = 9. Després la suma: 9 + 5 = 14.",
    "pregunta": "Quin és el resultat de 36 ÷ 4 + 5?",
    "opcions": [
      "14",
      "4",
      "9",
      "45"
    ],
    "resposta_correcta": "14"
  },
  {
    "id": "5è_mat-5-7_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Resolució de problemes",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "Primer sumes el que costa tot: 18 + 25 = 43 €. Després restes: 50 − 43 = 7 €.",
    "pregunta": "Una samarreta costa 18 € i uns pantalons, 25 €. Si pagues amb un bitllet de 50 €, quants euros et tornen?",
    "resposta_correcta": "7",
    "respostes_acceptades": [
      "7",
      "7 €",
      "7 euros",
      "7,00",
      "7,00 €",
      "set",
      "set euros"
    ]
  },
  {
    "id": "5è_mat-5-7_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Resolució de problemes",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Si 3 quaderns costen 6 €, 1 quadern costa 6 ÷ 3 = 2 €. Per tant, 5 quaderns costen 5 × 2 = 10 €.",
    "pregunta": "Si 3 quaderns costen 6 €, quant costen 5 quaderns?",
    "opcions": [
      "10 €",
      "8 €",
      "11 €",
      "30 €"
    ],
    "resposta_correcta": "10 €"
  },
  {
    "id": "5è_mat-5-7_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Resolució de problemes",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Cada centímetre del plànol són 100 m a la realitat: 4 × 100 = 400 m.",
    "pregunta": "En un plànol, 1 cm representa 100 m a la realitat. Dues cases estan a 4 cm de distància en el plànol. A quina distància estan a la realitat?",
    "opcions": [
      "400 m",
      "104 m",
      "40 m",
      "4 m"
    ],
    "resposta_correcta": "400 m"
  },
  {
    "id": "5è_mat-5-7_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Resolució de problemes",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "Primer restes els que baixen: 45 − 12 = 33. Després sumes els que pugen: 33 + 8 = 41.",
    "pregunta": "Un autobús porta 45 passatgers. A la primera parada en baixen 12 i en pugen 8. Quants passatgers porta ara?",
    "resposta_correcta": "41",
    "respostes_acceptades": [
      "41",
      "41 passatgers",
      "quaranta-un",
      "quaranta-un passatgers"
    ]
  },
  {
    "id": "5è_mat-5-7_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Resolució de problemes",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El pastís té 8 trossos i en mengem 3: en queden 8 − 3 = 5. Per tant, queden 5 de 8 trossos, és a dir, 5/8.",
    "pregunta": "Un pastís es talla en 8 trossos iguals. Si en mengem 3, quina fracció del pastís queda?",
    "opcions": [
      "5/8",
      "3/8",
      "3/5",
      "5/3"
    ],
    "resposta_correcta": "5/8"
  },
  {
    "id": "5è_mat-5-7_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Resolució de problemes",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "3 × 2,50 = 7,50 €, que és més de 7 €. Per això l'afirmació és falsa.",
    "pregunta": "Si 1 kg de pomes costa 2,50 €, 3 kg de pomes costen menys de 7 €.",
    "resposta_correcta": false
  },
  {
    "id": "5è_mat-5-7_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Resolució de problemes",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "Restem les que ja has llegit: 120 − 45 = 75 pàgines.",
    "pregunta": "Un llibre té 120 pàgines i ja n'has llegit 45. Quantes pàgines et falten?",
    "resposta_correcta": "75",
    "respostes_acceptades": [
      "75",
      "setanta-cinc",
      "75 pàgines"
    ]
  },
  {
    "id": "5è_mat-5-7_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Resolució de problemes",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "26 ÷ 4 = 6 i en sobren 2. Amb 6 cotxes només hi caben 24 alumnes, així que en calen 7.",
    "pregunta": "26 alumnes van d'excursió en cotxes. A cada cotxe hi caben 4 alumnes. Quants cotxes calen, com a mínim?",
    "opcions": [
      "7",
      "6",
      "8",
      "5"
    ],
    "resposta_correcta": "7"
  },
  {
    "id": "5è_mat-5-8_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Mesura: unitats i sistema mètric",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "El metre mesura la longitud, el gram la massa, el litre la capacitat i el metre quadrat la superfície.",
    "pregunta": "Relaciona cada unitat amb el que mesura.",
    "parelles": [
      {
        "a": "Metre (m)",
        "b": "Longitud"
      },
      {
        "a": "Gram (g)",
        "b": "Massa"
      },
      {
        "a": "Litre (l)",
        "b": "Capacitat"
      },
      {
        "a": "Metre quadrat (m²)",
        "b": "Superfície"
      }
    ]
  },
  {
    "id": "5è_mat-5-8_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Mesura: unitats i sistema mètric",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "1 km = 1000 m. Per tant, 1,5 km = 1,5 × 1000 = 1500 m.",
    "pregunta": "Quants metres són 1,5 km?",
    "opcions": [
      "1500 m",
      "150 m",
      "15 m",
      "15 000 m"
    ],
    "resposta_correcta": "1500 m"
  },
  {
    "id": "5è_mat-5-8_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Mesura: unitats i sistema mètric",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "«Quilo» vol dir mil: 1 kg = 1000 g.",
    "pregunta": "Un quilogram (1 kg) són 1000 grams.",
    "resposta_correcta": true
  },
  {
    "id": "5è_mat-5-8_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Mesura: unitats i sistema mètric",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Les distàncies llargues es mesuren en quilòmetres. El centímetre és massa petit, i els quilograms i els litres no mesuren longituds.",
    "pregunta": "Quina unitat és la més adequada per mesurar la distància entre dues ciutats?",
    "opcions": [
      "El quilòmetre",
      "El centímetre",
      "El quilogram",
      "El litre"
    ],
    "resposta_correcta": "El quilòmetre"
  },
  {
    "id": "5è_mat-5-8_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Mesura: unitats i sistema mètric",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "Ho passem tot a centímetres: 25 mm = 2,5 cm; 3 dm = 30 cm; 40 cm; 1 m = 100 cm. Ordenades: 2,5 < 30 < 40 < 100.",
    "pregunta": "Ordena les longituds de la més petita a la més gran.",
    "elements_ordre_correcte": [
      "25 mm",
      "3 dm",
      "40 cm",
      "1 m"
    ]
  },
  {
    "id": "5è_mat-5-8_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Mesura: unitats i sistema mètric",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "2 litres són 2000 mil·lilitres. 2000 ÷ 250 = 8 gots.",
    "pregunta": "Una ampolla té 2 litres d'aigua. Quants gots de 250 mil·lilitres es poden omplir?",
    "resposta_correcta": "8",
    "respostes_acceptades": [
      "8",
      "8 gots",
      "vuit",
      "vuit gots"
    ]
  },
  {
    "id": "5è_mat-5-8_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Mesura: unitats i sistema mètric",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Un litre són 1000 ml. 1000 ÷ 4 = 250 ml.",
    "pregunta": "Un quart de litre són 250 ml.",
    "resposta_correcta": true
  },
  {
    "id": "5è_mat-5-8_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Mesura: unitats i sistema mètric",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "1 kg són 1000 g. La meitat són 500 g.",
    "pregunta": "Quants grams són 0,5 kg?",
    "opcions": [
      "500 g",
      "50 g",
      "5 g",
      "5000 g"
    ],
    "resposta_correcta": "500 g"
  },
  {
    "id": "6è_mat-6-1_q1",
    "curs": "6è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Operacions amb decimals",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "3,5 + 2,25 = ?",
    "resposta_correcta": "5,75",
    "respostes_acceptades": [
      "5,75",
      "5.75"
    ]
  },
  {
    "id": "6è_mat-6-1_q2",
    "curs": "6è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Operacions amb decimals",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "7,2 - 3,45 = ?",
    "resposta_correcta": "3,75",
    "respostes_acceptades": [
      "3,75",
      "3.75"
    ]
  },
  {
    "id": "6è_mat-6-1_q3",
    "curs": "6è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Operacions amb decimals",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "4,2 × 3 = ?",
    "opcions": [
      "12,6",
      "12,2",
      "14,2",
      "7,2"
    ],
    "resposta_correcta": "12,6"
  },
  {
    "id": "6è_mat-6-1_q4",
    "curs": "6è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Operacions amb decimals",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "9,6 ÷ 4 = ?",
    "resposta_correcta": "2,4",
    "respostes_acceptades": [
      "2,4",
      "2.4"
    ]
  },
  {
    "id": "6è_mat-6-1_q5",
    "curs": "6è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Operacions amb decimals",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Per sumar decimals cal alinear la coma de cada número exactament, sense moure-la.",
    "pregunta": "Per sumar decimals cal moure la coma dues posicions a la dreta.",
    "resposta_correcta": false
  },
  {
    "id": "6è_mat-6-1_q6",
    "curs": "6è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Operacions amb decimals",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quina és una bona estimació de 19,8 × 5?",
    "opcions": [
      "Aproximadament 100",
      "Aproximadament 50",
      "Aproximadament 200",
      "Aproximadament 20"
    ],
    "resposta_correcta": "Aproximadament 100"
  },
  {
    "id": "6è_mat-6-2_q1",
    "curs": "6è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Percentatges i proporcionalitat",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quin és el 10 % de 200?",
    "resposta_correcta": "20",
    "respostes_acceptades": [
      "20"
    ]
  },
  {
    "id": "6è_mat-6-2_q2",
    "curs": "6è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Percentatges i proporcionalitat",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Calcula el 25 % de 80.",
    "resposta_correcta": "20",
    "respostes_acceptades": [
      "20"
    ]
  },
  {
    "id": "6è_mat-6-2_q3",
    "curs": "6è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Percentatges i proporcionalitat",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Si 2 llapis costen 1 €, quant costaran 6 llapis?",
    "opcions": [
      "3 €",
      "2 €",
      "6 €",
      "1 €"
    ],
    "resposta_correcta": "3 €"
  },
  {
    "id": "6è_mat-6-2_q4",
    "curs": "6è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Percentatges i proporcionalitat",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "El 50 % equival a la meitat d'una quantitat.",
    "pregunta": "El 50 % d'una quantitat és la meitat.",
    "resposta_correcta": true
  },
  {
    "id": "6è_mat-6-2_q5",
    "curs": "6è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Percentatges i proporcionalitat",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "El 25 % de 40 € són 10 €; 40 − 10 = 30 €.",
    "pregunta": "Un pantaló costa 40 € i té un 25 % de descompte. Quant costa ara?",
    "resposta_correcta": "30 €",
    "respostes_acceptades": [
      "30 €",
      "30€",
      "30 euros",
      "30"
    ]
  },
  {
    "id": "6è_mat-6-2_q6",
    "curs": "6è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Percentatges i proporcionalitat",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Calcula el 20 % de 150.",
    "resposta_correcta": "30",
    "respostes_acceptades": [
      "30"
    ]
  },
  {
    "id": "6è_mat-6-3_q1",
    "curs": "6è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Educació financera",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Relaciona cada terme financer amb la seva definició.",
    "parelles": [
      {
        "a": "L'IVA",
        "b": "Un impost que paguem en moltes compres"
      },
      {
        "a": "El sou",
        "b": "Els diners que es reben per treballar"
      },
      {
        "a": "L'estalvi",
        "b": "Els diners que es guarden sense gastar"
      },
      {
        "a": "El descompte",
        "b": "Una rebaixa en el preu d'un producte"
      }
    ]
  },
  {
    "id": "6è_mat-6-3_q2",
    "curs": "6è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Educació financera",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "Una rebaixa redueix el preu respecte a l'original.",
    "pregunta": "Si un producte té una rebaixa, el preu final és més baix o més alt que l'original?",
    "resposta_correcta": "Més baix",
    "respostes_acceptades": [
      "Més baix",
      "més baix",
      "Més baix que l'original",
      "baix",
      "més barat"
    ]
  },
  {
    "id": "6è_mat-6-3_q3",
    "curs": "6è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Educació financera",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "El consum responsable implica valorar preu i qualitat abans de comprar.",
    "pregunta": "Comparar preu i qualitat abans de comprar és consum responsable.",
    "resposta_correcta": true
  },
  {
    "id": "6è_mat-6-3_q4",
    "curs": "6è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Educació financera",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quina d'aquestes opcions és més barata per unitat?",
    "opcions": [
      "3 boles de pa per 3 €",
      "1 bola de pa per 1,20 €",
      "2 boles de pa per 2,50 €",
      "4 boles de pa per 5 €"
    ],
    "resposta_correcta": "3 boles de pa per 3 €"
  },
  {
    "id": "6è_mat-6-3_q5",
    "curs": "6è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Educació financera",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Si guardes 5 € cada setmana, quants diners tindràs en 4 setmanes?",
    "resposta_correcta": "20",
    "respostes_acceptades": [
      "20"
    ]
  },
  {
    "id": "6è_mat-6-3_q6",
    "curs": "6è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Educació financera",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Què és un interès bancari?",
    "opcions": [
      "Els diners extra que el banc paga o cobra per un dipòsit o préstec",
      "El preu d'un producte",
      "Un impost obligatori",
      "Un descompte en una botiga"
    ],
    "resposta_correcta": "Els diners extra que el banc paga o cobra per un dipòsit o préstec"
  },
  {
    "id": "6è_mat-6-4_q1",
    "curs": "6è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Angles i figures geomètriques",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quin instrument es fa servir per mesurar angles?",
    "opcions": [
      "El transportador d'angles",
      "El regle",
      "La balança",
      "El termòmetre"
    ],
    "resposta_correcta": "El transportador d'angles"
  },
  {
    "id": "6è_mat-6-4_q2",
    "curs": "6è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Angles i figures geomètriques",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Relaciona cada tipus d'angle amb la seva mesura.",
    "parelles": [
      {
        "a": "Angle recte",
        "b": "Fa exactament 90°"
      },
      {
        "a": "Angle agut",
        "b": "Fa menys de 90°"
      },
      {
        "a": "Angle obtús",
        "b": "Fa entre 90° i 180°"
      },
      {
        "a": "Angle pla",
        "b": "Fa exactament 180°"
      }
    ]
  },
  {
    "id": "6è_mat-6-4_q3",
    "curs": "6è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Angles i figures geomètriques",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Un angle agut mesura menys de 90°; un angle obtús mesura més de 90°.",
    "pregunta": "Un angle agut mesura més de 90°.",
    "resposta_correcta": false
  },
  {
    "id": "6è_mat-6-4_q4",
    "curs": "6è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Angles i figures geomètriques",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quants graus té un angle obtús?",
    "opcions": [
      "Entre 90° i 180°",
      "Menys de 90°",
      "Exactament 90°",
      "Exactament 180°"
    ],
    "resposta_correcta": "Entre 90° i 180°"
  },
  {
    "id": "6è_mat-6-4_q5",
    "curs": "6è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Angles i figures geomètriques",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "La circumferència és la línia; el cercle és la circumferència i tot el que hi ha a dins.",
    "pregunta": "Quina línia té tots els punts a la mateixa distància del centre?",
    "resposta_correcta": "Circumferència",
    "respostes_acceptades": [
      "Circumferència",
      "circumferència",
      "La circumferència"
    ]
  },
  {
    "id": "6è_mat-6-4_q6",
    "curs": "6è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Angles i figures geomètriques",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Relaciona cada terme amb la seva definició.",
    "parelles": [
      {
        "a": "Semblants",
        "b": "Tenen la mateixa forma però mida diferent"
      },
      {
        "a": "Congruents",
        "b": "Tenen la mateixa forma i la mateixa mida"
      },
      {
        "a": "Simètriques",
        "b": "Es poden dividir en parts idèntiques i invertides"
      },
      {
        "a": "Perpendiculars",
        "b": "Formen un angle de 90° entre elles"
      }
    ]
  },
  {
    "id": "6è_mat-6-5_q1",
    "curs": "6è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Estadística i probabilitat",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Relaciona cada mesura estadística amb la seva definició.",
    "parelles": [
      {
        "a": "Mediana",
        "b": "La dada del mig quan s'ordenen les dades de més petita a més gran"
      },
      {
        "a": "Moda",
        "b": "La dada que es repeteix més vegades"
      },
      {
        "a": "Mitjana",
        "b": "La suma de totes les dades dividida pel nombre de dades"
      },
      {
        "a": "Freqüència",
        "b": "El nombre de vegades que apareix una dada"
      }
    ]
  },
  {
    "id": "6è_mat-6-5_q2",
    "curs": "6è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Estadística i probabilitat",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Calcula la mediana de 3, 5, 7.",
    "resposta_correcta": "5",
    "respostes_acceptades": [
      "5"
    ]
  },
  {
    "id": "6è_mat-6-5_q3",
    "curs": "6è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Estadística i probabilitat",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quantes vegades apareix una dada en un conjunt s'anomena...",
    "opcions": [
      "Freqüència",
      "Mediana",
      "Mitjana",
      "Moda"
    ],
    "resposta_correcta": "Freqüència"
  },
  {
    "id": "6è_mat-6-5_q4",
    "curs": "6è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Estadística i probabilitat",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Tots els nombres del dau tenen la mateixa probabilitat, 1 entre 6.",
    "pregunta": "En llançar un dau normal, és més probable que surti un 6 que un 3.",
    "resposta_correcta": false
  },
  {
    "id": "6è_mat-6-5_q5",
    "curs": "6è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Estadística i probabilitat",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "Una moneda té dues cares possibles, així que la probabilitat és 1 entre 2.",
    "pregunta": "Si llences una moneda, quina és la probabilitat que surti cara?",
    "resposta_correcta": "1 entre 2",
    "respostes_acceptades": [
      "1 entre 2",
      "1/2",
      "50%",
      "0,5",
      "0.5",
      "50 %"
    ]
  },
  {
    "id": "6è_mat-6-5_q6",
    "curs": "6è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Estadística i probabilitat",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quina d'aquestes dades NO és útil per calcular una mitjana?",
    "opcions": [
      "El nom d'un alumne",
      "Les notes d'un examen",
      "Les altures d'un grup",
      "Els diners estalviats"
    ],
    "resposta_correcta": "El nom d'un alumne"
  },
  {
    "id": "5è_cat-5-1_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Tipus de textos",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "La narració explica fets que passen en un ordre temporal (un abans i un després).",
    "pregunta": "Quin tipus de text explica fets que passen en un ordre temporal?",
    "resposta_correcta": "La narració",
    "respostes_acceptades": [
      "La narració",
      "la narració",
      "Narració",
      "narració",
      "El text narratiu",
      "Text narratiu",
      "Narratiu",
      "Una narració"
    ]
  },
  {
    "id": "5è_cat-5-1_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Tipus de textos",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "La descripció explica com és algú o alguna cosa, sense seguir un ordre temporal.",
    "pregunta": "Quin tipus de text explica com és una persona, un lloc o una cosa?",
    "resposta_correcta": "La descripció",
    "respostes_acceptades": [
      "La descripció",
      "la descripció",
      "Descripció",
      "descripció",
      "El text descriptiu",
      "Text descriptiu",
      "Descriptiu",
      "Una descripció"
    ]
  },
  {
    "id": "5è_cat-5-1_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Tipus de textos",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Un diàleg és una conversa entre dues o més persones que es diuen coses l'una a l'altra.",
    "pregunta": "Un diàleg és un text escrit per una sola persona sense interlocutor.",
    "resposta_correcta": false
  },
  {
    "id": "5è_cat-5-1_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Tipus de textos",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "L'exposició explica un tema amb dades i informació certa, com un text del llibre de medi.",
    "pregunta": "Quin tipus de text informa sobre un tema amb dades objectives?",
    "opcions": [
      "L'exposició",
      "La narració",
      "El diàleg",
      "La poesia"
    ],
    "resposta_correcta": "L'exposició"
  },
  {
    "id": "5è_cat-5-1_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Tipus de textos",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Una narració explica uns fets: comença (inici), després passa alguna cosa que ho complica (nus) i al final es resol d'alguna manera (desenllaç).",
    "pregunta": "Quina és una característica típica de la narració?",
    "opcions": [
      "Té un inici, un nus i un desenllaç",
      "Només té diàlegs",
      "No té personatges",
      "És sempre en vers"
    ],
    "resposta_correcta": "Té un inici, un nus i un desenllaç"
  },
  {
    "id": "5è_cat-5-1_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Tipus de textos",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "Pensa què vol fer cada text: explicar fets, dir com és una cosa, reproduir una conversa o informar d'un tema.",
    "pregunta": "Relaciona cada tipus de text amb el seu objectiu principal.",
    "parelles": [
      {
        "a": "Narració",
        "b": "Explicar fets en un ordre"
      },
      {
        "a": "Descripció",
        "b": "Dir com és algú o alguna cosa"
      },
      {
        "a": "Diàleg",
        "b": "Reproduir una conversa"
      },
      {
        "a": "Exposició",
        "b": "Informar sobre un tema"
      }
    ]
  },
  {
    "id": "5è_cat-5-1_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Tipus de textos",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El text diu com és el gat: és una descripció.",
    "pregunta": "«El meu gat és gros i negre, i té els ulls verds i brillants.» Quin tipus de text és?",
    "opcions": [
      "Descripció",
      "Narració",
      "Diàleg",
      "Exposició"
    ],
    "resposta_correcta": "Descripció"
  },
  {
    "id": "5è_cat-5-1_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Tipus de textos",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Un conte explica fets (narració), diu com són els personatges (descripció) i els fa parlar (diàleg).",
    "pregunta": "En un conte hi pot haver narració, descripció i diàleg alhora.",
    "resposta_correcta": true
  },
  {
    "id": "5è_cat-5-2_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Gèneres literaris",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "La narrativa explica històries en prosa amb un narrador: contes, novel·les, llegendes…",
    "pregunta": "A quin gènere literari pertanyen les novel·les i els contes?",
    "opcions": [
      "La narrativa",
      "La poesia",
      "El teatre",
      "L'assaig"
    ],
    "resposta_correcta": "La narrativa"
  },
  {
    "id": "5è_cat-5-2_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Gèneres literaris",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El teatre s'escriu perquè uns actors el representin davant del públic, damunt d'un escenari.",
    "pregunta": "Quin gènere literari es representa sobre un escenari?",
    "opcions": [
      "El teatre",
      "La narrativa",
      "La poesia",
      "La descripció"
    ],
    "resposta_correcta": "El teatre"
  },
  {
    "id": "5è_cat-5-2_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Gèneres literaris",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Els poemes solen estructurar-se en versos agrupats en estrofes.",
    "pregunta": "La poesia sol organitzar-se en versos i estrofes.",
    "resposta_correcta": true
  },
  {
    "id": "5è_cat-5-2_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Gèneres literaris",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "El protagonista és el personatge principal; el narrador és la veu que explica la història dins del llibre; l'autor és la persona real que l'ha escrit.",
    "pregunta": "Relaciona cada paper de la història amb la seva definició.",
    "parelles": [
      {
        "a": "Protagonista",
        "b": "El personatge principal de la història"
      },
      {
        "a": "Antagonista",
        "b": "El personatge que s'oposa al protagonista"
      },
      {
        "a": "Narrador",
        "b": "Qui explica la història"
      },
      {
        "a": "Autor",
        "b": "Qui ha escrit l'obra"
      }
    ]
  },
  {
    "id": "5è_cat-5-2_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Gèneres literaris",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "L'escenari respon a on i quan; el tema, a de què tracta; la trama, a què passa; el desenllaç, a com acaba.",
    "pregunta": "Relaciona cada element de la història amb la seva definició.",
    "parelles": [
      {
        "a": "Escenari",
        "b": "El lloc i el moment on passa la història"
      },
      {
        "a": "Tema",
        "b": "De què tracta la història"
      },
      {
        "a": "Trama",
        "b": "L'encadenament d'esdeveniments de la història"
      },
      {
        "a": "Desenllaç",
        "b": "Com acaba la història"
      }
    ]
  },
  {
    "id": "5è_cat-5-2_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Gèneres literaris",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "La trama és la cadena de fets que passen a la història, un darrere l'altre.",
    "pregunta": "Com s'anomena l'encadenament d'esdeveniments d'una història?",
    "opcions": [
      "La trama",
      "L'escenari",
      "El gènere",
      "La rima"
    ],
    "resposta_correcta": "La trama"
  },
  {
    "id": "5è_cat-5-2_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Gèneres literaris",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Cada dibuix emmarcat és una vinyeta i el text que diuen els personatges va dins de bafarades.",
    "pregunta": "Els còmics expliquen històries amb vinyetes i bafarades.",
    "resposta_correcta": true
  },
  {
    "id": "5è_cat-5-2_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Gèneres literaris",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "Cada línia d'un poema és un vers. Un grup de versos és una estrofa.",
    "pregunta": "Com s'anomena cada línia d'un poema?",
    "resposta_correcta": "vers",
    "respostes_acceptades": [
      "vers",
      "un vers",
      "el vers",
      "versos"
    ]
  },
  {
    "id": "5è_cat-5-3_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Ortografia i gramàtica bàsiques",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "Cada categoria té una feina: el verb diu què passa, el nom anomena, l'adjectiu diu com és i l'article va davant del nom.",
    "pregunta": "Relaciona cada categoria gramatical amb la seva funció.",
    "parelles": [
      {
        "a": "El verb",
        "b": "Expressa una acció, un estat o un procés"
      },
      {
        "a": "El nom",
        "b": "Designa persones, animals, objectes o idees"
      },
      {
        "a": "L'adjectiu",
        "b": "Expressa una qualitat del nom"
      },
      {
        "a": "L'article",
        "b": "Acompanya el nom i indica si és conegut o no"
      }
    ]
  },
  {
    "id": "5è_cat-5-3_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Ortografia i gramàtica bàsiques",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«Cafè» és aguda (la síl·laba forta és l'última) i acaba en vocal; per això porta accent.",
    "pregunta": "Quina paraula porta accent?",
    "opcions": [
      "Cafè",
      "Taula",
      "Cadira",
      "Llibre"
    ],
    "resposta_correcta": "Cafè"
  },
  {
    "id": "5è_cat-5-3_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Ortografia i gramàtica bàsiques",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Un adverbi és invariable: no canvia de gènere ni nombre, a diferència de l'adjectiu.",
    "pregunta": "Un adverbi concorda en gènere i nombre amb el nom que acompanya.",
    "resposta_correcta": false
  },
  {
    "id": "5è_cat-5-3_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Ortografia i gramàtica bàsiques",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Un pronom substitueix un nom: en lloc de dir «en Pau», podem dir «ell».",
    "pregunta": "Quina paraula és un pronom?",
    "opcions": [
      "Ell",
      "Casa",
      "Ràpid",
      "Cantar"
    ],
    "resposta_correcta": "Ell"
  },
  {
    "id": "5è_cat-5-3_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Ortografia i gramàtica bàsiques",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Les preposicions uneixen paraules i no canvien mai: a, amb, de, per, en, sense…",
    "pregunta": "Quina d'aquestes paraules és una preposició?",
    "opcions": [
      "Amb",
      "Bonic",
      "Córrer",
      "Taula"
    ],
    "resposta_correcta": "Amb"
  },
  {
    "id": "5è_cat-5-3_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Ortografia i gramàtica bàsiques",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "L'ordre habitual és qui fa l'acció (els nens), l'acció (juguen) i on la fa (al pati).",
    "pregunta": "Ordena les paraules per formar una frase ben construïda.",
    "elements_ordre_correcte": [
      "Els",
      "nens",
      "juguen",
      "al",
      "pati"
    ]
  },
  {
    "id": "5è_cat-5-3_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Ortografia i gramàtica bàsiques",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«Girona» és el nom d'una ciutat concreta: és un nom propi i s'escriu amb majúscula.",
    "pregunta": "Quin d'aquests noms és un nom propi?",
    "opcions": [
      "Girona",
      "ciutat",
      "riu",
      "muntanya"
    ],
    "resposta_correcta": "Girona"
  },
  {
    "id": "5è_cat-5-3_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Ortografia i gramàtica bàsiques",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "El verb és «cantava» i el seu infinitiu és «cantar».",
    "pregunta": "Escriu l'infinitiu del verb d'aquesta frase: «La Clara cantava molt bé.»",
    "resposta_correcta": "cantar",
    "respostes_acceptades": [
      "cantar"
    ]
  },
  {
    "id": "5è_cat-5-4_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Comprensió lectora",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El text diu que la idea havia estat de l'Arnau.",
    "pregunta": "Qui va tenir la idea del mercat d'intercanvi de llibres?",
    "opcions": [
      "L'Arnau",
      "La Noa",
      "La mestra",
      "La directora"
    ],
    "resposta_correcta": "L'Arnau",
    "text": "Dijous a la tarda, la classe de 5è va organitzar un mercat d'intercanvi de llibres al pati de l'escola. La idea havia estat de l'Arnau: a casa tenia una prestatgeria plena de contes que ja no llegia i li sabia greu que s'omplissin de pols. Cada alumne podia portar fins a tres llibres en bon estat i, a canvi, rebia un tiquet per cada llibre que deixava, que després podia canviar per un altre llibre de la taula.\nLa Noa va portar dos còmics i una novel·la d'aventures. Quan va arribar, la taula ja era plena de llibres i s'hi havia format una cua llarga. Va esperar el seu torn una bona estona, mirant de reüll un llibre de dracs amb la coberta verda. Quan finalment li va tocar, el llibre ja no hi era.\n—No pateixis —li va dir la mestra—. L'any passat va passar el mateix i gairebé tothom va acabar trobant alguna sorpresa.\nLa Noa va remenar les caixes del final de la taula i hi va trobar un llibre que no coneixia, sobre dues exploradores que van creuar el desert. Aquella nit no el va poder deixar fins que va acabar el primer capítol.\nAl final de la tarda, a la taula només hi quedaven uns quants llibres que ningú no havia triat. L'endemà, l'Arnau va penjar un cartell al passadís: «Ho tornarem a fer el mes que ve!»."
  },
  {
    "id": "5è_cat-5-4_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Comprensió lectora",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Cada alumne podia portar fins a tres llibres, no tants com volgués.",
    "pregunta": "Segons el text, cada alumne podia portar tants llibres com volgués.",
    "resposta_correcta": false,
    "text": "Dijous a la tarda, la classe de 5è va organitzar un mercat d'intercanvi de llibres al pati de l'escola. La idea havia estat de l'Arnau: a casa tenia una prestatgeria plena de contes que ja no llegia i li sabia greu que s'omplissin de pols. Cada alumne podia portar fins a tres llibres en bon estat i, a canvi, rebia un tiquet per cada llibre que deixava, que després podia canviar per un altre llibre de la taula.\nLa Noa va portar dos còmics i una novel·la d'aventures. Quan va arribar, la taula ja era plena de llibres i s'hi havia format una cua llarga. Va esperar el seu torn una bona estona, mirant de reüll un llibre de dracs amb la coberta verda. Quan finalment li va tocar, el llibre ja no hi era.\n—No pateixis —li va dir la mestra—. L'any passat va passar el mateix i gairebé tothom va acabar trobant alguna sorpresa.\nLa Noa va remenar les caixes del final de la taula i hi va trobar un llibre que no coneixia, sobre dues exploradores que van creuar el desert. Aquella nit no el va poder deixar fins que va acabar el primer capítol.\nAl final de la tarda, a la taula només hi quedaven uns quants llibres que ningú no havia triat. L'endemà, l'Arnau va penjar un cartell al passadís: «Ho tornarem a fer el mes que ve!»."
  },
  {
    "id": "5è_cat-5-4_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Comprensió lectora",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El text no ho diu directament, però es dedueix: mentre la Noa esperava a la cua, algú altre va agafar el llibre de dracs.",
    "pregunta": "Per què la Noa no es va poder endur el llibre de dracs?",
    "opcions": [
      "Perquè algú se l'havia endut mentre esperava",
      "Perquè no li quedaven tiquets per canviar-lo",
      "Perquè la mestra no la va deixar",
      "Perquè el llibre estava trencat"
    ],
    "resposta_correcta": "Perquè algú se l'havia endut mentre esperava",
    "text": "Dijous a la tarda, la classe de 5è va organitzar un mercat d'intercanvi de llibres al pati de l'escola. La idea havia estat de l'Arnau: a casa tenia una prestatgeria plena de contes que ja no llegia i li sabia greu que s'omplissin de pols. Cada alumne podia portar fins a tres llibres en bon estat i, a canvi, rebia un tiquet per cada llibre que deixava, que després podia canviar per un altre llibre de la taula.\nLa Noa va portar dos còmics i una novel·la d'aventures. Quan va arribar, la taula ja era plena de llibres i s'hi havia format una cua llarga. Va esperar el seu torn una bona estona, mirant de reüll un llibre de dracs amb la coberta verda. Quan finalment li va tocar, el llibre ja no hi era.\n—No pateixis —li va dir la mestra—. L'any passat va passar el mateix i gairebé tothom va acabar trobant alguna sorpresa.\nLa Noa va remenar les caixes del final de la taula i hi va trobar un llibre que no coneixia, sobre dues exploradores que van creuar el desert. Aquella nit no el va poder deixar fins que va acabar el primer capítol.\nAl final de la tarda, a la taula només hi quedaven uns quants llibres que ningú no havia triat. L'endemà, l'Arnau va penjar un cartell al passadís: «Ho tornarem a fer el mes que ve!»."
  },
  {
    "id": "5è_cat-5-4_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Comprensió lectora",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Mirar de reüll és mirar de costat, amb la cua de l'ull, sense girar el cap del tot.",
    "pregunta": "Què vol dir que la Noa mirava el llibre de dracs «de reüll»?",
    "opcions": [
      "Que el mirava de costat, amb la cua de l'ull",
      "Que el llegia en veu alta davant de tothom",
      "Que el mirava de molt a prop, amb una lupa",
      "Que no el veia gens"
    ],
    "resposta_correcta": "Que el mirava de costat, amb la cua de l'ull",
    "text": "Dijous a la tarda, la classe de 5è va organitzar un mercat d'intercanvi de llibres al pati de l'escola. La idea havia estat de l'Arnau: a casa tenia una prestatgeria plena de contes que ja no llegia i li sabia greu que s'omplissin de pols. Cada alumne podia portar fins a tres llibres en bon estat i, a canvi, rebia un tiquet per cada llibre que deixava, que després podia canviar per un altre llibre de la taula.\nLa Noa va portar dos còmics i una novel·la d'aventures. Quan va arribar, la taula ja era plena de llibres i s'hi havia format una cua llarga. Va esperar el seu torn una bona estona, mirant de reüll un llibre de dracs amb la coberta verda. Quan finalment li va tocar, el llibre ja no hi era.\n—No pateixis —li va dir la mestra—. L'any passat va passar el mateix i gairebé tothom va acabar trobant alguna sorpresa.\nLa Noa va remenar les caixes del final de la taula i hi va trobar un llibre que no coneixia, sobre dues exploradores que van creuar el desert. Aquella nit no el va poder deixar fins que va acabar el primer capítol.\nAl final de la tarda, a la taula només hi quedaven uns quants llibres que ningú no havia triat. L'endemà, l'Arnau va penjar un cartell al passadís: «Ho tornarem a fer el mes que ve!»."
  },
  {
    "id": "5è_cat-5-4_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Comprensió lectora",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Si no el va poder deixar fins que va acabar el primer capítol, vol dir que el llibre la va enganxar.",
    "pregunta": "Del text es dedueix que el llibre de les exploradores li va agradar a la Noa.",
    "resposta_correcta": true,
    "text": "Dijous a la tarda, la classe de 5è va organitzar un mercat d'intercanvi de llibres al pati de l'escola. La idea havia estat de l'Arnau: a casa tenia una prestatgeria plena de contes que ja no llegia i li sabia greu que s'omplissin de pols. Cada alumne podia portar fins a tres llibres en bon estat i, a canvi, rebia un tiquet per cada llibre que deixava, que després podia canviar per un altre llibre de la taula.\nLa Noa va portar dos còmics i una novel·la d'aventures. Quan va arribar, la taula ja era plena de llibres i s'hi havia format una cua llarga. Va esperar el seu torn una bona estona, mirant de reüll un llibre de dracs amb la coberta verda. Quan finalment li va tocar, el llibre ja no hi era.\n—No pateixis —li va dir la mestra—. L'any passat va passar el mateix i gairebé tothom va acabar trobant alguna sorpresa.\nLa Noa va remenar les caixes del final de la taula i hi va trobar un llibre que no coneixia, sobre dues exploradores que van creuar el desert. Aquella nit no el va poder deixar fins que va acabar el primer capítol.\nAl final de la tarda, a la taula només hi quedaven uns quants llibres que ningú no havia triat. L'endemà, l'Arnau va penjar un cartell al passadís: «Ho tornarem a fer el mes que ve!»."
  },
  {
    "id": "5è_cat-5-4_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Comprensió lectora",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "La idea principal resumeix tot el text: el mercat d'intercanvi i que el volen repetir. El llibre de dracs i el cartell en són detalls.",
    "pregunta": "Quina és la idea principal del text?",
    "opcions": [
      "Un mercat d'intercanvi de llibres que volen repetir",
      "La Noa es queda sense el llibre de dracs que volia",
      "Com s'ha de fer un cartell per al passadís",
      "L'Arnau té massa contes a casa i no sap on posar-los"
    ],
    "resposta_correcta": "Un mercat d'intercanvi de llibres que volen repetir",
    "text": "Dijous a la tarda, la classe de 5è va organitzar un mercat d'intercanvi de llibres al pati de l'escola. La idea havia estat de l'Arnau: a casa tenia una prestatgeria plena de contes que ja no llegia i li sabia greu que s'omplissin de pols. Cada alumne podia portar fins a tres llibres en bon estat i, a canvi, rebia un tiquet per cada llibre que deixava, que després podia canviar per un altre llibre de la taula.\nLa Noa va portar dos còmics i una novel·la d'aventures. Quan va arribar, la taula ja era plena de llibres i s'hi havia format una cua llarga. Va esperar el seu torn una bona estona, mirant de reüll un llibre de dracs amb la coberta verda. Quan finalment li va tocar, el llibre ja no hi era.\n—No pateixis —li va dir la mestra—. L'any passat va passar el mateix i gairebé tothom va acabar trobant alguna sorpresa.\nLa Noa va remenar les caixes del final de la taula i hi va trobar un llibre que no coneixia, sobre dues exploradores que van creuar el desert. Aquella nit no el va poder deixar fins que va acabar el primer capítol.\nAl final de la tarda, a la taula només hi quedaven uns quants llibres que ningú no havia triat. L'endemà, l'Arnau va penjar un cartell al passadís: «Ho tornarem a fer el mes que ve!»."
  },
  {
    "id": "5è_cat-5-4_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Comprensió lectora",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Va portar dos còmics i una novel·la d'aventures: en total, tres llibres, el màxim permès.",
    "pregunta": "Segons el text, la Noa va portar tres llibres al mercat.",
    "resposta_correcta": true,
    "text": "Dijous a la tarda, la classe de 5è va organitzar un mercat d'intercanvi de llibres al pati de l'escola. La idea havia estat de l'Arnau: a casa tenia una prestatgeria plena de contes que ja no llegia i li sabia greu que s'omplissin de pols. Cada alumne podia portar fins a tres llibres en bon estat i, a canvi, rebia un tiquet per cada llibre que deixava, que després podia canviar per un altre llibre de la taula.\nLa Noa va portar dos còmics i una novel·la d'aventures. Quan va arribar, la taula ja era plena de llibres i s'hi havia format una cua llarga. Va esperar el seu torn una bona estona, mirant de reüll un llibre de dracs amb la coberta verda. Quan finalment li va tocar, el llibre ja no hi era.\n—No pateixis —li va dir la mestra—. L'any passat va passar el mateix i gairebé tothom va acabar trobant alguna sorpresa.\nLa Noa va remenar les caixes del final de la taula i hi va trobar un llibre que no coneixia, sobre dues exploradores que van creuar el desert. Aquella nit no el va poder deixar fins que va acabar el primer capítol.\nAl final de la tarda, a la taula només hi quedaven uns quants llibres que ningú no havia triat. L'endemà, l'Arnau va penjar un cartell al passadís: «Ho tornarem a fer el mes que ve!»."
  },
  {
    "id": "5è_cat-5-4_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Comprensió lectora",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "Primer hi ha la idea, després la cua, després la Noa troba el llibre i, l'endemà, l'Arnau penja el cartell.",
    "pregunta": "Ordena els fets tal com passen al text.",
    "elements_ordre_correcte": [
      "L'Arnau té la idea del mercat.",
      "La Noa fa cua.",
      "La Noa troba el llibre de les exploradores.",
      "L'Arnau penja un cartell al passadís."
    ],
    "text": "Dijous a la tarda, la classe de 5è va organitzar un mercat d'intercanvi de llibres al pati de l'escola. La idea havia estat de l'Arnau: a casa tenia una prestatgeria plena de contes que ja no llegia i li sabia greu que s'omplissin de pols. Cada alumne podia portar fins a tres llibres en bon estat i, a canvi, rebia un tiquet per cada llibre que deixava, que després podia canviar per un altre llibre de la taula.\nLa Noa va portar dos còmics i una novel·la d'aventures. Quan va arribar, la taula ja era plena de llibres i s'hi havia format una cua llarga. Va esperar el seu torn una bona estona, mirant de reüll un llibre de dracs amb la coberta verda. Quan finalment li va tocar, el llibre ja no hi era.\n—No pateixis —li va dir la mestra—. L'any passat va passar el mateix i gairebé tothom va acabar trobant alguna sorpresa.\nLa Noa va remenar les caixes del final de la taula i hi va trobar un llibre que no coneixia, sobre dues exploradores que van creuar el desert. Aquella nit no el va poder deixar fins que va acabar el primer capítol.\nAl final de la tarda, a la taula només hi quedaven uns quants llibres que ningú no havia triat. L'endemà, l'Arnau va penjar un cartell al passadís: «Ho tornarem a fer el mes que ve!»."
  },
  {
    "id": "5è_cat-5-5_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Comunicació oral",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Amb el mestre o la mestra parlem amb respecte i amb un llenguatge més acurat que amb els amics: és el registre formal.",
    "pregunta": "Quan parlem amb un mestre o una mestra, quin registre és més adequat?",
    "opcions": [
      "El registre formal",
      "El registre informal",
      "Cap registre",
      "Sempre el mateix que amb els amics"
    ],
    "resposta_correcta": "El registre formal"
  },
  {
    "id": "5è_cat-5-5_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Comunicació oral",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Escoltar activament implica centrar-se de veritat en el que diu l'altra persona.",
    "pregunta": "Escoltar activament vol dir prestar atenció real al que diu l'altra persona.",
    "resposta_correcta": true
  },
  {
    "id": "5è_cat-5-5_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Comunicació oral",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "Si parles clar t'entenen, si mires el públic no es despisten i amb un guió no et perds.",
    "pregunta": "Relaciona cada element d'una bona exposició oral amb el motiu pel qual ajuda.",
    "parelles": [
      {
        "a": "Una veu clara",
        "b": "Ajuda que el públic t'entengui bé"
      },
      {
        "a": "Contacte visual amb el públic",
        "b": "Manté l'atenció de qui escolta"
      },
      {
        "a": "Un guió preparat",
        "b": "Evita perdre el fil del que vols dir"
      }
    ]
  },
  {
    "id": "5è_cat-5-5_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Comunicació oral",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Per resoldre un conflicte cal escoltar què pensa l'altre i buscar una solució que vagi bé a tots dos.",
    "pregunta": "Quina és una bona estratègia per resoldre un conflicte parlant?",
    "opcions": [
      "Escoltar i buscar una solució junts",
      "Cridar més fort",
      "Ignorar l'altra persona",
      "Marxar sense dir res"
    ],
    "resposta_correcta": "Escoltar i buscar una solució junts"
  },
  {
    "id": "5è_cat-5-5_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Comunicació oral",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Tota comunicació té qui parla i qui escolta (els participants) i una finalitat (el propòsit), a més del lloc i el moment.",
    "pregunta": "Quin d'aquests elements forma part de la situació comunicativa?",
    "opcions": [
      "Els participants i el propòsit",
      "Només les paraules",
      "Només el silenci",
      "Res, la comunicació no té elements"
    ],
    "resposta_correcta": "Els participants i el propòsit"
  },
  {
    "id": "5è_cat-5-5_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Comunicació oral",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "El to de veu i els gestos són comunicació no verbal, no comunicació escrita.",
    "pregunta": "El to de veu i els gestos són un tipus de comunicació escrita.",
    "resposta_correcta": false
  },
  {
    "id": "5è_cat-5-5_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Comunicació oral",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Amb una persona gran que no coneixem parlem de manera formal: «perdoni», «em pot dir…».",
    "pregunta": "Vols preguntar l'hora a una persona gran que no coneixes. Què li dius?",
    "opcions": [
      "Perdoni, em pot dir quina hora és?",
      "Ei, tu, quina hora és ara mateix?",
      "Digue'm l'hora, que tinc pressa!",
      "Hola, tio, què marca el rellotge?"
    ],
    "resposta_correcta": "Perdoni, em pot dir quina hora és?"
  },
  {
    "id": "5è_cat-5-5_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Comunicació oral",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "Comencem presentant el tema, l'expliquem, el resumim i, per acabar, donem les gràcies.",
    "pregunta": "Ordena les parts d'una exposició oral.",
    "elements_ordre_correcte": [
      "Saludar i presentar el tema",
      "Explicar les idees principals",
      "Fer un resum final",
      "Donar les gràcies"
    ]
  },
  {
    "id": "5è_cat-5-6_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Ortografia: s, ss, c, ç i z",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Entre vocals, el so sonor de «casa» s'escriu amb una sola «s».",
    "pregunta": "Quina lletra falta? «A la ca_a de la meva àvia hi ha un jardí molt gran.»",
    "opcions": [
      "s",
      "ss",
      "ç",
      "z"
    ],
    "resposta_correcta": "s"
  },
  {
    "id": "5è_cat-5-6_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Ortografia: s, ss, c, ç i z",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Entre vocals, el so sord de «passar» s'escriu amb «ss».",
    "pregunta": "Quina lletra falta? «Hem de pa_ar el carrer pel pas de vianants.»",
    "opcions": [
      "ss",
      "s",
      "ç",
      "z"
    ],
    "resposta_correcta": "ss"
  },
  {
    "id": "5è_cat-5-6_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Ortografia: s, ss, c, ç i z",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "La «ç» només va davant de «a», «o», «u» o a final de paraula. Davant de «e» i «i» s'escriu «c».",
    "pregunta": "La lletra «ç» es pot escriure davant de «e» i de «i».",
    "resposta_correcta": false
  },
  {
    "id": "5è_cat-5-6_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Ortografia: s, ss, c, ç i z",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "«Plaça» porta «ç» davant de «a»; «zero» comença amb so sonor i porta «z»; «rosa» té so sonor entre vocals (s); «grossa» té so sord entre vocals (ss).",
    "pregunta": "Relaciona cada paraula amb la lletra que hi falta.",
    "parelles": [
      {
        "a": "pla_a (lloc ample d'un poble)",
        "b": "ç"
      },
      {
        "a": "_ero (el número 0)",
        "b": "z"
      },
      {
        "a": "ro_a (una flor)",
        "b": "s"
      },
      {
        "a": "gro_a (de mida gran)",
        "b": "ss"
      }
    ]
  },
  {
    "id": "5è_cat-5-6_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Ortografia: s, ss, c, ç i z",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«Cinema» comença amb so sord davant de «i» i s'escriu amb «c». La «ç» no va mai davant de «i».",
    "pregunta": "Quina paraula està ben escrita?",
    "opcions": [
      "cinema",
      "sinema",
      "çinema",
      "zinema"
    ],
    "resposta_correcta": "cinema"
  },
  {
    "id": "5è_cat-5-6_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Ortografia: s, ss, c, ç i z",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "El número 12 s'escriu «dotze», amb «z» després de la «t».",
    "pregunta": "Escriu en lletres el número 12.",
    "resposta_correcta": "dotze",
    "respostes_acceptades": [
      "dotze"
    ]
  },
  {
    "id": "5è_cat-5-6_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Ortografia: s, ss, c, ç i z",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "S'escriu «llança», amb ç.",
    "pregunta": "Quina lletra falta? «El cavaller porta una llan_a i un escut.»",
    "opcions": [
      "ç",
      "s",
      "ss",
      "z"
    ],
    "resposta_correcta": "ç"
  },
  {
    "id": "5è_cat-5-6_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Ortografia: s, ss, c, ç i z",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Entre dues vocals, una sola s sona com a «casa». Per fer el so de la essa sorda escrivim ss: passar.",
    "pregunta": "«Passar» s'escriu amb «ss» perquè el so de la essa sorda va entre dues vocals.",
    "resposta_correcta": true
  },
  {
    "id": "5è_cat-5-7_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Signes de puntuació",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "És una pregunta, i les preguntes acaben amb el signe d'interrogació.",
    "pregunta": "Quin signe falta al final? «Quants anys tens_»",
    "opcions": [
      "?",
      "!",
      ".",
      ","
    ],
    "resposta_correcta": "?"
  },
  {
    "id": "5è_cat-5-7_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Signes de puntuació",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "En una enumeració, els elements se separen amb comes, i davant de la «i» de l'últim element no hi va coma.",
    "pregunta": "Quina oració està ben puntuada?",
    "opcions": [
      "He comprat llet, ous i farina.",
      "He comprat llet ous, i farina.",
      "He comprat, llet, ous i farina.",
      "He comprat llet, ous, i, farina."
    ],
    "resposta_correcta": "He comprat llet, ous i farina."
  },
  {
    "id": "5è_cat-5-7_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Signes de puntuació",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Després d'un punt comença una oració nova, i la primera paraula va amb majúscula.",
    "pregunta": "Després d'un punt que tanca una oració, la paraula següent comença amb majúscula.",
    "resposta_correcta": true
  },
  {
    "id": "5è_cat-5-7_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Signes de puntuació",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "El punt tanca l'oració, l'interrogant marca la pregunta, els dos punts anuncien una llista i el guió introdueix el que diu un personatge.",
    "pregunta": "Relaciona cada signe amb la seva funció.",
    "parelles": [
      {
        "a": ".",
        "b": "Es posa al final d'una oració que explica alguna cosa"
      },
      {
        "a": "?",
        "b": "Indica que es fa una pregunta"
      },
      {
        "a": ":",
        "b": "Va abans d'una llista de coses"
      },
      {
        "a": "—",
        "b": "Indica que parla un personatge"
      }
    ]
  },
  {
    "id": "5è_cat-5-7_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Signes de puntuació",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El nom de la persona a qui parlem se separa amb una coma: «Lluís, vine a sopar.»",
    "pregunta": "On ha d'anar la coma?",
    "opcions": [
      "Lluís, vine a sopar.",
      "Lluís vine, a sopar.",
      "Lluís vine a, sopar.",
      "Lluís vine a sopar,."
    ],
    "resposta_correcta": "Lluís, vine a sopar."
  },
  {
    "id": "5è_cat-5-7_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Signes de puntuació",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "És una exclamació, i les exclamacions acaben amb el signe d'exclamació (!).",
    "pregunta": "Quin signe de puntuació falta al final? «Quina sorpresa tan bonica_»",
    "resposta_correcta": "!",
    "respostes_acceptades": [
      "!",
      "exclamació",
      "signe d'exclamació",
      "el signe d'exclamació",
      "un signe d'exclamació",
      "signe d'admiració",
      "admiració"
    ]
  },
  {
    "id": "5è_cat-5-7_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Signes de puntuació",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Entre dos paràgrafs hi va un punt i a part. El punt final tanca tot el text.",
    "pregunta": "El punt final s'escriu entre dos paràgrafs d'un mateix text.",
    "resposta_correcta": false
  },
  {
    "id": "5è_cat-5-7_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Signes de puntuació",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«On has deixat les claus?» és una pregunta. Les altres oracions expliquen una cosa.",
    "pregunta": "A quina oració li falta un signe d'interrogació?",
    "opcions": [
      "On has deixat les claus",
      "Avui fa molt de fred",
      "M'agrada la xocolata",
      "Demà anirem al museu"
    ],
    "resposta_correcta": "On has deixat les claus"
  },
  {
    "id": "6è_cat-6-1_q1",
    "curs": "6è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Modalitats oracionals",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Relaciona cada modalitat oracional amb la seva definició.",
    "parelles": [
      {
        "a": "Imperativa",
        "b": "Dona una ordre o fa una petició"
      },
      {
        "a": "Interrogativa",
        "b": "Fa una pregunta"
      },
      {
        "a": "Exclamativa",
        "b": "Expressa una emoció forta"
      },
      {
        "a": "Declarativa",
        "b": "Informa d'alguna cosa de manera neutra"
      }
    ]
  },
  {
    "id": "6è_cat-6-1_q2",
    "curs": "6è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Modalitats oracionals",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quina modalitat té la frase «Quina sort que hem tingut!»?",
    "opcions": [
      "Exclamativa",
      "Interrogativa",
      "Imperativa",
      "Declarativa"
    ],
    "resposta_correcta": "Exclamativa"
  },
  {
    "id": "6è_cat-6-1_q3",
    "curs": "6è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Modalitats oracionals",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Una frase declarativa informa d'alguna cosa i acaba amb un punt; la interrogativa porta signe d'interrogació.",
    "pregunta": "Una frase declarativa porta un signe d'interrogació al final.",
    "resposta_correcta": false
  },
  {
    "id": "6è_cat-6-1_q4",
    "curs": "6è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Modalitats oracionals",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quina modalitat té la frase «On vius?»?",
    "opcions": [
      "Interrogativa",
      "Exclamativa",
      "Imperativa",
      "Declarativa"
    ],
    "resposta_correcta": "Interrogativa"
  },
  {
    "id": "6è_cat-6-1_q5",
    "curs": "6è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Modalitats oracionals",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quin signe de puntuació acompanya una frase exclamativa?",
    "resposta_correcta": "!",
    "respostes_acceptades": [
      "!"
    ]
  },
  {
    "id": "6è_cat-6-1_q6",
    "curs": "6è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Modalitats oracionals",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Ordena les paraules per formar una frase interrogativa.",
    "elements_ordre_correcte": [
      "Què",
      "estàs",
      "fent",
      "ara"
    ]
  },
  {
    "id": "6è_cat-6-2_q1",
    "curs": "6è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Mecanismes de cohesió textual",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Relaciona cada paraula amb la seva categoria gramatical.",
    "parelles": [
      {
        "a": "Ella",
        "b": "Un pronom personal"
      },
      {
        "a": "Aquest",
        "b": "Un determinant demostratiu"
      },
      {
        "a": "Allà",
        "b": "Un adverbi de lloc"
      },
      {
        "a": "Molt",
        "b": "Un adverbi de quantitat"
      }
    ]
  },
  {
    "id": "6è_cat-6-2_q2",
    "curs": "6è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Mecanismes de cohesió textual",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quin connector s'utilitza per explicar una causa?",
    "opcions": [
      "Perquè",
      "Però",
      "I",
      "Després"
    ],
    "resposta_correcta": "Perquè"
  },
  {
    "id": "6è_cat-6-2_q3",
    "curs": "6è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Mecanismes de cohesió textual",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Els sinònims permeten variar el vocabulari sense repetir paraules.",
    "pregunta": "Fer servir sinònims ajuda a no repetir sempre la mateixa paraula.",
    "resposta_correcta": true
  },
  {
    "id": "6è_cat-6-2_q4",
    "curs": "6è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Mecanismes de cohesió textual",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quin connector indica oposició entre dues idees?",
    "opcions": [
      "Però",
      "Perquè",
      "També",
      "Primer"
    ],
    "resposta_correcta": "Però"
  },
  {
    "id": "6è_cat-6-2_q5",
    "curs": "6è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Mecanismes de cohesió textual",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Relaciona cada paraula amb el seu sinònim.",
    "parelles": [
      {
        "a": "Alegre",
        "b": "Sinònim de content"
      },
      {
        "a": "Trist",
        "b": "Sinònim de disgustat o afligit"
      },
      {
        "a": "Cansat",
        "b": "Sinònim d'exhaust o fatigat"
      },
      {
        "a": "Enfadat",
        "b": "Sinònim d'enutjat o molest"
      }
    ]
  },
  {
    "id": "6è_cat-6-2_q6",
    "curs": "6è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Mecanismes de cohesió textual",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Relaciona cada connector amb la seva funció.",
    "parelles": [
      {
        "a": "Perquè",
        "b": "Explica una causa"
      },
      {
        "a": "Però",
        "b": "Marca una oposició"
      },
      {
        "a": "Després",
        "b": "Indica ordre temporal"
      },
      {
        "a": "A més",
        "b": "Afegeix informació"
      }
    ]
  },
  {
    "id": "6è_cat-6-3_q1",
    "curs": "6è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Escriptura creativa",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Relaciona cada figura literària amb la seva definició.",
    "parelles": [
      {
        "a": "La comparació",
        "b": "Compara dues coses fent servir «com»"
      },
      {
        "a": "La metàfora",
        "b": "Identifica dues coses sense fer servir «com»"
      },
      {
        "a": "La rima",
        "b": "Repetició d'un mateix so al final dels versos"
      },
      {
        "a": "La hipèrbole",
        "b": "Exagera molt una idea"
      }
    ]
  },
  {
    "id": "6è_cat-6-3_q2",
    "curs": "6è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Escriptura creativa",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Com s'anomena la repetició d'un mateix so al final dels versos?",
    "opcions": [
      "La rima",
      "La comparació",
      "La metàfora",
      "El ritme"
    ],
    "resposta_correcta": "La rima"
  },
  {
    "id": "6è_cat-6-3_q3",
    "curs": "6è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Escriptura creativa",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "A diferència de la comparació, la metàfora no fa servir «com».",
    "pregunta": "Una metàfora diu que una cosa ÉS una altra, sense fer servir «com».",
    "resposta_correcta": true
  },
  {
    "id": "6è_cat-6-3_q4",
    "curs": "6è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Escriptura creativa",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quina d'aquestes frases és una metàfora?",
    "opcions": [
      "Els seus ulls són dues estrelles",
      "Els seus ulls brillen com estrelles",
      "Té els ulls marrons",
      "M'agraden els seus ulls"
    ],
    "resposta_correcta": "Els seus ulls són dues estrelles"
  },
  {
    "id": "6è_cat-6-3_q5",
    "curs": "6è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Escriptura creativa",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quin recurs consisteix a exagerar molt una idea?",
    "opcions": [
      "La hipèrbole",
      "La rima",
      "La comparació",
      "El diàleg"
    ],
    "resposta_correcta": "La hipèrbole"
  },
  {
    "id": "6è_cat-6-3_q6",
    "curs": "6è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Escriptura creativa",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Un vocabulari ric i variat millora la qualitat d'un text narratiu, no la longitud de les paraules.",
    "pregunta": "Fer servir paraules més curtes millora un text narratiu.",
    "resposta_correcta": false
  },
  {
    "id": "6è_cat-6-4_q1",
    "curs": "6è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Cerca i tractament de la informació",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Abans de confiar en una informació d'internet, què hauries de comprovar?",
    "opcions": [
      "Qui n'és l'autor i si és fiable",
      "Res, tota la informació és certa",
      "Si té moltes imatges",
      "Si és curta"
    ],
    "resposta_correcta": "Qui n'és l'autor i si és fiable"
  },
  {
    "id": "6è_cat-6-4_q2",
    "curs": "6è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Cerca i tractament de la informació",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "La fiabilitat d'una pàgina web depèn de l'autoria i les fonts, no de l'extensió del domini.",
    "pregunta": "Les pàgines que acaben en «.com» són més fiables que les que acaben en «.org».",
    "resposta_correcta": false
  },
  {
    "id": "6è_cat-6-4_q3",
    "curs": "6è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Cerca i tractament de la informació",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Relaciona cada bona pràctica de recerca amb el motiu pel qual ajuda.",
    "parelles": [
      {
        "a": "Buscar en diverses fonts fiables",
        "b": "Permet comprovar que la informació és certa"
      },
      {
        "a": "Citar l'autoria",
        "b": "Dir d'on prové la informació i qui la va escriure"
      },
      {
        "a": "Anar a la biblioteca",
        "b": "Una font fiable d'informació, a part d'internet"
      }
    ]
  },
  {
    "id": "6è_cat-6-4_q4",
    "curs": "6è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Cerca i tractament de la informació",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Què vol dir «citar l'autoria» d'una informació?",
    "opcions": [
      "Dir d'on prové la informació i qui la va escriure",
      "Copiar-la sense dir res",
      "Canviar-la una mica",
      "Esborrar-la"
    ],
    "resposta_correcta": "Dir d'on prové la informació i qui la va escriure"
  },
  {
    "id": "6è_cat-6-4_q5",
    "curs": "6è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Cerca i tractament de la informació",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "On pots buscar informació fiable per a un treball escolar, a part d'internet?",
    "opcions": [
      "A la biblioteca",
      "Només als llibres de text de l'escola",
      "Només preguntant a amics",
      "Preguntant-ho als germans grans"
    ],
    "resposta_correcta": "A la biblioteca"
  },
  {
    "id": "6è_cat-6-4_q6",
    "curs": "6è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Cerca i tractament de la informació",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Contrastar diverses fonts permet comprovar la fiabilitat d'una informació.",
    "pregunta": "Comparar diverses fonts ajuda a saber si una informació és certa.",
    "resposta_correcta": true
  },
  {
    "id": "6è_cat-6-5_q1",
    "curs": "6è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Comprensió lectora avançada",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Per què es van tancar moltes escoles de poble?",
    "opcions": [
      "Perquè hi havia pocs infants",
      "Perquè no hi havia mestres",
      "Perquè els pobles van desaparèixer",
      "Perquè no hi havia llibres"
    ],
    "resposta_correcta": "Perquè hi havia pocs infants",
    "text": "Fa uns anys, molts pobles de muntanya es van quedar sense escola perquè hi havia pocs infants. Ara, algunes famílies que treballen des de casa s'hi han instal·lat, i algunes escoles rurals han tornat a obrir les portes."
  },
  {
    "id": "6è_cat-6-5_q2",
    "curs": "6è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Comprensió lectora avançada",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Per què hi tornen ara algunes famílies?",
    "opcions": [
      "Perquè poden treballar des de casa",
      "Perquè els pisos de ciutat s'han fet molt cars",
      "Perquè volen allunyar-se dels amics de la ciutat",
      "Perquè el poble els obliga a viure-hi"
    ],
    "resposta_correcta": "Perquè poden treballar des de casa",
    "text": "Fa uns anys, molts pobles de muntanya es van quedar sense escola perquè hi havia pocs infants. Ara, algunes famílies que treballen des de casa s'hi han instal·lat, i algunes escoles rurals han tornat a obrir les portes."
  },
  {
    "id": "6è_cat-6-5_q3",
    "curs": "6è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Comprensió lectora avançada",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Segons el text, les famílies que s'hi han instal·lat treballen des de casa, no hi van de vacances.",
    "pregunta": "Segons el text, les famílies que s'han instal·lat als pobles de muntanya hi van a passar les vacances d'estiu.",
    "resposta_correcta": false,
    "text": "Fa uns anys, molts pobles de muntanya es van quedar sense escola perquè hi havia pocs infants. Ara, algunes famílies que treballen des de casa s'hi han instal·lat, i algunes escoles rurals han tornat a obrir les portes."
  },
  {
    "id": "6è_cat-6-5_q4",
    "curs": "6è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Comprensió lectora avançada",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quina paraula del text es refereix a «nens i nenes»?",
    "opcions": [
      "Infants",
      "Famílies",
      "Pobles",
      "Escoles"
    ],
    "resposta_correcta": "Infants",
    "text": "Fa uns anys, molts pobles de muntanya es van quedar sense escola perquè hi havia pocs infants. Ara, algunes famílies que treballen des de casa s'hi han instal·lat, i algunes escoles rurals han tornat a obrir les portes."
  },
  {
    "id": "6è_cat-6-5_q5",
    "curs": "6è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Comprensió lectora avançada",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quin títol resumiria millor aquest text?",
    "opcions": [
      "El retorn de vida als pobles de muntanya",
      "Les millors escoles de ciutat",
      "Com viatjar a la muntanya",
      "La història de l'escola"
    ],
    "resposta_correcta": "El retorn de vida als pobles de muntanya",
    "text": "Fa uns anys, molts pobles de muntanya es van quedar sense escola perquè hi havia pocs infants. Ara, algunes famílies que treballen des de casa s'hi han instal·lat, i algunes escoles rurals han tornat a obrir les portes."
  },
  {
    "id": "6è_cat-6-5_q6",
    "curs": "6è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Comprensió lectora avançada",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "El text relaciona el teletreball amb el retorn de famílies als pobles rurals.",
    "pregunta": "Es pot deduir que el teletreball ha influït en la vida d'alguns pobles rurals.",
    "resposta_correcta": true,
    "text": "Fa uns anys, molts pobles de muntanya es van quedar sense escola perquè hi havia pocs infants. Ara, algunes famílies que treballen des de casa s'hi han instal·lat, i algunes escoles rurals han tornat a obrir les portes."
  },
  {
    "id": "5è_cas-5-1_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Ortografía: b, v, g, j y h",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Las terminaciones «-aba», «-abas», «-ábamos»… del pretérito imperfecto de los verbos en «-ar» se escriben siempre con b: «cantaba», «jugábamos».",
    "pregunta": "¿Qué palabra está bien escrita?",
    "opcions": [
      "cantaba",
      "cantava",
      "kantaba",
      "cantabba"
    ],
    "resposta_correcta": "cantaba"
  },
  {
    "id": "5è_cas-5-1_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Ortografía: b, v, g, j y h",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Las palabras que empiezan por «bu-», «bur-» y «bus-» se escriben con b: «bueno», «burro», «buscar».",
    "pregunta": "Las palabras que empiezan por «bu-», «bur-» y «bus-», como «buscar» o «burro», se escriben con b.",
    "resposta_correcta": true
  },
  {
    "id": "5è_cas-5-1_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Ortografía: b, v, g, j y h",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«Vive» viene del verbo «vivir», que se escribe con v. Es una de las excepciones de la regla de los verbos en «-bir» (escribir, recibir), junto con «hervir» y «servir».",
    "pregunta": "Elige la opción correcta: «Mi abuela ___ en un pueblo.»",
    "opcions": [
      "vive",
      "bibe",
      "vibe",
      "bive"
    ],
    "resposta_correcta": "vive"
  },
  {
    "id": "5è_cas-5-1_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Ortografía: b, v, g, j y h",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "«Viajar» se escribe con j porque es de la familia de «viaje». Las palabras terminadas en «-aje», como «viaje» o «garaje», se escriben con j.",
    "pregunta": "Completa con la letra que falta (g o j): «Me gusta via__ar en tren.»",
    "resposta_correcta": "j",
    "respostes_acceptades": [
      "j",
      "viajar"
    ]
  },
  {
    "id": "5è_cas-5-1_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Ortografía: b, v, g, j y h",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Las palabras que empiezan por «hue-» se escriben con h: «hueso», «huevo», «huerto».",
    "pregunta": "¿Cómo se escribe correctamente el nombre de cada una de las piezas duras que forman el esqueleto?",
    "opcions": [
      "hueso",
      "ueso",
      "güeso",
      "weso"
    ],
    "resposta_correcta": "hueso"
  },
  {
    "id": "5è_cas-5-1_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Ortografía: b, v, g, j y h",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "«Escribir» es un verbo en «-bir», «huevo» empieza por «hue-», «garaje» termina en «-aje» e «imagen» termina en «-gen».",
    "pregunta": "Relaciona cada regla con un ejemplo que la cumple.",
    "parelles": [
      {
        "a": "Verbos terminados en «-bir»",
        "b": "escribir"
      },
      {
        "a": "Palabras que empiezan por «hue-»",
        "b": "huevo"
      },
      {
        "a": "Palabras terminadas en «-aje»",
        "b": "garaje"
      },
      {
        "a": "Palabras terminadas en «-gen»",
        "b": "imagen"
      }
    ]
  },
  {
    "id": "5è_cas-5-1_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Ortografía: b, v, g, j y h",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "Las formas del verbo «estar» como «estuve» o «estuvimos» se escriben con v.",
    "pregunta": "Completa con la letra que falta (b o v): «El verano pasado estu__imos en la playa.»",
    "resposta_correcta": "v",
    "respostes_acceptades": [
      "v",
      "uve",
      "estuvimos"
    ]
  },
  {
    "id": "5è_cas-5-1_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Ortografía: b, v, g, j y h",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«Hormiga» se escribe con h. «Oso», «ojo» y «uña» no la llevan.",
    "pregunta": "¿A qué palabra le falta una h al principio?",
    "opcions": [
      "_ormiga",
      "_oso",
      "_ojo",
      "_uña"
    ],
    "resposta_correcta": "_ormiga"
  },
  {
    "id": "5è_cas-5-2_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Géneros literarios",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El narrador es quien cuenta la historia en un cuento o en una novela. No es lo mismo que el autor.",
    "pregunta": "¿Cómo se llama quien cuenta la historia en un cuento o en una novela?",
    "opcions": [
      "El narrador",
      "El poeta",
      "El actor",
      "El editor"
    ],
    "resposta_correcta": "El narrador"
  },
  {
    "id": "5è_cas-5-2_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Géneros literarios",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Las acotaciones son las notas del autor de la obra de teatro: indican gestos, movimientos o decorado y no las dice el actor en voz alta.",
    "pregunta": "En una obra de teatro, ¿cómo se llaman las notas que indican lo que hacen los personajes y cómo se mueven, sin que se digan en voz alta?",
    "opcions": [
      "Las acotaciones",
      "Las estrofas",
      "Los capítulos",
      "Las rimas"
    ],
    "resposta_correcta": "Las acotaciones"
  },
  {
    "id": "5è_cas-5-2_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Géneros literarios",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Los actos y las escenas son las partes en que se divide una obra de teatro, no un poema.",
    "pregunta": "Un poema se organiza en actos y escenas.",
    "resposta_correcta": false
  },
  {
    "id": "5è_cas-5-2_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Géneros literarios",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "Una fábula cuenta una historia (narrativo), un poema de amor expresa sentimientos (lírico) y una comedia se escribe para representarse en un escenario (dramático).",
    "pregunta": "Relaciona cada género literario con un ejemplo.",
    "parelles": [
      {
        "a": "Género narrativo",
        "b": "Una fábula con animales que hablan"
      },
      {
        "a": "Género lírico",
        "b": "Un poema de amor"
      },
      {
        "a": "Género dramático",
        "b": "Una comedia escrita para representarla"
      }
    ]
  },
  {
    "id": "5è_cas-5-2_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Géneros literarios",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "El verso es una línea; varios versos juntos forman una estrofa, y el poema es la obra entera.",
    "pregunta": "Relaciona cada término de la poesía con su definición.",
    "parelles": [
      {
        "a": "Verso",
        "b": "Cada línea de un poema"
      },
      {
        "a": "Estrofa",
        "b": "Grupo de versos separado de los demás por un espacio"
      },
      {
        "a": "Rima",
        "b": "Coincidencia de sonidos al final de los versos, desde la última vocal acentuada"
      },
      {
        "a": "Poema",
        "b": "Obra literaria, normalmente en verso, que expresa sentimientos o ideas"
      }
    ]
  },
  {
    "id": "5è_cas-5-2_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Géneros literarios",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "En la rima consonante coinciden todos los sonidos desde la última vocal acentuada (luna – cuna). En «mesa – pera» solo coinciden las vocales (e-a): es rima asonante.",
    "pregunta": "¿Qué pareja de palabras tiene rima consonante?",
    "opcions": [
      "luna – cuna",
      "mesa – pera",
      "casa – lago",
      "sol – mar"
    ],
    "resposta_correcta": "luna – cuna"
  },
  {
    "id": "5è_cas-5-2_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Géneros literarios",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "La novela es más larga y suele tener más personajes y más episodios que el cuento.",
    "pregunta": "Un cuento suele ser más corto que una novela.",
    "resposta_correcta": true
  },
  {
    "id": "5è_cas-5-2_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Géneros literarios",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "Quien escribe poemas es un poeta o una poeta. También se dice «poetisa».",
    "pregunta": "¿Cómo se llama la persona que escribe poemas?",
    "resposta_correcta": "poeta",
    "respostes_acceptades": [
      "poeta",
      "poetisa",
      "el poeta",
      "la poeta",
      "la poetisa",
      "un poeta",
      "una poeta",
      "una poetisa"
    ]
  },
  {
    "id": "5è_cas-5-3_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "La tilde y los signos ¿? ¡!",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "«Camión» es aguda (ca-MIÓN), «árbol» es llana (ÁR-bol) y «teléfono» es esdrújula (te-LÉ-fo-no).",
    "pregunta": "Relaciona cada palabra con el tipo de palabra que es según cuál es su sílaba tónica.",
    "parelles": [
      {
        "a": "Camión",
        "b": "Aguda"
      },
      {
        "a": "Árbol",
        "b": "Llana"
      },
      {
        "a": "Teléfono",
        "b": "Esdrújula"
      }
    ]
  },
  {
    "id": "5è_cas-5-3_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "La tilde y los signos ¿? ¡!",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«Lápiz» es llana y no acaba en vocal, -n ni -s, por eso lleva tilde. «Mesa» es llana y acaba en vocal; «reloj» y «pared» son agudas y no acaban en vocal, -n ni -s.",
    "pregunta": "¿Cuál de estas palabras debería llevar tilde? (Están escritas sin tilde.)",
    "opcions": [
      "lapiz",
      "mesa",
      "reloj",
      "pared"
    ],
    "resposta_correcta": "lapiz"
  },
  {
    "id": "5è_cas-5-3_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "La tilde y los signos ¿? ¡!",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "La tilde diacrítica distingue palabras iguales con funciones distintas: «tú» (pronombre) y «tu» (posesivo, como en «tu libro»).",
    "pregunta": "«Tú» con tilde es el pronombre personal y «tu» sin tilde es el posesivo.",
    "resposta_correcta": true
  },
  {
    "id": "5è_cas-5-3_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "La tilde y los signos ¿? ¡!",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "En castellano, las preguntas llevan signo de apertura (¿) y de cierre (?).",
    "pregunta": "¿Qué frase está bien escrita?",
    "opcions": [
      "¿Vienes a jugar?",
      "Vienes a jugar?",
      "¿Vienes a jugar",
      "¡Vienes a jugar?"
    ],
    "resposta_correcta": "¿Vienes a jugar?"
  },
  {
    "id": "5è_cas-5-3_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "La tilde y los signos ¿? ¡!",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "En castellano, las exclamaciones se abren con ¡ y se cierran con !: «¡Qué bonito!».",
    "pregunta": "En castellano, «Qué bonito!», sin el signo de apertura, está bien escrito.",
    "resposta_correcta": false
  },
  {
    "id": "5è_cas-5-3_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "La tilde y los signos ¿? ¡!",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "La pregunta se abre con ¿ y se cierra con ?: «¿Dónde has dejado la mochila?».",
    "pregunta": "Ordena las palabras para formar la pregunta.",
    "elements_ordre_correcte": [
      "¿Dónde",
      "has",
      "dejado",
      "la",
      "mochila?"
    ]
  },
  {
    "id": "5è_cas-5-3_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "La tilde y los signos ¿? ¡!",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "En «ratón» la sílaba fuerte es la última: ra-tón. «Mesa» y «lápiz» son llanas y «pájaro» es esdrújula.",
    "pregunta": "¿Cuál de estas palabras es aguda?",
    "opcions": [
      "Ratón",
      "Mesa",
      "Lápiz",
      "Pájaro"
    ],
    "resposta_correcta": "Ratón"
  },
  {
    "id": "5è_cas-5-3_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "La tilde y los signos ¿? ¡!",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Las agudas llevan tilde cuando terminan en vocal, en «n» o en «s».",
    "pregunta": "«Reloj» es una palabra aguda, pero no lleva tilde porque termina en «j».",
    "resposta_correcta": true
  },
  {
    "id": "5è_cas-5-4_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Comprensión lectora",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Andrés lo explica: los barcos se guiaban por la luz de los faros para no chocar contra las rocas.",
    "pregunta": "Según Andrés, ¿para qué servían los faros?",
    "opcions": [
      "Para que los barcos no chocaran contra las rocas",
      "Para iluminar el pueblo por la noche",
      "Para avisar a los pescadores de que venía una tormenta",
      "Para que los visitantes vieran el mar desde arriba"
    ],
    "resposta_correcta": "Para que los barcos no chocaran contra las rocas",
    "text": "El sábado por la mañana, Lucía y su hermano Marcos subieron con su madre al faro de Cabo Roig. El camino era estrecho y estaba lleno de piedras sueltas, así que su madre les pidió que fueran despacio y que no se separaran. Marcos, que siempre quería llegar el primero, se adelantó corriendo y, en una curva, resbaló. Por suerte, solo se hizo un rasguño en la rodilla. Desde ese momento caminó junto a los demás sin protestar.\nDesde lo alto, el mar parecía mucho más grande que desde la playa. Arriba los esperaba Andrés, un farero jubilado que enseña el faro a los visitantes una vez al mes. Les explicó que, antes de que existieran los aparatos de navegación por satélite, los barcos se guiaban por la luz de los faros para no chocar contra las rocas. Cada faro tiene su propio ritmo de destellos, como si fuera su firma, y así los marineros sabían dónde estaban aunque fuera de noche.\n—¿Y ahora ya no sirven? —preguntó Lucía.\n—Todavía sirven —respondió Andrés—. Si un aparato se estropea, la luz del faro sigue ahí.\nAl bajar, Lucía apuntó en su libreta el ritmo de destellos del faro: uno largo y dos cortos. Quería contárselo el lunes a su clase."
  },
  {
    "id": "5è_cas-5-4_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Comprensión lectora",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "El texto dice que Andrés enseña el faro una vez al mes, no cada semana.",
    "pregunta": "Según el texto, Andrés enseña el faro a los visitantes cada semana.",
    "resposta_correcta": false,
    "text": "El sábado por la mañana, Lucía y su hermano Marcos subieron con su madre al faro de Cabo Roig. El camino era estrecho y estaba lleno de piedras sueltas, así que su madre les pidió que fueran despacio y que no se separaran. Marcos, que siempre quería llegar el primero, se adelantó corriendo y, en una curva, resbaló. Por suerte, solo se hizo un rasguño en la rodilla. Desde ese momento caminó junto a los demás sin protestar.\nDesde lo alto, el mar parecía mucho más grande que desde la playa. Arriba los esperaba Andrés, un farero jubilado que enseña el faro a los visitantes una vez al mes. Les explicó que, antes de que existieran los aparatos de navegación por satélite, los barcos se guiaban por la luz de los faros para no chocar contra las rocas. Cada faro tiene su propio ritmo de destellos, como si fuera su firma, y así los marineros sabían dónde estaban aunque fuera de noche.\n—¿Y ahora ya no sirven? —preguntó Lucía.\n—Todavía sirven —respondió Andrés—. Si un aparato se estropea, la luz del faro sigue ahí.\nAl bajar, Lucía apuntó en su libreta el ritmo de destellos del faro: uno largo y dos cortos. Quería contárselo el lunes a su clase."
  },
  {
    "id": "5è_cas-5-4_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Comprensión lectora",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El texto no lo dice directamente, pero se deduce: después de resbalar, Marcos entendió que correr por un camino con piedras sueltas era peligroso.",
    "pregunta": "¿Por qué Marcos caminó junto a los demás sin protestar después de resbalar?",
    "opcions": [
      "Porque entendió que correr allí era peligroso",
      "Porque su madre le prohibió volver a ir de excursión con ellos",
      "Porque ya habían llegado arriba del faro",
      "Porque Lucía le pidió que la esperara"
    ],
    "resposta_correcta": "Porque entendió que correr allí era peligroso",
    "text": "El sábado por la mañana, Lucía y su hermano Marcos subieron con su madre al faro de Cabo Roig. El camino era estrecho y estaba lleno de piedras sueltas, así que su madre les pidió que fueran despacio y que no se separaran. Marcos, que siempre quería llegar el primero, se adelantó corriendo y, en una curva, resbaló. Por suerte, solo se hizo un rasguño en la rodilla. Desde ese momento caminó junto a los demás sin protestar.\nDesde lo alto, el mar parecía mucho más grande que desde la playa. Arriba los esperaba Andrés, un farero jubilado que enseña el faro a los visitantes una vez al mes. Les explicó que, antes de que existieran los aparatos de navegación por satélite, los barcos se guiaban por la luz de los faros para no chocar contra las rocas. Cada faro tiene su propio ritmo de destellos, como si fuera su firma, y así los marineros sabían dónde estaban aunque fuera de noche.\n—¿Y ahora ya no sirven? —preguntó Lucía.\n—Todavía sirven —respondió Andrés—. Si un aparato se estropea, la luz del faro sigue ahí.\nAl bajar, Lucía apuntó en su libreta el ritmo de destellos del faro: uno largo y dos cortos. Quería contárselo el lunes a su clase."
  },
  {
    "id": "5è_cas-5-4_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Comprensión lectora",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Una firma sirve para saber quién ha escrito algo. El ritmo de destellos sirve para saber qué faro es, y así los marineros sabían dónde estaban.",
    "pregunta": "En el texto, ¿qué quiere decir que el ritmo de destellos de cada faro es «como si fuera su firma»?",
    "opcions": [
      "Que sirve para reconocer cada faro",
      "Que el farero firma un papel cada noche",
      "Que los destellos forman letras en el cielo",
      "Que todos los faros brillan de la misma manera"
    ],
    "resposta_correcta": "Que sirve para reconocer cada faro",
    "text": "El sábado por la mañana, Lucía y su hermano Marcos subieron con su madre al faro de Cabo Roig. El camino era estrecho y estaba lleno de piedras sueltas, así que su madre les pidió que fueran despacio y que no se separaran. Marcos, que siempre quería llegar el primero, se adelantó corriendo y, en una curva, resbaló. Por suerte, solo se hizo un rasguño en la rodilla. Desde ese momento caminó junto a los demás sin protestar.\nDesde lo alto, el mar parecía mucho más grande que desde la playa. Arriba los esperaba Andrés, un farero jubilado que enseña el faro a los visitantes una vez al mes. Les explicó que, antes de que existieran los aparatos de navegación por satélite, los barcos se guiaban por la luz de los faros para no chocar contra las rocas. Cada faro tiene su propio ritmo de destellos, como si fuera su firma, y así los marineros sabían dónde estaban aunque fuera de noche.\n—¿Y ahora ya no sirven? —preguntó Lucía.\n—Todavía sirven —respondió Andrés—. Si un aparato se estropea, la luz del faro sigue ahí.\nAl bajar, Lucía apuntó en su libreta el ritmo de destellos del faro: uno largo y dos cortos. Quería contárselo el lunes a su clase."
  },
  {
    "id": "5è_cas-5-4_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Comprensión lectora",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "El texto no lo dice directamente, pero hay pistas: Lucía pregunta a Andrés, apunta el ritmo de destellos en su libreta y quiere contárselo a su clase.",
    "pregunta": "Del texto se deduce que a Lucía le interesó la visita al faro.",
    "resposta_correcta": true,
    "text": "El sábado por la mañana, Lucía y su hermano Marcos subieron con su madre al faro de Cabo Roig. El camino era estrecho y estaba lleno de piedras sueltas, así que su madre les pidió que fueran despacio y que no se separaran. Marcos, que siempre quería llegar el primero, se adelantó corriendo y, en una curva, resbaló. Por suerte, solo se hizo un rasguño en la rodilla. Desde ese momento caminó junto a los demás sin protestar.\nDesde lo alto, el mar parecía mucho más grande que desde la playa. Arriba los esperaba Andrés, un farero jubilado que enseña el faro a los visitantes una vez al mes. Les explicó que, antes de que existieran los aparatos de navegación por satélite, los barcos se guiaban por la luz de los faros para no chocar contra las rocas. Cada faro tiene su propio ritmo de destellos, como si fuera su firma, y así los marineros sabían dónde estaban aunque fuera de noche.\n—¿Y ahora ya no sirven? —preguntó Lucía.\n—Todavía sirven —respondió Andrés—. Si un aparato se estropea, la luz del faro sigue ahí.\nAl bajar, Lucía apuntó en su libreta el ritmo de destellos del faro: uno largo y dos cortos. Quería contárselo el lunes a su clase."
  },
  {
    "id": "5è_cas-5-4_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Comprensión lectora",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "La idea principal resume todo el texto: la visita al faro y lo que aprenden allí. El rasguño de Marcos y la libreta de Lucía son detalles.",
    "pregunta": "¿Cuál es la idea principal del texto?",
    "opcions": [
      "Una visita a un faro donde aprenden para qué sirve",
      "Marcos se hace un rasguño en la rodilla",
      "Cómo funcionan los aparatos de navegación por satélite",
      "Lucía escribe en su libreta lo que hará el lunes"
    ],
    "resposta_correcta": "Una visita a un faro donde aprenden para qué sirve",
    "text": "El sábado por la mañana, Lucía y su hermano Marcos subieron con su madre al faro de Cabo Roig. El camino era estrecho y estaba lleno de piedras sueltas, así que su madre les pidió que fueran despacio y que no se separaran. Marcos, que siempre quería llegar el primero, se adelantó corriendo y, en una curva, resbaló. Por suerte, solo se hizo un rasguño en la rodilla. Desde ese momento caminó junto a los demás sin protestar.\nDesde lo alto, el mar parecía mucho más grande que desde la playa. Arriba los esperaba Andrés, un farero jubilado que enseña el faro a los visitantes una vez al mes. Les explicó que, antes de que existieran los aparatos de navegación por satélite, los barcos se guiaban por la luz de los faros para no chocar contra las rocas. Cada faro tiene su propio ritmo de destellos, como si fuera su firma, y así los marineros sabían dónde estaban aunque fuera de noche.\n—¿Y ahora ya no sirven? —preguntó Lucía.\n—Todavía sirven —respondió Andrés—. Si un aparato se estropea, la luz del faro sigue ahí.\nAl bajar, Lucía apuntó en su libreta el ritmo de destellos del faro: uno largo y dos cortos. Quería contárselo el lunes a su clase."
  },
  {
    "id": "5è_cas-5-4_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Comprensión lectora",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "El texto dice: «Por suerte, solo se hizo un rasguño en la rodilla».",
    "pregunta": "Según el texto, ¿qué se hizo Marcos en la rodilla al resbalar?",
    "resposta_correcta": "un rasguño",
    "respostes_acceptades": [
      "un rasguño",
      "rasguño",
      "se hizo un rasguño",
      "solo un rasguño"
    ],
    "text": "El sábado por la mañana, Lucía y su hermano Marcos subieron con su madre al faro de Cabo Roig. El camino era estrecho y estaba lleno de piedras sueltas, así que su madre les pidió que fueran despacio y que no se separaran. Marcos, que siempre quería llegar el primero, se adelantó corriendo y, en una curva, resbaló. Por suerte, solo se hizo un rasguño en la rodilla. Desde ese momento caminó junto a los demás sin protestar.\nDesde lo alto, el mar parecía mucho más grande que desde la playa. Arriba los esperaba Andrés, un farero jubilado que enseña el faro a los visitantes una vez al mes. Les explicó que, antes de que existieran los aparatos de navegación por satélite, los barcos se guiaban por la luz de los faros para no chocar contra las rocas. Cada faro tiene su propio ritmo de destellos, como si fuera su firma, y así los marineros sabían dónde estaban aunque fuera de noche.\n—¿Y ahora ya no sirven? —preguntó Lucía.\n—Todavía sirven —respondió Andrés—. Si un aparato se estropea, la luz del faro sigue ahí.\nAl bajar, Lucía apuntó en su libreta el ritmo de destellos del faro: uno largo y dos cortos. Quería contárselo el lunes a su clase."
  },
  {
    "id": "5è_cas-5-4_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Comprensión lectora",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "Marcos corre y resbala durante la subida; arriba, Andrés habla de los faros; y Lucía toma nota al bajar.",
    "pregunta": "Ordena los hechos tal como pasan en el texto.",
    "elements_ordre_correcte": [
      "Marcos se adelanta corriendo.",
      "Marcos resbala en una curva.",
      "Andrés les explica para qué sirven los faros.",
      "Lucía apunta el ritmo de los destellos."
    ],
    "text": "El sábado por la mañana, Lucía y su hermano Marcos subieron con su madre al faro de Cabo Roig. El camino era estrecho y estaba lleno de piedras sueltas, así que su madre les pidió que fueran despacio y que no se separaran. Marcos, que siempre quería llegar el primero, se adelantó corriendo y, en una curva, resbaló. Por suerte, solo se hizo un rasguño en la rodilla. Desde ese momento caminó junto a los demás sin protestar.\nDesde lo alto, el mar parecía mucho más grande que desde la playa. Arriba los esperaba Andrés, un farero jubilado que enseña el faro a los visitantes una vez al mes. Les explicó que, antes de que existieran los aparatos de navegación por satélite, los barcos se guiaban por la luz de los faros para no chocar contra las rocas. Cada faro tiene su propio ritmo de destellos, como si fuera su firma, y así los marineros sabían dónde estaban aunque fuera de noche.\n—¿Y ahora ya no sirven? —preguntó Lucía.\n—Todavía sirven —respondió Andrés—. Si un aparato se estropea, la luz del faro sigue ahí.\nAl bajar, Lucía apuntó en su libreta el ritmo de destellos del faro: uno largo y dos cortos. Quería contárselo el lunes a su clase."
  },
  {
    "id": "5è_cas-5-5_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Palabras que se confunden",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Para preguntar se escribe «por qué», separado y con tilde: «¿Por qué no has venido?».",
    "pregunta": "Elige la opción correcta: «¿___ no has venido?»",
    "opcions": [
      "Por qué",
      "Porque",
      "Porqué",
      "Por que"
    ],
    "resposta_correcta": "Por qué"
  },
  {
    "id": "5è_cas-5-5_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Palabras que se confunden",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Para dar la causa o la respuesta se escribe «porque», junto y sin tilde: «No he venido porque estaba enfermo».",
    "pregunta": "Elige la opción correcta: «No he venido ___ estaba enfermo.»",
    "opcions": [
      "porque",
      "por qué",
      "porqué",
      "por que"
    ],
    "resposta_correcta": "porque"
  },
  {
    "id": "5è_cas-5-5_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Palabras que se confunden",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "«Hay» es del verbo «haber» y dice que algo existe; «ahí» señala un lugar; «ay» es una exclamación de dolor o sorpresa.",
    "pregunta": "Relaciona cada palabra con la frase en la que falta.",
    "parelles": [
      {
        "a": "hay",
        "b": "«___ un libro sobre la mesa»"
      },
      {
        "a": "ahí",
        "b": "«Déjalo ___, al lado de la puerta»"
      },
      {
        "a": "ay",
        "b": "«¡___, qué daño me he hecho!»"
      }
    ]
  },
  {
    "id": "5è_cas-5-5_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Palabras que se confunden",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«A ver» (a + ver) se usa para mirar, comprobar o expresar curiosidad o reto («¡A ver quién llega primero!»). «Haber» es un verbo: «ha habido», «va a haber».",
    "pregunta": "Elige la opción correcta: «¡___ quién llega primero a la meta!»",
    "opcions": [
      "A ver",
      "Haber",
      "Ha ver",
      "A ber"
    ],
    "resposta_correcta": "A ver"
  },
  {
    "id": "5è_cas-5-5_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Palabras que se confunden",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Debe ser «He hecho los deberes»: «hecho» viene del verbo «hacer» y lleva h. «Echo» es del verbo «echar»: «Echo agua en el vaso».",
    "pregunta": "La frase «He echo los deberes» está bien escrita.",
    "resposta_correcta": false
  },
  {
    "id": "5è_cas-5-5_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Palabras que se confunden",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "«Hay» es del verbo «haber» y sirve para decir que algo existe: «Hay veinte alumnos».",
    "pregunta": "Completa con «hay», «ahí» o «ay»: «En mi clase ___ veinte alumnos.»",
    "resposta_correcta": "hay",
    "respostes_acceptades": [
      "hay",
      "Hay"
    ]
  },
  {
    "id": "5è_cas-5-5_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Palabras que se confunden",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«¡Vaya!» expresa sorpresa. Una «valla» es una cerca y una «baya» es un fruto pequeño.",
    "pregunta": "Elige la opción correcta: «¡___ susto me has dado!»",
    "opcions": [
      "Vaya",
      "Valla",
      "Baya",
      "Balla"
    ],
    "resposta_correcta": "Vaya"
  },
  {
    "id": "5è_cas-5-5_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Palabras que se confunden",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "«Ahí» señala un lugar, «hay» es del verbo «haber» y «ay» expresa dolor.",
    "pregunta": "En «Ahí hay una avispa. ¡Ay, me ha picado!», las palabras «ahí», «hay» y «ay» están bien escritas.",
    "resposta_correcta": true
  },
  {
    "id": "5è_cas-5-6_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Relaciones entre palabras",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«Veloz» significa lo mismo que «rápido», así que es un sinónimo. «Rapidez» es de la misma familia, pero no es sinónimo.",
    "pregunta": "¿Cuál es un sinónimo de «rápido»?",
    "opcions": [
      "veloz",
      "lento",
      "rapidez",
      "alto"
    ],
    "resposta_correcta": "veloz"
  },
  {
    "id": "5è_cas-5-6_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Relaciones entre palabras",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Lo contrario de «ancho» es «estrecho». «Anchura» es de la misma familia y «amplio» es un sinónimo.",
    "pregunta": "¿Cuál es el antónimo de «ancho»?",
    "opcions": [
      "estrecho",
      "anchura",
      "amplio",
      "largo"
    ],
    "resposta_correcta": "estrecho"
  },
  {
    "id": "5è_cas-5-6_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Relaciones entre palabras",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Las tres palabras comparten la raíz «zapat-», así que son de la misma familia.",
    "pregunta": "«Zapato», «zapatero» y «zapatería» son de la misma familia de palabras.",
    "resposta_correcta": true
  },
  {
    "id": "5è_cas-5-6_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Relaciones entre palabras",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "Son sinónimos: significan lo mismo o casi lo mismo.",
    "pregunta": "Relaciona cada palabra con su sinónimo.",
    "parelles": [
      {
        "a": "empezar",
        "b": "comenzar"
      },
      {
        "a": "cara",
        "b": "rostro"
      },
      {
        "a": "terminar",
        "b": "acabar"
      },
      {
        "a": "coche",
        "b": "automóvil"
      }
    ]
  },
  {
    "id": "5è_cas-5-6_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Relaciones entre palabras",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«Marinero», «submarino» y «maremoto» vienen de «mar». «Martillo» empieza igual, pero no tiene nada que ver con el mar.",
    "pregunta": "¿Qué palabra NO es de la familia de «mar»?",
    "opcions": [
      "martillo",
      "marinero",
      "submarino",
      "maremoto"
    ],
    "resposta_correcta": "martillo"
  },
  {
    "id": "5è_cas-5-6_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Relaciones entre palabras",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "Con el prefijo «im-», «posible» se convierte en su antónimo: «imposible».",
    "pregunta": "Escribe el antónimo de «posible» añadiendo el prefijo «im-».",
    "resposta_correcta": "imposible",
    "respostes_acceptades": [
      "imposible"
    ]
  },
  {
    "id": "5è_cas-5-6_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Relaciones entre palabras",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Significan lo contrario: son antónimas.",
    "pregunta": "«Subir» y «bajar» son palabras sinónimas.",
    "resposta_correcta": false
  },
  {
    "id": "5è_cas-5-6_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Relaciones entre palabras",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«Alegre» es un sinónimo de «contento». «Contentar» es de la misma familia, pero es un verbo.",
    "pregunta": "¿Qué palabra significa casi lo mismo que «contento»?",
    "opcions": [
      "alegre",
      "triste",
      "enfadado",
      "contentar"
    ],
    "resposta_correcta": "alegre"
  },
  {
    "id": "5è_cas-5-7_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Hechos y opiniones",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Que la Luna gira alrededor de la Tierra se puede comprobar: es un hecho. Las otras frases dicen lo que piensa alguien.",
    "pregunta": "¿Cuál de estas frases es un hecho?",
    "opcions": [
      "La Luna gira alrededor de la Tierra.",
      "El fútbol es el deporte más divertido.",
      "Los lunes son aburridos.",
      "Creo que mañana hará buen tiempo."
    ],
    "resposta_correcta": "La Luna gira alrededor de la Tierra."
  },
  {
    "id": "5è_cas-5-7_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Hechos y opiniones",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Que unas películas sean «las mejores» depende de los gustos de cada uno: es una opinión. Las otras frases se pueden comprobar.",
    "pregunta": "¿Cuál de estas frases es una opinión?",
    "opcions": [
      "Las películas de miedo son las mejores.",
      "Barcelona está en Cataluña.",
      "Un año tiene doce meses.",
      "El agua hierve a 100 grados centígrados."
    ],
    "resposta_correcta": "Las películas de miedo son las mejores."
  },
  {
    "id": "5è_cas-5-7_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Hechos y opiniones",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "«Pienso que» indica que es lo que piensa una persona, y otra puede pensar diferente.",
    "pregunta": "«Pienso que leer es divertido» es una opinión.",
    "resposta_correcta": true
  },
  {
    "id": "5è_cas-5-7_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Hechos y opiniones",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«A mi parecer» presenta lo que piensa quien habla, igual que «en mi opinión».",
    "pregunta": "¿Qué expresión sirve para dar una opinión?",
    "opcions": [
      "A mi parecer",
      "Según el diccionario",
      "El año pasado",
      "Cada día"
    ],
    "resposta_correcta": "A mi parecer"
  },
  {
    "id": "5è_cas-5-7_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Hechos y opiniones",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Que un colegio sea «el más bonito» no se puede comprobar: es una opinión.",
    "pregunta": "«Mi colegio es el más bonito del mundo» es un hecho.",
    "resposta_correcta": false
  },
  {
    "id": "5è_cas-5-7_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Hechos y opiniones",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "«Emocionante» es un adjetivo que valora la película. Otra persona podría pensar que no lo es.",
    "pregunta": "En la frase «Creo que la película es emocionante», ¿qué adjetivo expresa una valoración?",
    "resposta_correcta": "emocionante",
    "respostes_acceptades": [
      "emocionante",
      "es emocionante"
    ]
  },
  {
    "id": "5è_cas-5-7_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Hechos y opiniones",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "La temperatura se puede medir: es un hecho. Las otras frases dicen lo que alguien siente o prefiere.",
    "pregunta": "¿Qué frase se puede comprobar con un termómetro?",
    "opcions": [
      "Hoy estamos a 30 grados.",
      "Hoy hace un calor horrible.",
      "El verano es la mejor estación.",
      "El calor es muy molesto."
    ],
    "resposta_correcta": "Hoy estamos a 30 grados."
  },
  {
    "id": "5è_cas-5-7_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Hechos y opiniones",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Las opiniones dependen de lo que piensa o siente cada persona.",
    "pregunta": "Dos personas pueden tener opiniones distintas sobre la misma película.",
    "resposta_correcta": true
  },
  {
    "id": "6è_cas-6-1_q1",
    "curs": "6è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Modalidades oracionales",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Relaciona cada modalidad oracional con su definición.",
    "parelles": [
      {
        "a": "Imperativa",
        "b": "Da una orden o hace una petición"
      },
      {
        "a": "Interrogativa",
        "b": "Hace una pregunta"
      },
      {
        "a": "Exclamativa",
        "b": "Expresa una emoción fuerte"
      },
      {
        "a": "Declarativa",
        "b": "Informa de algo de manera neutra"
      }
    ]
  },
  {
    "id": "6è_cas-6-1_q2",
    "curs": "6è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Modalidades oracionales",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "¿Qué modalidad tiene la frase «¡Qué suerte hemos tenido!»?",
    "opcions": [
      "Exclamativa",
      "Interrogativa",
      "Imperativa",
      "Declarativa"
    ],
    "resposta_correcta": "Exclamativa"
  },
  {
    "id": "6è_cas-6-1_q3",
    "curs": "6è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Modalidades oracionales",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Una frase declarativa informa de algo y termina con un punto; la interrogativa lleva signo de interrogación.",
    "pregunta": "Una frase declarativa lleva signo de interrogación al final.",
    "resposta_correcta": false
  },
  {
    "id": "6è_cas-6-1_q4",
    "curs": "6è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Modalidades oracionales",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "¿Qué modalidad tiene la frase «¿Dónde vives?»?",
    "opcions": [
      "Interrogativa",
      "Exclamativa",
      "Imperativa",
      "Declarativa"
    ],
    "resposta_correcta": "Interrogativa"
  },
  {
    "id": "6è_cas-6-1_q5",
    "curs": "6è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Modalidades oracionales",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "¿Qué signos rodean siempre una frase exclamativa en español?",
    "opcions": [
      "Los signos de exclamación (¡ !)",
      "El punto (.)",
      "La coma (,)",
      "Los dos puntos (:)"
    ],
    "resposta_correcta": "Los signos de exclamación (¡ !)"
  },
  {
    "id": "6è_cas-6-1_q6",
    "curs": "6è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Modalidades oracionales",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Ordena las palabras para formar una frase interrogativa.",
    "elements_ordre_correcte": [
      "Qué",
      "estás",
      "haciendo",
      "ahora"
    ]
  },
  {
    "id": "6è_cas-6-2_q1",
    "curs": "6è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Mecanismos de cohesión textual",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Relaciona cada palabra con su categoría gramatical.",
    "parelles": [
      {
        "a": "Ella",
        "b": "Un pronombre personal"
      },
      {
        "a": "Este",
        "b": "Un determinante demostrativo"
      },
      {
        "a": "Allí",
        "b": "Un adverbio de lugar"
      },
      {
        "a": "Mucho",
        "b": "Un adverbio de cantidad"
      }
    ]
  },
  {
    "id": "6è_cas-6-2_q2",
    "curs": "6è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Mecanismos de cohesión textual",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "¿Qué conector se usa para explicar una causa?",
    "opcions": [
      "Porque",
      "Pero",
      "Y",
      "Después"
    ],
    "resposta_correcta": "Porque"
  },
  {
    "id": "6è_cas-6-2_q3",
    "curs": "6è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Mecanismos de cohesión textual",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Los sinónimos permiten variar el vocabulario sin repetir palabras.",
    "pregunta": "Usar sinónimos ayuda a no repetir siempre la misma palabra.",
    "resposta_correcta": true
  },
  {
    "id": "6è_cas-6-2_q4",
    "curs": "6è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Mecanismos de cohesión textual",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "¿Qué conector indica oposición entre dos ideas?",
    "opcions": [
      "Pero",
      "Porque",
      "También",
      "Primero"
    ],
    "resposta_correcta": "Pero"
  },
  {
    "id": "6è_cas-6-2_q5",
    "curs": "6è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Mecanismos de cohesión textual",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Relaciona cada palabra con su sinónimo.",
    "parelles": [
      {
        "a": "Alegre",
        "b": "Sinónimo de contento"
      },
      {
        "a": "Triste",
        "b": "Sinónimo de disgustado o afligido"
      },
      {
        "a": "Cansado",
        "b": "Sinónimo de exhausto o fatigado"
      },
      {
        "a": "Enfadado",
        "b": "Sinónimo de enojado o molesto"
      }
    ]
  },
  {
    "id": "6è_cas-6-2_q6",
    "curs": "6è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Mecanismos de cohesión textual",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Relaciona cada conector con su función.",
    "parelles": [
      {
        "a": "Porque",
        "b": "Explica una causa"
      },
      {
        "a": "Pero",
        "b": "Marca una oposición"
      },
      {
        "a": "Después",
        "b": "Indica orden temporal"
      },
      {
        "a": "Además",
        "b": "Añade información"
      }
    ]
  },
  {
    "id": "6è_cas-6-3_q1",
    "curs": "6è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Escritura creativa",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Relaciona cada figura literaria con su definición.",
    "parelles": [
      {
        "a": "La comparación",
        "b": "Compara dos cosas usando «como»"
      },
      {
        "a": "La metáfora",
        "b": "Identifica dos cosas sin usar «como»"
      },
      {
        "a": "La rima",
        "b": "Repetición de un mismo sonido al final de los versos"
      },
      {
        "a": "La hipérbole",
        "b": "Exagera mucho una idea"
      }
    ]
  },
  {
    "id": "6è_cas-6-3_q2",
    "curs": "6è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Escritura creativa",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "¿Cómo se llama la repetición de un mismo sonido al final de los versos?",
    "opcions": [
      "La rima",
      "La comparación",
      "La metáfora",
      "El ritmo"
    ],
    "resposta_correcta": "La rima"
  },
  {
    "id": "6è_cas-6-3_q3",
    "curs": "6è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Escritura creativa",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "A diferencia de la comparación, la metáfora no usa «como».",
    "pregunta": "Una metáfora dice que algo ES otra cosa, sin usar «como».",
    "resposta_correcta": true
  },
  {
    "id": "6è_cas-6-3_q4",
    "curs": "6è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Escritura creativa",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "¿Cuál de estas frases es una metáfora?",
    "opcions": [
      "Sus ojos son dos estrellas",
      "Sus ojos brillan como estrellas",
      "Tiene los ojos marrones",
      "Me gustan sus ojos"
    ],
    "resposta_correcta": "Sus ojos son dos estrellas"
  },
  {
    "id": "6è_cas-6-3_q5",
    "curs": "6è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Escritura creativa",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "¿Qué recurso consiste en exagerar mucho una idea?",
    "opcions": [
      "La hipérbole",
      "La rima",
      "La comparación",
      "El diálogo"
    ],
    "resposta_correcta": "La hipérbole"
  },
  {
    "id": "6è_cas-6-3_q6",
    "curs": "6è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Escritura creativa",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Un vocabulario rico y variado mejora la calidad de un texto narrativo, no la longitud de las palabras.",
    "pregunta": "Usar palabras más cortas mejora un texto narrativo.",
    "resposta_correcta": false
  },
  {
    "id": "6è_cas-6-4_q1",
    "curs": "6è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Búsqueda y tratamiento de la información",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Antes de confiar en una información de internet, ¿qué deberías comprobar?",
    "opcions": [
      "Quién es el autor y si es fiable",
      "Nada, toda la información es cierta",
      "Si tiene muchas imágenes",
      "Si es corta"
    ],
    "resposta_correcta": "Quién es el autor y si es fiable"
  },
  {
    "id": "6è_cas-6-4_q2",
    "curs": "6è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Búsqueda y tratamiento de la información",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "La fiabilidad de una página web depende de la autoría y las fuentes, no de la extensión del dominio.",
    "pregunta": "Las páginas que terminan en «.com» son más fiables que las que terminan en «.org».",
    "resposta_correcta": false
  },
  {
    "id": "6è_cas-6-4_q3",
    "curs": "6è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Búsqueda y tratamiento de la información",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Relaciona cada buena práctica de investigación con el motivo por el que ayuda.",
    "parelles": [
      {
        "a": "Buscar en varias fuentes fiables",
        "b": "Permite comprobar que la información es cierta"
      },
      {
        "a": "Citar la autoría",
        "b": "Decir de dónde viene la información y quién la escribió"
      },
      {
        "a": "Ir a la biblioteca",
        "b": "Una fuente fiable de información, además de internet"
      }
    ]
  },
  {
    "id": "6è_cas-6-4_q4",
    "curs": "6è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Búsqueda y tratamiento de la información",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "¿Qué significa «citar la autoría» de una información?",
    "opcions": [
      "Decir de dónde viene la información y quién la escribió",
      "Copiarla sin decir nada",
      "Cambiarla un poco",
      "Borrarla"
    ],
    "resposta_correcta": "Decir de dónde viene la información y quién la escribió"
  },
  {
    "id": "6è_cas-6-4_q5",
    "curs": "6è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Búsqueda y tratamiento de la información",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "¿Dónde puedes buscar información fiable para un trabajo escolar, además de internet?",
    "opcions": [
      "En la biblioteca",
      "En ningún otro sitio",
      "Solo preguntando a amigos",
      "Inventándola"
    ],
    "resposta_correcta": "En la biblioteca"
  },
  {
    "id": "6è_cas-6-4_q6",
    "curs": "6è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Búsqueda y tratamiento de la información",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Contrastar varias fuentes permite comprobar la fiabilidad de una información.",
    "pregunta": "Comparar varias fuentes ayuda a saber si una información es cierta.",
    "resposta_correcta": true
  },
  {
    "id": "6è_cas-6-5_q1",
    "curs": "6è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Comprensión lectora avanzada",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "¿Por qué se cerraron muchas escuelas de pueblo?",
    "opcions": [
      "Porque había pocos niños",
      "Porque no había maestros",
      "Porque los pueblos desaparecieron",
      "Porque no había libros"
    ],
    "resposta_correcta": "Porque había pocos niños",
    "text": "Hace unos años, muchos pueblos de montaña se quedaron sin escuela porque había pocos niños. Ahora, algunas familias que trabajan desde casa se han instalado allí, y algunas escuelas rurales han vuelto a abrir sus puertas."
  },
  {
    "id": "6è_cas-6-5_q2",
    "curs": "6è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Comprensión lectora avanzada",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "¿Por qué vuelven ahora algunas familias?",
    "opcions": [
      "Porque pueden trabajar desde casa",
      "Porque no hay ciudades",
      "Porque les gustan más las escuelas rurales sin motivo",
      "Porque es obligatorio"
    ],
    "resposta_correcta": "Porque pueden trabajar desde casa",
    "text": "Hace unos años, muchos pueblos de montaña se quedaron sin escuela porque había pocos niños. Ahora, algunas familias que trabajan desde casa se han instalado allí, y algunas escuelas rurales han vuelto a abrir sus puertas."
  },
  {
    "id": "6è_cas-6-5_q3",
    "curs": "6è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Comprensión lectora avanzada",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Según el texto, las familias que se han instalado allí trabajan desde casa, no van de vacaciones.",
    "pregunta": "Según el texto, las familias que se han instalado en los pueblos de montaña van a pasar las vacaciones de verano.",
    "resposta_correcta": false,
    "text": "Hace unos años, muchos pueblos de montaña se quedaron sin escuela porque había pocos niños. Ahora, algunas familias que trabajan desde casa se han instalado allí, y algunas escuelas rurales han vuelto a abrir sus puertas."
  },
  {
    "id": "6è_cas-6-5_q4",
    "curs": "6è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Comprensión lectora avanzada",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "¿Qué palabra del texto se refiere a «niños y niñas»?",
    "opcions": [
      "Niños",
      "Familias",
      "Pueblos",
      "Escuelas"
    ],
    "resposta_correcta": "Niños",
    "text": "Hace unos años, muchos pueblos de montaña se quedaron sin escuela porque había pocos niños. Ahora, algunas familias que trabajan desde casa se han instalado allí, y algunas escuelas rurales han vuelto a abrir sus puertas."
  },
  {
    "id": "6è_cas-6-5_q5",
    "curs": "6è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Comprensión lectora avanzada",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "¿Qué título resumiría mejor este texto?",
    "opcions": [
      "El regreso de la vida a los pueblos de montaña",
      "Las mejores escuelas de ciudad",
      "Cómo viajar a la montaña",
      "La historia de la escuela"
    ],
    "resposta_correcta": "El regreso de la vida a los pueblos de montaña",
    "text": "Hace unos años, muchos pueblos de montaña se quedaron sin escuela porque había pocos niños. Ahora, algunas familias que trabajan desde casa se han instalado allí, y algunas escuelas rurales han vuelto a abrir sus puertas."
  },
  {
    "id": "6è_cas-6-5_q6",
    "curs": "6è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Comprensión lectora avanzada",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "El texto relaciona el teletrabajo con el regreso de familias a los pueblos rurales.",
    "pregunta": "Se puede deducir que el teletrabajo ha influido en la vida de algunos pueblos rurales.",
    "resposta_correcta": true,
    "text": "Hace unos años, muchos pueblos de montaña se quedaron sin escuela porque había pocos niños. Ahora, algunas familias que trabajan desde casa se han instalado allí, y algunas escuelas rurales han vuelto a abrir sus puertas."
  },
  {
    "id": "5è_eng-5-1_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Personal identification & free time",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«Read» means «llegir». After «like», we use the -ing form: I like reading.",
    "pregunta": "How do you say «M'agrada llegir» in English?",
    "opcions": [
      "I like reading",
      "I like running",
      "I like cooking",
      "I like sleeping"
    ],
    "resposta_correcta": "I like reading"
  },
  {
    "id": "5è_eng-5-1_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Personal identification & free time",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "After «likes», English uses the -ing form of the verb: swimming.",
    "pregunta": "Complete: «Tom likes ___ (swim) in the sea.» Write the -ing form.",
    "resposta_correcta": "swimming",
    "respostes_acceptades": [
      "swimming",
      "Swimming"
    ]
  },
  {
    "id": "5è_eng-5-1_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Personal identification & free time",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "«Where» asks about a place; «when» asks about time.",
    "pregunta": "«Where do you live?» is a question about time.",
    "resposta_correcta": false
  },
  {
    "id": "5è_eng-5-1_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Personal identification & free time",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "In English, we say our age with «to be», not «to have»: I am eleven years old.",
    "pregunta": "How do you say «Tinc onze anys» in English?",
    "opcions": [
      "I am eleven years old",
      "I have eleven years",
      "I am eleven year",
      "I have eleven"
    ],
    "resposta_correcta": "I am eleven years old"
  },
  {
    "id": "5è_eng-5-1_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Personal identification & free time",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "With «she», the verb «like» takes -s (likes), and after «likes» we use the -ing form: playing.",
    "pregunta": "Which sentence is correct?",
    "opcions": [
      "She likes playing football",
      "She like play football",
      "She liking football play",
      "She likes play football"
    ],
    "resposta_correcta": "She likes playing football"
  },
  {
    "id": "5è_eng-5-1_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Personal identification & free time",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "In questions, the question word goes first: What is your favourite colour?",
    "pregunta": "Order the words to make a sentence.",
    "elements_ordre_correcte": [
      "What",
      "is",
      "your",
      "favourite",
      "colour"
    ]
  },
  {
    "id": "5è_eng-5-1_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Personal identification & free time",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«How old are you?» asks about age. «How are you?» asks how someone feels.",
    "pregunta": "Which question do you ask to know someone's age?",
    "opcions": [
      "How old are you?",
      "How are you?",
      "Where are you?",
      "What's your name?"
    ],
    "resposta_correcta": "How old are you?"
  },
  {
    "id": "5è_eng-5-1_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Personal identification & free time",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "With «I» we use «am»: I am from Barcelona.",
    "pregunta": "Complete with the verb «be»: «I ___ from Barcelona.»",
    "resposta_correcta": "am",
    "respostes_acceptades": [
      "am",
      "'m",
      "’m"
    ]
  },
  {
    "id": "5è_eng-5-2_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Places and everyday life",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«Supermarket» is the place where we buy food. It is very similar to «supermercat».",
    "pregunta": "How do you say «supermercat» in English?",
    "opcions": [
      "Supermarket",
      "Hospital",
      "Library",
      "Park"
    ],
    "resposta_correcta": "Supermarket"
  },
  {
    "id": "5è_eng-5-2_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Places and everyday life",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "A library is a place where you can borrow books and give them back later.",
    "pregunta": "Where do you borrow books?",
    "opcions": [
      "At the library",
      "At the supermarket",
      "At the hospital",
      "At the bank"
    ],
    "resposta_correcta": "At the library"
  },
  {
    "id": "5è_eng-5-2_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Places and everyday life",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "A park is an outdoor place where children can play.",
    "pregunta": "A «park» is a good place to play outdoors.",
    "resposta_correcta": true
  },
  {
    "id": "5è_eng-5-2_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Places and everyday life",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "We use «by» with means of transport: by bus, by car, by bike.",
    "pregunta": "Complete: «I usually go to school ___ bus.»",
    "resposta_correcta": "by",
    "respostes_acceptades": [
      "by",
      "By"
    ]
  },
  {
    "id": "5è_eng-5-2_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Places and everyday life",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "We use «at» with clock times: at 7 o'clock.",
    "pregunta": "Complete: «She wakes up ___ 7 o'clock.»",
    "resposta_correcta": "at",
    "respostes_acceptades": [
      "at",
      "At"
    ]
  },
  {
    "id": "5è_eng-5-2_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Places and everyday life",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "Think about what you do in each place: books in the library, doctors in the hospital, food in the supermarket.",
    "pregunta": "Match each place with its purpose.",
    "parelles": [
      {
        "a": "Library",
        "b": "Borrow books"
      },
      {
        "a": "Hospital",
        "b": "See a doctor"
      },
      {
        "a": "Supermarket",
        "b": "Buy food"
      },
      {
        "a": "Park",
        "b": "Play outdoors"
      }
    ]
  },
  {
    "id": "5è_eng-5-2_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Places and everyday life",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Planes take off and land at the airport.",
    "pregunta": "Where do you catch a plane?",
    "opcions": [
      "At the airport",
      "At the library",
      "At the park",
      "At the bakery"
    ],
    "resposta_correcta": "At the airport"
  },
  {
    "id": "5è_eng-5-2_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Places and everyday life",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "We have breakfast in the morning. In the evening we have dinner.",
    "pregunta": "«Breakfast» is the meal we have in the evening.",
    "resposta_correcta": false
  },
  {
    "id": "5è_eng-5-3_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Present simple",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "In present simple, «she/he/it» verbs end in -s: she goes.",
    "pregunta": "Complete: «She ___ (go) to school every day.»",
    "resposta_correcta": "goes",
    "respostes_acceptades": [
      "goes",
      "Goes"
    ]
  },
  {
    "id": "5è_eng-5-3_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Present simple",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "With «they», present simple verbs keep the base form: they play.",
    "pregunta": "Complete: «They ___ (play) football on Saturdays.»",
    "resposta_correcta": "play",
    "respostes_acceptades": [
      "play",
      "Play"
    ]
  },
  {
    "id": "5è_eng-5-3_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Present simple",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "We add «-s» with he/she/it, not with I/you.",
    "pregunta": "We add «-s» to the verb with I/you in present simple.",
    "resposta_correcta": false
  },
  {
    "id": "5è_eng-5-3_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Present simple",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "With «she», «he» and «it», the negative in present simple is «doesn't» + verb: She doesn't like…",
    "pregunta": "Choose the correct negative form: «She ___ like broccoli.»",
    "opcions": [
      "doesn't",
      "don't",
      "isn't",
      "not"
    ],
    "resposta_correcta": "doesn't"
  },
  {
    "id": "5è_eng-5-3_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Present simple",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "With «you», questions in present simple start with «Do»: Do you like pizza?",
    "pregunta": "Choose the correct question: «___ you like pizza?»",
    "opcions": [
      "Do",
      "Does",
      "Are",
      "Is"
    ],
    "resposta_correcta": "Do"
  },
  {
    "id": "5è_eng-5-3_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Present simple",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "With «he», «she» and «it», we add -s. Verbs ending in -sh add -es: brush → brushes.",
    "pregunta": "Complete: «He always ___ (brush) his teeth before bed.» Write the verb form.",
    "resposta_correcta": "brushes",
    "respostes_acceptades": [
      "brushes"
    ]
  },
  {
    "id": "5è_eng-5-3_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Present simple",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«My cat» is «it», so the verb takes -s: sleeps.",
    "pregunta": "Choose the correct sentence.",
    "opcions": [
      "My cat sleeps a lot.",
      "My cat sleep a lot.",
      "My cat sleeping a lot.",
      "My cat do sleep a lot."
    ],
    "resposta_correcta": "My cat sleeps a lot."
  },
  {
    "id": "5è_eng-5-3_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Present simple",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "With «they», questions in present simple start with «Do»: Do they live here?",
    "pregunta": "The question «Do they live here?» is correct.",
    "resposta_correcta": true
  },
  {
    "id": "5è_eng-5-4_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Reading short texts",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "The first sentence of the text says Tom lives in a small village with his family.",
    "pregunta": "Where does Tom live?",
    "opcions": [
      "In a small village",
      "In a big city",
      "At school",
      "In the garden"
    ],
    "resposta_correcta": "In a small village",
    "text": "Tom lives in a small village with his family. Every morning he walks to school with his sister. After school, he likes to play with his dog in the garden."
  },
  {
    "id": "5è_eng-5-4_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Reading short texts",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "The text says that every morning Tom walks to school with his sister.",
    "pregunta": "Who does Tom walk to school with?",
    "opcions": [
      "His sister",
      "His dog",
      "His teacher",
      "His grandfather"
    ],
    "resposta_correcta": "His sister",
    "text": "Tom lives in a small village with his family. Every morning he walks to school with his sister. After school, he likes to play with his dog in the garden."
  },
  {
    "id": "5è_eng-5-4_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Reading short texts",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "The text says Tom plays with his dog in the garden after school.",
    "pregunta": "According to the text, Tom plays with his dog after school.",
    "resposta_correcta": true,
    "text": "Tom lives in a small village with his family. Every morning he walks to school with his sister. After school, he likes to play with his dog in the garden."
  },
  {
    "id": "5è_eng-5-4_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Reading short texts",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "The text says «he walks to school», so he goes on foot.",
    "pregunta": "How does Tom go to school?",
    "opcions": [
      "He walks",
      "He goes by car",
      "He goes by bus",
      "He goes by bike"
    ],
    "resposta_correcta": "He walks",
    "text": "Tom lives in a small village with his family. Every morning he walks to school with his sister. After school, he likes to play with his dog in the garden."
  },
  {
    "id": "5è_eng-5-4_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Reading short texts",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "The last sentence of the text says he plays with his dog in the garden.",
    "pregunta": "Where does Tom play with his dog?",
    "opcions": [
      "In the garden",
      "At school",
      "In the village square",
      "At the library"
    ],
    "resposta_correcta": "In the garden",
    "text": "Tom lives in a small village with his family. Every morning he walks to school with his sister. After school, he likes to play with his dog in the garden."
  },
  {
    "id": "5è_eng-5-4_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Reading short texts",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Tom plays with his dog every day, so he likes animals.",
    "pregunta": "We can guess that Tom is afraid of animals.",
    "resposta_correcta": false,
    "text": "Tom lives in a small village with his family. Every morning he walks to school with his sister. After school, he likes to play with his dog in the garden."
  },
  {
    "id": "5è_eng-5-4_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Reading short texts",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "The text says he likes to play with his dog.",
    "pregunta": "What animal has Tom got? Write one word.",
    "resposta_correcta": "dog",
    "respostes_acceptades": [
      "dog"
    ],
    "text": "Tom lives in a small village with his family. Every morning he walks to school with his sister. After school, he likes to play with his dog in the garden."
  },
  {
    "id": "5è_eng-5-4_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Reading short texts",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "The text says what Tom does every day: he walks to school and plays with his dog.",
    "pregunta": "What is the best title for this text?",
    "opcions": [
      "Tom's day",
      "A trip to the city",
      "How to train a dog",
      "My favourite food"
    ],
    "resposta_correcta": "Tom's day",
    "text": "Tom lives in a small village with his family. Every morning he walks to school with his sister. After school, he likes to play with his dog in the garden."
  },
  {
    "id": "5è_eng-5-5_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Basic writing",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "In English, we use a capital letter at the start of a sentence and for names, like Laura.",
    "pregunta": "Which sentence has correct capitalisation?",
    "opcions": [
      "My name is Laura.",
      "my name is laura.",
      "My Name Is laura.",
      "MY NAME is Laura."
    ],
    "resposta_correcta": "My name is Laura."
  },
  {
    "id": "5è_eng-5-5_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Basic writing",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "A question mark (?) always ends a question in English.",
    "pregunta": "Which punctuation mark ends a question in English?",
    "resposta_correcta": "?",
    "respostes_acceptades": [
      "?",
      "question mark",
      "a question mark",
      "the question mark"
    ]
  },
  {
    "id": "5è_eng-5-5_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Basic writing",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "English sentences always begin with a capital letter.",
    "pregunta": "Every sentence in English starts with a capital letter.",
    "resposta_correcta": true
  },
  {
    "id": "5è_eng-5-5_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Basic writing",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "«But» connects two contrasting ideas.",
    "pregunta": "Choose the best connector: «I like apples ___ I don't like bananas.»",
    "resposta_correcta": "but",
    "respostes_acceptades": [
      "but",
      "But"
    ]
  },
  {
    "id": "5è_eng-5-5_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Basic writing",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "The order is: who (I), the verb (have got) and what (two brothers).",
    "pregunta": "Order the words to make a sentence.",
    "elements_ordre_correcte": [
      "I",
      "have",
      "got",
      "two",
      "brothers"
    ]
  },
  {
    "id": "5è_eng-5-5_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Basic writing",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«Once upon a time…» is the classic way to begin a story, like «Hi havia una vegada…».",
    "pregunta": "Which is a good opening sentence for a story?",
    "opcions": [
      "Once upon a time, there was a small village.",
      "The end.",
      "Thank you very much.",
      "I don't know."
    ],
    "resposta_correcta": "Once upon a time, there was a small village."
  },
  {
    "id": "5è_eng-5-5_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Basic writing",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "«I» is a capital letter in any position: My friend and I play tennis.",
    "pregunta": "In English, we write «i» with a small letter when it means «jo».",
    "resposta_correcta": false
  },
  {
    "id": "5è_eng-5-5_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Basic writing",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "«And» adds one thing to another: a cat and a dog.",
    "pregunta": "Complete with «and» or «but»: «I have got a cat ___ a dog.»",
    "resposta_correcta": "and",
    "respostes_acceptades": [
      "and"
    ]
  },
  {
    "id": "5è_eng-5-6_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Present continuous",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "The present continuous is «am / is / are» + verb with -ing: «She is dancing».",
    "pregunta": "Ana is moving to the music. Choose the correct sentence about her.",
    "opcions": [
      "She is dancing now.",
      "She dancing now.",
      "She is dance now.",
      "She are dancing now."
    ],
    "resposta_correcta": "She is dancing now."
  },
  {
    "id": "5è_eng-5-6_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Present continuous",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "«Look!» tells us it is happening now: «The baby is crying».",
    "pregunta": "Complete: «Look! The baby ___ (cry).» Write two words.",
    "resposta_correcta": "is crying",
    "respostes_acceptades": [
      "is crying",
      "'s crying",
      "’s crying"
    ]
  },
  {
    "id": "5è_eng-5-6_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Present continuous",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "«am» + «eating» is the present continuous, and «now» tells us it is happening at this moment.",
    "pregunta": "«I am eating an apple now» is in the present continuous.",
    "resposta_correcta": true
  },
  {
    "id": "5è_eng-5-6_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Present continuous",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "We say «I am», «she is» and «they are».",
    "pregunta": "Match each subject with the correct form of «be».",
    "parelles": [
      {
        "a": "I",
        "b": "am"
      },
      {
        "a": "She",
        "b": "is"
      },
      {
        "a": "They",
        "b": "are"
      }
    ]
  },
  {
    "id": "5è_eng-5-6_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Present continuous",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«Swim» is short and ends in vowel + consonant, so the «m» doubles: «swimming».",
    "pregunta": "What is the -ing form of «swim»?",
    "opcions": [
      "swimming",
      "swiming",
      "swimeing",
      "swims"
    ],
    "resposta_correcta": "swimming"
  },
  {
    "id": "5è_eng-5-6_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Present continuous",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "In questions, «Are» goes before the subject: «Are you watching TV?».",
    "pregunta": "Order the words to make a question.",
    "elements_ordre_correcte": [
      "Are",
      "you",
      "watching",
      "TV"
    ]
  },
  {
    "id": "5è_eng-5-6_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Present continuous",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "With «they» we use «are»: They are playing now.",
    "pregunta": "Complete: «They ___ playing now.»",
    "opcions": [
      "are",
      "is",
      "am",
      "be"
    ],
    "resposta_correcta": "are"
  },
  {
    "id": "5è_eng-5-6_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Present continuous",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "We just add -ing: read, reading.",
    "pregunta": "Write the -ing form of «read».",
    "resposta_correcta": "reading",
    "respostes_acceptades": [
      "reading"
    ]
  },
  {
    "id": "5è_eng-5-7_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Food, shopping and prices",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "You buy bread at the «bakery».",
    "pregunta": "Where do you buy bread?",
    "opcions": [
      "At the bakery",
      "At the butcher's",
      "At the library",
      "At the chemist's"
    ],
    "resposta_correcta": "At the bakery"
  },
  {
    "id": "5è_eng-5-7_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Food, shopping and prices",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "To ask the price, we say «How much is it?».",
    "pregunta": "You want to know the price of a T-shirt. What do you ask?",
    "opcions": [
      "How much is it?",
      "How many is it?",
      "How old is it?",
      "Where is it?"
    ],
    "resposta_correcta": "How much is it?"
  },
  {
    "id": "5è_eng-5-7_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Food, shopping and prices",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "To ask for the price, we say «How much is it?». «Here you are» is what we say when we give something to someone.",
    "pregunta": "You say «Here you are» when you ask for the price.",
    "resposta_correcta": false
  },
  {
    "id": "5è_eng-5-7_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Food, shopping and prices",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "We say «a bar of chocolate», «a loaf of bread», «a bowl of soup» and «a bottle of juice».",
    "pregunta": "Match each quantity with the food.",
    "parelles": [
      {
        "a": "a bar of",
        "b": "chocolate"
      },
      {
        "a": "a loaf of",
        "b": "bread"
      },
      {
        "a": "a bowl of",
        "b": "soup"
      },
      {
        "a": "a bottle of",
        "b": "juice"
      }
    ]
  },
  {
    "id": "5è_eng-5-7_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Food, shopping and prices",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "€3.50 is «three euros fifty».",
    "pregunta": "How do you say €3.50 in English?",
    "opcions": [
      "three euros fifty",
      "thirty-five euros",
      "three euros five",
      "three hundred and fifty euros"
    ],
    "resposta_correcta": "three euros fifty"
  },
  {
    "id": "5è_eng-5-7_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Food, shopping and prices",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "To ask for something politely in a shop, we say «Can I have…, please?».",
    "pregunta": "Complete: «Can I h___ two apples, please?» Write the whole word.",
    "resposta_correcta": "have",
    "respostes_acceptades": [
      "have"
    ]
  },
  {
    "id": "5è_eng-5-7_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Food, shopping and prices",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "A carrot is a vegetable. Cheese comes from milk, chicken is meat and rice is a cereal.",
    "pregunta": "Which of these is a vegetable?",
    "opcions": [
      "Carrot",
      "Cheese",
      "Chicken",
      "Rice"
    ],
    "resposta_correcta": "Carrot"
  },
  {
    "id": "5è_eng-5-7_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Food, shopping and prices",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "If something costs a lot, it is expensive. If it costs little, it is cheap.",
    "pregunta": "«Expensive» means that something costs a lot of money.",
    "resposta_correcta": true
  },
  {
    "id": "6è_eng-6-1_q1",
    "curs": "6è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Interpersonal relationships",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "How do you say «el meu millor amic» in English?",
    "opcions": [
      "My best friend",
      "My best family",
      "My best school",
      "My best animal"
    ],
    "resposta_correcta": "My best friend"
  },
  {
    "id": "6è_eng-6-1_q2",
    "curs": "6è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Interpersonal relationships",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Complete: «She is my ___ (someone who helps you when you have problems).»",
    "opcions": [
      "friend",
      "enemy",
      "stranger",
      "neighbour"
    ],
    "resposta_correcta": "friend"
  },
  {
    "id": "6è_eng-6-1_q3",
    "curs": "6è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Interpersonal relationships",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "«Cousin» means «cosí/cosina»; «germà/germana» is «brother/sister».",
    "pregunta": "«Cousin» means «germà/germana» in English.",
    "resposta_correcta": false
  },
  {
    "id": "6è_eng-6-1_q4",
    "curs": "6è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Interpersonal relationships",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Complete: «We ___ friends at school.»",
    "opcions": [
      "are",
      "is",
      "am",
      "be"
    ],
    "resposta_correcta": "are"
  },
  {
    "id": "6è_eng-6-1_q5",
    "curs": "6è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Interpersonal relationships",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Which word means the opposite of «friendly»?",
    "resposta_correcta": "Unfriendly",
    "respostes_acceptades": [
      "Unfriendly",
      "unfriendly"
    ]
  },
  {
    "id": "6è_eng-6-1_q6",
    "curs": "6è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Interpersonal relationships",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Match each word with its meaning.",
    "parelles": [
      {
        "a": "Friend",
        "b": "Someone you like and trust"
      },
      {
        "a": "Neighbour",
        "b": "Someone who lives near you"
      },
      {
        "a": "Classmate",
        "b": "Someone in your class"
      },
      {
        "a": "Teammate",
        "b": "Someone in your team"
      }
    ]
  },
  {
    "id": "6è_eng-6-2_q1",
    "curs": "6è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Past simple",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Complete: «Yesterday, I ___ to the cinema.»",
    "opcions": [
      "went",
      "go",
      "goes",
      "going"
    ],
    "resposta_correcta": "went"
  },
  {
    "id": "6è_eng-6-2_q2",
    "curs": "6è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Past simple",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "Regular verbs form the past simple by adding -ed: play → played.",
    "pregunta": "What is the past simple of «play»?",
    "resposta_correcta": "played",
    "respostes_acceptades": [
      "played",
      "Played"
    ]
  },
  {
    "id": "6è_eng-6-2_q3",
    "curs": "6è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Past simple",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Regular verbs form the past simple by adding «-ed», e.g. «played».",
    "pregunta": "Regular verbs usually add «-ed» in the past simple.",
    "resposta_correcta": true
  },
  {
    "id": "6è_eng-6-2_q4",
    "curs": "6è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Past simple",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Complete: «They ___ not watch TV last night.»",
    "opcions": [
      "did",
      "was",
      "were",
      "does"
    ],
    "resposta_correcta": "did"
  },
  {
    "id": "6è_eng-6-2_q5",
    "curs": "6è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Past simple",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "What is the past simple of the irregular verb «eat»?",
    "opcions": [
      "ate",
      "eated",
      "eat",
      "eaten"
    ],
    "resposta_correcta": "ate"
  },
  {
    "id": "6è_eng-6-2_q6",
    "curs": "6è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Past simple",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Write the past simple of «see».",
    "resposta_correcta": "saw",
    "respostes_acceptades": [
      "saw"
    ]
  },
  {
    "id": "6è_eng-6-3_q1",
    "curs": "6è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Sociocultural aspects",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "In which country is English the main language spoken, apart from the UK?",
    "opcions": [
      "The United States",
      "France",
      "Germany",
      "Italy"
    ],
    "resposta_correcta": "The United States"
  },
  {
    "id": "6è_eng-6-3_q2",
    "curs": "6è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Sociocultural aspects",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "What do people usually say when they meet someone for the first time?",
    "opcions": [
      "Nice to meet you",
      "Goodbye",
      "I'm sorry",
      "See you never"
    ],
    "resposta_correcta": "Nice to meet you"
  },
  {
    "id": "6è_eng-6-3_q3",
    "curs": "6è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Sociocultural aspects",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Using «please» and «thank you» is considered polite in English-speaking countries.",
    "pregunta": "Saying «please» and «thank you» is a sign of politeness in English-speaking countries.",
    "resposta_correcta": true
  },
  {
    "id": "6è_eng-6-3_q4",
    "curs": "6è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Sociocultural aspects",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "What is a common celebration in the United Kingdom in autumn related to pumpkins?",
    "resposta_correcta": "Halloween",
    "respostes_acceptades": [
      "Halloween",
      "halloween"
    ]
  },
  {
    "id": "6è_eng-6-3_q5",
    "curs": "6è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Sociocultural aspects",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "What should you avoid doing when chatting online with someone (digital etiquette)?",
    "opcions": [
      "Writing rude or unkind messages",
      "Being polite",
      "Asking questions",
      "Saying thank you"
    ],
    "resposta_correcta": "Writing rude or unkind messages"
  },
  {
    "id": "6è_eng-6-3_q6",
    "curs": "6è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Sociocultural aspects",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Countries sharing a language can still use different currencies (e.g. the UK and the USA).",
    "pregunta": "Countries that share the same language use the same currency.",
    "resposta_correcta": false
  },
  {
    "id": "6è_eng-6-4_q1",
    "curs": "6è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Reading comprehension",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Where did Emma's family stay?",
    "opcions": [
      "In a wooden house near the beach",
      "In a big hotel",
      "At school",
      "In a city apartment"
    ],
    "resposta_correcta": "In a wooden house near the beach",
    "text": "Last summer, Emma and her family travelled to a small island. They stayed in a wooden house near the beach. Every day, Emma swam in the sea and collected shells with her little brother. On the last day, she was sad to leave."
  },
  {
    "id": "6è_eng-6-4_q2",
    "curs": "6è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Reading comprehension",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "What did Emma do every day?",
    "opcions": [
      "She swam and collected shells",
      "She went to school",
      "She cooked dinner",
      "She read books all day"
    ],
    "resposta_correcta": "She swam and collected shells",
    "text": "Last summer, Emma and her family travelled to a small island. They stayed in a wooden house near the beach. Every day, Emma swam in the sea and collected shells with her little brother. On the last day, she was sad to leave."
  },
  {
    "id": "6è_eng-6-4_q3",
    "curs": "6è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Reading comprehension",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "The text says Emma collected shells with her little brother.",
    "pregunta": "According to the text, Emma travelled with her little brother.",
    "resposta_correcta": true,
    "text": "Last summer, Emma and her family travelled to a small island. They stayed in a wooden house near the beach. Every day, Emma swam in the sea and collected shells with her little brother. On the last day, she was sad to leave."
  },
  {
    "id": "6è_eng-6-4_q4",
    "curs": "6è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Reading comprehension",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "How did Emma feel on the last day?",
    "opcions": [
      "Sad",
      "Happy",
      "Angry",
      "Bored"
    ],
    "resposta_correcta": "Sad",
    "text": "Last summer, Emma and her family travelled to a small island. They stayed in a wooden house near the beach. Every day, Emma swam in the sea and collected shells with her little brother. On the last day, she was sad to leave."
  },
  {
    "id": "6è_eng-6-4_q5",
    "curs": "6è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Reading comprehension",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "What can we guess about Emma's holiday?",
    "opcions": [
      "She enjoyed it a lot",
      "She hated it",
      "She stayed at home",
      "She was alone"
    ],
    "resposta_correcta": "She enjoyed it a lot",
    "text": "Last summer, Emma and her family travelled to a small island. They stayed in a wooden house near the beach. Every day, Emma swam in the sea and collected shells with her little brother. On the last day, she was sad to leave."
  },
  {
    "id": "6è_eng-6-4_q6",
    "curs": "6è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Reading comprehension",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Emma's family stayed in a wooden house near the beach, by the sea.",
    "pregunta": "The text takes place in the mountains.",
    "resposta_correcta": false,
    "text": "Last summer, Emma and her family travelled to a small island. They stayed in a wooden house near the beach. Every day, Emma swam in the sea and collected shells with her little brother. On the last day, she was sad to leave."
  },
  {
    "id": "6è_eng-6-5_q1",
    "curs": "6è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Structured writing",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Match each word with when it is used in a story.",
    "parelles": [
      {
        "a": "Once",
        "b": "Used to start a story"
      },
      {
        "a": "First",
        "b": "Used to show the first thing that happened"
      },
      {
        "a": "Suddenly",
        "b": "Used to show something unexpected happens"
      },
      {
        "a": "Finally",
        "b": "Used to end a story"
      }
    ]
  },
  {
    "id": "6è_eng-6-5_q2",
    "curs": "6è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Structured writing",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Match each connector with its function.",
    "parelles": [
      {
        "a": "Also",
        "b": "Used to add information"
      },
      {
        "a": "But",
        "b": "Used to show contrast"
      },
      {
        "a": "Because",
        "b": "Used to explain a reason"
      },
      {
        "a": "Although",
        "b": "Used to show an unexpected contrast"
      }
    ]
  },
  {
    "id": "6è_eng-6-5_q3",
    "curs": "6è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Structured writing",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "A well-written paragraph usually focuses on a single main idea.",
    "pregunta": "A good paragraph usually talks about one main idea.",
    "resposta_correcta": true
  },
  {
    "id": "6è_eng-6-5_q4",
    "curs": "6è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Structured writing",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Which sentence is in the correct order?",
    "opcions": [
      "We went to the park after school.",
      "Park the after to went we school.",
      "After school we the park went to.",
      "To the park we after school went."
    ],
    "resposta_correcta": "We went to the park after school."
  },
  {
    "id": "6è_eng-6-5_q5",
    "curs": "6è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Structured writing",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Order the words to make a sentence.",
    "elements_ordre_correcte": [
      "First",
      "we",
      "had",
      "breakfast",
      "and",
      "then",
      "we",
      "left"
    ]
  },
  {
    "id": "6è_eng-6-5_q6",
    "curs": "6è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Structured writing",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Which word is used to finish a story?",
    "opcions": [
      "Finally",
      "Once",
      "First",
      "Suddenly"
    ],
    "resposta_correcta": "Finally"
  },
  {
    "id": "5è_nat-5-1_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "El mètode científic",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "Primer observem i ens preguntem, després proposem una possible resposta, la comprovem amb l'experiment i finalment en traiem conclusions.",
    "pregunta": "Ordena les fases del mètode científic.",
    "elements_ordre_correcte": [
      "Observar i fer-se preguntes",
      "Formular una hipòtesi",
      "Fer l'experiment",
      "Treure conclusions"
    ]
  },
  {
    "id": "5è_nat-5-1_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "El mètode científic",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Una hipòtesi és una idea del que creiem que passarà; l'experiment serveix per veure si és certa.",
    "pregunta": "Què és una hipòtesi?",
    "opcions": [
      "Una possible resposta que cal comprovar",
      "Una llei científica definitiva",
      "Un instrument de mesura",
      "Un tipus d'animal"
    ],
    "resposta_correcta": "Una possible resposta que cal comprovar"
  },
  {
    "id": "5è_nat-5-1_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "El mètode científic",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "En un experiment amb control de variables es canvia una sola cosa cada vegada, per saber quin n'és l'efecte.",
    "pregunta": "Un experiment amb control de variables canvia dues coses alhora per veure quin efecte té cada una.",
    "resposta_correcta": false
  },
  {
    "id": "5è_nat-5-1_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "El mètode científic",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Si repetim l'experiment i surt el mateix, podem confiar en el resultat: no ha estat casualitat.",
    "pregunta": "Per què és important repetir un experiment diverses vegades?",
    "opcions": [
      "Per comprovar que els resultats són fiables",
      "Per perdre temps",
      "Perquè és obligatori sempre",
      "Per canviar la hipòtesi cada vegada"
    ],
    "resposta_correcta": "Per comprovar que els resultats són fiables"
  },
  {
    "id": "5è_nat-5-1_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "El mètode científic",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El termòmetre mesura la temperatura; el regle, la longitud, i la balança, la massa.",
    "pregunta": "Quin instrument fem servir per mesurar la temperatura amb precisió?",
    "opcions": [
      "El termòmetre",
      "El regle",
      "La balança",
      "El microscopi"
    ],
    "resposta_correcta": "El termòmetre"
  },
  {
    "id": "5è_nat-5-1_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "El mètode científic",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Comunicar els resultats permet compartir el coneixement obtingut en una investigació.",
    "pregunta": "Comunicar els resultats d'una investigació forma part del mètode científic.",
    "resposta_correcta": true
  },
  {
    "id": "5è_nat-5-1_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "El mètode científic",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "En una taula les dades queden ordenades en files i columnes i es comparen fàcilment.",
    "pregunta": "On és millor apuntar les mesures d'un experiment per comparar-les bé?",
    "opcions": [
      "En una taula",
      "En un text llarg",
      "En un dibuix sense números",
      "En fulls solts"
    ],
    "resposta_correcta": "En una taula"
  },
  {
    "id": "5è_nat-5-1_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "El mètode científic",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "El microscopi augmenta molt la imatge i ens deixa veure el que l'ull no pot veure sol.",
    "pregunta": "Quin instrument fem servir per veure coses tan petites com les cèl·lules?",
    "resposta_correcta": "microscopi",
    "respostes_acceptades": [
      "microscopi",
      "el microscopi",
      "un microscopi"
    ]
  },
  {
    "id": "5è_nat-5-2_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Ecosistemes i cadenes alimentàries",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Les plantes són productores: fabriquen el seu propi aliment amb l'aigua, el diòxid de carboni de l'aire i l'energia de la llum del sol.",
    "pregunta": "Com s'anomenen els éssers vius que fabriquen el seu propi aliment?",
    "opcions": [
      "Productors",
      "Consumidors",
      "Descomponedors",
      "Depredadors"
    ],
    "resposta_correcta": "Productors"
  },
  {
    "id": "5è_nat-5-2_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Ecosistemes i cadenes alimentàries",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "Herbívors: plantes. Carnívors: animals. Omnívors: de tot. Els descomponedors aprofiten les restes d'éssers vius morts.",
    "pregunta": "Relaciona cada tipus d'ésser viu amb la seva alimentació.",
    "parelles": [
      {
        "a": "Herbívors",
        "b": "Mengen només plantes"
      },
      {
        "a": "Carnívors",
        "b": "Mengen només altres animals"
      },
      {
        "a": "Omnívors",
        "b": "Mengen tant plantes com animals"
      },
      {
        "a": "Descomponedors",
        "b": "Transformen la matèria orgànica morta"
      }
    ]
  },
  {
    "id": "5è_nat-5-2_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Ecosistemes i cadenes alimentàries",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Els descomponedors reciclen la matèria orgànica morta; els productors fabriquen el seu propi aliment.",
    "pregunta": "Els descomponedors fabriquen el seu propi aliment mitjançant la fotosíntesi.",
    "resposta_correcta": false
  },
  {
    "id": "5è_nat-5-2_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Ecosistemes i cadenes alimentàries",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "En una cadena alimentària, després de les plantes van els herbívors, i després els carnívors, que se'ls mengen.",
    "pregunta": "En una cadena alimentària, qui es menja els herbívors?",
    "opcions": [
      "Els carnívors",
      "Els productors",
      "Els descomponedors",
      "Ningú"
    ],
    "resposta_correcta": "Els carnívors"
  },
  {
    "id": "5è_nat-5-2_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Ecosistemes i cadenes alimentàries",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Els productors són la base de la cadena: sense plantes, els herbívors no tindrien menjar, i després tampoc els carnívors.",
    "pregunta": "Què passaria si desapareguessin tots els productors d'un ecosistema?",
    "opcions": [
      "La resta de la cadena alimentària es veuria greument afectada",
      "No passaria res",
      "Els carnívors menjarien més",
      "Els ecosistemes millorarien"
    ],
    "resposta_correcta": "La resta de la cadena alimentària es veuria greument afectada"
  },
  {
    "id": "5è_nat-5-2_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Ecosistemes i cadenes alimentàries",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "La planta fabrica el seu aliment, el cérvol menja plantes, el llop menja animals i el bolet descompon restes.",
    "pregunta": "Relaciona cada organisme amb el seu paper a l'ecosistema.",
    "parelles": [
      {
        "a": "Planta",
        "b": "Productor"
      },
      {
        "a": "Cérvol",
        "b": "Consumidor herbívor"
      },
      {
        "a": "Llop",
        "b": "Consumidor carnívor"
      },
      {
        "a": "Bolet",
        "b": "Descomponedor"
      }
    ]
  },
  {
    "id": "5è_nat-5-2_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Ecosistemes i cadenes alimentàries",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Les plantes aprofiten l'energia de la llum del Sol.",
    "pregunta": "D'on treuen les plantes l'energia per fabricar el seu aliment?",
    "opcions": [
      "De la llum del Sol",
      "De la foscor de la nit",
      "Dels animals",
      "Del vent"
    ],
    "resposta_correcta": "De la llum del Sol"
  },
  {
    "id": "5è_nat-5-2_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Ecosistemes i cadenes alimentàries",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "En la fotosíntesi, les plantes fan servir llum, aigua i diòxid de carboni per fabricar el seu aliment.",
    "pregunta": "Com s'anomena el procés amb què les plantes fabriquen el seu aliment?",
    "resposta_correcta": "fotosíntesi",
    "respostes_acceptades": [
      "fotosíntesi",
      "la fotosíntesi"
    ]
  },
  {
    "id": "5è_nat-5-3_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Flotabilitat i densitat",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "La fusta és menys densa que l'aigua i per això sura; la pedra és més densa i s'enfonsa.",
    "pregunta": "Un tros de fusta i una pedra tenen la mateixa mida. Per què la fusta sura en l'aigua i la pedra s'enfonsa?",
    "opcions": [
      "Perquè la fusta és menys densa que l'aigua i la pedra és més densa",
      "Perquè la fusta és més gran que la pedra",
      "Perquè la pedra és de color més fosc",
      "Perquè l'aigua atrau les pedres cap al fons"
    ],
    "resposta_correcta": "Perquè la fusta és menys densa que l'aigua i la pedra és més densa"
  },
  {
    "id": "5è_nat-5-3_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Flotabilitat i densitat",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "L'acer sol s'enfonsaria, però el vaixell és buit per dins i té molt d'aire. Si comptem tot el vaixell, acer i aire junts, és menys dens que l'aigua, i per això sura.",
    "pregunta": "Un vaixell d'acer molt pesant pot surar en el mar.",
    "resposta_correcta": true
  },
  {
    "id": "5è_nat-5-3_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Flotabilitat i densitat",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El suro és molt poc dens, molt menys que l'aigua, i per això sura.",
    "pregunta": "Quin d'aquests objectes sura en l'aigua?",
    "opcions": [
      "Un tap de suro",
      "Una moneda",
      "Un clau",
      "Una pedra petita"
    ],
    "resposta_correcta": "Un tap de suro"
  },
  {
    "id": "5è_nat-5-3_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Flotabilitat i densitat",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "La densitat depèn del material, no de la mida: les dues meitats de la poma tenen la mateixa densitat que la poma sencera.",
    "pregunta": "Si tallem una poma per la meitat, cada meitat tindrà menys densitat que la poma sencera.",
    "resposta_correcta": false
  },
  {
    "id": "5è_nat-5-3_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Flotabilitat i densitat",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "En dissoldre molta sal, l'aigua es torna més densa que l'ou, i l'ou sura.",
    "pregunta": "Un ou s'enfonsa en aigua de l'aixeta, però sura si hi dissolem molta sal. Per què?",
    "opcions": [
      "Perquè l'aigua amb sal és més densa que l'aigua sola",
      "Perquè la sal fa que l'ou sigui més lleuger",
      "Perquè l'aigua amb sal està més calenta",
      "Perquè la sal tapa els porus de la closca"
    ],
    "resposta_correcta": "Perquè l'aigua amb sal és més densa que l'aigua sola"
  },
  {
    "id": "5è_nat-5-3_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Flotabilitat i densitat",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "L'aigua fa una força cap amunt sobre tot el que hi posem. Si l'objecte és menys dens que l'aigua, aquesta força el fa pujar.",
    "pregunta": "Fiques una pilota sota l'aigua d'una piscina i la deixes anar: puja cap amunt. Què la fa pujar?",
    "opcions": [
      "L'aigua, que fa una força cap amunt",
      "L'aire de la piscina, que l'estira",
      "El fons de la piscina, que la rebota",
      "El vent, que bufa sobre l'aigua"
    ],
    "resposta_correcta": "L'aigua, que fa una força cap amunt"
  },
  {
    "id": "5è_nat-5-3_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Flotabilitat i densitat",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Els líquids menys densos queden a dalt. Per això veiem gotes d'oli que suren al brou.",
    "pregunta": "L'oli sura damunt de l'aigua perquè és menys dens que l'aigua.",
    "resposta_correcta": true
  },
  {
    "id": "5è_nat-5-3_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Flotabilitat i densitat",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "Els objectes més densos que l'aigua s'enfonsen i els menys densos suren.",
    "pregunta": "Completa amb un verb: «Si un objecte és més dens que l'aigua, s'___.»",
    "resposta_correcta": "enfonsa",
    "respostes_acceptades": [
      "enfonsa",
      "s'enfonsa",
      "s’enfonsa",
      "afona",
      "s'afona",
      "s’afona",
      "enfonsarà",
      "s'enfonsarà",
      "s’enfonsarà",
      "afonarà",
      "s'afonarà",
      "s’afonarà"
    ]
  },
  {
    "id": "5è_nat-5-4_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "El cos humà: funcions vitals",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "Nutrició: aconseguir energia. Relació: notar el que passa i reaccionar. Reproducció: tenir descendència.",
    "pregunta": "Relaciona cada funció vital amb la seva definició.",
    "parelles": [
      {
        "a": "Nutrició",
        "b": "Obtenir i aprofitar l'energia dels aliments"
      },
      {
        "a": "Relació",
        "b": "Percebre i respondre als estímuls de l'entorn"
      },
      {
        "a": "Reproducció",
        "b": "Generar nous éssers vius de la mateixa espècie"
      }
    ]
  },
  {
    "id": "5è_nat-5-4_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "El cos humà: funcions vitals",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "Pensa en la feina de cada sistema: el nerviós detecta i respon, el digestiu transforma el menjar, l'excretor elimina residus.",
    "pregunta": "Relaciona cada sistema del cos amb la seva funció.",
    "parelles": [
      {
        "a": "Sistema nerviós",
        "b": "Detecta i respon als estímuls de l'entorn"
      },
      {
        "a": "Aparell digestiu",
        "b": "Transforma els aliments perquè el cos els pugui aprofitar"
      },
      {
        "a": "Aparell excretor",
        "b": "Elimina les substàncies de rebuig del cos"
      },
      {
        "a": "Aparell reproductor",
        "b": "Permet tenir fills"
      }
    ]
  },
  {
    "id": "5è_nat-5-4_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "El cos humà: funcions vitals",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "L'aparell excretor s'encarrega d'eliminar les substàncies de rebuig.",
    "pregunta": "L'aparell excretor elimina les substàncies de rebuig del cos.",
    "resposta_correcta": true
  },
  {
    "id": "5è_nat-5-4_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "El cos humà: funcions vitals",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Gràcies a la reproducció neixen éssers vius nous de la mateixa espècie.",
    "pregunta": "Quina funció vital permet que neixin nous éssers vius de la mateixa espècie?",
    "opcions": [
      "La reproducció",
      "La nutrició",
      "La relació",
      "La respiració"
    ],
    "resposta_correcta": "La reproducció"
  },
  {
    "id": "5è_nat-5-4_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "El cos humà: funcions vitals",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "La nutrició és feina d'equip: el digestiu i el respiratori aconsegueixen nutrients i oxigen, el circulatori els reparteix i l'excretor elimina els residus.",
    "pregunta": "Quins aparells intervenen en la funció de nutrició?",
    "opcions": [
      "Digestiu, respiratori, circulatori i excretor",
      "Només el digestiu",
      "Només el circulatori",
      "Nerviós i reproductor"
    ],
    "resposta_correcta": "Digestiu, respiratori, circulatori i excretor"
  },
  {
    "id": "5è_nat-5-4_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "El cos humà: funcions vitals",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Una alimentació saludable ha de ser variada i equilibrada, amb aliments de tots els grups.",
    "pregunta": "Una alimentació saludable ha de basar-se en un sol tipus d'aliment.",
    "resposta_correcta": false
  },
  {
    "id": "5è_nat-5-4_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "El cos humà: funcions vitals",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "L'esòfag és el tub que porta els aliments de la boca a l'estómac.",
    "pregunta": "On arriben els aliments després de passar per l'esòfag?",
    "opcions": [
      "A l'estómac",
      "Als pulmons",
      "Al cor",
      "Als ronyons"
    ],
    "resposta_correcta": "A l'estómac"
  },
  {
    "id": "5è_nat-5-4_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "El cos humà: funcions vitals",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "L'aire entra pel nas o la boca i arriba als pulmons.",
    "pregunta": "Quins òrgans s'omplen d'aire quan agafem aire?",
    "resposta_correcta": "pulmons",
    "respostes_acceptades": [
      "pulmons",
      "els pulmons",
      "pulmó"
    ]
  },
  {
    "id": "5è_nat-5-5_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Canvis reversibles i irreversibles",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Quan el gel es fon es torna aigua, i si la tornem a posar al congelador torna a ser gel: és un canvi reversible.",
    "pregunta": "Quin d'aquests canvis és reversible?",
    "opcions": [
      "Fondre un glaçó",
      "Cremar un paper",
      "Fregir un ou",
      "Rovellar-se un clau"
    ],
    "resposta_correcta": "Fondre un glaçó"
  },
  {
    "id": "5è_nat-5-5_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Canvis reversibles i irreversibles",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Quan la fusta es crema es converteix en cendra i fum, que són substàncies noves: no pot tornar a ser fusta.",
    "pregunta": "Quin d'aquests canvis és irreversible?",
    "opcions": [
      "Cremar un tros de fusta",
      "Congelar aigua",
      "Fondre mantega",
      "Evaporar aigua"
    ],
    "resposta_correcta": "Cremar un tros de fusta"
  },
  {
    "id": "5è_nat-5-5_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Canvis reversibles i irreversibles",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "En coure l'ou, la clara i el rovell es transformen: per més que el refredem, no torna a ser cru.",
    "pregunta": "Quan bullim un ou, el canvi és irreversible: encara que el refredem, no torna a ser cru.",
    "resposta_correcta": true
  },
  {
    "id": "5è_nat-5-5_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Canvis reversibles i irreversibles",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El rovell és una substància nova que es forma quan el ferro reacciona amb l'aire i l'aigua. El clau ja no torna a ser com era.",
    "pregunta": "Per què diem que rovellar-se un clau és un canvi irreversible?",
    "opcions": [
      "Perquè es forma una substància nova, el rovell",
      "Perquè el clau es fa més gros",
      "Perquè passa molt de pressa",
      "Perquè només passa a l'hivern"
    ],
    "resposta_correcta": "Perquè es forma una substància nova, el rovell"
  },
  {
    "id": "5è_nat-5-5_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Canvis reversibles i irreversibles",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "Quan es forma una substància nova i no es pot tornar a l'estat inicial, el canvi és irreversible.",
    "pregunta": "Com s'anomena un canvi en què es forma una substància nova i la matèria ja no pot tornar a ser com al principi?",
    "resposta_correcta": "Irreversible",
    "respostes_acceptades": [
      "Irreversible",
      "irreversible",
      "Canvi irreversible",
      "Un canvi irreversible",
      "Canvi químic",
      "Un canvi químic",
      "Químic"
    ]
  },
  {
    "id": "5è_nat-5-5_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Canvis reversibles i irreversibles",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Si deixem que l'aigua s'evapori, la sal torna a aparèixer al fons del got: dissoldre sal és un canvi reversible.",
    "pregunta": "Dissoldre sal en aigua és un canvi irreversible, perquè la sal ja no es veu.",
    "resposta_correcta": false
  },
  {
    "id": "5è_nat-5-5_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Canvis reversibles i irreversibles",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Si despleguem la samarreta, torna a estar com abans. Els altres canvis no es poden desfer.",
    "pregunta": "Quin d'aquests canvis es pot desfer?",
    "opcions": [
      "Plegar una samarreta",
      "Trencar un ou",
      "Cremar una espelma",
      "Coure un bistec"
    ],
    "resposta_correcta": "Plegar una samarreta"
  },
  {
    "id": "5è_nat-5-5_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Canvis reversibles i irreversibles",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "El pas de sòlid a líquid es diu fusió. Si refredem el líquid, torna a ser sòlid: és la solidificació.",
    "pregunta": "Com s'anomena el canvi d'estat de sòlid a líquid, com quan el gel es fon?",
    "resposta_correcta": "fusió",
    "respostes_acceptades": [
      "fusió",
      "la fusió"
    ]
  },
  {
    "id": "5è_nat-5-6_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Salut emocional i relacions",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Quan el cos es posa en alerta (tremolor, cor accelerat) davant d'una cosa que ens preocupa, sentim por. Aquests nervis abans d'un examen són una forma de por.",
    "pregunta": "La Júlia té un examen demà. Li tremolen les mans i el cor li va de pressa. Quina emoció sent, probablement?",
    "opcions": [
      "La por",
      "L'alegria",
      "El fàstic",
      "La sorpresa"
    ],
    "resposta_correcta": "La por"
  },
  {
    "id": "5è_nat-5-6_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Salut emocional i relacions",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Totes les emocions són normals, també la ràbia. El que importa és què en fem.",
    "pregunta": "Sentir ràbia de vegades és normal.",
    "resposta_correcta": true
  },
  {
    "id": "5è_nat-5-6_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Salut emocional i relacions",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Tenir empatia és posar-se al lloc de l'altre: entendre que està trist i fer-li costat.",
    "pregunta": "En Marc veu que un company plora perquè s'ha perdut el seu gos. Què vol dir tenir empatia en aquesta situació?",
    "opcions": [
      "Intentar entendre com se sent i fer-li costat",
      "Riure's d'ell perquè plora",
      "Fer veure que no l'ha vist",
      "Dir-li que no n'hi ha per tant"
    ],
    "resposta_correcta": "Intentar entendre com se sent i fer-li costat"
  },
  {
    "id": "5è_nat-5-6_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Salut emocional i relacions",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "Guanyar dona alegria, que un amic se'n vagi lluny fa tristesa, un soroll estrany a les fosques fa por i un cabell a la sopa fa fàstic.",
    "pregunta": "Relaciona cada emoció amb la situació que la pot provocar.",
    "parelles": [
      {
        "a": "Alegria",
        "b": "Guanyes el partit amb el teu equip"
      },
      {
        "a": "Tristesa",
        "b": "El teu millor amic se'n va a viure lluny"
      },
      {
        "a": "Por",
        "b": "Sents un soroll estrany a les fosques"
      },
      {
        "a": "Fàstic",
        "b": "Trobes un cabell a la sopa"
      }
    ]
  },
  {
    "id": "5è_nat-5-6_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Salut emocional i relacions",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Respirar a poc a poc ajuda el cos a calmar-se. Cridar, trencar coses o insultar fa més mal i no soluciona res.",
    "pregunta": "Quina és una bona manera de calmar-te quan estàs molt enfadat?",
    "opcions": [
      "Fer respiracions lentes i profundes",
      "Cridar i donar cops",
      "Trencar alguna cosa",
      "Insultar qui t'ha fet enfadar"
    ],
    "resposta_correcta": "Fer respiracions lentes i profundes"
  },
  {
    "id": "5è_nat-5-6_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Salut emocional i relacions",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "Quan alguna cosa ens fa molt contents, sentim alegria.",
    "pregunta": "Com es diu l'emoció que sentim quan una cosa ens fa molt contents?",
    "resposta_correcta": "alegria",
    "respostes_acceptades": [
      "alegria",
      "l'alegria",
      "l’alegria",
      "felicitat",
      "la felicitat",
      "joia",
      "contentesa"
    ]
  },
  {
    "id": "5è_nat-5-6_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Salut emocional i relacions",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Plorar és una manera natural d'expressar la tristesa, i no depèn de si ets nen o nena.",
    "pregunta": "Tothom pot plorar quan està trist, tant els nens com les nenes.",
    "resposta_correcta": true
  },
  {
    "id": "5è_nat-5-6_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Salut emocional i relacions",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Dir la veritat i demanar perdó ajuda a arreglar el problema i a mantenir la confiança.",
    "pregunta": "Sense voler, has trencat la regla d'una companya. Què és millor fer?",
    "opcions": [
      "Dir-li-ho i demanar-li perdó",
      "Amagar la regla a la paperera",
      "Dir que ho ha fet algú altre",
      "Esperar que no se n'adoni"
    ],
    "resposta_correcta": "Dir-li-ho i demanar-li perdó"
  },
  {
    "id": "5è_nat-5-7_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Internet segura i ús responsable",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Una contrasenya segura és llarga i barreja majúscules, minúscules, números i símbols.",
    "pregunta": "Quina d'aquestes contrasenyes és més segura?",
    "opcions": [
      "Gat$Blau27!Lluna",
      "123456",
      "maria",
      "contrasenya"
    ],
    "resposta_correcta": "Gat$Blau27!Lluna"
  },
  {
    "id": "5è_nat-5-7_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Internet segura i ús responsable",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "L'adreça és una dada personal: no l'has de donar a desconeguts, encara que semblin simpàtics.",
    "pregunta": "És segur enviar l'adreça de casa teva a una persona que has conegut en un joc en línia.",
    "resposta_correcta": false
  },
  {
    "id": "5è_nat-5-7_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Internet segura i ús responsable",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Els missatges que prometen premis i demanen dades solen ser enganys. No hi facis clic i avisa un adult.",
    "pregunta": "Et surt un missatge: «Has guanyat una tauleta! Escriu aquí les dades dels teus pares.» Què has de fer?",
    "opcions": [
      "No fer-hi clic i avisar un adult",
      "Escriure-hi les dades ràpidament",
      "Enviar-lo a tots els amics",
      "Fer-hi clic per comprovar si és veritat"
    ],
    "resposta_correcta": "No fer-hi clic i avisar un adult"
  },
  {
    "id": "5è_nat-5-7_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Internet segura i ús responsable",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "Davant d'insults, guarda-ho i explica-ho; el telèfon és una dada personal i no s'ha de donar; les notícies, comprova-les; i després de molta estona de pantalla, fes una pausa.",
    "pregunta": "Relaciona cada situació amb el que cal fer.",
    "parelles": [
      {
        "a": "Algú t'insulta en un xat",
        "b": "Guardar-ho i explicar-ho a un adult"
      },
      {
        "a": "En un joc et demanen el número de telèfon",
        "b": "No donar-lo"
      },
      {
        "a": "Llegeixes una notícia increïble",
        "b": "Comprovar-la en llocs fiables"
      },
      {
        "a": "Fa dues hores que jugues",
        "b": "Fer una pausa"
      }
    ]
  },
  {
    "id": "5è_nat-5-7_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Internet segura i ús responsable",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El teu personatge preferit no diu qui ets ni on vius. L'adreça, el telèfon i l'escola són dades personals.",
    "pregunta": "Quina d'aquestes dades no diu qui ets ni on vius?",
    "opcions": [
      "El teu personatge preferit de dibuixos animats",
      "L'adreça de casa",
      "El número de telèfon",
      "El nom de la teva escola"
    ],
    "resposta_correcta": "El teu personatge preferit de dibuixos animats"
  },
  {
    "id": "5è_nat-5-7_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Internet segura i ús responsable",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "L'assetjament que es fa per internet o pel mòbil s'anomena ciberassetjament.",
    "pregunta": "Com es diu l'assetjament que es fa a través d'internet o del mòbil?",
    "resposta_correcta": "ciberassetjament",
    "respostes_acceptades": [
      "ciberassetjament",
      "el ciberassetjament",
      "ciber-assetjament",
      "ciber assetjament",
      "ciberbullying",
      "cyberbullying",
      "assetjament digital",
      "assetjament en línia",
      "assetjament per internet",
      "assetjament virtual"
    ]
  },
  {
    "id": "5è_nat-5-7_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Internet segura i ús responsable",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Si algú la descobreix, podrà entrar a tots els teus comptes. És millor tenir-ne una de diferent per a cada lloc.",
    "pregunta": "És bona idea fer servir la mateixa contrasenya a tot arreu.",
    "resposta_correcta": false
  },
  {
    "id": "5è_nat-5-7_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Internet segura i ús responsable",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "No sabem qui hi ha darrere de la pantalla. Cal dir que no i avisar un adult de confiança.",
    "pregunta": "En un joc en línia, un desconegut et proposa trobar-vos al parc. Què has de fer?",
    "opcions": [
      "Dir que no i explicar-ho a casa",
      "Anar-hi amb un amic de la teva edat",
      "Anar-hi sense dir-ho a ningú",
      "Proposar-li un altre lloc per trobar-vos"
    ],
    "resposta_correcta": "Dir que no i explicar-ho a casa"
  },
  {
    "id": "6è_nat-6-1_q1",
    "curs": "6è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Energia elèctrica i circuits",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Què necessita un circuit elèctric senzill per funcionar?",
    "opcions": [
      "Una font d'energia, cables i un receptor connectats en un circuit tancat",
      "Només una bombeta",
      "Només cables",
      "Aigua"
    ],
    "resposta_correcta": "Una font d'energia, cables i un receptor connectats en un circuit tancat"
  },
  {
    "id": "6è_nat-6-1_q2",
    "curs": "6è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Energia elèctrica i circuits",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Relaciona cada component d'un circuit amb la seva funció.",
    "parelles": [
      {
        "a": "La bombeta",
        "b": "Produeix llum quan hi passa corrent"
      },
      {
        "a": "La pila",
        "b": "Proporciona l'energia elèctrica al circuit"
      },
      {
        "a": "El cable",
        "b": "Permet que el corrent elèctric hi circuli"
      },
      {
        "a": "L'interruptor",
        "b": "Serveix per obrir o tancar el circuit"
      }
    ]
  },
  {
    "id": "6è_nat-6-1_q3",
    "curs": "6è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Energia elèctrica i circuits",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Un interruptor serveix per obrir o tancar el pas del corrent elèctric en un circuit.",
    "pregunta": "Un interruptor permet obrir o tancar un circuit elèctric.",
    "resposta_correcta": true
  },
  {
    "id": "6è_nat-6-1_q4",
    "curs": "6è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Energia elèctrica i circuits",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Què passa si el circuit elèctric està obert (trencat)?",
    "opcions": [
      "El corrent no hi pot circular i la bombeta no s'encén",
      "La bombeta lluu més fort",
      "Res canvia",
      "El corrent circula igual"
    ],
    "resposta_correcta": "El corrent no hi pot circular i la bombeta no s'encén"
  },
  {
    "id": "6è_nat-6-1_q5",
    "curs": "6è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Energia elèctrica i circuits",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quina font proporciona l'energia elèctrica en un circuit senzill de laboratori?",
    "opcions": [
      "La pila",
      "El sol directament",
      "L'aigua",
      "El vent"
    ],
    "resposta_correcta": "La pila"
  },
  {
    "id": "6è_nat-6-1_q6",
    "curs": "6è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Energia elèctrica i circuits",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "L'electricitat també es pot transformar en calor, a més de llum i moviment.",
    "pregunta": "L'electricitat es pot transformar en llum i moviment, però no en calor.",
    "resposta_correcta": false
  },
  {
    "id": "6è_nat-6-2_q1",
    "curs": "6è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Forces, màquines simples i aerodinàmica",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Què és una força?",
    "opcions": [
      "Una acció que pot moure, aturar o deformar un objecte",
      "Un tipus d'animal",
      "Un color",
      "Un aparell elèctric"
    ],
    "resposta_correcta": "Una acció que pot moure, aturar o deformar un objecte"
  },
  {
    "id": "6è_nat-6-2_q2",
    "curs": "6è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Forces, màquines simples i aerodinàmica",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quina d'aquestes és una màquina simple?",
    "opcions": [
      "La politja",
      "El telèfon mòbil",
      "L'ordinador",
      "La bombeta"
    ],
    "resposta_correcta": "La politja"
  },
  {
    "id": "6è_nat-6-2_q3",
    "curs": "6è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Forces, màquines simples i aerodinàmica",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Una força de contacte, com una empenta, necessita que els objectes es toquin; la força magnètica actua a distància.",
    "pregunta": "Una força de contacte és el mateix que la força magnètica.",
    "resposta_correcta": false
  },
  {
    "id": "6è_nat-6-2_q4",
    "curs": "6è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Forces, màquines simples i aerodinàmica",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Relaciona cada tipus de força amb la seva definició.",
    "parelles": [
      {
        "a": "La gravetat",
        "b": "Força que fa caure els objectes sense necessitat de contacte"
      },
      {
        "a": "L'empenta",
        "b": "Força de contacte que mou un objecte"
      },
      {
        "a": "El fregament",
        "b": "Força que frena el moviment entre dues superfícies"
      },
      {
        "a": "La palanca",
        "b": "Màquina simple que facilita aixecar pesos"
      }
    ]
  },
  {
    "id": "6è_nat-6-2_q5",
    "curs": "6è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Forces, màquines simples i aerodinàmica",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Relaciona cada màquina simple amb la seva funció.",
    "parelles": [
      {
        "a": "La politja",
        "b": "Facilita aixecar o moure objectes pesants"
      },
      {
        "a": "La palanca",
        "b": "Facilita moure o aixecar pesos amb un punt de suport"
      },
      {
        "a": "El pla inclinat",
        "b": "Facilita pujar objectes pesants amb menys força"
      }
    ]
  },
  {
    "id": "6è_nat-6-2_q6",
    "curs": "6è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Forces, màquines simples i aerodinàmica",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Per què els cotxes i avions solen tenir formes arrodonides?",
    "opcions": [
      "Per reduir la resistència de l'aire (aerodinàmica)",
      "Per ser més bonics només",
      "Per pesar més",
      "Per fer més soroll"
    ],
    "resposta_correcta": "Per reduir la resistència de l'aire (aerodinàmica)"
  },
  {
    "id": "6è_nat-6-3_q1",
    "curs": "6è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Alimentació saludable i benestar",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quin tipus d'aliments hauríem de menjar amb més freqüència, segons una dieta equilibrada?",
    "opcions": [
      "Fruites i verdures",
      "Llaminadures",
      "Begudes ensucrades",
      "Menjar molt processat"
    ],
    "resposta_correcta": "Fruites i verdures"
  },
  {
    "id": "6è_nat-6-3_q2",
    "curs": "6è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Alimentació saludable i benestar",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Per què és important beure aigua cada dia?",
    "opcions": [
      "Per mantenir el cos hidratat",
      "Per tenir més gana",
      "Per engreixar",
      "Només cal beure aigua quan fa molta calor"
    ],
    "resposta_correcta": "Per mantenir el cos hidratat"
  },
  {
    "id": "6è_nat-6-3_q3",
    "curs": "6è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Alimentació saludable i benestar",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "L'exercici físic regular contribueix a una vida saludable.",
    "pregunta": "Fer exercici físic regularment és un hàbit saludable.",
    "resposta_correcta": true
  },
  {
    "id": "6è_nat-6-3_q4",
    "curs": "6è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Alimentació saludable i benestar",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quin d'aquests hàbits ajuda al benestar emocional?",
    "opcions": [
      "Parlar dels sentiments amb algú de confiança",
      "Amagar sempre com et sents",
      "No dormir mai prou",
      "Estar sempre sol"
    ],
    "resposta_correcta": "Parlar dels sentiments amb algú de confiança"
  },
  {
    "id": "6è_nat-6-3_q5",
    "curs": "6è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Alimentació saludable i benestar",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quantes hores de son es recomanen aproximadament a un infant d'aquesta edat?",
    "opcions": [
      "Entre 9 i 11 hores",
      "Entre 2 i 3 hores",
      "Entre 15 i 18 hores",
      "Entre 5 i 6 hores"
    ],
    "resposta_correcta": "Entre 9 i 11 hores"
  },
  {
    "id": "6è_nat-6-3_q6",
    "curs": "6è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Alimentació saludable i benestar",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Una dieta saludable combina aliments variats de tots els grups alimentaris.",
    "pregunta": "Una alimentació saludable inclou aliments variats de tots els grups.",
    "resposta_correcta": true
  },
  {
    "id": "6è_nat-6-4_q1",
    "curs": "6è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Tecnologia i pensament computacional",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Què és un algorisme?",
    "opcions": [
      "Una sèrie de passos ordenats per resoldre un problema",
      "Un tipus de virus informàtic",
      "Un aparell electrònic",
      "Un llenguatge de programació"
    ],
    "resposta_correcta": "Una sèrie de passos ordenats per resoldre un problema"
  },
  {
    "id": "6è_nat-6-4_q2",
    "curs": "6è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Tecnologia i pensament computacional",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quina és una bona norma de seguretat digital?",
    "opcions": [
      "No compartir dades personals amb desconeguts",
      "Compartir sempre la contrasenya",
      "Acceptar totes les peticions d'amistat",
      "Donar la teva adreça a qualsevol web"
    ],
    "resposta_correcta": "No compartir dades personals amb desconeguts"
  },
  {
    "id": "6è_nat-6-4_q3",
    "curs": "6è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Tecnologia i pensament computacional",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "L'etiqueta digital inclou tractar les altres persones amb respecte a internet, no l'ús tècnic del teclat.",
    "pregunta": "L'etiqueta digital es refereix a saber utilitzar correctament el teclat de l'ordinador.",
    "resposta_correcta": false
  },
  {
    "id": "6è_nat-6-4_q4",
    "curs": "6è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Tecnologia i pensament computacional",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Ordena les fases del procés de disseny.",
    "elements_ordre_correcte": [
      "Empatitza",
      "Defineix",
      "Idea",
      "Prototipa",
      "Avalua"
    ]
  },
  {
    "id": "6è_nat-6-4_q5",
    "curs": "6è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Tecnologia i pensament computacional",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Per a què serveix un sensor en un projecte de robòtica?",
    "opcions": [
      "Per detectar informació de l'entorn (llum, moviment...)",
      "Per generar electricitat sol",
      "Per pintar",
      "Per parlar"
    ],
    "resposta_correcta": "Per detectar informació de l'entorn (llum, moviment...)"
  },
  {
    "id": "6è_nat-6-4_q6",
    "curs": "6è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Tecnologia i pensament computacional",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "El procés de disseny inclou provar i millorar el prototip tantes vegades com calgui.",
    "pregunta": "Provar i millorar un prototip diverses vegades forma part del procés de disseny.",
    "resposta_correcta": true
  },
  {
    "id": "6è_nat-6-5_q1",
    "curs": "6è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Fonts d'energia i sostenibilitat",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quina d'aquestes fonts d'energia és renovable?",
    "opcions": [
      "L'energia solar",
      "El petroli",
      "El carbó",
      "El gas natural"
    ],
    "resposta_correcta": "L'energia solar"
  },
  {
    "id": "6è_nat-6-5_q2",
    "curs": "6è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Fonts d'energia i sostenibilitat",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Relaciona cada font d'energia amb el que l'origina.",
    "parelles": [
      {
        "a": "L'energia eòlica",
        "b": "S'obté de la força del vent"
      },
      {
        "a": "L'energia solar",
        "b": "S'obté de la llum i la calor del Sol"
      },
      {
        "a": "L'energia hidràulica",
        "b": "S'obté de la força de l'aigua"
      },
      {
        "a": "L'energia nuclear",
        "b": "S'obté de reaccions nuclears controlades"
      }
    ]
  },
  {
    "id": "6è_nat-6-5_q3",
    "curs": "6è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Fonts d'energia i sostenibilitat",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Les energies no renovables, com el petroli o el carbó, triguen milions d'anys a formar-se.",
    "pregunta": "Les energies no renovables es poden esgotar perquè triguen milions d'anys a formar-se.",
    "resposta_correcta": true
  },
  {
    "id": "6è_nat-6-5_q4",
    "curs": "6è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Fonts d'energia i sostenibilitat",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Per què és important utilitzar fonts d'energia renovables?",
    "opcions": [
      "Perquè contaminen menys i no s'esgoten",
      "Perquè es poden fer servir només de dia",
      "Perquè generen més electricitat que qualsevol altra font",
      "Perquè no necessiten manteniment"
    ],
    "resposta_correcta": "Perquè contaminen menys i no s'esgoten"
  },
  {
    "id": "6è_nat-6-5_q5",
    "curs": "6è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Fonts d'energia i sostenibilitat",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quina font d'energia s'obté de la força de l'aigua (com als embassaments)?",
    "opcions": [
      "L'energia hidràulica",
      "L'energia eòlica",
      "L'energia solar",
      "L'energia geotèrmica"
    ],
    "resposta_correcta": "L'energia hidràulica"
  },
  {
    "id": "6è_nat-6-5_q6",
    "curs": "6è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Fonts d'energia i sostenibilitat",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Estalviar energia a casa redueix la factura elèctrica i ajuda a un desenvolupament més sostenible.",
    "pregunta": "Estalviar energia a casa augmenta la factura elèctrica.",
    "resposta_correcta": false
  },
  {
    "id": "5è_soc-5-1_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "La Terra com a sistema",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "Atmo- fa pensar en l'aire, hidro- en l'aigua, geo- en la terra i bio- en la vida.",
    "pregunta": "Relaciona cada part de la Terra amb el que la forma.",
    "parelles": [
      {
        "a": "Atmosfera",
        "b": "La capa d'aire que envolta la Terra"
      },
      {
        "a": "Hidrosfera",
        "b": "L'aigua dels mars, els rius, els llacs i les glaceres"
      },
      {
        "a": "Geosfera",
        "b": "Les roques i el sòl"
      },
      {
        "a": "Biosfera",
        "b": "La part de la Terra on hi ha vida"
      }
    ]
  },
  {
    "id": "5è_soc-5-1_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "La Terra com a sistema",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Els arbres són éssers vius, i el conjunt dels éssers vius forma la biosfera.",
    "pregunta": "Els arbres d'un bosc prenen aigua del sòl i alliberen oxigen a l'aire. De quina part de la Terra formen part els arbres?",
    "opcions": [
      "La biosfera",
      "L'atmosfera",
      "La hidrosfera",
      "La geosfera"
    ],
    "resposta_correcta": "La biosfera"
  },
  {
    "id": "5è_soc-5-1_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "La Terra com a sistema",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Les parts de la Terra es relacionen: sense arbres, la pluja s'emporta més terra (geosfera), el sòl guarda menys aigua (hidrosfera) i molts animals perden casa seva (biosfera).",
    "pregunta": "Tallar un bosc pot afectar també el sòl i l'aire, a més dels éssers vius.",
    "resposta_correcta": true
  },
  {
    "id": "5è_soc-5-1_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "La Terra com a sistema",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El fum dels cotxes és una acció de les persones que canvia l'aire. La pluja, el volcà i el vent són fenòmens naturals.",
    "pregunta": "Quin d'aquests fets és un exemple de com les persones canviem l'atmosfera?",
    "opcions": [
      "La contaminació de l'aire pel fum dels cotxes",
      "La pluja que cau a la tardor",
      "Un volcà que entra en erupció",
      "El vent que mou els núvols"
    ],
    "resposta_correcta": "La contaminació de l'aire pel fum dels cotxes"
  },
  {
    "id": "5è_soc-5-1_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "La Terra com a sistema",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Un canvi a l'atmosfera (més calor, menys pluja) afecta la hidrosfera (rius amb menys aigua) i la biosfera (plantes i animals).",
    "pregunta": "En una zona, durant molts anys, fa més calor i plou menys. Què és més probable que passi?",
    "opcions": [
      "Els rius portaran menys aigua i les plantes en patiran",
      "Els rius portaran més aigua i hi haurà més peixos",
      "Els boscos creixeran més de pressa que abans",
      "No canviarà res, perquè l'aire no afecta l'aigua"
    ],
    "resposta_correcta": "Els rius portaran menys aigua i les plantes en patiran"
  },
  {
    "id": "5è_soc-5-1_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "La Terra com a sistema",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Les persones som éssers vius i, per tant, formem part de la biosfera, encara que visquem en ciutats.",
    "pregunta": "Les persones no formem part de la biosfera, perquè vivim en ciutats.",
    "resposta_correcta": false
  },
  {
    "id": "5è_soc-5-1_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "La Terra com a sistema",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Més de dues terceres parts de la superfície de la Terra són aigua, sobretot dels oceans.",
    "pregunta": "Què cobreix la major part de la superfície de la Terra?",
    "opcions": [
      "L'aigua",
      "Els boscos",
      "Els deserts",
      "Les ciutats"
    ],
    "resposta_correcta": "L'aigua"
  },
  {
    "id": "5è_soc-5-1_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "La Terra com a sistema",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "L'oli embruta molta aigua i és difícil de treure. S'ha de portar al punt de recollida.",
    "pregunta": "Quina d'aquestes accions ajuda a cuidar la hidrosfera?",
    "opcions": [
      "No llençar oli a l'aigüera",
      "Deixar l'aixeta oberta mentre ens ensabonem",
      "Llençar tovalloletes al vàter",
      "Omplir la banyera cada dia"
    ],
    "resposta_correcta": "No llençar oli a l'aigüera"
  },
  {
    "id": "5è_soc-5-2_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "El clima i les dades meteorològiques",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El temps és el d'avui (plou, fa sol); el clima és com sol ser el temps d'un lloc durant molts anys.",
    "pregunta": "Quina diferència hi ha entre temps atmosfèric i clima?",
    "opcions": [
      "El temps és el que fa un dia concret i el clima és la mitjana de molts anys",
      "Són exactament el mateix",
      "El clima canvia cada hora",
      "El temps només existeix a l'estiu"
    ],
    "resposta_correcta": "El temps és el que fa un dia concret i el clima és la mitjana de molts anys"
  },
  {
    "id": "5è_soc-5-2_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "El clima i les dades meteorològiques",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Un gràfic de línies mostra bé com puja i baixa la temperatura mes a mes.",
    "pregunta": "Quin gràfic es fa servir sovint per representar la temperatura al llarg de l'any?",
    "opcions": [
      "Un gràfic de línies",
      "Un mapa polític",
      "Una fotografia",
      "Un mapa de carreteres"
    ],
    "resposta_correcta": "Un gràfic de línies"
  },
  {
    "id": "5è_soc-5-2_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "El clima i les dades meteorològiques",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Avui dia es fan servir eines digitals per representar gràficament dades meteorològiques.",
    "pregunta": "Les eines digitals també permeten representar dades meteorològiques.",
    "resposta_correcta": true
  },
  {
    "id": "5è_soc-5-2_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "El clima i les dades meteorològiques",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Els Pirineus són muntanyes altes i, com més amunt, més fred fa.",
    "pregunta": "Quina zona de Catalunya sol tenir temperatures més baixes a l'hivern?",
    "opcions": [
      "Els Pirineus",
      "La costa mediterrània",
      "El delta de l'Ebre",
      "El Baix Llobregat"
    ],
    "resposta_correcta": "Els Pirineus"
  },
  {
    "id": "5è_soc-5-2_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "El clima i les dades meteorològiques",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Si anotem les dades durant molts anys, podem veure què es repeteix i què està canviant en el clima.",
    "pregunta": "Per què és útil registrar dades meteorològiques al llarg del temps?",
    "opcions": [
      "Per identificar patrons i canvis del clima",
      "Per saber en quin any va ploure més a Europa",
      "Per decidir la roba que cal portar aquell dia",
      "Per comparar quin país té el clima més bonic"
    ],
    "resposta_correcta": "Per identificar patrons i canvis del clima"
  },
  {
    "id": "5è_soc-5-2_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "El clima i les dades meteorològiques",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Analitzar dades meteorològiques al llarg del temps també ajuda a detectar canvis en el clima, no només a predir el temps a curt termini.",
    "pregunta": "Analitzar dades meteorològiques serveix per predir el temps de demà, però no per estudiar el clima a llarg termini.",
    "resposta_correcta": false
  },
  {
    "id": "5è_soc-5-2_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "El clima i les dades meteorològiques",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "Restem: 18 − 12 = 6 graus.",
    "pregunta": "Dilluns la temperatura màxima va ser de 12 °C i dimarts, de 18 °C. Quants graus va pujar?",
    "resposta_correcta": "6",
    "respostes_acceptades": [
      "6",
      "sis",
      "6 graus",
      "sis graus",
      "6 °C",
      "6°C",
      "6 ºC"
    ]
  },
  {
    "id": "5è_soc-5-2_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "El clima i les dades meteorològiques",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El núvol amb gotes és el símbol de la pluja.",
    "pregunta": "En un mapa del temps hi ha un núvol amb gotes damunt de Girona. Què vol dir?",
    "opcions": [
      "Que s'hi espera pluja",
      "Que s'hi espera sol",
      "Que s'hi espera vent",
      "Que s'hi espera neu"
    ],
    "resposta_correcta": "Que s'hi espera pluja"
  },
  {
    "id": "5è_soc-5-3_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "L'organització política de l'Estat espanyol",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "La Constitució és el text legal fonamental que organitza l'Estat espanyol.",
    "pregunta": "Com s'anomena el text legal fonamental que organitza l'Estat espanyol?",
    "resposta_correcta": "La Constitució",
    "respostes_acceptades": [
      "La Constitució",
      "la Constitució",
      "Constitució",
      "constitucio",
      "La Constitucio",
      "La Constitució espanyola",
      "Constitució espanyola",
      "La Constitució de 1978",
      "Constitució de 1978"
    ]
  },
  {
    "id": "5è_soc-5-3_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "L'organització política de l'Estat espanyol",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "L'Estat espanyol es divideix en 17 comunitats autònomes; Ceuta i Melilla són ciutats autònomes i no es compten entre les 17.",
    "pregunta": "Quantes comunitats autònomes té Espanya, sense comptar les ciutats autònomes de Ceuta i Melilla?",
    "resposta_correcta": "17",
    "respostes_acceptades": [
      "17",
      "disset"
    ]
  },
  {
    "id": "5è_soc-5-3_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "L'organització política de l'Estat espanyol",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Catalunya és una comunitat autònoma de l'Estat espanyol, no de França.",
    "pregunta": "Catalunya és una comunitat autònoma de França.",
    "resposta_correcta": false
  },
  {
    "id": "5è_soc-5-3_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "L'organització política de l'Estat espanyol",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "A les eleccions, la ciutadania major d'edat amb dret de vot tria els diputats que la representaran al Parlament.",
    "pregunta": "Qui elegeix els diputats del Parlament de Catalunya?",
    "opcions": [
      "La ciutadania, mitjançant el vot",
      "El rei",
      "Els mestres",
      "Els alcaldes únicament"
    ],
    "resposta_correcta": "La ciutadania, mitjançant el vot"
  },
  {
    "id": "5è_soc-5-3_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "L'organització política de l'Estat espanyol",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Les lleis són les normes que tothom ha de complir en un territori.",
    "pregunta": "Com s'anomena el conjunt de lleis que regeix un territori?",
    "opcions": [
      "L'ordenament legal o les lleis",
      "Un mapa",
      "Un idioma",
      "Una bandera"
    ],
    "resposta_correcta": "L'ordenament legal o les lleis"
  },
  {
    "id": "5è_soc-5-3_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "L'organització política de l'Estat espanyol",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "L'organització política estableix qui i com es prenen les decisions que afecten tothom.",
    "pregunta": "L'organització política d'un territori determina com es prenen les decisions col·lectives.",
    "resposta_correcta": true
  },
  {
    "id": "5è_soc-5-3_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "L'organització política de l'Estat espanyol",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Espanya és una monarquia parlamentària: el cap de l'Estat és el rei. El Govern el dirigeix el president o la presidenta.",
    "pregunta": "Qui és el cap de l'Estat a Espanya?",
    "opcions": [
      "El rei",
      "El president del Govern",
      "La presidenta del Congrés",
      "L'alcalde de Madrid"
    ],
    "resposta_correcta": "El rei"
  },
  {
    "id": "5è_soc-5-3_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "L'organització política de l'Estat espanyol",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "El Parlament de Catalunya és a Barcelona, al parc de la Ciutadella.",
    "pregunta": "En quina ciutat hi ha la seu del Parlament de Catalunya?",
    "resposta_correcta": "Barcelona",
    "respostes_acceptades": [
      "Barcelona",
      "a Barcelona"
    ]
  },
  {
    "id": "5è_soc-5-4_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "Grans etapes de la Història",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "La història comença amb la Prehistòria i després venen l'edat antiga, la mitjana, la moderna i la contemporània, que és la nostra.",
    "pregunta": "Ordena cronològicament aquestes etapes històriques.",
    "elements_ordre_correcte": [
      "Prehistòria",
      "Edat antiga",
      "Edat mitjana",
      "Edat moderna",
      "Edat contemporània"
    ]
  },
  {
    "id": "5è_soc-5-4_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "Grans etapes de la Història",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "L'edat mitjana és l'època dels castells, els cavallers i els senyors feudals.",
    "pregunta": "En quina etapa se situen els castells i els cavallers a Europa?",
    "opcions": [
      "L'edat mitjana",
      "L'edat contemporània",
      "La prehistòria",
      "L'edat antiga"
    ],
    "resposta_correcta": "L'edat mitjana"
  },
  {
    "id": "5è_soc-5-4_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "Grans etapes de la Història",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Un eix cronològic representa gràficament l'ordre temporal dels fets històrics.",
    "pregunta": "Un eix cronològic serveix per ordenar fets històrics en el temps.",
    "resposta_correcta": true
  },
  {
    "id": "5è_soc-5-4_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "Grans etapes de la Història",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "Les fonts escrites són textos, les orals són records explicats de paraula i les patrimonials són objectes o llocs que es conserven.",
    "pregunta": "Relaciona cada tipus de font històrica amb un exemple.",
    "parelles": [
      {
        "a": "Font escrita",
        "b": "Un document escrit, com una carta o un llibre antic"
      },
      {
        "a": "Font oral",
        "b": "El relat o testimoni d'una persona, com una entrevista"
      },
      {
        "a": "Font patrimonial",
        "b": "Un objecte, monument o lloc del passat"
      }
    ]
  },
  {
    "id": "5è_soc-5-4_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "Grans etapes de la Història",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Una entrevista recull el que una persona explica de paraula, per això és una font oral.",
    "pregunta": "Quin tipus de font històrica és una entrevista a una persona gran que explica records?",
    "opcions": [
      "Una font oral",
      "Una font escrita",
      "Un monument",
      "Un mapa"
    ],
    "resposta_correcta": "Una font oral"
  },
  {
    "id": "5è_soc-5-4_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "Grans etapes de la Història",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "El patrimoni natural i cultural inclou tant paisatges i espècies com monuments i tradicions, i mereix ser conservat.",
    "pregunta": "El patrimoni natural i cultural inclou monuments històrics, però no paisatges naturals.",
    "resposta_correcta": false
  },
  {
    "id": "5è_soc-5-4_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "Grans etapes de la Història",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "L'edat contemporània va començar a finals del segle XVIII i arriba fins avui.",
    "pregunta": "En quina etapa de la història vivim ara?",
    "opcions": [
      "L'edat contemporània",
      "L'edat moderna",
      "L'edat mitjana",
      "L'edat antiga"
    ],
    "resposta_correcta": "L'edat contemporània"
  },
  {
    "id": "5è_soc-5-4_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "Grans etapes de la Història",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "Un segle són 100 anys. Una dècada en són 10.",
    "pregunta": "Quants anys té un segle?",
    "resposta_correcta": "100",
    "respostes_acceptades": [
      "100",
      "cent",
      "100 anys",
      "cent anys"
    ]
  },
  {
    "id": "5è_soc-5-5_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "Institucions i alfabetització cívica",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "L'ajuntament el governen l'alcalde o l'alcaldessa i els regidors. Els veïns voten i trien els regidors, i després els regidors trien l'alcalde o l'alcaldessa.",
    "pregunta": "Qui governa un ajuntament?",
    "opcions": [
      "L'alcalde o alcaldessa i els regidors",
      "El rei",
      "Un mestre",
      "Un metge"
    ],
    "resposta_correcta": "L'alcalde o alcaldessa i els regidors"
  },
  {
    "id": "5è_soc-5-5_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "Institucions i alfabetització cívica",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "La policia vigila que es respectin les normes de trànsit. A Catalunya ho fan els Mossos d'Esquadra i la policia local.",
    "pregunta": "Quina institució s'encarrega de fer complir les lleis de trànsit?",
    "opcions": [
      "La policia",
      "L'escola",
      "La biblioteca",
      "El mercat"
    ],
    "resposta_correcta": "La policia"
  },
  {
    "id": "5è_soc-5-5_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "Institucions i alfabetització cívica",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Respectar les normes de circulació és responsabilitat tant dels conductors com dels vianants, per a la seguretat de tots.",
    "pregunta": "Respectar els senyals i les normes de circulació és responsabilitat dels conductors, no dels vianants.",
    "resposta_correcta": false
  },
  {
    "id": "5è_soc-5-5_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "Institucions i alfabetització cívica",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Conèixer altres cultures ens ajuda a entendre i respectar les persones que tenim al voltant.",
    "pregunta": "Per què és important conèixer la diversitat cultural del nostre entorn?",
    "opcions": [
      "Per respectar i valorar les diferents identitats i cultures",
      "Per ignorar-la",
      "Per criticar-la sempre",
      "No té cap importància"
    ],
    "resposta_correcta": "Per respectar i valorar les diferents identitats i cultures"
  },
  {
    "id": "5è_soc-5-5_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "Institucions i alfabetització cívica",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "La Unió Europea és un grup de països d'Europa que prenen decisions junts; les Nacions Unides reuneixen països de tot el món.",
    "pregunta": "Quina institució reuneix representants de diferents països europeus per prendre decisions comunes?",
    "opcions": [
      "La Unió Europea",
      "Les Nacions Unides",
      "Un club esportiu",
      "Cap institució"
    ],
    "resposta_correcta": "La Unió Europea"
  },
  {
    "id": "5è_soc-5-5_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "Institucions i alfabetització cívica",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "A Catalunya i a l'Estat espanyol hi conviuen diverses llengües i cultures.",
    "pregunta": "A Catalunya i a l'Estat espanyol conviuen diverses llengües i cultures.",
    "resposta_correcta": true
  },
  {
    "id": "5è_soc-5-5_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "Institucions i alfabetització cívica",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "El 112 és el telèfon d'emergències a tota la Unió Europea. És gratuït.",
    "pregunta": "A quin número de telèfon hem de trucar si hi ha una emergència?",
    "resposta_correcta": "112",
    "respostes_acceptades": [
      "112",
      "el 112",
      "al 112",
      "1-1-2"
    ]
  },
  {
    "id": "5è_soc-5-5_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "Institucions i alfabetització cívica",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Un deure és una cosa que hem de fer. L'educació, el joc i ser escoltat són drets dels infants.",
    "pregunta": "Quin d'aquests és un deure dels alumnes, i no un dret?",
    "opcions": [
      "Respectar les normes de l'escola",
      "Rebre una educació",
      "Tenir temps per jugar",
      "Que els altres els escoltin"
    ],
    "resposta_correcta": "Respectar les normes de l'escola"
  },
  {
    "id": "5è_soc-5-6_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "La Terra i l'univers",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "La rotació és la volta que fa la Terra sobre ella mateixa, i dura unes 24 hores: un dia.",
    "pregunta": "Quant tarda la Terra a fer una volta sencera sobre ella mateixa?",
    "opcions": [
      "Unes 24 hores",
      "365 dies",
      "Un mes",
      "Una setmana"
    ],
    "resposta_correcta": "Unes 24 hores"
  },
  {
    "id": "5è_soc-5-6_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "La Terra i l'univers",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "La Lluna no fa llum: reflecteix la llum del Sol.",
    "pregunta": "La Lluna no fa llum pròpia: la llum que en veiem és la del Sol reflectida.",
    "resposta_correcta": true
  },
  {
    "id": "5è_soc-5-6_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "La Terra i l'univers",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Amb la rotació, la part de la Terra que mira el Sol és de dia i l'altra és de nit.",
    "pregunta": "Quin moviment de la Terra provoca el dia i la nit?",
    "opcions": [
      "La rotació",
      "La translació",
      "El moviment de la Lluna",
      "El moviment del Sol al voltant de la Terra"
    ],
    "resposta_correcta": "La rotació"
  },
  {
    "id": "5è_soc-5-6_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "La Terra i l'univers",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "El Sol és una estrella, la Terra un planeta, la Lluna un satèl·lit i la Via Làctia una galàxia.",
    "pregunta": "Relaciona cada nom amb el que és.",
    "parelles": [
      {
        "a": "El Sol",
        "b": "Estrella"
      },
      {
        "a": "La Terra",
        "b": "Planeta"
      },
      {
        "a": "La Lluna",
        "b": "Satèl·lit"
      },
      {
        "a": "La Via Làctia",
        "b": "Galàxia"
      }
    ]
  },
  {
    "id": "5è_soc-5-6_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "La Terra i l'univers",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Júpiter és un planeta exterior, gegant i format sobretot per gasos. Mart, Venus i Mercuri són planetes interiors i rocosos.",
    "pregunta": "Quin d'aquests planetes és un gegant format sobretot per gasos?",
    "opcions": [
      "Júpiter",
      "Mart",
      "Venus",
      "Mercuri"
    ],
    "resposta_correcta": "Júpiter"
  },
  {
    "id": "5è_soc-5-6_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "La Terra i l'univers",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "El sistema solar és dins de la Via Làctia.",
    "pregunta": "Com es diu la galàxia on hi ha el sistema solar?",
    "resposta_correcta": "Via Làctia",
    "respostes_acceptades": [
      "Via Làctia",
      "la Via Làctia",
      "Camí de Sant Jaume",
      "el Camí de Sant Jaume"
    ]
  },
  {
    "id": "5è_soc-5-6_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "La Terra i l'univers",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Són vuit: Mercuri, Venus, la Terra, Mart, Júpiter, Saturn, Urà i Neptú. Plutó és un planeta nan.",
    "pregunta": "Quants planetes té el sistema solar?",
    "opcions": [
      "8",
      "9",
      "7",
      "10"
    ],
    "resposta_correcta": "8"
  },
  {
    "id": "5è_soc-5-6_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "La Terra i l'univers",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "El Sol és molt més gran: fa més de cent vegades el diàmetre de la Terra. El veiem petit perquè és molt lluny.",
    "pregunta": "La Terra és més gran que el Sol.",
    "resposta_correcta": false
  },
  {
    "id": "5è_soc-5-7_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "Població i migracions",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Qui arriba d'un altre país per viure aquí és un immigrant.",
    "pregunta": "La Daniela va néixer a Colòmbia i ara viu a Girona. Per a Catalunya, què és?",
    "opcions": [
      "Una immigrant",
      "Una emigrant",
      "Una turista",
      "Una visitant"
    ],
    "resposta_correcta": "Una immigrant"
  },
  {
    "id": "5è_soc-5-7_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "Població i migracions",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Les ciutats (zones urbanes) tenen més serveis que els pobles petits (zones rurals).",
    "pregunta": "A les zones rurals hi ha més serveis (hospitals, transport…) que a les ciutats.",
    "resposta_correcta": false
  },
  {
    "id": "5è_soc-5-7_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "Població i migracions",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Si neixen més persones de les que moren, la població creix: 30 − 10 = 20 persones més.",
    "pregunta": "En un poble hi ha hagut 30 naixements i 10 morts aquest any. Sense comptar les migracions, què ha passat amb la població?",
    "opcions": [
      "Ha augmentat",
      "Ha disminuït",
      "S'ha quedat igual",
      "Ha baixat a la meitat"
    ],
    "resposta_correcta": "Ha augmentat"
  },
  {
    "id": "5è_soc-5-7_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "Població i migracions",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "Les persones migren per trobar feina, per estudiar, per reunir-se amb la família o per fugir de guerres i desastres.",
    "pregunta": "Relaciona cada cas amb el motiu de la migració.",
    "parelles": [
      {
        "a": "En Joan se'n va a viure a Alemanya perquè l'han contractat en una fàbrica",
        "b": "Trobar feina"
      },
      {
        "a": "La Lúcia se'n va a viure a Barcelona per fer la carrera a la universitat",
        "b": "Estudiar"
      },
      {
        "a": "Una família surt del seu país perquè hi ha una guerra",
        "b": "Fugir d'una guerra o d'un desastre"
      },
      {
        "a": "L'Ahmed va a viure amb els seus pares, que ja viuen aquí",
        "b": "Reunir-se amb la família"
      }
    ]
  },
  {
    "id": "5è_soc-5-7_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "Població i migracions",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El padró municipal és la llista dels habitants de cada municipi.",
    "pregunta": "Quin document recull la llista d'habitants de cada municipi?",
    "opcions": [
      "El padró municipal",
      "El passaport",
      "El carnet de la biblioteca",
      "El llibre de text"
    ],
    "resposta_correcta": "El padró municipal"
  },
  {
    "id": "5è_soc-5-7_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "Població i migracions",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "Qui se'n va del seu país per viure en un altre és un emigrant per al país d'on surt.",
    "pregunta": "Per al país que deixa, com s'anomena la persona que se'n va a viure a un altre país?",
    "resposta_correcta": "emigrant",
    "respostes_acceptades": [
      "emigrant",
      "un emigrant",
      "una emigrant",
      "l'emigrant",
      "l’emigrant",
      "emigrants",
      "persona emigrant",
      "una persona emigrant"
    ]
  },
  {
    "id": "5è_soc-5-7_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "Població i migracions",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "És una turista. Una persona immigrant és la que va a viure a un altre lloc.",
    "pregunta": "Una persona que passa una setmana de vacances a Itàlia és una immigrant.",
    "resposta_correcta": false
  },
  {
    "id": "5è_soc-5-7_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "Població i migracions",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Més de la meitat dels habitants de Catalunya viuen a Barcelona i als municipis del voltant.",
    "pregunta": "En quina d'aquestes zones de Catalunya hi viu més gent?",
    "opcions": [
      "L'àrea de Barcelona",
      "L'Alt Pirineu",
      "Les Terres de l'Ebre",
      "El Priorat"
    ],
    "resposta_correcta": "L'àrea de Barcelona"
  },
  {
    "id": "6è_soc-6-1_q1",
    "curs": "6è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "Objectius de Desenvolupament Sostenible",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Què són els Objectius de Desenvolupament Sostenible (ODS)?",
    "opcions": [
      "Un conjunt de metes globals per millorar el món i el planeta",
      "Un tipus d'impost",
      "Un tractat comercial entre grans empreses",
      "Una llei que només s'aplica als països pobres"
    ],
    "resposta_correcta": "Un conjunt de metes globals per millorar el món i el planeta"
  },
  {
    "id": "6è_soc-6-1_q2",
    "curs": "6è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "Objectius de Desenvolupament Sostenible",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quin d'aquests és un exemple d'ODS?",
    "opcions": [
      "Fi de la pobresa",
      "Més cotxes al carrer",
      "Menys escoles",
      "Menys hospitals"
    ],
    "resposta_correcta": "Fi de la pobresa"
  },
  {
    "id": "6è_soc-6-1_q3",
    "curs": "6è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "Objectius de Desenvolupament Sostenible",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Els ODS busquen un equilibri entre desenvolupament econòmic, social i ambiental.",
    "pregunta": "Els ODS busquen únicament el creixement econòmic, sense tenir en compte el medi ambient.",
    "resposta_correcta": false
  },
  {
    "id": "6è_soc-6-1_q4",
    "curs": "6è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "Objectius de Desenvolupament Sostenible",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Com pot afectar l'economia global a la consecució dels ODS?",
    "opcions": [
      "Pot ajudar-hi o perjudicar-la, segons com es gestioni",
      "No té cap relació",
      "Sempre hi ajuda automàticament",
      "Sempre els perjudica"
    ],
    "resposta_correcta": "Pot ajudar-hi o perjudicar-la, segons com es gestioni"
  },
  {
    "id": "6è_soc-6-1_q5",
    "curs": "6è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "Objectius de Desenvolupament Sostenible",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quina institució internacional va proposar els ODS?",
    "resposta_correcta": "Les Nacions Unides",
    "respostes_acceptades": [
      "Les Nacions Unides",
      "les Nacions Unides",
      "Nacions Unides",
      "ONU",
      "l'ONU"
    ]
  },
  {
    "id": "6è_soc-6-1_q6",
    "curs": "6è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "Objectius de Desenvolupament Sostenible",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Cada persona, amb petites accions, pot contribuir a assolir els ODS.",
    "pregunta": "Cada persona pot contribuir, encara que sigui a petita escala, a assolir els ODS.",
    "resposta_correcta": true
  },
  {
    "id": "6è_soc-6-2_q1",
    "curs": "6è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "La democràcia a Espanya",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quin any es va aprovar la Constitució espanyola actual?",
    "resposta_correcta": "1978",
    "respostes_acceptades": [
      "1978"
    ]
  },
  {
    "id": "6è_soc-6-2_q2",
    "curs": "6è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "La democràcia a Espanya",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Relaciona cada sistema polític amb la seva definició.",
    "parelles": [
      {
        "a": "La democràcia",
        "b": "La ciutadania elegeix els seus representants"
      },
      {
        "a": "La dictadura",
        "b": "El poder el té una sola persona sense eleccions lliures"
      },
      {
        "a": "La monarquia absoluta",
        "b": "Un rei o reina té tot el poder"
      },
      {
        "a": "L'anarquia",
        "b": "No hi ha govern ni autoritat establerta"
      }
    ]
  },
  {
    "id": "6è_soc-6-2_q3",
    "curs": "6è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "La democràcia a Espanya",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "La instauració de la democràcia a Espanya el 1978 va respondre a diverses causes i factors.",
    "pregunta": "La instauració de la democràcia a Espanya va ser un procés amb diverses causes.",
    "resposta_correcta": true
  },
  {
    "id": "6è_soc-6-2_q4",
    "curs": "6è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "La democràcia a Espanya",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Per què és important estudiar el paper de persones «invisibles» (dones, infants, treballadors) en la Història?",
    "opcions": [
      "Perquè també van formar part dels canvis històrics, encara que se'ls citi menys",
      "Perquè no van fer res important",
      "Perquè només els reis importen",
      "Perquè així resulta més fàcil memoritzar dates i noms"
    ],
    "resposta_correcta": "Perquè també van formar part dels canvis històrics, encara que se'ls citi menys"
  },
  {
    "id": "6è_soc-6-2_q5",
    "curs": "6è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "La democràcia a Espanya",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quin dret bàsic garanteix la democràcia a la ciutadania?",
    "opcions": [
      "El dret al vot",
      "El dret a no pagar mai impostos",
      "El dret a ignorar les lleis",
      "Cap dret concret"
    ],
    "resposta_correcta": "El dret al vot"
  },
  {
    "id": "6è_soc-6-2_q6",
    "curs": "6è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "La democràcia a Espanya",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Analitzar un procés històric implica considerar diversos factors i causes, sense un límit fix.",
    "pregunta": "Analitzar un procés històric requereix tenir en compte dues causes, com a màxim.",
    "resposta_correcta": false
  },
  {
    "id": "6è_soc-6-3_q1",
    "curs": "6è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "El canvi climàtic",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quina és una causa principal del canvi climàtic actual?",
    "opcions": [
      "L'emissió de gasos d'efecte hivernacle per activitats humanes",
      "Els volcans extingits",
      "Les erupcions solars d'aquest segle",
      "La posició del Sol respecte la Terra"
    ],
    "resposta_correcta": "L'emissió de gasos d'efecte hivernacle per activitats humanes"
  },
  {
    "id": "6è_soc-6-3_q2",
    "curs": "6è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "El canvi climàtic",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quina és una conseqüència del canvi climàtic?",
    "opcions": [
      "L'augment de fenòmens meteorològics extrems",
      "Menys contaminació automàticament",
      "Més glaceres cada any",
      "Un clima més estable i previsible"
    ],
    "resposta_correcta": "L'augment de fenòmens meteorològics extrems"
  },
  {
    "id": "6è_soc-6-3_q3",
    "curs": "6è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "El canvi climàtic",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Reduir el consum d'energia i reciclar són mesures que ajuden a mitigar el canvi climàtic.",
    "pregunta": "Augmentar el consum d'energia i no reciclar són mesures per mitigar el canvi climàtic.",
    "resposta_correcta": false
  },
  {
    "id": "6è_soc-6-3_q4",
    "curs": "6è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "El canvi climàtic",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Relaciona cada concepte amb la seva definició.",
    "parelles": [
      {
        "a": "Efecte hivernacle",
        "b": "Els gasos atmosfèrics retenen la calor del Sol"
      },
      {
        "a": "Petjada ecològica",
        "b": "Mesura l'impacte ambiental d'una persona o activitat"
      },
      {
        "a": "Energies renovables",
        "b": "No s'esgoten i contaminen menys"
      }
    ]
  },
  {
    "id": "6è_soc-6-3_q5",
    "curs": "6è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "El canvi climàtic",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quina mesura ajuda a adaptar-nos als efectes del canvi climàtic?",
    "opcions": [
      "Planificar ciutats més resilients a onades de calor o inundacions",
      "Construir més cases a prop del mar sense cap protecció",
      "Consumir més combustibles fòssils",
      "Talar més boscos"
    ],
    "resposta_correcta": "Planificar ciutats més resilients a onades de calor o inundacions"
  },
  {
    "id": "6è_soc-6-3_q6",
    "curs": "6è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "El canvi climàtic",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "El canvi climàtic té efectes tant a escala local (sequeres, onades de calor) com global (pujada del nivell del mar).",
    "pregunta": "El canvi climàtic té efectes a escala local, però no afecta el nivell del mar a escala global.",
    "resposta_correcta": false
  },
  {
    "id": "6è_soc-6-4_q1",
    "curs": "6è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "La Unió Europea i les institucions",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Què és la Unió Europea?",
    "opcions": [
      "Una unió de països europeus que col·laboren en diversos àmbits",
      "Un únic país molt gran",
      "Una competició de futbol entre països europeus",
      "Una empresa privada"
    ],
    "resposta_correcta": "Una unió de països europeus que col·laboren en diversos àmbits"
  },
  {
    "id": "6è_soc-6-4_q2",
    "curs": "6è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "La Unió Europea i les institucions",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quina moneda fan servir molts països de la Unió Europea?",
    "resposta_correcta": "L'euro",
    "respostes_acceptades": [
      "L'euro",
      "l'euro",
      "Euro",
      "euro"
    ]
  },
  {
    "id": "6è_soc-6-4_q3",
    "curs": "6è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "La Unió Europea i les institucions",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "El Parlament Europeu té la seu a Estrasburg (amb seus també a Brussel·les i Luxemburg).",
    "pregunta": "El Parlament Europeu té la seu a Madrid.",
    "resposta_correcta": false
  },
  {
    "id": "6è_soc-6-4_q4",
    "curs": "6è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "La Unió Europea i les institucions",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Per què existeixen institucions com la Unió Europea?",
    "opcions": [
      "Per afavorir la cooperació entre països en temes comuns",
      "Per eliminar tots els països membres",
      "Per impedir el comerç",
      "Per cobrar impostos més alts a cada país"
    ],
    "resposta_correcta": "Per afavorir la cooperació entre països en temes comuns"
  },
  {
    "id": "6è_soc-6-4_q5",
    "curs": "6è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "La Unió Europea i les institucions",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quin és un valor que sol promoure la Unió Europea?",
    "opcions": [
      "La cohesió social i la col·laboració entre països",
      "La divisió entre països",
      "El conflicte permanent",
      "L'aïllament total"
    ],
    "resposta_correcta": "La cohesió social i la col·laboració entre països"
  },
  {
    "id": "6è_soc-6-4_q6",
    "curs": "6è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "La Unió Europea i les institucions",
    "dificultat": 3,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Formar part d'institucions internacionals pot afavorir la cohesió i la col·laboració entre països.",
    "pregunta": "Formar part d'institucions internacionals pot afavorir la cohesió social.",
    "resposta_correcta": true
  },
  {
    "id": "6è_soc-6-5_q1",
    "curs": "6è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "Consum responsable i impostos",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Relaciona cada concepte econòmic amb la seva definició.",
    "parelles": [
      {
        "a": "Consum responsable",
        "b": "Comprar tenint en compte l'impacte social i ambiental"
      },
      {
        "a": "Impostos",
        "b": "Financen serveis públics com escoles o hospitals"
      },
      {
        "a": "Mercat laboral",
        "b": "Com es genera i es distribueix la feina i els salaris"
      }
    ]
  },
  {
    "id": "6è_soc-6-5_q2",
    "curs": "6è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "Consum responsable i impostos",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Per a què serveixen els impostos que paga la ciutadania?",
    "opcions": [
      "Per finançar serveis públics com escoles, hospitals o carreteres",
      "Només per enriquir alguns pocs",
      "Per pagar la publicitat de les empreses privades",
      "Per pagar vacances privades"
    ],
    "resposta_correcta": "Per finançar serveis públics com escoles, hospitals o carreteres"
  },
  {
    "id": "6è_soc-6-5_q3",
    "curs": "6è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "Consum responsable i impostos",
    "dificultat": 1,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Les empreses poden ser rendibles econòmicament i, alhora, tenir responsabilitat ambiental i social.",
    "pregunta": "Les empreses han de triar entre tenir beneficis econòmics o ser responsables amb el medi ambient.",
    "resposta_correcta": false
  },
  {
    "id": "6è_soc-6-5_q4",
    "curs": "6è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "Consum responsable i impostos",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Què estudia el funcionament del mercat laboral?",
    "opcions": [
      "Com es genera i es distribueix la feina i els salaris",
      "Com es fixen els preus dels aliments al mercat",
      "Com es fabriquen els cotxes a les fàbriques",
      "Quins productes es venen als mercats municipals"
    ],
    "resposta_correcta": "Com es genera i es distribueix la feina i els salaris"
  },
  {
    "id": "6è_soc-6-5_q5",
    "curs": "6è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "Consum responsable i impostos",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "",
    "pregunta": "Quina és una conseqüència d'una distribució molt desigual de la riquesa?",
    "opcions": [
      "Més desigualtats socials",
      "Menys desigualtats amb el temps",
      "Que tothom tingui els mateixos ingressos",
      "Una disminució de la pobresa extrema"
    ],
    "resposta_correcta": "Més desigualtats socials"
  },
  {
    "id": "6è_soc-6-5_q6",
    "curs": "6è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "Consum responsable i impostos",
    "dificultat": 2,
    "nivell": "normal",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Els impostos financen serveis públics com escoles, hospitals o carreteres.",
    "pregunta": "Pagar impostos contribueix al manteniment de serveis que beneficien tota la societat.",
    "resposta_correcta": true
  },
  {
    "id": "5è_mat-5-1_d_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Nombres decimals",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "3,45 és més gran que 3,40 i més petit que 3,50.",
    "pregunta": "Quin d'aquests nombres és més gran que 3,4 i més petit que 3,5?",
    "opcions": [
      "3,45",
      "3,54",
      "3,04",
      "3,6"
    ],
    "resposta_correcta": "3,45"
  },
  {
    "id": "5è_mat-5-1_d_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Nombres decimals",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "Compara primer la part entera i després les dècimes i les centèsimes: 0,07 < 0,70 < 0,75 < 7,05.",
    "pregunta": "Ordena aquests nombres de més petit a més gran.",
    "elements_ordre_correcte": [
      "0,07",
      "0,7",
      "0,75",
      "7,05"
    ]
  },
  {
    "id": "5è_mat-5-1_d_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Nombres decimals",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "La xifra de les centèsimes és un 8 (5 o més), per tant la xifra de les dècimes augmenta en 1: 5,68 → 5,7.",
    "pregunta": "Arrodoneix 5,68 a les dècimes.",
    "resposta_correcta": "5,7",
    "respostes_acceptades": [
      "5,7",
      "5.7"
    ]
  },
  {
    "id": "5è_mat-5-1_d_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Nombres decimals",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "En 25,306 hi ha 3 dècimes, 0 centèsimes i 6 mil·lèsimes.",
    "pregunta": "En el nombre 25,306, la xifra 0 ocupa el lloc de les centèsimes.",
    "resposta_correcta": true
  },
  {
    "id": "5è_mat-5-1_d_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Nombres decimals",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "2,4 = 2,40. Cada unitat són 100 centèsimes i cada dècima, 10: 200 + 40 = 240 centèsimes.",
    "pregunta": "Quantes centèsimes hi ha en total en el nombre 2,4?",
    "resposta_correcta": "240",
    "respostes_acceptades": [
      "240",
      "240 centèsimes",
      "240 centesimes"
    ]
  },
  {
    "id": "5è_mat-5-1_d_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Nombres decimals",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "7/20 = 35/100 (multipliquem dalt i baix per 5), i 35/100 = 0,35.",
    "pregunta": "Quin nombre decimal és equivalent a la fracció 7/20?",
    "opcions": [
      "0,35",
      "0,72",
      "0,7",
      "0,20"
    ],
    "resposta_correcta": "0,35"
  },
  {
    "id": "5è_mat-5-1_d_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Nombres decimals",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "Mirem les dècimes: si són 5 o més, pugem una unitat (5,71 → 6; 6,94 → 7). Si són menys de 5, la deixem igual (5,38 → 5; 3,27 → 3).",
    "pregunta": "Arrodoneix cada nombre a les unitats i relaciona'l amb el resultat.",
    "parelles": [
      {
        "a": "5,38",
        "b": "5"
      },
      {
        "a": "5,71",
        "b": "6"
      },
      {
        "a": "6,94",
        "b": "7"
      },
      {
        "a": "3,27",
        "b": "3"
      }
    ]
  },
  {
    "id": "5è_mat-5-1_d_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Nombres decimals",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "2,3 = 2,30 i 2,4 = 2,40. Entremig hi ha 2,31, 2,32… i també 2,37.",
    "pregunta": "Entre 2,3 i 2,4 hi ha altres nombres decimals, com ara 2,37.",
    "resposta_correcta": true
  },
  {
    "id": "5è_mat-5-2_d_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Fraccions, decimals i percentatges",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "El 10 % de 45 és 4,5. El 20 % és el doble: 9.",
    "pregunta": "Quant és el 20 % de 45?",
    "resposta_correcta": "9",
    "respostes_acceptades": [
      "9"
    ]
  },
  {
    "id": "5è_mat-5-2_d_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Fraccions, decimals i percentatges",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "3/5 = 0,6; 1/2 = 0,5; 2/5 = 0,4 i 4/10 = 0,4. La més gran és 3/5.",
    "pregunta": "Quina d'aquestes fraccions és la més gran?",
    "opcions": [
      "3/5",
      "1/2",
      "2/5",
      "4/10"
    ],
    "resposta_correcta": "3/5"
  },
  {
    "id": "5è_mat-5-2_d_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Fraccions, decimals i percentatges",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "2/3 és equivalent a 4/6 o a 6/9, no a 4/9.",
    "pregunta": "Les fraccions 2/3 i 4/9 són equivalents.",
    "resposta_correcta": false
  },
  {
    "id": "5è_mat-5-2_d_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Fraccions, decimals i percentatges",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "Divideix el numerador entre el denominador: 1 ÷ 8 = 0,125; 1 ÷ 5 = 0,2.",
    "pregunta": "Relaciona cada nombre decimal amb la fracció equivalent.",
    "parelles": [
      {
        "a": "0,5",
        "b": "1/2"
      },
      {
        "a": "0,25",
        "b": "1/4"
      },
      {
        "a": "0,2",
        "b": "1/5"
      },
      {
        "a": "0,125",
        "b": "1/8"
      }
    ]
  },
  {
    "id": "5è_mat-5-2_d_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Fraccions, decimals i percentatges",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El 25 % de 40 € és 10 € (una quarta part). 40 € − 10 € = 30 €.",
    "pregunta": "Una jaqueta que costava 40 € té un descompte del 25 %. Quant costa ara?",
    "opcions": [
      "10 €",
      "30 €",
      "15 €",
      "35 €"
    ],
    "resposta_correcta": "30 €"
  },
  {
    "id": "5è_mat-5-2_d_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Fraccions, decimals i percentatges",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "3 ÷ 8 = 0,375.",
    "pregunta": "Escriu la fracció 3/8 com a nombre decimal.",
    "resposta_correcta": "0,375",
    "respostes_acceptades": [
      "0,375",
      "0.375"
    ]
  },
  {
    "id": "5è_mat-5-2_d_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Fraccions, decimals i percentatges",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Dividim el numerador i el denominador per 2: 6 ÷ 2 = 3 i 8 ÷ 2 = 4. Per tant, 6/8 = 3/4.",
    "pregunta": "Quina fracció és equivalent a 6/8?",
    "opcions": [
      "3/4",
      "2/3",
      "4/6",
      "6/4"
    ],
    "resposta_correcta": "3/4"
  },
  {
    "id": "5è_mat-5-2_d_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Fraccions, decimals i percentatges",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "El 10 % de 90 és 9 i el 50 % de 16 és 8. I 9 és més que 8.",
    "pregunta": "El 10 % de 90 és més que el 50 % de 16.",
    "resposta_correcta": true
  },
  {
    "id": "5è_mat-5-3_d_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Múltiples i divisors",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "Busquem el primer múltiple comú de 4 i 6: 4, 8, 12… i 6, 12… El primer que coincideix és el 12.",
    "pregunta": "Un llum s'encén cada 4 segons i un altre cada 6 segons. Si ara s'encenen alhora, d'aquí a quants segons tornaran a encendre's alhora per primera vegada?",
    "resposta_correcta": "12",
    "respostes_acceptades": [
      "12",
      "12 segons"
    ]
  },
  {
    "id": "5è_mat-5-3_d_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Múltiples i divisors",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Un nombre primer té exactament dos divisors (1 i ell mateix). L'1 només en té un, per això no és primer.",
    "pregunta": "L'1 és un nombre primer.",
    "resposta_correcta": false
  },
  {
    "id": "5è_mat-5-3_d_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Múltiples i divisors",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "27 = 3 × 9, 33 = 3 × 11 i 39 = 3 × 13. El 29 només es pot dividir per 1 i per 29.",
    "pregunta": "Quin d'aquests nombres és primer?",
    "opcions": [
      "29",
      "27",
      "33",
      "39"
    ],
    "resposta_correcta": "29"
  },
  {
    "id": "5è_mat-5-3_d_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Múltiples i divisors",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "18 es pot dividir exactament per 1, 2, 3, 6, 9 i 18.",
    "pregunta": "Escriu tots els divisors de 18, separats per comes.",
    "resposta_correcta": "1, 2, 3, 6, 9, 18",
    "conjunt": true,
    "respostes_acceptades": [
      "1, 2, 3, 6, 9, 18",
      "1,2,3,6,9,18",
      "1, 2, 3, 6, 9 i 18"
    ]
  },
  {
    "id": "5è_mat-5-3_d_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Múltiples i divisors",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "Són els criteris de divisibilitat: serveixen per saber si una divisió serà exacta sense fer-la.",
    "pregunta": "Relaciona cada criteri de divisibilitat amb la regla que cal comprovar.",
    "parelles": [
      {
        "a": "Divisible per 2",
        "b": "Acaba en xifra parella"
      },
      {
        "a": "Divisible per 3",
        "b": "La suma de les xifres és múltiple de 3"
      },
      {
        "a": "Divisible per 5",
        "b": "Acaba en 0 o en 5"
      },
      {
        "a": "Divisible per 10",
        "b": "Acaba en 0"
      }
    ]
  },
  {
    "id": "5è_mat-5-3_d_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Múltiples i divisors",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "6 = 2 × 3. Si un nombre es pot repartir en grups de 6, també es pot repartir en grups de 3.",
    "pregunta": "Si un nombre és divisible per 6, també és divisible per 3.",
    "resposta_correcta": true
  },
  {
    "id": "5è_mat-5-3_d_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Múltiples i divisors",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Els divisors comuns de 12 i 18 són 1, 2, 3 i 6. El més gran és el 6.",
    "pregunta": "Quin és el nombre més gran que és divisor de 12 i de 18 alhora?",
    "opcions": [
      "6",
      "3",
      "12",
      "36"
    ],
    "resposta_correcta": "6"
  },
  {
    "id": "5è_mat-5-3_d_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Múltiples i divisors",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "El 23 només es pot dividir per 1 i per ell mateix. Els parells es divideixen per 2; 21 i 27, per 3, i 25, per 5.",
    "pregunta": "Quin nombre primer hi ha entre 20 i 28?",
    "resposta_correcta": "23",
    "respostes_acceptades": [
      "23",
      "vint-i-tres"
    ]
  },
  {
    "id": "5è_mat-5-4_d_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Perímetres i àrees",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "Un quadrat té 4 costats iguals: 36 ÷ 4 = 9 cm.",
    "pregunta": "Un quadrat té un perímetre de 36 cm. Quant fa cada costat (en cm)?",
    "resposta_correcta": "9",
    "respostes_acceptades": [
      "9"
    ]
  },
  {
    "id": "5è_mat-5-4_d_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Perímetres i àrees",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Àrea = base × alçada. 24 = 6 × alçada, per tant l'alçada és 24 ÷ 6 = 4 cm.",
    "pregunta": "Un rectangle té una àrea de 24 cm² i una base de 6 cm. Quina és la seva alçada?",
    "opcions": [
      "4 cm",
      "18 cm",
      "30 cm",
      "144 cm"
    ],
    "resposta_correcta": "4 cm"
  },
  {
    "id": "5è_mat-5-4_d_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Perímetres i àrees",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Un rectangle d'1 × 5 i un de 2 × 4 tenen tots dos 12 cm de perímetre, però àrees de 5 cm² i 8 cm².",
    "pregunta": "Dos rectangles amb el mateix perímetre poden tenir àrees diferents.",
    "resposta_correcta": true
  },
  {
    "id": "5è_mat-5-4_d_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Perímetres i àrees",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "Àrea del triangle = (base × alçada) ÷ 2 = (10 × 7) ÷ 2 = 35 cm².",
    "pregunta": "Calcula l'àrea d'un triangle de 10 cm de base i 7 cm d'alçada (en cm²).",
    "resposta_correcta": "35",
    "respostes_acceptades": [
      "35"
    ]
  },
  {
    "id": "5è_mat-5-4_d_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Perímetres i àrees",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Perímetre = 5 + 4 + 5 + 4 = 18 m. Traiem 1 m de la porta: 17 m.",
    "pregunta": "Una habitació rectangular fa 5 m de llarg i 4 m d'ample. Volem posar sòcol a tota la vora, menys a la porta, que fa 1 m. Quants metres de sòcol calen?",
    "opcions": [
      "18 m",
      "20 m",
      "17 m",
      "19 m"
    ],
    "resposta_correcta": "17 m"
  },
  {
    "id": "5è_mat-5-4_d_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Perímetres i àrees",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "Quadrat: costat × costat. Rectangle: base × alçada. Triangle: (base × alçada) ÷ 2.",
    "pregunta": "Relaciona cada figura amb la seva àrea.",
    "parelles": [
      {
        "a": "Quadrat de 5 cm de costat",
        "b": "25 cm²"
      },
      {
        "a": "Rectangle de 3 cm × 7 cm",
        "b": "21 cm²"
      },
      {
        "a": "Triangle de 6 cm de base i 4 cm d'alçada",
        "b": "12 cm²"
      },
      {
        "a": "Rectangle de 2 cm × 8 cm",
        "b": "16 cm²"
      }
    ]
  },
  {
    "id": "5è_mat-5-4_d_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Perímetres i àrees",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "Jardí: 10 × 6 = 60 m². Piscina: 4 × 4 = 16 m². En queden 60 − 16 = 44 m².",
    "pregunta": "Un jardí rectangular fa 10 m de llarg i 6 m d'ample. A dins hi ha una piscina quadrada de 4 m de costat. Quina àrea del jardí no ocupa la piscina (en m²)?",
    "resposta_correcta": "44",
    "respostes_acceptades": [
      "44",
      "44 m²",
      "44 m2",
      "44 metres quadrats"
    ]
  },
  {
    "id": "5è_mat-5-4_d_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Perímetres i àrees",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "L'àrea del gran és 6 × 6 = 36 cm² i la del petit, 3 × 3 = 9 cm². 36 ÷ 9 = 4.",
    "pregunta": "Quants quadrats de 3 cm de costat calen per omplir un quadrat de 6 cm de costat?",
    "opcions": [
      "4",
      "2",
      "3",
      "6"
    ],
    "resposta_correcta": "4"
  },
  {
    "id": "5è_mat-5-5_d_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Mitjana i moda",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "7 + 9 + 10 + 6 = 32, i 32 ÷ 4 = 8.",
    "pregunta": "Calcula la mitjana de 7, 9, 10 i 6.",
    "resposta_correcta": "8",
    "respostes_acceptades": [
      "8"
    ]
  },
  {
    "id": "5è_mat-5-5_d_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Mitjana i moda",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Si la mitjana de tres notes és 7, entre les tres sumen 21. 6 + 8 = 14, i 21 − 14 = 7.",
    "pregunta": "La mitjana de tres notes és 7. Dues de les notes són un 6 i un 8. Quina és la tercera nota?",
    "opcions": [
      "6",
      "8",
      "7",
      "9"
    ],
    "resposta_correcta": "7"
  },
  {
    "id": "5è_mat-5-5_d_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Mitjana i moda",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "El 5 i el 7 es repeteixen dues vegades cadascun, més que cap altra dada: hi ha dues modes.",
    "pregunta": "En les dades 3, 5, 5, 7, 7, hi ha dues modes.",
    "resposta_correcta": true
  },
  {
    "id": "5è_mat-5-5_d_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Mitjana i moda",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "La moda és la dada que es repeteix més vegades. El 6 hi surt tres vegades, el 4 dues i la resta una.",
    "pregunta": "Quina és la moda de les dades 4, 6, 9, 6, 8, 4, 6?",
    "resposta_correcta": "6",
    "respostes_acceptades": [
      "6"
    ]
  },
  {
    "id": "5è_mat-5-5_d_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Mitjana i moda",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Mitjana = suma ÷ nombre de dades. Si 6 = suma ÷ 4, la suma és 6 × 4 = 24.",
    "pregunta": "En Pau ha fet 4 exàmens i la mitjana de les notes és 6. Quants punts ha sumat en total?",
    "opcions": [
      "10",
      "6",
      "1,5",
      "24"
    ],
    "resposta_correcta": "24"
  },
  {
    "id": "5è_mat-5-5_d_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Mitjana i moda",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "(2 + 4 + 9) ÷ 3 = 15 ÷ 3 = 5, no 6. Fixa't que la mitjana pot ser un nombre que no apareix entre les dades.",
    "pregunta": "La mitjana de 2, 4 i 9 és 6.",
    "resposta_correcta": false
  },
  {
    "id": "5è_mat-5-5_d_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Mitjana i moda",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "2 + 0 + 3 + 1 + 4 = 10 gols. 10 ÷ 5 partits = 2. El partit amb 0 gols també compta.",
    "pregunta": "En cinc partits, un equip ha marcat 2, 0, 3, 1 i 4 gols. Quants gols per partit ha marcat de mitjana?",
    "resposta_correcta": "2",
    "respostes_acceptades": [
      "2",
      "dos",
      "2 gols",
      "dos gols"
    ]
  },
  {
    "id": "5è_mat-5-5_d_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Mitjana i moda",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Primer les ordenem: 3, 5, 7, 9, 12. La que queda al mig és el 7.",
    "pregunta": "Quina és la mediana de les dades 9, 3, 5, 12 i 7?",
    "opcions": [
      "7",
      "5",
      "9",
      "12"
    ],
    "resposta_correcta": "7"
  },
  {
    "id": "5è_mat-5-6_d_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Operacions i càlcul",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "Primer el parèntesi: 3 + 4 = 7. Després la multiplicació: 2 × 7 = 14. Al final, 15 − 14 = 1.",
    "pregunta": "15 − 2 × (3 + 4) = ?",
    "resposta_correcta": "1",
    "respostes_acceptades": [
      "1"
    ]
  },
  {
    "id": "5è_mat-5-6_d_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Operacions i càlcul",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "7,2 ÷ 4 = 1,8. Comprovació: 1,8 × 4 = 7,2.",
    "pregunta": "7,2 ÷ 4 = ?",
    "resposta_correcta": "1,8",
    "respostes_acceptades": [
      "1,8",
      "1.8"
    ]
  },
  {
    "id": "5è_mat-5-6_d_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Operacions i càlcul",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Primer la potència (4² = 16), després la multiplicació (3 × 2 = 6) i al final la suma: 16 + 6 = 22.",
    "pregunta": "Quant val 4² + 3 × 2?",
    "opcions": [
      "22",
      "38",
      "14",
      "11"
    ],
    "resposta_correcta": "22"
  },
  {
    "id": "5è_mat-5-6_d_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Operacions i càlcul",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "Multiplicar per 0,5 és com fer la meitat: 0,5 × 8 = 4. Multiplicar per 10 mou la coma un lloc: 0,3 × 10 = 3.",
    "pregunta": "Relaciona cada operació amb el seu resultat.",
    "parelles": [
      {
        "a": "0,5 × 8",
        "b": "4"
      },
      {
        "a": "2,5 × 4",
        "b": "10"
      },
      {
        "a": "1,2 × 5",
        "b": "6"
      },
      {
        "a": "0,3 × 10",
        "b": "3"
      }
    ]
  },
  {
    "id": "5è_mat-5-6_d_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Operacions i càlcul",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Primer la potència: 5² = 25. Després la suma: 25 + 2 = 27. Donaria 49 si féssim (5 + 2)², però no hi ha parèntesi.",
    "pregunta": "5² + 2 és igual a 49.",
    "resposta_correcta": false
  },
  {
    "id": "5è_mat-5-6_d_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Operacions i càlcul",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Primer el parèntesi: 4 + 2 = 6. Després, d'esquerra a dreta: 48 ÷ 6 = 8 i 8 × 3 = 24.",
    "pregunta": "Quin és el resultat de 48 ÷ (4 + 2) × 3?",
    "opcions": [
      "6",
      "2",
      "24",
      "36"
    ],
    "resposta_correcta": "24"
  },
  {
    "id": "5è_mat-5-6_d_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Operacions i càlcul",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "10 és el mateix que 10,00. I 10,00 − 0,75 = 9,25.",
    "pregunta": "10 − 0,75 = ?",
    "resposta_correcta": "9,25",
    "respostes_acceptades": [
      "9,25",
      "9.25"
    ]
  },
  {
    "id": "5è_mat-5-6_d_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Operacions i càlcul",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "0,5 × 10 = 5; 3² = 9; 4 × 2,5 = 10, i 2⁴ = 2 × 2 × 2 × 2 = 16.",
    "pregunta": "Ordena aquestes operacions, de la que dona el resultat més petit a la que dona el més gran.",
    "elements_ordre_correcte": [
      "0,5 × 10",
      "3²",
      "4 × 2,5",
      "2⁴"
    ]
  },
  {
    "id": "5è_mat-5-7_d_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Resolució de problemes",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "7,50 × 4 = 30 €.",
    "pregunta": "Una entrada de cinema costa 7,50 €. Quant paguen en total 4 amics (en €)?",
    "resposta_correcta": "30",
    "respostes_acceptades": [
      "30",
      "30,00",
      "30.00",
      "30,0"
    ]
  },
  {
    "id": "5è_mat-5-7_d_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Resolució de problemes",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Per a 1 persona: 300 ÷ 4 = 75 g. Per a 6 persones: 75 × 6 = 450 g.",
    "pregunta": "Una recepta per a 4 persones porta 300 g de farina. Quanta farina cal per a 6 persones?",
    "opcions": [
      "400 g",
      "500 g",
      "450 g",
      "600 g"
    ],
    "resposta_correcta": "450 g"
  },
  {
    "id": "5è_mat-5-7_d_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Resolució de problemes",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "9:45 + 1 h = 10:45. 10:45 + 35 min = 11:20.",
    "pregunta": "Un tren surt a les 9:45 i el viatge dura 1 hora i 35 minuts. A quina hora arriba? Escriu-ho així: 00:00.",
    "resposta_correcta": "11:20",
    "respostes_acceptades": [
      "11:20",
      "11.20",
      "11h20",
      "11 h 20",
      "11:20 h",
      "11.20 h"
    ]
  },
  {
    "id": "5è_mat-5-7_d_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Resolució de problemes",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "3 × 2,35 = 7,05 €. 10 − 7,05 = 2,95 €, que és menys de 3 €.",
    "pregunta": "Compres 3 llibretes de 2,35 € cadascuna i pagues amb un bitllet de 10 €. Et tornen més de 3 €.",
    "resposta_correcta": false
  },
  {
    "id": "5è_mat-5-7_d_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Resolució de problemes",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El 40 % de 25 és 10 (25 × 40 ÷ 100). Si hi ha 10 nens, hi ha 25 − 10 = 15 nenes.",
    "pregunta": "En una classe de 25 alumnes, el 40 % són nens. Quantes nenes hi ha?",
    "opcions": [
      "10",
      "40",
      "20",
      "15"
    ],
    "resposta_correcta": "15"
  },
  {
    "id": "5è_mat-5-7_d_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Resolució de problemes",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "En 2 hores fa 36 km i en mitja hora, 9 km: 36 + 9 = 45 km.",
    "pregunta": "Un ciclista recorre 18 km cada hora. Si manté la mateixa velocitat, quants km farà en 2 hores i mitja?",
    "resposta_correcta": "45",
    "respostes_acceptades": [
      "45"
    ]
  },
  {
    "id": "5è_mat-5-7_d_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Resolució de problemes",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "2,40 ÷ 6 = 0,40 € i 1,80 ÷ 4 = 0,45 €. Cada iogurt surt més barat en el paquet de 6.",
    "pregunta": "Un paquet de 6 iogurts costa 2,40 € i un paquet de 4 iogurts costa 1,80 €. En quin paquet surt més barat cada iogurt?",
    "opcions": [
      "En el de 6 iogurts",
      "En el de 4 iogurts",
      "Surten al mateix preu",
      "No es pot saber"
    ],
    "resposta_correcta": "En el de 6 iogurts"
  },
  {
    "id": "5è_mat-5-7_d_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Resolució de problemes",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "Dividim: 28 ÷ 3,50 = 8 setmanes. Comprovació: 3,50 × 8 = 28.",
    "pregunta": "La Jana estalvia 3,50 € cada setmana. Quantes setmanes necessita per arribar a 28 €?",
    "resposta_correcta": "8",
    "respostes_acceptades": [
      "8",
      "vuit",
      "8 setmanes",
      "vuit setmanes"
    ]
  },
  {
    "id": "5è_mat-5-8_d_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Mesura: unitats i sistema mètric",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Primer ho passem tot a la mateixa unitat: 750 g = 0,75 kg. Després sumem: 2,5 + 0,75 = 3,25 kg.",
    "pregunta": "Quant pesen en total un meló de 2,5 kg i una bossa de 750 g?",
    "opcions": [
      "3,25 kg",
      "752,5 g",
      "10 kg",
      "3,25 g"
    ],
    "resposta_correcta": "3,25 kg"
  },
  {
    "id": "5è_mat-5-8_d_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Mesura: unitats i sistema mètric",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "0,45 l són 450 ml, i 450 ml és menys que 500 ml. Per tant, és fals.",
    "pregunta": "0,45 l és més que 500 ml.",
    "resposta_correcta": false
  },
  {
    "id": "5è_mat-5-8_d_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Mesura: unitats i sistema mètric",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Per passar de mil·lilitres a litres es divideix entre 1000: 3500 ÷ 1000 = 3,5 l.",
    "pregunta": "Una garrafa té 3500 ml d'aigua. Quants litres són?",
    "opcions": [
      "3,5 l",
      "35 l",
      "0,35 l",
      "350 l"
    ],
    "resposta_correcta": "3,5 l"
  },
  {
    "id": "5è_mat-5-8_d_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Mesura: unitats i sistema mètric",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "Multiplica segons les unitats que saltis: 2 m = 200 cm (×100), 3 kg = 3000 g (×1000), 5 l = 5000 ml (×1000) i 4 km = 4000 m (×1000).",
    "pregunta": "Relaciona cada unitat amb la quantitat equivalent.",
    "parelles": [
      {
        "a": "2 m",
        "b": "200 cm"
      },
      {
        "a": "3 kg",
        "b": "3000 g"
      },
      {
        "a": "5 l",
        "b": "5000 ml"
      },
      {
        "a": "4 km",
        "b": "4000 m"
      }
    ]
  },
  {
    "id": "5è_mat-5-8_d_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Mesura: unitats i sistema mètric",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "Cada dia fa 750 + 750 = 1500 m. En 5 dies: 1500 × 5 = 7500 m.",
    "pregunta": "La Marta camina 750 m per anar a l'escola i 750 m per tornar a casa. Quants metres camina en 5 dies d'escola?",
    "resposta_correcta": "7500",
    "respostes_acceptades": [
      "7500",
      "7.500",
      "7 500",
      "7500 m",
      "7.500 m",
      "7 500 m",
      "7500m",
      "7500 metres",
      "7.500 metres",
      "7 500 metres"
    ]
  },
  {
    "id": "5è_mat-5-8_d_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Mesura: unitats i sistema mètric",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Per passar de metres a centímetres es multiplica per 100: 2,3 × 100 = 230 cm.",
    "pregunta": "Quina mesura és igual que 2,3 m?",
    "opcions": [
      "230 cm",
      "23 cm",
      "2300 cm",
      "0,23 cm"
    ],
    "resposta_correcta": "230 cm"
  },
  {
    "id": "5è_mat-5-8_d_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Mesura: unitats i sistema mètric",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "5 m = 500 cm. Els tres trossos fan 3 × 60 = 180 cm. En queden 500 − 180 = 320 cm.",
    "pregunta": "D'una corda de 5 m en tallem 3 trossos de 60 cm cadascun. Quants centímetres de corda queden?",
    "resposta_correcta": "320",
    "respostes_acceptades": [
      "320",
      "320 cm",
      "320 centímetres"
    ]
  },
  {
    "id": "5è_mat-5-8_d_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "mat",
    "tema": "Mesura: unitats i sistema mètric",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Una tona són 1000 kg.",
    "pregunta": "Una tona són 100 kg.",
    "resposta_correcta": false
  },
  {
    "id": "5è_cat-5-1_d_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Tipus de textos",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Dona ordres i passos per fer una cosa, amb paraules d'ordre com «primer» i «després»: és un text instructiu.",
    "pregunta": "«Primer, talla el paper en quatre trossos iguals. Després, doblega cada tros per la meitat.» Quin tipus de text és?",
    "opcions": [
      "Narratiu",
      "Descriptiu",
      "Instructiu",
      "Poètic"
    ],
    "resposta_correcta": "Instructiu"
  },
  {
    "id": "5è_cat-5-1_d_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Tipus de textos",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Defensa una opinió («crec que…») i la justifica amb una raó («perquè…»): és un text argumentatiu.",
    "pregunta": "«Crec que hauríem de tenir més estona d'esbarjo, perquè ens ajuda a concentrar-nos millor a classe.» Quin tipus de text és?",
    "opcions": [
      "Expositiu",
      "Descriptiu",
      "Narratiu en primera persona",
      "Argumentatiu"
    ],
    "resposta_correcta": "Argumentatiu"
  },
  {
    "id": "5è_cat-5-1_d_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Tipus de textos",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "La recepta explica els passos que cal seguir per preparar un plat, igual que unes instruccions.",
    "pregunta": "Una recepta de cuina és un exemple de text instructiu.",
    "resposta_correcta": true
  },
  {
    "id": "5è_cat-5-1_d_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Tipus de textos",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "Cada text té un objectiu: informar, convèncer, explicar com es fa una cosa o explicar una història.",
    "pregunta": "Relaciona cada text amb el tipus al qual pertany.",
    "parelles": [
      {
        "a": "Una notícia del diari",
        "b": "Text informatiu"
      },
      {
        "a": "Una carta al director per queixar-se d'un problema",
        "b": "Text argumentatiu"
      },
      {
        "a": "Les normes d'un joc de taula",
        "b": "Text instructiu"
      },
      {
        "a": "Un conte de fades",
        "b": "Text narratiu"
      }
    ]
  },
  {
    "id": "5è_cat-5-1_d_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Tipus de textos",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "Els textos instructius ordenen els passos amb paraules com «primer», «després» o «finalment».",
    "pregunta": "Quina paraula falta en aquest text instructiu? «___, barreja la farina amb el sucre. Després, afegeix-hi els ous.» Escriu una paraula que indiqui el primer pas.",
    "resposta_correcta": "Primer",
    "respostes_acceptades": [
      "Primer",
      "Primerament",
      "En primer lloc",
      "Primer de tot",
      "Per començar",
      "Al principi"
    ]
  },
  {
    "id": "5è_cat-5-1_d_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Tipus de textos",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "El text expositiu informa amb dades objectives. Quan l'autor defensa la seva opinió, el text és argumentatiu.",
    "pregunta": "En un text expositiu, l'autor sobretot explica la seva opinió personal.",
    "resposta_correcta": false
  },
  {
    "id": "5è_cat-5-1_d_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Tipus de textos",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Per convèncer algú donem raons: és un text argumentatiu.",
    "pregunta": "Vols convèncer l'ajuntament perquè faci un carril bici. Quin tipus de text has d'escriure?",
    "opcions": [
      "Argumentatiu",
      "Narratiu",
      "Descriptiu",
      "Poètic"
    ],
    "resposta_correcta": "Argumentatiu"
  },
  {
    "id": "5è_cat-5-1_d_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Tipus de textos",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "Una carta formal comença amb la salutació, després ve el motiu, el comiat i, al final, la signatura.",
    "pregunta": "Ordena les parts d'aquesta carta formal.",
    "elements_ordre_correcte": [
      "Benvolguda directora,",
      "Li escrivim per demanar-li més papereres al pati.",
      "Moltes gràcies per la seva atenció.",
      "La classe de 5è"
    ]
  },
  {
    "id": "5è_cat-5-2_d_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Gèneres literaris",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Les obres de teatre s'escriuen per ser representades: els personatges parlen en diàleg i les acotacions indiquen què fan.",
    "pregunta": "Quin gènere literari és una obra escrita per ser representada, amb diàlegs i acotacions?",
    "opcions": [
      "La poesia",
      "La narrativa",
      "El teatre",
      "La notícia"
    ],
    "resposta_correcta": "El teatre"
  },
  {
    "id": "5è_cat-5-2_d_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Gèneres literaris",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Les faules, com les d'Isop, tenen animals que parlen i acaben amb una moralitat.",
    "pregunta": "Una faula és un relat breu, sovint amb animals que parlen, que acaba amb una lliçó o moralitat.",
    "resposta_correcta": true
  },
  {
    "id": "5è_cat-5-2_d_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Gèneres literaris",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Hi ha rima quan els versos acaben amb sons iguals o semblants, com «flor» i «cor» o «mar» i «cantar».",
    "pregunta": "En un poema, què és la rima?",
    "opcions": [
      "El nombre d'estrofes que té el poema",
      "La repetició de sons al final dels versos",
      "El títol que l'autor posa al poema",
      "Les paraules que diuen els personatges en veu alta"
    ],
    "resposta_correcta": "La repetició de sons al final dels versos"
  },
  {
    "id": "5è_cat-5-2_d_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Gèneres literaris",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "Primer es presenten els personatges i el lloc (plantejament), després apareix el problema (nus) i al final es resol (desenllaç).",
    "pregunta": "Ordena les parts d'una narració.",
    "elements_ordre_correcte": [
      "Plantejament",
      "Nus",
      "Desenllaç"
    ]
  },
  {
    "id": "5è_cat-5-2_d_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Gèneres literaris",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "Els versos s'agrupen en estrofes, separades per una línia en blanc.",
    "pregunta": "Com s'anomena cada grup de versos d'un poema, separat dels altres per un espai en blanc?",
    "resposta_correcta": "Estrofa",
    "respostes_acceptades": [
      "Estrofa",
      "Una estrofa",
      "L'estrofa",
      "Estrofes"
    ]
  },
  {
    "id": "5è_cat-5-2_d_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Gèneres literaris",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Si el narrador diu «jo vaig anar…» o «nosaltres vam veure…», parla en primera persona: és un personatge de la història.",
    "pregunta": "Un narrador en primera persona explica la història com si li hagués passat a ell mateix (jo, nosaltres).",
    "resposta_correcta": true
  },
  {
    "id": "5è_cat-5-2_d_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Gèneres literaris",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Diem que una cosa (la nit) és una altra (un llençol) perquè s'hi assembla: és una metàfora.",
    "pregunta": "Quin recurs literari hi ha a «La nit és un llençol ple d'estrelles»?",
    "opcions": [
      "Una metàfora",
      "Una rima",
      "Una onomatopeia",
      "Un diàleg"
    ],
    "resposta_correcta": "Una metàfora"
  },
  {
    "id": "5è_cat-5-2_d_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Gèneres literaris",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "El mite parla de déus i orígens; la faula té moralitat; la llegenda se situa sovint en un lloc real; la novel·la és un relat llarg.",
    "pregunta": "Relaciona cada relat amb el seu nom.",
    "parelles": [
      {
        "a": "Uns déus creen el món i el cel",
        "b": "Mite"
      },
      {
        "a": "Una formiga i una cigala ens donen una lliçó",
        "b": "Faula"
      },
      {
        "a": "Sant Jordi venç el drac a Montblanc",
        "b": "Llegenda"
      },
      {
        "a": "Un detectiu investiga un robatori durant 300 pàgines",
        "b": "Novel·la"
      }
    ]
  },
  {
    "id": "5è_cat-5-3_d_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Ortografia i gramàtica bàsiques",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«Demà» porta accent perquè és aguda acabada en vocal, i «platja» s'escriu amb tj.",
    "pregunta": "Quina frase està ben escrita?",
    "opcions": [
      "Demà anirem a la plaja",
      "Dema anirem a la platja",
      "Demà anirem a la platje",
      "Demà anirem a la platja"
    ],
    "resposta_correcta": "Demà anirem a la platja"
  },
  {
    "id": "5è_cat-5-3_d_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Ortografia i gramàtica bàsiques",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El subjecte és qui fa l'acció del verb: qui menja pomes? La Marta i el seu germà.",
    "pregunta": "En la frase «La Marta i el seu germà mengen pomes», quin és el subjecte?",
    "opcions": [
      "mengen pomes",
      "La Marta i el seu germà",
      "pomes",
      "La Marta i el seu germà mengen"
    ],
    "resposta_correcta": "La Marta i el seu germà"
  },
  {
    "id": "5è_cat-5-3_d_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Ortografia i gramàtica bàsiques",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Les paraules agudes s'accentuen quan acaben en vocal, en vocal + s, o en -en/-in: també, cafè, francès.",
    "pregunta": "La paraula «també» porta accent perquè és aguda i acaba en vocal.",
    "resposta_correcta": true
  },
  {
    "id": "5è_cat-5-3_d_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Ortografia i gramàtica bàsiques",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "Les paraules acabades en -ix fan el plural afegint -os: peix → peixos, calaix → calaixos.",
    "pregunta": "Escriu el plural de «peix».",
    "resposta_correcta": "peixos",
    "respostes_acceptades": [
      "peixos"
    ]
  },
  {
    "id": "5è_cat-5-3_d_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Ortografia i gramàtica bàsiques",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "«Vaig cantar» explica una acció passada; «canto», una acció d'ara; «cantaré», una acció que farem; «cantaria», una acció possible.",
    "pregunta": "Relaciona cada verb amb el temps en què està.",
    "parelles": [
      {
        "a": "Vaig cantar",
        "b": "Passat"
      },
      {
        "a": "Canto",
        "b": "Present"
      },
      {
        "a": "Cantaré",
        "b": "Futur"
      },
      {
        "a": "Cantaria",
        "b": "Condicional"
      }
    ]
  },
  {
    "id": "5è_cat-5-3_d_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Ortografia i gramàtica bàsiques",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "«Molt» acompanya el verb «corren» i diu quant corren: és un adverbi, no un adjectiu. Els adverbis no canvien de forma.",
    "pregunta": "En la frase «Ells corren molt», la paraula «molt» és un adjectiu.",
    "resposta_correcta": false
  },
  {
    "id": "5è_cat-5-3_d_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Ortografia i gramàtica bàsiques",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "A «música» la síl·laba forta és la tercera començant pel final: mú-si-ca. Totes les esdrúixoles porten accent.",
    "pregunta": "Quina d'aquestes paraules és esdrúixola?",
    "opcions": [
      "Música",
      "Camió",
      "Taula",
      "Cafè"
    ],
    "resposta_correcta": "Música"
  },
  {
    "id": "5è_cat-5-3_d_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Ortografia i gramàtica bàsiques",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "Alguns noms canvien la terminació: actor, actriu; emperador, emperadriu.",
    "pregunta": "Escriu el femení d'«actor».",
    "resposta_correcta": "actriu",
    "respostes_acceptades": [
      "actriu",
      "una actriu",
      "l'actriu",
      "l’actriu"
    ]
  },
  {
    "id": "5è_cat-5-4_d_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Comprensió lectora",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El text diu que «reguen cada dimarts i divendres».",
    "pregunta": "Quins dies reguen l'hort la Laia i en Jan?",
    "opcions": [
      "Cada dia de la setmana, al matí",
      "Els dimarts i els divendres",
      "Els dilluns i els dijous",
      "Només quan no plou"
    ],
    "resposta_correcta": "Els dimarts i els divendres",
    "text": "Aquest curs, la classe de 5è s'encarrega de l'hort de l'escola. A la tardor van plantar enciams, cebes i faves. La Laia i en Jan reguen cada dimarts i divendres, però una setmana de pluja la mestra els va dir que no calia regar. Al febrer van descobrir que uns cargols s'havien menjat la meitat dels enciams. En Jan volia posar-hi verí, però la Laia va proposar una altra idea: escampar closques d'ou triturades al voltant de les plantes, perquè als cargols no els agrada arrossegar-se per damunt de superfícies punxegudes. Ho van provar i, al cap de dues setmanes, els enciams nous creixien sencers. Al maig van collir les faves i les van cuinar al menjador. Fins i tot en Jan, que deia que no li agradaven, en va repetir."
  },
  {
    "id": "5è_cat-5-4_d_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Comprensió lectora",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "En Jan ho volia fer, però van seguir la idea de la Laia: les closques d'ou triturades.",
    "pregunta": "Segons el text, van fer servir verí contra els cargols.",
    "resposta_correcta": false,
    "text": "Aquest curs, la classe de 5è s'encarrega de l'hort de l'escola. A la tardor van plantar enciams, cebes i faves. La Laia i en Jan reguen cada dimarts i divendres, però una setmana de pluja la mestra els va dir que no calia regar. Al febrer van descobrir que uns cargols s'havien menjat la meitat dels enciams. En Jan volia posar-hi verí, però la Laia va proposar una altra idea: escampar closques d'ou triturades al voltant de les plantes, perquè als cargols no els agrada arrossegar-se per damunt de superfícies punxegudes. Ho van provar i, al cap de dues setmanes, els enciams nous creixien sencers. Al maig van collir les faves i les van cuinar al menjador. Fins i tot en Jan, que deia que no li agradaven, en va repetir."
  },
  {
    "id": "5è_cat-5-4_d_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Comprensió lectora",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El text explica que «als cargols no els agrada arrossegar-se per damunt de superfícies punxegudes».",
    "pregunta": "Per què les closques d'ou protegeixen els enciams?",
    "opcions": [
      "Perquè als cargols no els agrada passar per superfícies punxegudes",
      "Perquè els cargols se les mengen en lloc de menjar-se els enciams",
      "Perquè fan créixer més ràpid els enciams",
      "Perquè són verinoses per als cargols"
    ],
    "resposta_correcta": "Perquè als cargols no els agrada passar per superfícies punxegudes",
    "text": "Aquest curs, la classe de 5è s'encarrega de l'hort de l'escola. A la tardor van plantar enciams, cebes i faves. La Laia i en Jan reguen cada dimarts i divendres, però una setmana de pluja la mestra els va dir que no calia regar. Al febrer van descobrir que uns cargols s'havien menjat la meitat dels enciams. En Jan volia posar-hi verí, però la Laia va proposar una altra idea: escampar closques d'ou triturades al voltant de les plantes, perquè als cargols no els agrada arrossegar-se per damunt de superfícies punxegudes. Ho van provar i, al cap de dues setmanes, els enciams nous creixien sencers. Al maig van collir les faves i les van cuinar al menjador. Fins i tot en Jan, que deia que no li agradaven, en va repetir."
  },
  {
    "id": "5è_cat-5-4_d_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Comprensió lectora",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Després de provar-ho, «els enciams nous creixien sencers»: els cargols ja no se'ls menjaven.",
    "pregunta": "Del text es dedueix que la idea de la Laia va funcionar.",
    "resposta_correcta": true,
    "text": "Aquest curs, la classe de 5è s'encarrega de l'hort de l'escola. A la tardor van plantar enciams, cebes i faves. La Laia i en Jan reguen cada dimarts i divendres, però una setmana de pluja la mestra els va dir que no calia regar. Al febrer van descobrir que uns cargols s'havien menjat la meitat dels enciams. En Jan volia posar-hi verí, però la Laia va proposar una altra idea: escampar closques d'ou triturades al voltant de les plantes, perquè als cargols no els agrada arrossegar-se per damunt de superfícies punxegudes. Ho van provar i, al cap de dues setmanes, els enciams nous creixien sencers. Al maig van collir les faves i les van cuinar al menjador. Fins i tot en Jan, que deia que no li agradaven, en va repetir."
  },
  {
    "id": "5è_cat-5-4_d_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Comprensió lectora",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«Repetir» d'un plat vol dir tornar-ne a servir. Com que en Jan deia que no li agradaven, és una sorpresa.",
    "pregunta": "Què vol dir que en Jan «en va repetir»?",
    "opcions": [
      "Que va tornar a dir la mateixa frase una altra vegada",
      "Que en va menjar més d'una vegada perquè li van agradar",
      "Que va repetir curs",
      "Que va tornar a plantar faves"
    ],
    "resposta_correcta": "Que en va menjar més d'una vegada perquè li van agradar",
    "text": "Aquest curs, la classe de 5è s'encarrega de l'hort de l'escola. A la tardor van plantar enciams, cebes i faves. La Laia i en Jan reguen cada dimarts i divendres, però una setmana de pluja la mestra els va dir que no calia regar. Al febrer van descobrir que uns cargols s'havien menjat la meitat dels enciams. En Jan volia posar-hi verí, però la Laia va proposar una altra idea: escampar closques d'ou triturades al voltant de les plantes, perquè als cargols no els agrada arrossegar-se per damunt de superfícies punxegudes. Ho van provar i, al cap de dues setmanes, els enciams nous creixien sencers. Al maig van collir les faves i les van cuinar al menjador. Fins i tot en Jan, que deia que no li agradaven, en va repetir."
  },
  {
    "id": "5è_cat-5-4_d_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Comprensió lectora",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Les altres opcions són detalls o coses que el text no diu. La idea central és la feina a l'hort i com van resoldre el problema dels cargols.",
    "pregunta": "Quina frase resumeix millor el text?",
    "opcions": [
      "En Jan no vol menjar faves perquè no li agraden gens ni mica",
      "La classe cuida l'hort i resol un problema amb una solució sense verí",
      "Els cargols són animals perillosos",
      "La mestra prohibeix regar quan plou"
    ],
    "resposta_correcta": "La classe cuida l'hort i resol un problema amb una solució sense verí",
    "text": "Aquest curs, la classe de 5è s'encarrega de l'hort de l'escola. A la tardor van plantar enciams, cebes i faves. La Laia i en Jan reguen cada dimarts i divendres, però una setmana de pluja la mestra els va dir que no calia regar. Al febrer van descobrir que uns cargols s'havien menjat la meitat dels enciams. En Jan volia posar-hi verí, però la Laia va proposar una altra idea: escampar closques d'ou triturades al voltant de les plantes, perquè als cargols no els agrada arrossegar-se per damunt de superfícies punxegudes. Ho van provar i, al cap de dues setmanes, els enciams nous creixien sencers. Al maig van collir les faves i les van cuinar al menjador. Fins i tot en Jan, que deia que no li agradaven, en va repetir."
  },
  {
    "id": "5è_cat-5-4_d_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Comprensió lectora",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "Planten a la tardor, descobreixen els cargols al febrer, després hi posen les closques i al maig cullen les faves.",
    "pregunta": "Ordena els fets tal com passen al text.",
    "elements_ordre_correcte": [
      "Planten enciams, cebes i faves.",
      "Descobreixen que els cargols s'han menjat enciams.",
      "Escampen closques d'ou.",
      "Cullen les faves i les cuinen."
    ],
    "text": "Aquest curs, la classe de 5è s'encarrega de l'hort de l'escola. A la tardor van plantar enciams, cebes i faves. La Laia i en Jan reguen cada dimarts i divendres, però una setmana de pluja la mestra els va dir que no calia regar. Al febrer van descobrir que uns cargols s'havien menjat la meitat dels enciams. En Jan volia posar-hi verí, però la Laia va proposar una altra idea: escampar closques d'ou triturades al voltant de les plantes, perquè als cargols no els agrada arrossegar-se per damunt de superfícies punxegudes. Ho van provar i, al cap de dues setmanes, els enciams nous creixien sencers. Al maig van collir les faves i les van cuinar al menjador. Fins i tot en Jan, que deia que no li agradaven, en va repetir."
  },
  {
    "id": "5è_cat-5-4_d_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Comprensió lectora",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "El text diu: «Al maig van collir les faves i les van cuinar al menjador».",
    "pregunta": "Segons el text, què van collir i cuinar al maig?",
    "resposta_correcta": "faves",
    "respostes_acceptades": [
      "faves",
      "les faves",
      "les faves de l'hort"
    ],
    "text": "Aquest curs, la classe de 5è s'encarrega de l'hort de l'escola. A la tardor van plantar enciams, cebes i faves. La Laia i en Jan reguen cada dimarts i divendres, però una setmana de pluja la mestra els va dir que no calia regar. Al febrer van descobrir que uns cargols s'havien menjat la meitat dels enciams. En Jan volia posar-hi verí, però la Laia va proposar una altra idea: escampar closques d'ou triturades al voltant de les plantes, perquè als cargols no els agrada arrossegar-se per damunt de superfícies punxegudes. Ho van provar i, al cap de dues setmanes, els enciams nous creixien sencers. Al maig van collir les faves i les van cuinar al menjador. Fins i tot en Jan, que deia que no li agradaven, en va repetir."
  },
  {
    "id": "5è_cat-5-5_d_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Comunicació oral",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Un guió amb les idees principals t'ajuda a seguir un ordre i a parlar mirant el públic, sense haver de llegir.",
    "pregunta": "Has de fer una exposició oral sobre els volcans. Què és millor fer abans de començar a parlar?",
    "opcions": [
      "Aprendre-te el text de memòria paraula per paraula",
      "No preparar res i improvisar",
      "Escriure tot el text per llegir-lo sense aixecar la vista",
      "Preparar un guió amb les idees principals en ordre"
    ],
    "resposta_correcta": "Preparar un guió amb les idees principals en ordre"
  },
  {
    "id": "5è_cat-5-5_d_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Comunicació oral",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Interrompre talla la idea de l'altra persona. Escoltar activament és esperar el torn, mirar-la i fer preguntes quan acaba.",
    "pregunta": "En una conversa, interrompre algú que està parlant és una manera de mostrar que l'escoltes.",
    "resposta_correcta": false
  },
  {
    "id": "5è_cat-5-5_d_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Comunicació oral",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "Amb persones que no coneixem prou o en situacions oficials fem servir el registre formal (tractament de vostè, salutacions). Amb amics i família, l'informal.",
    "pregunta": "Relaciona cada situació amb la frase més adequada.",
    "parelles": [
      {
        "a": "Parlar amb el director de l'escola",
        "b": "Bon dia, li puc fer una pregunta?"
      },
      {
        "a": "Xerrar amb un amic al pati",
        "b": "Ei, què fas aquesta tarda?"
      },
      {
        "a": "Acabar una entrevista a l'alcaldessa",
        "b": "Moltes gràcies per atendre'ns."
      },
      {
        "a": "Explicar un acudit a la família",
        "b": "Escolteu, que aquest és molt bo!"
      }
    ]
  },
  {
    "id": "5è_cat-5-5_d_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Comunicació oral",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "En un debat es respecten les opinions dels altres i es defensen les pròpies amb arguments.",
    "pregunta": "En un debat, un company diu una opinió contrària a la teva. Quina resposta és més adequada?",
    "opcions": [
      "Això que dius és una ximpleria",
      "No tens raó i prou",
      "No vull parlar més amb tu",
      "Entenc el que dius, però jo penso diferent perquè…"
    ],
    "resposta_correcta": "Entenc el que dius, però jo penso diferent perquè…"
  },
  {
    "id": "5è_cat-5-5_d_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Comunicació oral",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "El torn de paraula és el moment que té cada persona per parlar sense que la interrompin.",
    "pregunta": "Com s'anomena el moment, en un debat, en què cada persona pot parlar? Completa: «Cal respectar el ___ de paraula.»",
    "resposta_correcta": "torn",
    "respostes_acceptades": [
      "torn",
      "el torn",
      "torn de paraula",
      "el torn de paraula"
    ]
  },
  {
    "id": "5è_cat-5-5_d_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Comunicació oral",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "El contacte visual fa que el públic se senti part de l'exposició i hi estigui més atent.",
    "pregunta": "Mirar el públic quan parles ajuda que t'escoltin amb més atenció.",
    "resposta_correcta": true
  },
  {
    "id": "5è_cat-5-5_d_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Comunicació oral",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Les preguntes que comencen amb «com» o «per què» demanen explicacions. Les altres es poden respondre amb un «sí» o un «no».",
    "pregunta": "Entrevistes una escriptora. Amb quina pregunta t'explicarà més coses?",
    "opcions": [
      "Com se li va acudir aquest llibre?",
      "Li agrada escriure contes?",
      "Ha publicat algun llibre aquest any?",
      "Va néixer a Catalunya?"
    ],
    "resposta_correcta": "Com se li va acudir aquest llibre?"
  },
  {
    "id": "5è_cat-5-5_d_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Comunicació oral",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "El moderador o la moderadora reparteix els torns i fa que es respectin.",
    "pregunta": "Com s'anomena la persona que dona la paraula a cadascú en un debat?",
    "resposta_correcta": "moderador",
    "respostes_acceptades": [
      "moderador",
      "moderadora",
      "el moderador",
      "la moderadora",
      "un moderador",
      "una moderadora",
      "moderador/a",
      "moderador o moderadora",
      "el moderador o la moderadora"
    ]
  },
  {
    "id": "5è_cat-5-6_d_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Ortografia: s, ss, c, ç i z",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«Casa» (s sonora entre vocals), «passeig» (ss sorda entre vocals) i «plaça» (ç davant de a).",
    "pregunta": "Quina sèrie de paraules està ben escrita?",
    "opcions": [
      "casa, passeig, plaça",
      "cassa, paseig, plaza",
      "casa, paseig, plassa",
      "caza, passeig, placa"
    ],
    "resposta_correcta": "casa, passeig, plaça"
  },
  {
    "id": "5è_cat-5-6_d_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Ortografia: s, ss, c, ç i z",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "«Començar» porta «ç» davant de «a», però a «comencem» va davant de «e» i es canvia per «c».",
    "pregunta": "A «comencem» s'escriu «c» i no «ç» perquè va davant de «e».",
    "resposta_correcta": true
  },
  {
    "id": "5è_cat-5-6_d_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Ortografia: s, ss, c, ç i z",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«Zebra» comença amb so sonor i s'escriu amb «z». A les altres no hi va «z»: «passar», «plaça» i «cosa».",
    "pregunta": "En quina paraula falta una «z»?",
    "opcions": [
      "_ebra",
      "pa_ar",
      "pla_a",
      "co_a"
    ],
    "resposta_correcta": "_ebra"
  },
  {
    "id": "5è_cat-5-6_d_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Ortografia: s, ss, c, ç i z",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "Entre vocals, una «s» sona sonora i una «ss» sona sorda, i això canvia el significat: «rosa» i «rossa», «presa» i «pressa».",
    "pregunta": "Relaciona cada paraula amb el seu significat.",
    "parelles": [
      {
        "a": "rosa",
        "b": "Una flor"
      },
      {
        "a": "rossa",
        "b": "De cabells clars"
      },
      {
        "a": "presa",
        "b": "Mur que atura l'aigua d'un riu"
      },
      {
        "a": "pressa",
        "b": "Quan has de fer una cosa molt ràpid"
      }
    ]
  },
  {
    "id": "5è_cat-5-6_d_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Ortografia: s, ss, c, ç i z",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "El femení de «gros» és «grossa»: entre vocals, el so sord s'escriu amb «ss».",
    "pregunta": "Escriu el femení de «gros».",
    "resposta_correcta": "grossa",
    "respostes_acceptades": [
      "grossa",
      "una grossa",
      "la grossa"
    ]
  },
  {
    "id": "5è_cat-5-6_d_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Ortografia: s, ss, c, ç i z",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "A «braços» la «ç» va davant de «o», així que es manté.",
    "pregunta": "Quin és el plural de «braç»?",
    "opcions": [
      "braços",
      "bracos",
      "brassos",
      "braçes"
    ],
    "resposta_correcta": "braços"
  },
  {
    "id": "5è_cat-5-6_d_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Ortografia: s, ss, c, ç i z",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "Davant de la «i» no escrivim ç, sinó c: feliç, felicitat.",
    "pregunta": "Completa amb una paraula de la família de «feliç»: «Et desitjo molta ___.»",
    "resposta_correcta": "felicitat",
    "respostes_acceptades": [
      "felicitat"
    ]
  },
  {
    "id": "5è_cat-5-6_d_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Ortografia: s, ss, c, ç i z",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "S'escriu amb ç: «adreça».",
    "pregunta": "«Adressa» és la manera correcta d'escriure el lloc on viu una persona.",
    "resposta_correcta": false
  },
  {
    "id": "5è_cat-5-7_d_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Signes de puntuació",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Els dos punts van després de la paraula que anuncia la llista («tres coses») i abans dels elements.",
    "pregunta": "Quina oració fa servir bé els dos punts?",
    "opcions": [
      "A la motxilla porto tres coses: llibres, llapis i l'esmorzar.",
      "A la motxilla: porto tres coses llibres, llapis i l'esmorzar.",
      "A la motxilla porto tres: coses, llibres, llapis i l'esmorzar.",
      "A la motxilla porto tres coses llibres: llapis i l'esmorzar."
    ],
    "resposta_correcta": "A la motxilla porto tres coses: llibres, llapis i l'esmorzar."
  },
  {
    "id": "5è_cat-5-7_d_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Signes de puntuació",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "En català, normalment el signe d'interrogació només es posa al final de la pregunta. En castellà, en canvi, es posa al principi i al final.",
    "pregunta": "En català, normalment el signe d'interrogació es posa al principi i al final de la pregunta, com en castellà.",
    "resposta_correcta": false
  },
  {
    "id": "5è_cat-5-7_d_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Signes de puntuació",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Cada intervenció comença amb un guió, el signe d'interrogació va just després de la pregunta i un altre guió introdueix les paraules del narrador.",
    "pregunta": "Quina és la manera correcta d'escriure aquesta frase d'un diàleg?",
    "opcions": [
      "—Vols jugar? —va preguntar la Laia.",
      "Vols jugar? va preguntar la Laia.",
      "—Vols jugar —va preguntar la Laia?",
      "Vols jugar —va preguntar? la Laia."
    ],
    "resposta_correcta": "—Vols jugar? —va preguntar la Laia."
  },
  {
    "id": "5è_cat-5-7_d_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Signes de puntuació",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Aquí els punts suspensius mostren que qui parla dubta i fa una pausa.",
    "pregunta": "Què indiquen els punts suspensius a «Doncs jo... no ho sé»?",
    "opcions": [
      "Que qui parla dubta i fa una pausa",
      "Que és una pregunta",
      "Que ve una enumeració",
      "Que s'acaba el diàleg"
    ],
    "resposta_correcta": "Que qui parla dubta i fa una pausa"
  },
  {
    "id": "5è_cat-5-7_d_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Signes de puntuació",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "És una enumeració: «lleons» i «girafes» se separen amb una coma, i davant de la «i» no n'hi va cap.",
    "pregunta": "Quin signe de puntuació falta? «Al zoo hem vist lleons_ girafes i elefants.»",
    "resposta_correcta": "coma",
    "respostes_acceptades": [
      "coma",
      "una coma",
      "la coma",
      ","
    ]
  },
  {
    "id": "5è_cat-5-7_d_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Signes de puntuació",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "«Pau» és la persona a qui parlem, i per això s'ha de separar amb una coma: «Vine aquí, Pau».",
    "pregunta": "A l'oració «Vine aquí Pau» falta una coma abans de «Pau».",
    "resposta_correcta": true
  },
  {
    "id": "5è_cat-5-7_d_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Signes de puntuació",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Entre parèntesis expliquem qui és la Carla: és un aclariment.",
    "pregunta": "Per a què serveixen els parèntesis a «La Carla (la meva cosina) toca el violí»?",
    "opcions": [
      "Per afegir un aclariment",
      "Per indicar que parla un personatge",
      "Per marcar el final de l'oració",
      "Per començar una llista"
    ],
    "resposta_correcta": "Per afegir un aclariment"
  },
  {
    "id": "5è_cat-5-7_d_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cat",
    "tema": "Signes de puntuació",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "«Que és cuiner» és un aclariment enmig de l'oració i va entre comes.",
    "pregunta": "Quin signe de puntuació falta als dos buits? «El meu pare_ que és cuiner_ fa uns canelons boníssims.»",
    "resposta_correcta": "coma",
    "respostes_acceptades": [
      "coma",
      "la coma",
      "una coma",
      "comes",
      "les comes",
      "dues comes",
      ",",
      ", ,"
    ]
  },
  {
    "id": "5è_cas-5-1_d_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Ortografía: b, v, g, j y h",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«Escribir» se escribe con b, como casi todos los verbos terminados en «-bir». «Llevaba» y «jugaba» llevan b por la terminación «-aba»; «hervir» es una de las excepciones con v.",
    "pregunta": "¿Qué palabra está mal escrita?",
    "opcions": [
      "escrivir",
      "llevaba",
      "jugaba",
      "hervir"
    ],
    "resposta_correcta": "escrivir"
  },
  {
    "id": "5è_cas-5-1_d_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Ortografía: b, v, g, j y h",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Los verbos terminados en «-ger» y «-gir» se escriben con g («coger», «dirigir»). Las excepciones más conocidas son «tejer» y «crujir», que se escriben con j.",
    "pregunta": "Los verbos terminados en «-ger» y «-gir», como «coger» o «dirigir», se escriben con g, aunque hay excepciones como «tejer» o «crujir».",
    "resposta_correcta": true
  },
  {
    "id": "5è_cas-5-1_d_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Ortografía: b, v, g, j y h",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "«Hombre» se escribe con h inicial, aunque la h no suene.",
    "pregunta": "Esta palabra está mal escrita: «ombre». Escríbela bien.",
    "resposta_correcta": "hombre",
    "respostes_acceptades": [
      "hombre",
      "Hombre"
    ]
  },
  {
    "id": "5è_cas-5-1_d_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Ortografía: b, v, g, j y h",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«Has» es del verbo «haber» («has visto») y lleva h. «Haz» es del verbo «hacer» («haz los deberes»). «As» es una carta o una persona que destaca.",
    "pregunta": "Elige la opción correcta: «¿___ visto mi mochila?»",
    "opcions": [
      "Has",
      "As",
      "Haz",
      "Hás"
    ],
    "resposta_correcta": "Has"
  },
  {
    "id": "5è_cas-5-1_d_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Ortografía: b, v, g, j y h",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "«Hielo» lleva h (empieza por «hie-»), «caballo» se escribe con b, «tijeras» con j y «coger» con g (verbos en «-ger»).",
    "pregunta": "Relaciona cada palabra incompleta con la letra que le falta.",
    "parelles": [
      {
        "a": "__ielo",
        "b": "h"
      },
      {
        "a": "ca__allo",
        "b": "b"
      },
      {
        "a": "ti__eras",
        "b": "j"
      },
      {
        "a": "co__er",
        "b": "g"
      }
    ]
  },
  {
    "id": "5è_cas-5-1_d_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Ortografía: b, v, g, j y h",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Se pronuncian igual, pero no significan lo mismo: «ola» es una onda del mar y «hola» es un saludo.",
    "pregunta": "«Ola» y «hola» se pronuncian igual y significan lo mismo.",
    "resposta_correcta": false
  },
  {
    "id": "5è_cas-5-1_d_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Ortografía: b, v, g, j y h",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«Tuvo», del verbo «tener», va con v; un «tubo» es un objeto hueco. «Fiebre» se escribe con b.",
    "pregunta": "¿Qué frase está bien escrita?",
    "opcions": [
      "Ayer Leo tuvo fiebre.",
      "Ayer Leo tubo fiebre.",
      "Ayer Leo tuvo fievre.",
      "Ayer Leo tubo fievre."
    ],
    "resposta_correcta": "Ayer Leo tuvo fiebre."
  },
  {
    "id": "5è_cas-5-1_d_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Ortografía: b, v, g, j y h",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "«Recojo» lleva j, pero el infinitivo «recoger» se escribe con g, como casi todos los verbos en «-ger».",
    "pregunta": "Escribe en infinitivo el verbo de esta frase: «Yo recojo la mesa.»",
    "resposta_correcta": "recoger",
    "respostes_acceptades": [
      "recoger"
    ]
  },
  {
    "id": "5è_cas-5-2_d_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Géneros literarios",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "En el teatro los personajes hablan entre ellos: eso es el diálogo.",
    "pregunta": "¿Cómo se llama el texto teatral formado por las palabras que dicen los personajes entre ellos?",
    "opcions": [
      "Estrofa",
      "Verso",
      "Narrador",
      "Diálogo"
    ],
    "resposta_correcta": "Diálogo"
  },
  {
    "id": "5è_cas-5-2_d_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Géneros literarios",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Las leyendas se transmiten de generación en generación y suelen hablar de un lugar o un personaje real con elementos mágicos.",
    "pregunta": "Una leyenda es una historia tradicional que mezcla hechos reales con elementos fantásticos.",
    "resposta_correcta": true
  },
  {
    "id": "5è_cas-5-2_d_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Géneros literarios",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Cuenta una historia con un personaje, en prosa y con narrador: es un texto narrativo.",
    "pregunta": "«Había una vez un ratón que vivía en una biblioteca y se comía las palabras de los libros.» ¿A qué género pertenece este texto?",
    "opcions": [
      "Lírico",
      "Narrativo",
      "Dramático",
      "Instructivo"
    ],
    "resposta_correcta": "Narrativo"
  },
  {
    "id": "5è_cas-5-2_d_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Géneros literarios",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "Primero se presentan los personajes (planteamiento), luego aparece el problema (nudo) y al final se resuelve (desenlace).",
    "pregunta": "Ordena las partes de un cuento.",
    "elements_ordre_correcte": [
      "Planteamiento",
      "Nudo",
      "Desenlace"
    ]
  },
  {
    "id": "5è_cas-5-2_d_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Géneros literarios",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "Cada línea es un verso: «La luna de plata», «brilla en el mar», «la noche se calla» y «y empieza a soñar».",
    "pregunta": "En el poema «La luna de plata / brilla en el mar, / la noche se calla / y empieza a soñar», ¿cuántos versos hay?",
    "resposta_correcta": "4",
    "respostes_acceptades": [
      "4",
      "cuatro",
      "4 versos",
      "cuatro versos"
    ]
  },
  {
    "id": "5è_cas-5-2_d_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Géneros literarios",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "En la rima asonante solo coinciden las vocales (casa / larga). Cuando coinciden vocales y consonantes (luna / cuna), la rima es consonante.",
    "pregunta": "En la rima asonante coinciden las vocales y también las consonantes desde la última vocal acentuada.",
    "resposta_correcta": false
  },
  {
    "id": "5è_cas-5-2_d_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Géneros literarios",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El viento hace algo propio de una persona: susurrar secretos. Eso es una personificación.",
    "pregunta": "¿Qué recurso literario hay en «El viento susurraba secretos a los árboles»?",
    "opcions": [
      "Personificación",
      "Onomatopeya",
      "Rima",
      "Acotación"
    ],
    "resposta_correcta": "Personificación"
  },
  {
    "id": "5è_cas-5-2_d_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Géneros literarios",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "«Érase una vez» abre muchos cuentos; los versos son de un poema de Lorca; en el teatro aparecen el nombre del personaje y la acotación; el refrán es un dicho popular.",
    "pregunta": "Relaciona cada texto con lo que es.",
    "parelles": [
      {
        "a": "«Érase una vez una princesa que quería ser pirata.»",
        "b": "Comienzo de un cuento"
      },
      {
        "a": "«Verde que te quiero verde. / Verde viento. Verdes ramas.»",
        "b": "Versos de un poema"
      },
      {
        "a": "«ANA (enfadada): ¡Devuélveme el libro!»",
        "b": "Fragmento de teatro"
      },
      {
        "a": "«En casa del herrero, cuchillo de palo.»",
        "b": "Refrán"
      }
    ]
  },
  {
    "id": "5è_cas-5-3_d_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "La tilde y los signos ¿? ¡!",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "En «pá-ja-ro» la sílaba tónica es la antepenúltima: es esdrújula. Las esdrújulas siempre llevan tilde.",
    "pregunta": "¿Cuál de estas palabras es esdrújula?",
    "opcions": [
      "Camión",
      "Lápiz",
      "Ventana",
      "Pájaro"
    ],
    "resposta_correcta": "Pájaro"
  },
  {
    "id": "5è_cas-5-3_d_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "La tilde y los signos ¿? ¡!",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "«Quién» lleva tilde cuando pregunta, también dentro de una frase: «No sé quién ha venido».",
    "pregunta": "En la frase «No sé quién ha venido hoy», «quién» lleva tilde aunque la frase no tenga signos de interrogación.",
    "resposta_correcta": true
  },
  {
    "id": "5è_cas-5-3_d_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "La tilde y los signos ¿? ¡!",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Las palabras agudas llevan tilde si terminan en vocal, -n o -s: canción, café, compás.",
    "pregunta": "La palabra «canción» lleva tilde porque es aguda y termina en -n.",
    "resposta_correcta": true
  },
  {
    "id": "5è_cas-5-3_d_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "La tilde y los signos ¿? ¡!",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El signo de apertura se pone donde empieza la pregunta. «Oye» llama la atención de la otra persona y queda fuera: «Oye, ¿sabes qué hora es?».",
    "pregunta": "¿En qué frase está bien colocado el signo de apertura de la pregunta?",
    "opcions": [
      "Oye, ¿sabes qué hora es?",
      "Oye, sabes ¿qué hora es?",
      "Oye ¿sabes que hora es?",
      "Oye, sabes qué hora es?"
    ],
    "resposta_correcta": "Oye, ¿sabes qué hora es?"
  },
  {
    "id": "5è_cas-5-3_d_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "La tilde y los signos ¿? ¡!",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "«Qué», «quién», «dónde», «cuándo» o «cómo» llevan tilde cuando preguntan o exclaman: «¿Qué quieres?».",
    "pregunta": "En «¿Qué quieres?», la palabra «qué» lleva tilde porque pregunta.",
    "resposta_correcta": true
  },
  {
    "id": "5è_cas-5-3_d_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "La tilde y los signos ¿? ¡!",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«Sábado» es esdrújula (sá-ba-do) y las esdrújulas llevan siempre tilde. «Comimos» es llana acabada en -s; «pan» y «miel» tienen una sola sílaba.",
    "pregunta": "¿Qué palabra de esta frase necesita tilde? «El sabado comimos pan con miel.»",
    "resposta_correcta": "sabado",
    "opcions": [
      "sabado",
      "comimos",
      "pan",
      "miel"
    ]
  },
  {
    "id": "5è_cas-5-3_d_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "La tilde y los signos ¿? ¡!",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "«Tú» y «él» con tilde son pronombres personales. «Tu» (posesivo) y «el» (artículo) van sin tilde delante de un nombre.",
    "pregunta": "Relaciona cada frase con la palabra que le falta.",
    "parelles": [
      {
        "a": "«___ hermana es muy alta.»",
        "b": "Tu"
      },
      {
        "a": "«___ sabes la respuesta.»",
        "b": "Tú"
      },
      {
        "a": "«___ coche de mi madre es rojo.»",
        "b": "El"
      },
      {
        "a": "«___ llegó tarde.»",
        "b": "Él"
      }
    ]
  },
  {
    "id": "5è_cas-5-3_d_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "La tilde y los signos ¿? ¡!",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "Decimos mur-cié-la-go: la sílaba más fuerte es «cié». Es una palabra esdrújula.",
    "pregunta": "¿Cuál es la sílaba tónica de «murciélago»? Escríbela.",
    "resposta_correcta": "cié",
    "respostes_acceptades": [
      "cié",
      "cie"
    ]
  },
  {
    "id": "5è_cas-5-4_d_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Comprensión lectora",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El texto dice que regaban «cada mañana, antes de que hiciera calor».",
    "pregunta": "¿Cuándo regaban Hugo y su abuelo?",
    "opcions": [
      "Por la noche, cuando ya no hacía sol",
      "Al mediodía",
      "Solo cuando llovía",
      "Por la mañana, antes de que hiciera calor"
    ],
    "resposta_correcta": "Por la mañana, antes de que hiciera calor",
    "text": "Durante las vacaciones, Hugo pasó una semana en el pueblo de su abuelo Ramón, que tiene un huerto con tomates, pimientos y calabacines. Cada mañana, antes de que hiciera calor, regaban juntos con una manguera. Una tarde, el cielo se puso negro y empezó a caer granizo. El abuelo corrió a cubrir las tomateras con una lona vieja, pero los calabacines se quedaron sin proteger. Al día siguiente, muchas hojas de los calabacines estaban rotas. Hugo estaba triste, pero el abuelo le dijo: «Las plantas son más fuertes de lo que parecen; en dos semanas volverán a dar fruto». Antes de irse, Hugo apuntó en una libreta todo lo que había aprendido y prometió volver en verano para ver si el abuelo tenía razón."
  },
  {
    "id": "5è_cas-5-4_d_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Comprensión lectora",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "El abuelo cubrió las tomateras; los calabacines «se quedaron sin proteger».",
    "pregunta": "Según el texto, el abuelo cubrió los calabacines con una lona.",
    "resposta_correcta": false,
    "text": "Durante las vacaciones, Hugo pasó una semana en el pueblo de su abuelo Ramón, que tiene un huerto con tomates, pimientos y calabacines. Cada mañana, antes de que hiciera calor, regaban juntos con una manguera. Una tarde, el cielo se puso negro y empezó a caer granizo. El abuelo corrió a cubrir las tomateras con una lona vieja, pero los calabacines se quedaron sin proteger. Al día siguiente, muchas hojas de los calabacines estaban rotas. Hugo estaba triste, pero el abuelo le dijo: «Las plantas son más fuertes de lo que parecen; en dos semanas volverán a dar fruto». Antes de irse, Hugo apuntó en una libreta todo lo que había aprendido y prometió volver en verano para ver si el abuelo tenía razón."
  },
  {
    "id": "5è_cas-5-4_d_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Comprensión lectora",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El granizo dañó las plantas que no estaban cubiertas, y eso entristeció a Hugo.",
    "pregunta": "¿Por qué Hugo estaba triste al día siguiente?",
    "opcions": [
      "Porque tenía que volver a casa con sus padres al día siguiente",
      "Porque el abuelo estaba enfadado",
      "Porque el granizo había roto muchas hojas de los calabacines",
      "Porque no le gustaban los tomates"
    ],
    "resposta_correcta": "Porque el granizo había roto muchas hojas de los calabacines",
    "text": "Durante las vacaciones, Hugo pasó una semana en el pueblo de su abuelo Ramón, que tiene un huerto con tomates, pimientos y calabacines. Cada mañana, antes de que hiciera calor, regaban juntos con una manguera. Una tarde, el cielo se puso negro y empezó a caer granizo. El abuelo corrió a cubrir las tomateras con una lona vieja, pero los calabacines se quedaron sin proteger. Al día siguiente, muchas hojas de los calabacines estaban rotas. Hugo estaba triste, pero el abuelo le dijo: «Las plantas son más fuertes de lo que parecen; en dos semanas volverán a dar fruto». Antes de irse, Hugo apuntó en una libreta todo lo que había aprendido y prometió volver en verano para ver si el abuelo tenía razón."
  },
  {
    "id": "5è_cas-5-4_d_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Comprensión lectora",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "El abuelo dice que las plantas «volverán a dar fruto» en dos semanas.",
    "pregunta": "Del texto se deduce que el abuelo confía en que los calabacines se recuperarán.",
    "resposta_correcta": true,
    "text": "Durante las vacaciones, Hugo pasó una semana en el pueblo de su abuelo Ramón, que tiene un huerto con tomates, pimientos y calabacines. Cada mañana, antes de que hiciera calor, regaban juntos con una manguera. Una tarde, el cielo se puso negro y empezó a caer granizo. El abuelo corrió a cubrir las tomateras con una lona vieja, pero los calabacines se quedaron sin proteger. Al día siguiente, muchas hojas de los calabacines estaban rotas. Hugo estaba triste, pero el abuelo le dijo: «Las plantas son más fuertes de lo que parecen; en dos semanas volverán a dar fruto». Antes de irse, Hugo apuntó en una libreta todo lo que había aprendido y prometió volver en verano para ver si el abuelo tenía razón."
  },
  {
    "id": "5è_cas-5-4_d_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Comprensión lectora",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Es una forma de decir que llegaron nubes muy oscuras, como antes de una tormenta.",
    "pregunta": "¿Qué quiere decir que «el cielo se puso negro»?",
    "opcions": [
      "Que se llenó de nubes oscuras de tormenta",
      "Que ya era de noche",
      "Que alguien pintó el cielo",
      "Que había un incendio"
    ],
    "resposta_correcta": "Que se llenó de nubes oscuras de tormenta",
    "text": "Durante las vacaciones, Hugo pasó una semana en el pueblo de su abuelo Ramón, que tiene un huerto con tomates, pimientos y calabacines. Cada mañana, antes de que hiciera calor, regaban juntos con una manguera. Una tarde, el cielo se puso negro y empezó a caer granizo. El abuelo corrió a cubrir las tomateras con una lona vieja, pero los calabacines se quedaron sin proteger. Al día siguiente, muchas hojas de los calabacines estaban rotas. Hugo estaba triste, pero el abuelo le dijo: «Las plantas son más fuertes de lo que parecen; en dos semanas volverán a dar fruto». Antes de irse, Hugo apuntó en una libreta todo lo que había aprendido y prometió volver en verano para ver si el abuelo tenía razón."
  },
  {
    "id": "5è_cas-5-4_d_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Comprensión lectora",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El final dice que prometió volver «para ver si el abuelo tenía razón».",
    "pregunta": "¿Por qué Hugo quiere volver en verano?",
    "opcions": [
      "Porque se olvidó la libreta en casa del abuelo",
      "Para ir a la playa",
      "Para comprobar si el abuelo tenía razón sobre las plantas",
      "Porque el abuelo está enfermo"
    ],
    "resposta_correcta": "Para comprobar si el abuelo tenía razón sobre las plantas",
    "text": "Durante las vacaciones, Hugo pasó una semana en el pueblo de su abuelo Ramón, que tiene un huerto con tomates, pimientos y calabacines. Cada mañana, antes de que hiciera calor, regaban juntos con una manguera. Una tarde, el cielo se puso negro y empezó a caer granizo. El abuelo corrió a cubrir las tomateras con una lona vieja, pero los calabacines se quedaron sin proteger. Al día siguiente, muchas hojas de los calabacines estaban rotas. Hugo estaba triste, pero el abuelo le dijo: «Las plantas son más fuertes de lo que parecen; en dos semanas volverán a dar fruto». Antes de irse, Hugo apuntó en una libreta todo lo que había aprendido y prometió volver en verano para ver si el abuelo tenía razón."
  },
  {
    "id": "5è_cas-5-4_d_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Comprensión lectora",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "El abuelo dice «en dos semanas volverán a dar fruto».",
    "pregunta": "Según el abuelo, los calabacines tardarían dos meses en volver a dar fruto.",
    "resposta_correcta": false,
    "text": "Durante las vacaciones, Hugo pasó una semana en el pueblo de su abuelo Ramón, que tiene un huerto con tomates, pimientos y calabacines. Cada mañana, antes de que hiciera calor, regaban juntos con una manguera. Una tarde, el cielo se puso negro y empezó a caer granizo. El abuelo corrió a cubrir las tomateras con una lona vieja, pero los calabacines se quedaron sin proteger. Al día siguiente, muchas hojas de los calabacines estaban rotas. Hugo estaba triste, pero el abuelo le dijo: «Las plantas son más fuertes de lo que parecen; en dos semanas volverán a dar fruto». Antes de irse, Hugo apuntó en una libreta todo lo que había aprendido y prometió volver en verano para ver si el abuelo tenía razón."
  },
  {
    "id": "5è_cas-5-4_d_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Comprensión lectora",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "Primero llega la tormenta, el abuelo cubre las tomateras, al día siguiente ven las hojas rotas y, antes de irse, Hugo promete volver.",
    "pregunta": "Ordena los hechos tal como pasan en el texto.",
    "elements_ordre_correcte": [
      "El cielo se pone negro.",
      "El abuelo cubre las tomateras.",
      "Aparecen hojas rotas en los calabacines.",
      "Hugo promete volver en verano."
    ],
    "text": "Durante las vacaciones, Hugo pasó una semana en el pueblo de su abuelo Ramón, que tiene un huerto con tomates, pimientos y calabacines. Cada mañana, antes de que hiciera calor, regaban juntos con una manguera. Una tarde, el cielo se puso negro y empezó a caer granizo. El abuelo corrió a cubrir las tomateras con una lona vieja, pero los calabacines se quedaron sin proteger. Al día siguiente, muchas hojas de los calabacines estaban rotas. Hugo estaba triste, pero el abuelo le dijo: «Las plantas son más fuertes de lo que parecen; en dos semanas volverán a dar fruto». Antes de irse, Hugo apuntó en una libreta todo lo que había aprendido y prometió volver en verano para ver si el abuelo tenía razón."
  },
  {
    "id": "5è_cas-5-5_d_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Palabras que se confunden",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«Porqué», junto y con tilde, es un nombre que significa «la causa» y va con artículo: «el porqué».",
    "pregunta": "Elige la opción correcta: «No entiendo el ___ de su enfado.»",
    "opcions": [
      "porqué",
      "porque",
      "por qué",
      "por que"
    ],
    "resposta_correcta": "porqué"
  },
  {
    "id": "5è_cas-5-5_d_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Palabras que se confunden",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "En las preguntas se escribe «por qué», separado y con tilde.",
    "pregunta": "En «¿Por qué te ríes?», «por qué» se escribe separado y con tilde porque es una pregunta.",
    "resposta_correcta": true
  },
  {
    "id": "5è_cas-5-5_d_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Palabras que se confunden",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«Haber» es un verbo: «va a haber», «tiene que haber». «A ver» es «a» + «ver» y se usa para mirar o comprobar.",
    "pregunta": "Elige la opción correcta: «Mañana va a ___ examen de lengua.»",
    "opcions": [
      "haber",
      "a ver",
      "aver",
      "haver"
    ],
    "resposta_correcta": "haber"
  },
  {
    "id": "5è_cas-5-5_d_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Palabras que se confunden",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "«Echa» y «echo» son del verbo «echar» (tirar, poner, sentir la falta de alguien); «hecho» es del verbo «hacer».",
    "pregunta": "Relaciona cada frase con la palabra que falta.",
    "parelles": [
      {
        "a": "Mi hermano ___ los papeles a la papelera.",
        "b": "echa"
      },
      {
        "a": "Ya he ___ los deberes.",
        "b": "hecho"
      },
      {
        "a": "Cuando no estás, te ___ de menos.",
        "b": "echo"
      }
    ]
  },
  {
    "id": "5è_cas-5-5_d_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Palabras que se confunden",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "«Ay» expresa dolor, pena o sorpresa: «¡Ay, me he pillado el dedo!».",
    "pregunta": "Completa con «hay», «ahí» o «ay»: «¡___, me he pillado el dedo con la puerta!»",
    "resposta_correcta": "Ay",
    "respostes_acceptades": [
      "Ay",
      "¡Ay",
      "Ay!",
      "¡Ay!"
    ]
  },
  {
    "id": "5è_cas-5-5_d_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Palabras que se confunden",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Solo en la primera frase es el verbo «haber». En las otras debe ser «a ver»: «A ver si vienes», «Vamos a ver la película», «¡A ver quién gana!».",
    "pregunta": "¿En qué frase está bien escrito «haber»?",
    "opcions": [
      "Tiene que haber más sillas",
      "Haber si vienes mañana",
      "Vamos haber la película",
      "¡Haber quién gana!"
    ],
    "resposta_correcta": "Tiene que haber más sillas"
  },
  {
    "id": "5è_cas-5-5_d_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Palabras que se confunden",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "«Sino», junto, sirve para corregir lo que se acaba de negar: no es rojo, sino azul.",
    "pregunta": "Completa con «sino» o «si no»: «El coche no es rojo, ___ azul.»",
    "resposta_correcta": "sino",
    "respostes_acceptades": [
      "sino"
    ]
  },
  {
    "id": "5è_cas-5-5_d_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Palabras que se confunden",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«Si no», separado, pone una condición: si no corres, pasará algo.",
    "pregunta": "Elige la opción correcta: «___ corres, perderás el autobús.»",
    "opcions": [
      "Si no",
      "Sino",
      "Si nó",
      "Sinó"
    ],
    "resposta_correcta": "Si no"
  },
  {
    "id": "5è_cas-5-6_d_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Relaciones entre palabras",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«Flor» es la palabra primitiva: de ella salen las derivadas «florero», «floristería» y «florecer».",
    "pregunta": "¿Cuál es la palabra primitiva de la familia de «florero», «floristería» y «florecer»?",
    "opcions": [
      "flor",
      "florero",
      "floristería",
      "florecer"
    ],
    "resposta_correcta": "flor"
  },
  {
    "id": "5è_cas-5-6_d_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Relaciones entre palabras",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Son del mismo tema (material escolar), pero no comparten raíz: forman un campo semántico, no una familia de palabras.",
    "pregunta": "«Lápiz», «goma» y «regla» forman una familia de palabras.",
    "resposta_correcta": false
  },
  {
    "id": "5è_cas-5-6_d_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Relaciones entre palabras",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El antónimo de «ordenado» se forma con el prefijo «des-»: «desordenado». «Ordenador» y «ordenar» son de la misma familia, y «organizado» es un sinónimo.",
    "pregunta": "¿Cuál es el antónimo correcto de «ordenado»?",
    "opcions": [
      "desordenado",
      "ordenador",
      "organizado",
      "ordenar"
    ],
    "resposta_correcta": "desordenado"
  },
  {
    "id": "5è_cas-5-6_d_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Relaciones entre palabras",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«Fácil» es sinónimo de «sencillo» y la frase sigue diciendo lo mismo. «Difícil» es el antónimo y «sencillez» es un nombre de la misma familia.",
    "pregunta": "¿Qué palabra puede sustituir a «sencillo» sin cambiar el significado de la frase «El examen fue sencillo»?",
    "opcions": [
      "fácil",
      "difícil",
      "largo",
      "sencillez"
    ],
    "resposta_correcta": "fácil"
  },
  {
    "id": "5è_cas-5-6_d_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Relaciones entre palabras",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "La persona que hace pan es el «panadero» (o la «panadera»), una palabra derivada de «pan» con el sufijo «-ero».",
    "pregunta": "Escribe la palabra derivada de «pan» que nombra a la persona que hace pan.",
    "resposta_correcta": "panadero",
    "respostes_acceptades": [
      "panadero",
      "panadera",
      "el panadero",
      "la panadera",
      "un panadero",
      "una panadera",
      "panadero/a",
      "panadero/panadera"
    ]
  },
  {
    "id": "5è_cas-5-6_d_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Relaciones entre palabras",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "«Grande» y «pequeño» son contrarios; «alto» y «elevado» significan lo mismo; «leche» y «lechero» comparten raíz; «leche» y «queso» son del mismo tema, pero no comparten raíz.",
    "pregunta": "Relaciona cada pareja de palabras con lo que tienen en común.",
    "parelles": [
      {
        "a": "grande / pequeño",
        "b": "Antónimos"
      },
      {
        "a": "alto / elevado",
        "b": "Sinónimos"
      },
      {
        "a": "leche / lechero",
        "b": "Misma familia de palabras"
      },
      {
        "a": "leche / queso",
        "b": "Mismo campo semántico"
      }
    ]
  },
  {
    "id": "5è_cas-5-6_d_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Relaciones entre palabras",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "El prefijo «des-» puede indicar lo contrario: hacer, deshacer.",
    "pregunta": "Escribe el antónimo de «hacer» usando un prefijo.",
    "resposta_correcta": "deshacer",
    "respostes_acceptades": [
      "deshacer"
    ]
  },
  {
    "id": "5è_cas-5-6_d_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Relaciones entre palabras",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«Hoja» tiene más de un significado: la hoja de un árbol y la hoja de un libro. Es una palabra polisémica.",
    "pregunta": "¿Qué palabra nombra una parte de una planta y también una parte de un libro?",
    "opcions": [
      "hoja",
      "tallo",
      "raíz",
      "página"
    ],
    "resposta_correcta": "hoja"
  },
  {
    "id": "5è_cas-5-7_d_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Hechos y opiniones",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Los 200 árboles se pueden contar: es un hecho. Que sea «el lugar más agradable» es lo que piensa quien habla.",
    "pregunta": "Lee: «El parque tiene 200 árboles y es el lugar más agradable del barrio». ¿Qué parte es una opinión?",
    "opcions": [
      "«es el lugar más agradable del barrio»",
      "«El parque tiene 200 árboles»",
      "Las dos partes",
      "Ninguna de las dos"
    ],
    "resposta_correcta": "«es el lugar más agradable del barrio»"
  },
  {
    "id": "5è_cas-5-7_d_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Hechos y opiniones",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Se puede comprobar con un mapa, así que es un hecho, no una opinión.",
    "pregunta": "«El mar Mediterráneo baña la costa de Cataluña» es un hecho porque se puede comprobar con un mapa.",
    "resposta_correcta": true
  },
  {
    "id": "5è_cas-5-7_d_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Hechos y opiniones",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«Deberíamos ir en bici» es una opinión, y «porque no contamina» es un hecho que la justifica.",
    "pregunta": "¿Qué frase da una opinión y la justifica con un hecho?",
    "opcions": [
      "Deberíamos ir en bici porque no contamina.",
      "La bici tiene dos ruedas.",
      "Me encanta la bici.",
      "Ayer fui en bici."
    ],
    "resposta_correcta": "Deberíamos ir en bici porque no contamina."
  },
  {
    "id": "5è_cas-5-7_d_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Hechos y opiniones",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Que un zumo sea «el más rico del mundo» no se puede comprobar: es una opinión, aunque la diga la empresa en un anuncio.",
    "pregunta": "Un anuncio dice: «¡El zumo Solbo es el más rico del mundo!». Esta frase es un hecho porque la dice la empresa que lo vende.",
    "resposta_correcta": false
  },
  {
    "id": "5è_cas-5-7_d_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Hechos y opiniones",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "Primero se da la opinión, después los hechos que la justifican («En primer lugar», «Además») y al final la conclusión («Por eso»).",
    "pregunta": "Ordena las partes de este texto de opinión.",
    "elements_ordre_correcte": [
      "Creo que el colegio necesita más árboles.",
      "En primer lugar, porque dan sombra en verano.",
      "Además, ayudan a limpiar el aire.",
      "Por eso, propongo plantar diez árboles este curso."
    ]
  },
  {
    "id": "5è_cas-5-7_d_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Hechos y opiniones",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Los 50 000 habitantes se pueden contar: es un hecho. «Es preciosa» es una valoración de quien habla: es una opinión.",
    "pregunta": "En la frase «Nuestra ciudad tiene 50 000 habitantes y es preciosa», ¿qué parte es un hecho?",
    "opcions": [
      "«tiene 50 000 habitantes»",
      "«es preciosa»",
      "Las dos partes",
      "Ninguna de las dos"
    ],
    "resposta_correcta": "«tiene 50 000 habitantes»"
  },
  {
    "id": "5è_cas-5-7_d_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Hechos y opiniones",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "Solo el hecho se puede comprobar. La opinión valora, la pregunta pide información y la petición pide que alguien haga algo.",
    "pregunta": "Relaciona cada frase con lo que expresa.",
    "parelles": [
      {
        "a": "«El museo abre a las diez.»",
        "b": "Un hecho"
      },
      {
        "a": "«Es el museo más bonito de todos.»",
        "b": "Una opinión"
      },
      {
        "a": "«¿A qué hora abre el museo?»",
        "b": "Una pregunta"
      },
      {
        "a": "«Abre la puerta, por favor.»",
        "b": "Una petición"
      }
    ]
  },
  {
    "id": "5è_cas-5-7_d_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "cas",
    "tema": "Hechos y opiniones",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Un hecho se puede comprobar. Que mucha gente diga algo o que nos guste no lo convierte en un hecho.",
    "pregunta": "¿Qué pregunta te ayuda a saber si una frase es un hecho?",
    "opcions": [
      "¿Se puede comprobar?",
      "¿Estoy de acuerdo con ella?",
      "¿Es una frase larga?",
      "¿La dice mucha gente?"
    ],
    "resposta_correcta": "¿Se puede comprobar?"
  },
  {
    "id": "5è_eng-5-1_d_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Personal identification & free time",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Free time = temps lliure. This question asks what someone likes doing when they are not at school.",
    "pregunta": "Which question asks about someone's hobbies?",
    "opcions": [
      "What do you do in your free time?",
      "How old are you?",
      "Where are you from?",
      "What's your surname?"
    ],
    "resposta_correcta": "What do you do in your free time?"
  },
  {
    "id": "5è_eng-5-1_d_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Personal identification & free time",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "We use «in» with months: in March, in July. We use «on» with days: on Monday.",
    "pregunta": "Complete: «My birthday is ___ March.» Write the missing word.",
    "resposta_correcta": "in",
    "respostes_acceptades": [
      "in"
    ]
  },
  {
    "id": "5è_eng-5-1_d_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Personal identification & free time",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "«Where are you from?» asks about your country or place of origin.",
    "pregunta": "«I'm from Catalonia» answers the question «Where are you from?».",
    "resposta_correcta": true
  },
  {
    "id": "5è_eng-5-1_d_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Personal identification & free time",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "With he/she/it the negative is «doesn't» + verb without -s: he doesn't like.",
    "pregunta": "Choose the correct negative sentence.",
    "opcions": [
      "He don't like playing video games.",
      "He doesn't like playing video games.",
      "He doesn't likes playing video games.",
      "He not like playing video games."
    ],
    "resposta_correcta": "He doesn't like playing video games."
  },
  {
    "id": "5è_eng-5-1_d_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Personal identification & free time",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "«How often» asks how many times you do something: How often do you play tennis?",
    "pregunta": "Order the words to make a question.",
    "elements_ordre_correcte": [
      "How",
      "often",
      "do",
      "you",
      "play",
      "tennis"
    ]
  },
  {
    "id": "5è_eng-5-1_d_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Personal identification & free time",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "Each question asks for a different piece of personal information.",
    "pregunta": "Match each question with the best answer.",
    "parelles": [
      {
        "a": "What's your name?",
        "b": "My name is Martí."
      },
      {
        "a": "How old are you?",
        "b": "I'm ten years old."
      },
      {
        "a": "What's your favourite sport?",
        "b": "Basketball."
      },
      {
        "a": "Have you got any pets?",
        "b": "Yes, I've got a cat."
      }
    ]
  },
  {
    "id": "5è_eng-5-1_d_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Personal identification & free time",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "We say «good at» + the -ing form: She is good at drawing.",
    "pregunta": "Complete: «Sara is good ___ drawing.» Write the missing word.",
    "resposta_correcta": "at",
    "respostes_acceptades": [
      "at"
    ]
  },
  {
    "id": "5è_eng-5-1_d_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Personal identification & free time",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "The question starts with «Have you got…?», so we answer with «I've got…».",
    "pregunta": "Choose the best answer: «Have you got any brothers or sisters?»",
    "opcions": [
      "Yes, I've got one sister.",
      "Yes, I am a sister.",
      "Yes, I like my sister.",
      "Yes, she is eleven."
    ],
    "resposta_correcta": "Yes, I've got one sister."
  },
  {
    "id": "5è_eng-5-2_d_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Places and everyday life",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "The chemist's (or pharmacy) is the shop where you buy medicine. A bakery sells bread.",
    "pregunta": "Where can you buy medicine?",
    "opcions": [
      "At the bakery",
      "At the library",
      "At the post office",
      "At the chemist's"
    ],
    "resposta_correcta": "At the chemist's"
  },
  {
    "id": "5è_eng-5-2_d_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Places and everyday life",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "«Between» = entre. «The cinema is between the bank and the park.»",
    "pregunta": "Complete: «The cinema is ___ the bank and the park.» (entre)",
    "resposta_correcta": "between",
    "respostes_acceptades": [
      "between"
    ]
  },
  {
    "id": "5è_eng-5-2_d_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Places and everyday life",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "«Opposite» means «davant de / al davant». «Al costat de» is «next to».",
    "pregunta": "«Opposite» means «al costat de».",
    "resposta_correcta": false
  },
  {
    "id": "5è_eng-5-2_d_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Places and everyday life",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Adverbs like «usually» go before the main verb, and we use «at» with times.",
    "pregunta": "Choose the correct sentence.",
    "opcions": [
      "I have usually breakfast at 8 o'clock.",
      "I usually have breakfast at 8 o'clock.",
      "I usually have breakfast in 8 o'clock.",
      "Usually I have breakfast on 8 o'clock."
    ],
    "resposta_correcta": "I usually have breakfast at 8 o'clock."
  },
  {
    "id": "5è_eng-5-2_d_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Places and everyday life",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "Each place in town has a purpose.",
    "pregunta": "Match each place with what you do there.",
    "parelles": [
      {
        "a": "Post office",
        "b": "Send a letter"
      },
      {
        "a": "Bakery",
        "b": "Buy bread"
      },
      {
        "a": "Train station",
        "b": "Catch a train"
      },
      {
        "a": "Swimming pool",
        "b": "Swim"
      }
    ]
  },
  {
    "id": "5è_eng-5-2_d_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Places and everyday life",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "A normal day: wake up, have breakfast, go to school, have dinner and go to bed.",
    "pregunta": "Put the daily routine in order.",
    "elements_ordre_correcte": [
      "Wake up",
      "Have breakfast",
      "Go to school",
      "Have dinner",
      "Go to bed"
    ]
  },
  {
    "id": "5è_eng-5-2_d_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Places and everyday life",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "To give directions we say «turn left» or «turn right».",
    "pregunta": "Complete: «Go straight on and turn ___ at the bank.»",
    "opcions": [
      "left",
      "between",
      "under",
      "near"
    ],
    "resposta_correcta": "left"
  },
  {
    "id": "5è_eng-5-2_d_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Places and everyday life",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "«Half past four» means thirty minutes after four: 4:30.",
    "pregunta": "Write the time in numbers: «It's half past four.»",
    "resposta_correcta": "4:30",
    "respostes_acceptades": [
      "4:30",
      "4.30",
      "04:30",
      "04.30",
      "16:30",
      "16.30",
      "4:30 pm",
      "4:30 am"
    ]
  },
  {
    "id": "5è_eng-5-3_d_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Present simple",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "Verbs ending in -ch, -sh, -s, -x or -o add -es with he/she/it: watch → watches.",
    "pregunta": "Complete: «My brother ___ (watch) TV every evening.» Write the verb form.",
    "resposta_correcta": "watches",
    "respostes_acceptades": [
      "watches"
    ]
  },
  {
    "id": "5è_eng-5-3_d_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Present simple",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "With he/she/it we use «Does» + verb without -s: Does your sister speak…?",
    "pregunta": "Choose the correct question.",
    "opcions": [
      "Do your sister speak English?",
      "Does your sister speaks English?",
      "Is your sister speak English?",
      "Does your sister speak English?"
    ],
    "resposta_correcta": "Does your sister speak English?"
  },
  {
    "id": "5è_eng-5-3_d_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Present simple",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Verbs ending in consonant + y change y to -ies: study → studies.",
    "pregunta": "«She studys every day» is correct.",
    "resposta_correcta": false
  },
  {
    "id": "5è_eng-5-3_d_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Present simple",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "With I/you/we/they the negative is «don't» (do not).",
    "pregunta": "Complete the negative: «We ___ go to school on Sundays.»",
    "resposta_correcta": "don't",
    "respostes_acceptades": [
      "don't",
      "do not",
      "dont"
    ]
  },
  {
    "id": "5è_eng-5-3_d_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Present simple",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Short answers repeat the auxiliary: Does he…? Yes, he does. / No, he doesn't.",
    "pregunta": "Choose the correct short answer: «Does Tom like cats?» — «Yes, he ___.»",
    "opcions": [
      "does",
      "do",
      "likes",
      "is"
    ],
    "resposta_correcta": "does"
  },
  {
    "id": "5è_eng-5-3_d_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Present simple",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "With he/she/it we add -s or -es (watches, does). With I/you/we/they the verb doesn't change (go, brush).",
    "pregunta": "Match each sentence with the verb that completes it.",
    "parelles": [
      {
        "a": "She ___ TV every evening.",
        "b": "watches"
      },
      {
        "a": "They ___ to school by bus.",
        "b": "go"
      },
      {
        "a": "My dad ___ the dishes after dinner.",
        "b": "does"
      },
      {
        "a": "I ___ my teeth twice a day.",
        "b": "brush"
      }
    ]
  },
  {
    "id": "5è_eng-5-3_d_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Present simple",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "With he/she/it, the negative is «doesn't» + verb without -s: My mum doesn't drink coffee.",
    "pregunta": "Complete: «My mum ___ (not / drink) coffee.» Write two words in the present simple.",
    "resposta_correcta": "doesn't drink",
    "respostes_acceptades": [
      "doesn't drink",
      "doesn’t drink",
      "does not drink",
      "doesnt drink"
    ]
  },
  {
    "id": "5è_eng-5-3_d_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Present simple",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "The order is: question word + does + subject + verb. Where does your father work?",
    "pregunta": "Order the words to make a question.",
    "elements_ordre_correcte": [
      "Where",
      "does",
      "your",
      "father",
      "work"
    ]
  },
  {
    "id": "5è_eng-5-4_d_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Reading short texts",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "She goes swimming «on Mondays and Wednesdays»: two days.",
    "pregunta": "How many days a week does Emma go swimming?",
    "opcions": [
      "Two",
      "One",
      "Three",
      "Five"
    ],
    "resposta_correcta": "Two",
    "text": "Hi! My name is Emma and I'm eleven years old. I live in Manchester with my mum, my dad and my little brother, Sam. On Mondays and Wednesdays I go swimming after school. On Saturdays I usually go to the library, but last Saturday it was closed, so I went to the park with my friend Olivia. I love animals: I've got two rabbits and a fish. When I grow up, I want to be a vet because I want to help sick animals. My brother Sam doesn't like animals very much. He prefers football!"
  },
  {
    "id": "5è_eng-5-4_d_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Reading short texts",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "The library was closed, so she went to the park with Olivia.",
    "pregunta": "Emma went to the library last Saturday.",
    "resposta_correcta": false,
    "text": "Hi! My name is Emma and I'm eleven years old. I live in Manchester with my mum, my dad and my little brother, Sam. On Mondays and Wednesdays I go swimming after school. On Saturdays I usually go to the library, but last Saturday it was closed, so I went to the park with my friend Olivia. I love animals: I've got two rabbits and a fish. When I grow up, I want to be a vet because I want to help sick animals. My brother Sam doesn't like animals very much. He prefers football!"
  },
  {
    "id": "5è_eng-5-4_d_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Reading short texts",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "The text says: «I want to help sick animals».",
    "pregunta": "Why does Emma want to be a vet?",
    "opcions": [
      "Because her dad is a vet and she wants to work with him",
      "Because she doesn't like school",
      "Because she wants to help sick animals",
      "Because she wants to play football"
    ],
    "resposta_correcta": "Because she wants to help sick animals",
    "text": "Hi! My name is Emma and I'm eleven years old. I live in Manchester with my mum, my dad and my little brother, Sam. On Mondays and Wednesdays I go swimming after school. On Saturdays I usually go to the library, but last Saturday it was closed, so I went to the park with my friend Olivia. I love animals: I've got two rabbits and a fish. When I grow up, I want to be a vet because I want to help sick animals. My brother Sam doesn't like animals very much. He prefers football!"
  },
  {
    "id": "5è_eng-5-4_d_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Reading short texts",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "She has got two rabbits and a fish: 2 + 1 = 3 pets.",
    "pregunta": "How many pets has Emma got?",
    "opcions": [
      "Two",
      "Three",
      "One",
      "Four"
    ],
    "resposta_correcta": "Three",
    "text": "Hi! My name is Emma and I'm eleven years old. I live in Manchester with my mum, my dad and my little brother, Sam. On Mondays and Wednesdays I go swimming after school. On Saturdays I usually go to the library, but last Saturday it was closed, so I went to the park with my friend Olivia. I love animals: I've got two rabbits and a fish. When I grow up, I want to be a vet because I want to help sick animals. My brother Sam doesn't like animals very much. He prefers football!"
  },
  {
    "id": "5è_eng-5-4_d_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Reading short texts",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Sam «doesn't like animals very much» and «prefers football».",
    "pregunta": "We can guess that Sam would prefer to play football than to look after the rabbits.",
    "resposta_correcta": true,
    "text": "Hi! My name is Emma and I'm eleven years old. I live in Manchester with my mum, my dad and my little brother, Sam. On Mondays and Wednesdays I go swimming after school. On Saturdays I usually go to the library, but last Saturday it was closed, so I went to the park with my friend Olivia. I love animals: I've got two rabbits and a fish. When I grow up, I want to be a vet because I want to help sick animals. My brother Sam doesn't like animals very much. He prefers football!"
  },
  {
    "id": "5è_eng-5-4_d_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Reading short texts",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Emma tells us her name, age, family, hobbies and her dream job: she is introducing herself.",
    "pregunta": "What is the main idea of the text?",
    "opcions": [
      "Emma explains how to look after rabbits and fish at home",
      "Emma writes about her trip to Manchester",
      "Emma introduces herself, her family and her hobbies",
      "Emma describes a football match"
    ],
    "resposta_correcta": "Emma introduces herself, her family and her hobbies",
    "text": "Hi! My name is Emma and I'm eleven years old. I live in Manchester with my mum, my dad and my little brother, Sam. On Mondays and Wednesdays I go swimming after school. On Saturdays I usually go to the library, but last Saturday it was closed, so I went to the park with my friend Olivia. I love animals: I've got two rabbits and a fish. When I grow up, I want to be a vet because I want to help sick animals. My brother Sam doesn't like animals very much. He prefers football!"
  },
  {
    "id": "5è_eng-5-4_d_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Reading short texts",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "The text says: «I went to the park with my friend Olivia».",
    "pregunta": "What is the name of Emma's friend?",
    "resposta_correcta": "Olivia",
    "respostes_acceptades": [
      "Olivia"
    ],
    "text": "Hi! My name is Emma and I'm eleven years old. I live in Manchester with my mum, my dad and my little brother, Sam. On Mondays and Wednesdays I go swimming after school. On Saturdays I usually go to the library, but last Saturday it was closed, so I went to the park with my friend Olivia. I love animals: I've got two rabbits and a fish. When I grow up, I want to be a vet because I want to help sick animals. My brother Sam doesn't like animals very much. He prefers football!"
  },
  {
    "id": "5è_eng-5-4_d_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Reading short texts",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Emma says Sam is her «little brother», so he is younger than her.",
    "pregunta": "Sam is older than Emma.",
    "resposta_correcta": false,
    "text": "Hi! My name is Emma and I'm eleven years old. I live in Manchester with my mum, my dad and my little brother, Sam. On Mondays and Wednesdays I go swimming after school. On Saturdays I usually go to the library, but last Saturday it was closed, so I went to the park with my friend Olivia. I love animals: I've got two rabbits and a fish. When I grow up, I want to be a vet because I want to help sick animals. My brother Sam doesn't like animals very much. He prefers football!"
  },
  {
    "id": "5è_eng-5-5_d_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Basic writing",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "«So» shows a result: it was raining → we stayed at home.",
    "pregunta": "Choose the connector: «It was raining, ___ we stayed at home.» (així que)",
    "resposta_correcta": "so",
    "respostes_acceptades": [
      "so"
    ]
  },
  {
    "id": "5è_eng-5-5_d_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Basic writing",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«Where do you live» is a question, so it ends with «?».",
    "pregunta": "Which sentence needs a question mark?",
    "opcions": [
      "Where do you live",
      "I live in Lleida",
      "My house is big",
      "We have a garden"
    ],
    "resposta_correcta": "Where do you live"
  },
  {
    "id": "5è_eng-5-5_d_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Basic writing",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Unlike in Catalan, English writes days, months and languages with a capital letter: Monday, March, English.",
    "pregunta": "In English, days of the week start with a capital letter: «Monday», «Tuesday».",
    "resposta_correcta": true
  },
  {
    "id": "5è_eng-5-5_d_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Basic writing",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Capital letters: the first word, the pronoun «I» and the days of the week.",
    "pregunta": "Which sentence is written correctly?",
    "opcions": [
      "on friday i play football with my friends.",
      "On Friday I play football with my friends.",
      "On friday I play football with my friends.",
      "On Friday i play football with my friends."
    ],
    "resposta_correcta": "On Friday I play football with my friends."
  },
  {
    "id": "5è_eng-5-5_d_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Basic writing",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "An email starts with a greeting, then the message, a closing and the name.",
    "pregunta": "Put the parts of an email in order.",
    "elements_ordre_correcte": [
      "Dear Anna,",
      "Thank you for your letter.",
      "See you soon,",
      "Marc"
    ]
  },
  {
    "id": "5è_eng-5-5_d_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Basic writing",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "«Because» gives a reason: why do I like pizza? Because it is delicious.",
    "pregunta": "Complete with «and», «but» or «because»: «I like pizza ___ it is delicious.»",
    "resposta_correcta": "because",
    "respostes_acceptades": [
      "because"
    ]
  },
  {
    "id": "5è_eng-5-5_d_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Basic writing",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«First» and «then» show the order of the steps.",
    "pregunta": "Complete the instructions: «First, wash the apples. ___, cut them into pieces.»",
    "opcions": [
      "Then",
      "Because",
      "But",
      "Or"
    ],
    "resposta_correcta": "Then"
  },
  {
    "id": "5è_eng-5-5_d_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Basic writing",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "«Once upon a time» starts the story, «one day» brings the problem, «then» continues and «in the end» finishes it.",
    "pregunta": "Put the story in order.",
    "elements_ordre_correcte": [
      "Once upon a time, there was a little dragon.",
      "One day, he lost his fire.",
      "Then, a girl gave him a hot pepper.",
      "In the end, he could breathe fire again."
    ]
  },
  {
    "id": "5è_eng-5-6_d_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Present continuous",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«Run» is short and ends in vowel + consonant, so the «n» doubles: «running».",
    "pregunta": "Which sentence is spelt correctly?",
    "opcions": [
      "The boy is running now.",
      "The boy is runing now.",
      "The boy is runnning now.",
      "The boy is runeing now."
    ],
    "resposta_correcta": "The boy is running now."
  },
  {
    "id": "5è_eng-5-6_d_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Present continuous",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«Usually» is for routines, so we use the present simple: «My dad usually takes the bus».",
    "pregunta": "Choose the correct option: «My dad usually ___ the bus to work.»",
    "opcions": [
      "takes",
      "is taking",
      "take",
      "taking"
    ],
    "resposta_correcta": "takes"
  },
  {
    "id": "5è_eng-5-6_d_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Present continuous",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "To make it negative, add «not» after «is»: «Tom isn't swimming» or «Tom is not swimming».",
    "pregunta": "Make it negative: «Tom is swimming.» → «Tom ___ swimming.»",
    "resposta_correcta": "isn't",
    "respostes_acceptades": [
      "isn't",
      "isn’t",
      "is not",
      "'s not",
      "’s not"
    ]
  },
  {
    "id": "5è_eng-5-6_d_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Present continuous",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "When a verb ends in -e, we drop the «e»: «make» → «making».",
    "pregunta": "«Makeing» is the correct -ing form of «make».",
    "resposta_correcta": false
  },
  {
    "id": "5è_eng-5-6_d_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Present continuous",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "«Your friends» is plural (they), so the question starts with «Are».",
    "pregunta": "Complete the question: «___ your friends playing in the park?»",
    "opcions": [
      "Are",
      "Is",
      "Do",
      "Am"
    ],
    "resposta_correcta": "Are"
  },
  {
    "id": "5è_eng-5-6_d_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Present continuous",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "«Stop» and «get» double the last consonant, «come» drops the «e» and «play» just adds -ing.",
    "pregunta": "Match each verb with its -ing form.",
    "parelles": [
      {
        "a": "stop",
        "b": "stopping"
      },
      {
        "a": "come",
        "b": "coming"
      },
      {
        "a": "play",
        "b": "playing"
      },
      {
        "a": "get",
        "b": "getting"
      }
    ]
  },
  {
    "id": "5è_eng-5-6_d_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Present continuous",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "Short answers repeat the verb «be»: Is she…? Yes, she is.",
    "pregunta": "Complete the short answer: «Is she sleeping?» — «Yes, she ___.»",
    "resposta_correcta": "is",
    "respostes_acceptades": [
      "is"
    ]
  },
  {
    "id": "5è_eng-5-6_d_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Present continuous",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "The present continuous («I'm wearing») is for now. The other sentences are about habits.",
    "pregunta": "Which sentence says what is happening now?",
    "opcions": [
      "I'm wearing my red coat.",
      "I wear a uniform at school.",
      "I get up at seven.",
      "I play chess on Mondays."
    ],
    "resposta_correcta": "I'm wearing my red coat."
  },
  {
    "id": "5è_eng-5-7_d_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Food, shopping and prices",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "We can count eggs, so we use «How many».",
    "pregunta": "Complete: «How ___ eggs do you need?»",
    "opcions": [
      "many",
      "much",
      "old",
      "often"
    ],
    "resposta_correcta": "many"
  },
  {
    "id": "5è_eng-5-7_d_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Food, shopping and prices",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "We can't count milk, so we use «How much».",
    "pregunta": "«How much milk do you want?» is correct.",
    "resposta_correcta": true
  },
  {
    "id": "5è_eng-5-7_d_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Food, shopping and prices",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "1 euro 20 + 80 cents = 2 euros.",
    "pregunta": "Bread costs one euro twenty and milk costs eighty cents. How much is it altogether?",
    "opcions": [
      "two euros",
      "one euro",
      "two euros twenty",
      "one euro eighty"
    ],
    "resposta_correcta": "two euros"
  },
  {
    "id": "5è_eng-5-7_d_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Food, shopping and prices",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "The shop assistant offers help, you ask for what you want, you get it, you ask the price and the assistant tells you.",
    "pregunta": "Put the dialogue in order.",
    "elements_ordre_correcte": [
      "Good morning. Can I help you?",
      "Yes, can I have a kilo of tomatoes, please?",
      "Here you are. Anything else?",
      "No, thanks. How much is it?",
      "It's two euros."
    ]
  },
  {
    "id": "5è_eng-5-7_d_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Food, shopping and prices",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "The «butcher's» sells meat.",
    "pregunta": "Which shop sells only meat? Complete: «The ___.»",
    "resposta_correcta": "butcher's",
    "respostes_acceptades": [
      "butcher's",
      "butchers",
      "butcher",
      "butcher’s",
      "butcher's shop",
      "the butcher's"
    ]
  },
  {
    "id": "5è_eng-5-7_d_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Food, shopping and prices",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "The «greengrocer's» sells fruit and vegetables.",
    "pregunta": "Which shop sells fruit and vegetables?",
    "opcions": [
      "The greengrocer's",
      "The butcher's",
      "The bakery",
      "The chemist's"
    ],
    "resposta_correcta": "The greengrocer's"
  },
  {
    "id": "5è_eng-5-7_d_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Food, shopping and prices",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "5 − 2 = 3. You get three euros change.",
    "pregunta": "An ice cream costs €2. You pay with a €5 note. How much change do you get, in euros?",
    "resposta_correcta": "3",
    "respostes_acceptades": [
      "3",
      "three",
      "€3",
      "3 euros",
      "three euros"
    ]
  },
  {
    "id": "5è_eng-5-7_d_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "eng",
    "tema": "Food, shopping and prices",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "We don't count «bread» in English, so we say: How much bread do you want?",
    "pregunta": "«How many bread do you want?» is correct.",
    "resposta_correcta": false
  },
  {
    "id": "5è_nat-5-1_d_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "El mètode científic",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Només ha de canviar una cosa: la llum. Tota la resta ha de ser igual, perquè si no, no sabrem què ha causat la diferència.",
    "pregunta": "La Marta vol saber si les plantes necessiten llum per créixer. Posa una planta al sol i una altra dins d'un armari. Què ha de mantenir igual a les dues plantes perquè l'experiment sigui just?",
    "opcions": [
      "La llum que reben",
      "La quantitat d'aigua, el tipus de planta i el test",
      "Res, pot canviar-ho tot",
      "Només el color del test"
    ],
    "resposta_correcta": "La quantitat d'aigua, el tipus de planta i el test"
  },
  {
    "id": "5è_nat-5-1_d_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "El mètode científic",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Si canvia la llum i també l'aigua, no sabrà quina de les dues coses ha fet créixer diferent la planta. Només ha de canviar la llum.",
    "pregunta": "Perquè l'experiment sigui just, la Marta també ha de regar menys la planta de l'armari.",
    "resposta_correcta": false
  },
  {
    "id": "5è_nat-5-1_d_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "El mètode científic",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "Pregunta, hipòtesi, experiment, recollida de dades i conclusió: són les fases del mètode científic.",
    "pregunta": "La Marta ha fet aquest experiment. Ordena els passos tal com els faria una científica.",
    "elements_ordre_correcte": [
      "Es pregunta si les plantes necessiten llum",
      "Pensa que sense llum la planta creixerà menys",
      "Posa una planta al sol i una a l'armari",
      "Mesura les plantes cada dia durant dues setmanes",
      "Conclou que la llum és necessària"
    ]
  },
  {
    "id": "5è_nat-5-1_d_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "El mètode científic",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "La variable és el que fem canviar (en aquest cas, la llum). La resta s'ha de mantenir igual.",
    "pregunta": "Com s'anomena l'única cosa que canviem a propòsit en un experiment per veure quin efecte té? Completa: «la ___».",
    "resposta_correcta": "variable",
    "respostes_acceptades": [
      "variable",
      "la variable",
      "variable independent",
      "la variable independent"
    ]
  },
  {
    "id": "5è_nat-5-1_d_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "El mètode científic",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Els resultats s'accepten encara que no confirmin la hipòtesi. Es pot repetir l'experiment o plantejar una hipòtesi nova.",
    "pregunta": "Al final de l'experiment, les dues plantes han crescut igual. Què hauria de fer la Marta?",
    "opcions": [
      "Canviar els resultats perquè coincideixin amb la hipòtesi que havia pensat",
      "Amagar els resultats",
      "Repetir l'experiment o revisar si la hipòtesi era correcta",
      "Dir que l'experiment ha estat un fracàs"
    ],
    "resposta_correcta": "Repetir l'experiment o revisar si la hipòtesi era correcta"
  },
  {
    "id": "5è_nat-5-1_d_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "El mètode científic",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "Cada instrument serveix per prendre un tipus de mesura durant un experiment.",
    "pregunta": "Relaciona cada instrument amb el que mesura.",
    "parelles": [
      {
        "a": "Balança",
        "b": "La massa"
      },
      {
        "a": "Cinta mètrica",
        "b": "La longitud"
      },
      {
        "a": "Cronòmetre",
        "b": "El temps"
      },
      {
        "a": "Proveta",
        "b": "El volum d'un líquid"
      }
    ]
  },
  {
    "id": "5è_nat-5-1_d_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "El mètode científic",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Podem mesurar quant tarda a dissoldre's el sucre. Les altres preguntes depenen del gust de cadascú.",
    "pregunta": "Quina d'aquestes preguntes es pot respondre amb un experiment?",
    "opcions": [
      "El sucre es dissol abans en aigua calenta?",
      "El color blau és més bonic que el verd?",
      "És millor el futbol que el bàsquet?",
      "Quina cançó és la més divertida?"
    ],
    "resposta_correcta": "El sucre es dissol abans en aigua calenta?"
  },
  {
    "id": "5è_nat-5-1_d_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "El mètode científic",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Una sola planta podria ser un cas especial. Amb més plantes és més fàcil veure què passa normalment.",
    "pregunta": "Mesurar cinc plantes dona resultats més fiables que mesurar-ne una de sola.",
    "resposta_correcta": true
  },
  {
    "id": "5è_nat-5-2_d_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Ecosistemes i cadenes alimentàries",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "La cadena comença per un productor (l'herba) i continua pels consumidors: el saltamartí menja herba, la granota menja saltamartins i la serp menja granotes.",
    "pregunta": "Ordena aquesta cadena alimentària començant pel productor.",
    "elements_ordre_correcte": [
      "Herba",
      "Saltamartí",
      "Granota",
      "Serp"
    ]
  },
  {
    "id": "5è_nat-5-2_d_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Ecosistemes i cadenes alimentàries",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Els factors abiòtics són els que no tenen vida: la llum, l'aigua, la temperatura, el sòl…",
    "pregunta": "Quin d'aquests elements és un factor abiòtic (sense vida) d'un ecosistema?",
    "opcions": [
      "Els fongs",
      "Els conills",
      "La temperatura",
      "Els arbres del bosc"
    ],
    "resposta_correcta": "La temperatura"
  },
  {
    "id": "5è_nat-5-2_d_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Ecosistemes i cadenes alimentàries",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Sense el seu depredador, els conills es reprodueixen i augmenten, i això també pot fer disminuir les plantes que mengen.",
    "pregunta": "Si en un bosc desapareixen les guineus, que mengen conills, el nombre de conills probablement augmentarà.",
    "resposta_correcta": true
  },
  {
    "id": "5è_nat-5-2_d_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Ecosistemes i cadenes alimentàries",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "Població: una sola espècie. Comunitat: totes les espècies juntes. Ecosistema: la comunitat més el medi.",
    "pregunta": "Relaciona cada concepte amb la seva definició.",
    "parelles": [
      {
        "a": "Ecosistema",
        "b": "Els éssers vius d'un lloc i el medi on viuen"
      },
      {
        "a": "Població",
        "b": "Individus de la mateixa espècie que viuen al mateix lloc"
      },
      {
        "a": "Hàbitat",
        "b": "El lloc on viu una espècie"
      },
      {
        "a": "Comunitat",
        "b": "Totes les poblacions que viuen en un mateix lloc"
      }
    ]
  },
  {
    "id": "5è_nat-5-2_d_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Ecosistemes i cadenes alimentàries",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "El blat és una planta: fabrica el seu propi aliment amb la llum del sol. El ratolí i el mussol són consumidors.",
    "pregunta": "En la cadena alimentària blat → ratolí → mussol, quin ésser viu és el productor?",
    "resposta_correcta": "blat",
    "respostes_acceptades": [
      "blat",
      "el blat"
    ]
  },
  {
    "id": "5è_nat-5-2_d_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Ecosistemes i cadenes alimentàries",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Les cadenes es creuen entre elles: un mateix animal pot formar part de moltes cadenes. Juntes formen una xarxa.",
    "pregunta": "Per què una xarxa tròfica representa millor un ecosistema que una sola cadena alimentària?",
    "opcions": [
      "Perquè en un ecosistema només hi ha un animal de cada tipus",
      "Perquè la majoria d'animals mengen diversos aliments i són menjats per diversos depredadors",
      "Perquè les xarxes tròfiques no tenen productors",
      "Perquè les cadenes alimentàries només existeixen al mar"
    ],
    "resposta_correcta": "Perquè la majoria d'animals mengen diversos aliments i són menjats per diversos depredadors"
  },
  {
    "id": "5è_nat-5-2_d_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Ecosistemes i cadenes alimentàries",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "La fletxa indica cap on van l'aliment i l'energia: herba → conill vol dir que el conill es menja l'herba.",
    "pregunta": "En una cadena alimentària, la fletxa va de l'ésser viu que és menjat cap al que se'l menja.",
    "resposta_correcta": true
  },
  {
    "id": "5è_nat-5-2_d_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Ecosistemes i cadenes alimentàries",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "La fletxa va del peix petit a la tonyina: la tonyina se'l menja.",
    "pregunta": "En la cadena alga → peix petit → tonyina → tauró, quin ésser viu es menja el peix petit?",
    "resposta_correcta": "tonyina",
    "respostes_acceptades": [
      "tonyina",
      "la tonyina",
      "una tonyina"
    ]
  },
  {
    "id": "5è_nat-5-3_d_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Flotabilitat i densitat",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El ferro és molt més dens que l'aigua. La fusta, el suro i una pilota buida plena d'aire són menys densos i suren.",
    "pregunta": "Tenim quatre objectes de la mateixa mida. Quin s'enfonsarà més de pressa a l'aigua?",
    "opcions": [
      "Una bola de fusta",
      "Una bola de suro",
      "Una pilota de plàstic buida",
      "Una bola de ferro"
    ],
    "resposta_correcta": "Una bola de ferro"
  },
  {
    "id": "5è_nat-5-3_d_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Flotabilitat i densitat",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Quan l'aigua es congela ocupa més volum, i per això el gel és menys dens i sura. Per això els icebergs suren.",
    "pregunta": "El gel sura a l'aigua perquè és menys dens que l'aigua líquida.",
    "resposta_correcta": true
  },
  {
    "id": "5è_nat-5-3_d_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Flotabilitat i densitat",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "El líquid més dens queda al fons (la mel), després l'aigua i a dalt el menys dens (l'oli).",
    "pregunta": "Aboquem en un got mel, aigua i oli, i esperem una estona. Ordena els líquids des del fons fins a dalt.",
    "elements_ordre_correcte": [
      "Mel",
      "Aigua",
      "Oli"
    ]
  },
  {
    "id": "5è_nat-5-3_d_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Flotabilitat i densitat",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "La massa és la mateixa, però la forma de vaixell aparta molta més aigua i l'empenta cap amunt és prou gran per fer-la surar.",
    "pregunta": "Fem un vaixell amb una bola de plastilina que s'enfonsava. Per què ara sura?",
    "opcions": [
      "Perquè la plastilina ha perdut pes en canviar de forma",
      "Perquè la plastilina ha canviat de material",
      "Perquè l'aigua s'ha tornat més densa",
      "Perquè la forma de vaixell desplaça més aigua i l'aigua l'empeny més cap amunt"
    ],
    "resposta_correcta": "Perquè la forma de vaixell desplaça més aigua i l'aigua l'empeny més cap amunt"
  },
  {
    "id": "5è_nat-5-3_d_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Flotabilitat i densitat",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "No depèn de la mida sinó de la densitat: el tronc gran sura perquè la fusta és menys densa que l'aigua, i l'agulla d'acer s'enfonsa.",
    "pregunta": "Un tronc d'arbre molt gran s'enfonsa més fàcilment que una agulla petita.",
    "resposta_correcta": false
  },
  {
    "id": "5è_nat-5-3_d_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Flotabilitat i densitat",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "L'aigua fa una empenta cap amunt sobre tot el que hi posem. Si l'empenta és més gran que el pes, l'objecte sura.",
    "pregunta": "Escriu el nom de la força cap amunt que fa l'aigua sobre els objectes que hi posem. Completa: «l'___».",
    "resposta_correcta": "empenta",
    "respostes_acceptades": [
      "empenta",
      "empenyiment",
      "l'empenta",
      "la força d'empenta",
      "empenta de l'aigua"
    ]
  },
  {
    "id": "5è_nat-5-3_d_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Flotabilitat i densitat",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Ocupen el mateix espai, però el de 500 g té més matèria: és més dens.",
    "pregunta": "Dos cubs tenen la mateixa mida. Un té una massa de 200 g i l'altre, de 500 g. Quin és més dens?",
    "opcions": [
      "El de 500 g",
      "El de 200 g",
      "Tots dos igual",
      "No es pot saber"
    ],
    "resposta_correcta": "El de 500 g"
  },
  {
    "id": "5è_nat-5-3_d_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Flotabilitat i densitat",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "L'aigua del mar té sal i és més densa. Per això ens empeny més i surem més fàcilment.",
    "pregunta": "És més fàcil surar en una piscina d'aigua dolça que al mar.",
    "resposta_correcta": false
  },
  {
    "id": "5è_nat-5-4_d_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "El cos humà: funcions vitals",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "L'aire entra pel nas, passa per la faringe i la tràquea, es divideix en els bronquis i arriba als pulmons.",
    "pregunta": "Ordena el camí que fa l'aire quan respirem.",
    "elements_ordre_correcte": [
      "Nas",
      "Faringe",
      "Tràquea",
      "Bronquis",
      "Pulmons"
    ]
  },
  {
    "id": "5è_nat-5-4_d_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "El cos humà: funcions vitals",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El cor és un múscul que es contreu i bombeja la sang per les artèries cap a tot el cos.",
    "pregunta": "Quin òrgan bombeja la sang perquè arribi a tot el cos?",
    "opcions": [
      "El cor",
      "Els pulmons",
      "El fetge",
      "Els ronyons"
    ],
    "resposta_correcta": "El cor"
  },
  {
    "id": "5è_nat-5-4_d_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "El cos humà: funcions vitals",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Els ronyons formen part de l'aparell excretor: netegen la sang i fabriquen l'orina.",
    "pregunta": "Els ronyons filtren la sang i en treuen les substàncies de rebuig, que surten amb l'orina.",
    "resposta_correcta": true
  },
  {
    "id": "5è_nat-5-4_d_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "El cos humà: funcions vitals",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "Cada òrgan treballa dins d'un aparell o sistema que fa una funció del cos.",
    "pregunta": "Relaciona cada òrgan amb l'aparell o sistema al qual pertany.",
    "parelles": [
      {
        "a": "Estómac",
        "b": "Aparell digestiu"
      },
      {
        "a": "Pulmons",
        "b": "Aparell respiratori"
      },
      {
        "a": "Cor",
        "b": "Aparell circulatori"
      },
      {
        "a": "Cervell",
        "b": "Sistema nerviós"
      }
    ]
  },
  {
    "id": "5è_nat-5-4_d_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "El cos humà: funcions vitals",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Notar la calor (estímul) i apartar la mà (resposta) forma part de la funció de relació.",
    "pregunta": "Toques una olla calenta i retires la mà de cop. Quina funció vital està actuant?",
    "opcions": [
      "La nutrició",
      "La relació",
      "La reproducció",
      "La digestió"
    ],
    "resposta_correcta": "La relació"
  },
  {
    "id": "5è_nat-5-4_d_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "El cos humà: funcions vitals",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "L'aparell respiratori capta l'oxigen i el circulatori el reparteix per tot el cos a través de la sang.",
    "pregunta": "La sang porta l'oxigen dels pulmons a totes les cèl·lules del cos.",
    "resposta_correcta": true
  },
  {
    "id": "5è_nat-5-4_d_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "El cos humà: funcions vitals",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Quan fem exercici, els músculs necessiten més oxigen i nutrients. El cor bombeja més sang perquè hi arribin.",
    "pregunta": "Per què el cor batega més de pressa quan corres?",
    "opcions": [
      "Perquè els músculs necessiten més oxigen",
      "Perquè els pulmons deixen de treballar",
      "Perquè hi ha menys sang al cos",
      "Perquè els ossos pesen més"
    ],
    "resposta_correcta": "Perquè els músculs necessiten més oxigen"
  },
  {
    "id": "5è_nat-5-4_d_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "El cos humà: funcions vitals",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "La boca tritura els aliments, l'esòfag els porta a l'estómac, a l'intestí prim s'absorbeixen els nutrients i l'intestí gros prepara les restes.",
    "pregunta": "Ordena el camí que fan els aliments dins del cos.",
    "elements_ordre_correcte": [
      "Boca",
      "Esòfag",
      "Estómac",
      "Intestí prim",
      "Intestí gros"
    ]
  },
  {
    "id": "5è_nat-5-5_d_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Canvis reversibles i irreversibles",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "Si la matèria pot tornar a ser com era, el canvi és reversible. Si es forma una substància nova, és irreversible.",
    "pregunta": "Relaciona cada canvi amb el que en podem dir.",
    "parelles": [
      {
        "a": "Fondre xocolata",
        "b": "Si la refredem, torna a ser sòlida"
      },
      {
        "a": "Coure un pastís",
        "b": "La massa ja no pot tornar a ser crua"
      },
      {
        "a": "Congelar suc",
        "b": "Si l'escalfem, torna a ser líquid"
      },
      {
        "a": "Cremar un full de paper",
        "b": "Es converteix en cendra i fum"
      }
    ]
  },
  {
    "id": "5è_nat-5-5_d_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Canvis reversibles i irreversibles",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Quan l'aigua s'evapora, el sucre queda al fons. Per això dissoldre és un canvi reversible.",
    "pregunta": "Dissolem sucre en aigua. Com podríem tornar a obtenir el sucre?",
    "opcions": [
      "Remenant-ho molt de pressa",
      "Afegint-hi més aigua",
      "Escalfant l'aigua fins que s'evapori",
      "No es pot recuperar de cap manera"
    ],
    "resposta_correcta": "Escalfant l'aigua fins que s'evapori"
  },
  {
    "id": "5è_nat-5-5_d_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Canvis reversibles i irreversibles",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "La poma reacciona amb l'oxigen de l'aire i es formen substàncies noves: no tornarà a ser blanca.",
    "pregunta": "Quan una poma tallada es torna marró, es produeix un canvi irreversible.",
    "resposta_correcta": true
  },
  {
    "id": "5è_nat-5-5_d_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Canvis reversibles i irreversibles",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "Quan l'aigua líquida s'escalfa i passa a vapor parlem d'evaporació (o d'ebullició si bull). És un canvi reversible.",
    "pregunta": "Com s'anomena el canvi d'estat de l'aigua quan passa de líquid a gas?",
    "resposta_correcta": "Evaporació",
    "respostes_acceptades": [
      "Evaporació",
      "evaporacio",
      "l'evaporació",
      "vaporització",
      "ebullició"
    ]
  },
  {
    "id": "5è_nat-5-5_d_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Canvis reversibles i irreversibles",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "La llet agra conté substàncies noves que fabriquen els microorganismes. Els altres canvis no creen cap substància nova.",
    "pregunta": "Quin d'aquests canvis forma una substància nova?",
    "opcions": [
      "Un tros de gel que es fon",
      "Una ampolla de llet que es fa malbé i es torna agra",
      "Un vidre que s'entela amb l'alè",
      "Un full de paper que es doblega per la meitat"
    ],
    "resposta_correcta": "Una ampolla de llet que es fa malbé i es torna agra"
  },
  {
    "id": "5è_nat-5-5_d_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Canvis reversibles i irreversibles",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Els trossos continuen sent vidre: no es forma cap substància nova. Canvia la forma, no el material.",
    "pregunta": "Quan trenquem un got de vidre es forma una substància nova.",
    "resposta_correcta": false
  },
  {
    "id": "5è_nat-5-5_d_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Canvis reversibles i irreversibles",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Es forma una substància nova, el diòxid de carboni, que és un gas. És un canvi químic.",
    "pregunta": "Quan barregem vinagre i bicarbonat surten moltes bombolles. Què són?",
    "opcions": [
      "Un gas nou que s'ha format",
      "Aigua que està bullint",
      "Aire que hi havia dins del vinagre",
      "Sal que s'està dissolent"
    ],
    "resposta_correcta": "Un gas nou que s'ha format"
  },
  {
    "id": "5è_nat-5-5_d_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Canvis reversibles i irreversibles",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "Primer el gel es fon i es torna líquid. Si continuem escalfant, l'aigua es torna vapor.",
    "pregunta": "Traiem aigua congelada del congelador i l'escalfem molt. Ordena com la veiem.",
    "elements_ordre_correcte": [
      "Gel",
      "Aigua líquida",
      "Vapor d'aigua"
    ]
  },
  {
    "id": "5è_nat-5-6_d_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Salut emocional i relacions",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Ser assertiu és dir el que penses o necessites amb respecte. Insultar o amenaçar és agressiu, i callar o amagar-se és passiu. Si continua tot i així, explica-ho a un adult de confiança.",
    "pregunta": "Un company et demana cada dia el teu entrepà i tu no l'hi vols donar. Quina resposta és assertiva?",
    "opcions": [
      "«No vull donar-te el meu entrepà. M'agradaria que no me'l demanessis més.»",
      "«Ets un pesat! Deixa'm en pau o te'n recordaràs!»",
      "Donar-li l'entrepà cada dia i no dir-ne res a ningú",
      "Amagar l'entrepà a la motxilla perquè no el vegi"
    ],
    "resposta_correcta": "«No vull donar-te el meu entrepà. M'agradaria que no me'l demanessis més.»"
  },
  {
    "id": "5è_nat-5-6_d_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Salut emocional i relacions",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Si veus un cas d'assetjament, explica'l a un adult de confiança: no ets un xivato, estàs ajudant. Si ningú no diu res, l'assetjament pot continuar.",
    "pregunta": "Si veus que un company insulta i deixa de banda un altre cada dia, el millor és no dir res perquè no és problema teu.",
    "resposta_correcta": false
  },
  {
    "id": "5è_nat-5-6_d_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Salut emocional i relacions",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "És assetjament quan algú fa mal a una persona una vegada i una altra. Una discussió que s'arregla no ho és. Si alguna cosa et fa sentir malament, encara que no sigui assetjament, també pots explicar-ho a un adult de confiança.",
    "pregunta": "Quina d'aquestes situacions és assetjament?",
    "opcions": [
      "Un grup es riu cada dia d'un nen i no el deixa jugar",
      "Dos amics discuteixen per un joc i després fan les paus",
      "Un company no vol fer un treball amb tu una vegada",
      "Un amic guanya una partida i ho celebra"
    ],
    "resposta_correcta": "Un grup es riu cada dia d'un nen i no el deixa jugar"
  },
  {
    "id": "5è_nat-5-6_d_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Salut emocional i relacions",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "En Pau calla el que pensa (passiu), la Laia crida i fa mal (agressiu) i l'Hugo diu el que vol amb respecte (assertiu).",
    "pregunta": "Relaciona cada situació amb la manera d'actuar.",
    "parelles": [
      {
        "a": "En Pau diu «val, el que vulguis» encara que no li agrada el pla",
        "b": "Passiu"
      },
      {
        "a": "La Laia crida «ets un pesat!» i dona un cop de porta",
        "b": "Agressiu"
      },
      {
        "a": "L'Hugo diu «ara no em ve de gust jugar, potser després»",
        "b": "Assertiu"
      }
    ]
  },
  {
    "id": "5è_nat-5-6_d_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Salut emocional i relacions",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Les emocions ens donen informació. La por ens avisa que hi pot haver un perill i ens ajuda a protegir-nos.",
    "pregunta": "Per què és útil sentir por?",
    "opcions": [
      "Perquè ens avisa que hi pot haver un perill",
      "Perquè ens ajuda a aprendre més ràpid",
      "Perquè ens fa oblidar les coses dolentes",
      "Perquè ens fa sentir sempre més valents"
    ],
    "resposta_correcta": "Perquè ens avisa que hi pot haver un perill"
  },
  {
    "id": "5è_nat-5-6_d_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Salut emocional i relacions",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Enfadar-se una estona pot passar. El que compta en una amistat sana és que, al final, l'altre respecti la teva decisió.",
    "pregunta": "Si un amic s'enfada una estona perquè li has dit que no, vol dir que la vostra amistat no és sana.",
    "resposta_correcta": false
  },
  {
    "id": "5è_nat-5-6_d_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Salut emocional i relacions",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Qui té empatia reconeix el que sent l'altra persona i l'escolta, sense treure-hi importància.",
    "pregunta": "La Nora està trista perquè ha perdut la final. Quina frase mostra més empatia?",
    "opcions": [
      "«Entenc que estiguis trista. Vols que en parlem?»",
      "«No ploris, que només era un partit de no res.»",
      "«Ja et vaig dir que l'altre equip era millor.»",
      "«Doncs jo l'any passat vaig guanyar la final.»"
    ],
    "resposta_correcta": "«Entenc que estiguis trista. Vols que en parlem?»"
  },
  {
    "id": "5è_nat-5-6_d_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Salut emocional i relacions",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "L'empatia ens ajuda a comprendre els altres i a tenir bones relacions.",
    "pregunta": "Com s'anomena la capacitat d'entendre què sent una altra persona i posar-nos al seu lloc?",
    "resposta_correcta": "empatia",
    "respostes_acceptades": [
      "empatia",
      "l'empatia",
      "l’empatia"
    ]
  },
  {
    "id": "5è_nat-5-7_d_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Internet segura i ús responsable",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El que publiques es pot copiar i guardar, i és difícil fer-ho desaparèixer del tot.",
    "pregunta": "Què vol dir que tot el que publiques a internet «deixa rastre»?",
    "opcions": [
      "Que pot quedar guardat i ser difícil d'esborrar",
      "Que s'esborra sol al cap d'un dia",
      "Que només ho poden veure els teus amics",
      "Que només es veu mentre estàs connectat"
    ],
    "resposta_correcta": "Que pot quedar guardat i ser difícil d'esborrar"
  },
  {
    "id": "5è_nat-5-7_d_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Internet segura i ús responsable",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "A internet no pots saber qui hi ha de debò a l'altra banda: qualsevol pot mentir sobre l'edat o el nom.",
    "pregunta": "Si una persona desconeguda que t'escriu per internet diu que té 11 anys, segur que és veritat.",
    "resposta_correcta": false
  },
  {
    "id": "5è_nat-5-7_d_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Internet segura i ús responsable",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Per saber si una notícia és certa, cal buscar-la en llocs fiables. Les visualitzacions o una foto no ho demostren.",
    "pregunta": "Quina és la millor manera de saber si una notícia que t'ha arribat per missatge és certa?",
    "opcions": [
      "Buscar-la en llocs fiables i preguntar a un adult",
      "Creure-la si té moltes visualitzacions",
      "Reenviar-la ràpidament a tothom",
      "Creure-la si porta una foto"
    ],
    "resposta_correcta": "Buscar-la en llocs fiables i preguntar a un adult"
  },
  {
    "id": "5è_nat-5-7_d_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Internet segura i ús responsable",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "La llum de la pantalla i l'activitat del joc o del vídeo fan que costi més adormir-se.",
    "pregunta": "Per què no és bo fer servir pantalles just abans d'anar a dormir?",
    "opcions": [
      "Perquè fan que costi més adormir-se",
      "Perquè la pantalla s'escalfa massa",
      "Perquè gasten molta bateria",
      "Perquè de nit internet va més lent"
    ],
    "resposta_correcta": "Perquè fan que costi més adormir-se"
  },
  {
    "id": "5è_nat-5-7_d_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Internet segura i ús responsable",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "La imatge d'una persona també és una dada personal: si no et dona permís, no la pots publicar.",
    "pregunta": "Un amic et demana que no publiquis una foto on surt ell, però a tu t'agrada molt. La pots publicar igualment.",
    "resposta_correcta": false
  },
  {
    "id": "5è_nat-5-7_d_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Internet segura i ús responsable",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "Una contrasenya és més segura si, a més de lletres i números, porta símbols com $, ! o #.",
    "pregunta": "Quin tipus de caràcters, a més de lletres i números, fan més segura una contrasenya?",
    "resposta_correcta": "símbols",
    "respostes_acceptades": [
      "símbols",
      "els símbols",
      "símbol",
      "signes",
      "els signes",
      "caràcters especials",
      "els caràcters especials",
      "símbols especials",
      "signes especials"
    ]
  },
  {
    "id": "5è_nat-5-7_d_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Internet segura i ús responsable",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Alguns programes porten virus o roben dades. Cal que un adult comprovi si és de confiança.",
    "pregunta": "Una web et proposa instal·lar un programa gratuït que no coneixes. Què és millor fer?",
    "opcions": [
      "Preguntar-ho a un adult abans d'instal·lar-lo",
      "Instal·lar-lo de seguida perquè és gratuït",
      "Passar l'enllaç als amics perquè el provin ells",
      "Instal·lar-lo i esborrar-lo si no t'agrada"
    ],
    "resposta_correcta": "Preguntar-ho a un adult abans d'instal·lar-lo"
  },
  {
    "id": "5è_nat-5-7_d_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "nat",
    "tema": "Internet segura i ús responsable",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "La intel·ligència artificial pot imitar cares i veus. Per això cal comprovar d'on ve un vídeo abans de creure'l.",
    "pregunta": "Un vídeo on surt una persona famosa pot ser fals i estar fet amb intel·ligència artificial.",
    "resposta_correcta": true
  },
  {
    "id": "5è_soc-5-1_d_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "La Terra com a sistema",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "La hidrosfera és tota l'aigua de la Terra: mars, rius, llacs, aigües subterrànies i gel.",
    "pregunta": "Un riu porta aigua des de la muntanya fins al mar. De quina part de la Terra forma part l'aigua del riu?",
    "opcions": [
      "L'atmosfera",
      "La geosfera",
      "La biosfera, perquè hi viuen peixos",
      "La hidrosfera"
    ],
    "resposta_correcta": "La hidrosfera"
  },
  {
    "id": "5è_soc-5-1_d_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "La Terra com a sistema",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "L'aigua dels núvols (atmosfera) cau en forma de pluja i arriba als rius i al mar (hidrosfera). És part del cicle de l'aigua.",
    "pregunta": "Quan plou, l'aigua passa de l'atmosfera a la hidrosfera.",
    "resposta_correcta": true
  },
  {
    "id": "5è_soc-5-1_d_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "La Terra com a sistema",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "El sol escalfa el mar i l'aigua s'evapora; el vapor es condensa en núvols; cau com a pluja o neu i torna al mar pels rius.",
    "pregunta": "Ordena les etapes del cicle de l'aigua començant pel mar.",
    "elements_ordre_correcte": [
      "Evaporació",
      "Condensació",
      "Precipitació",
      "Escolament cap al mar"
    ]
  },
  {
    "id": "5è_soc-5-1_d_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "La Terra com a sistema",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "Les activitats humanes poden alterar qualsevol part del sistema Terra.",
    "pregunta": "Relaciona cada fet amb la part de la Terra que es veu més afectada.",
    "parelles": [
      {
        "a": "El fum d'una fàbrica",
        "b": "Atmosfera"
      },
      {
        "a": "Un vessament de petroli al mar",
        "b": "Hidrosfera"
      },
      {
        "a": "L'extinció d'una espècie",
        "b": "Biosfera"
      },
      {
        "a": "Una mina a cel obert",
        "b": "Geosfera"
      }
    ]
  },
  {
    "id": "5è_soc-5-1_d_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "La Terra com a sistema",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Les arrels de les plantes subjecten el sòl. Quan desapareixen, la pluja l'arrossega: la biosfera i la geosfera estan connectades.",
    "pregunta": "Un incendi crema un bosc. Per què augmenta el perill que hi hagi esllavissades de terra quan plogui?",
    "opcions": [
      "Perquè el foc fa ploure més",
      "Perquè les cendres atreuen la pluja i els núvols cap al bosc cremat",
      "Perquè els animals han marxat",
      "Perquè sense arrels que el subjectin, el sòl és arrossegat per l'aigua"
    ],
    "resposta_correcta": "Perquè sense arrels que el subjectin, el sòl és arrossegat per l'aigua"
  },
  {
    "id": "5è_soc-5-1_d_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "La Terra com a sistema",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Les erupcions llancen cendres i gasos molt amunt. Fan de pantalla a la llum del sol i poden refredar el clima uns mesos o anys: la geosfera afecta l'atmosfera.",
    "pregunta": "Les cendres i els gasos d'una gran erupció volcànica poden arribar a l'atmosfera i refredar el clima durant un temps.",
    "resposta_correcta": true
  },
  {
    "id": "5è_soc-5-1_d_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "La Terra com a sistema",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "L'arbre és un ésser viu (biosfera) i la roca és de la geosfera.",
    "pregunta": "Les arrels d'un arbre van trencant una roca a poc a poc. Quines dues parts de la Terra hi intervenen?",
    "opcions": [
      "La biosfera i la geosfera",
      "L'atmosfera i la hidrosfera",
      "La hidrosfera i la geosfera",
      "La biosfera i l'atmosfera"
    ],
    "resposta_correcta": "La biosfera i la geosfera"
  },
  {
    "id": "5è_soc-5-1_d_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "La Terra com a sistema",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "Quan respirem agafem oxigen de l'aire i traiem diòxid de carboni.",
    "pregunta": "Quin gas de l'atmosfera necessiten els animals per respirar?",
    "resposta_correcta": "oxigen",
    "respostes_acceptades": [
      "oxigen",
      "l'oxigen",
      "l’oxigen",
      "O2"
    ]
  },
  {
    "id": "5è_soc-5-2_d_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "El clima i les dades meteorològiques",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "Les estacions meteorològiques tenen aquests instruments per recollir dades cada dia.",
    "pregunta": "Relaciona cada instrument meteorològic amb el que mesura.",
    "parelles": [
      {
        "a": "Termòmetre",
        "b": "La temperatura"
      },
      {
        "a": "Pluviòmetre",
        "b": "La quantitat de pluja"
      },
      {
        "a": "Anemòmetre",
        "b": "La velocitat del vent"
      },
      {
        "a": "Penell",
        "b": "La direcció del vent"
      }
    ]
  },
  {
    "id": "5è_soc-5-2_d_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "El clima i les dades meteorològiques",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El clima mediterrani té estius calorosos i secs, hiverns suaus i les pluges sobretot a la tardor i la primavera.",
    "pregunta": "Com és el clima mediterrani, el de la major part de Catalunya?",
    "opcions": [
      "Estius calorosos i secs i hiverns suaus",
      "Fred tot l'any i molta neu",
      "Calor i pluja cada dia de l'any",
      "Estius freds i plujosos i hiverns molt calorosos"
    ],
    "resposta_correcta": "Estius calorosos i secs i hiverns suaus"
  },
  {
    "id": "5è_soc-5-2_d_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "El clima i les dades meteorològiques",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "Comparant totes les dades, la més alta és 17 °C.",
    "pregunta": "Durant una setmana, les temperatures màximes han estat 14, 16, 15, 13, 17, 16 i 14 °C. Quina ha estat la temperatura màxima més alta de la setmana?",
    "resposta_correcta": "17",
    "respostes_acceptades": [
      "17",
      "17 °C",
      "17°C",
      "17 graus"
    ]
  },
  {
    "id": "5è_soc-5-2_d_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "El clima i les dades meteorològiques",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Un sol dia és temps atmosfèric. El clima es calcula amb les dades de molts anys: a Barcelona els estius són més aviat secs.",
    "pregunta": "Un dia de pluja a l'agost a Barcelona vol dir que el clima de Barcelona és plujós a l'estiu.",
    "resposta_correcta": false
  },
  {
    "id": "5è_soc-5-2_d_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "El clima i les dades meteorològiques",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Com més altitud, més baixa és la temperatura (uns 6 °C menys per cada 1.000 m).",
    "pregunta": "Per què a dalt d'una muntanya alta fa més fred que a la vall?",
    "opcions": [
      "Perquè a dalt hi arriba menys llum del sol",
      "Perquè a les muntanyes sempre plou",
      "Perquè la vall és més a prop del mar",
      "Perquè la temperatura baixa quan pugem d'altitud"
    ],
    "resposta_correcta": "Perquè la temperatura baixa quan pugem d'altitud"
  },
  {
    "id": "5è_soc-5-2_d_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "El clima i les dades meteorològiques",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "La pluja es mesura en mil·límetres (mm). 1 mm de pluja vol dir 1 litre d'aigua per cada metre quadrat.",
    "pregunta": "En quina unitat mesurem la pluja que cau? Escriu el símbol. (Pista: 1 ___ = 1 litre per metre quadrat)",
    "resposta_correcta": "mm",
    "respostes_acceptades": [
      "mm",
      "mil·límetres",
      "mil·límetre",
      "milímetres",
      "l/m²",
      "litres per metre quadrat"
    ]
  },
  {
    "id": "5è_soc-5-2_d_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "El clima i les dades meteorològiques",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "En un climograma, les barres indiquen la precipitació de cada mes i la línia, la temperatura.",
    "pregunta": "En un climograma, què solen representar les barres?",
    "opcions": [
      "La precipitació de cada mes",
      "La temperatura de cada mes",
      "La velocitat del vent",
      "Les hores de sol de cada dia"
    ],
    "resposta_correcta": "La precipitació de cada mes"
  },
  {
    "id": "5è_soc-5-2_d_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "El clima i les dades meteorològiques",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "L'aigua del mar es refreda més a poc a poc que la terra i suavitza la temperatura de la costa.",
    "pregunta": "El mar fa que els hiverns siguin més suaus a la costa que a l'interior.",
    "resposta_correcta": true
  },
  {
    "id": "5è_soc-5-3_d_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "L'organització política de l'Estat espanyol",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El rei és el cap de l'Estat, però les lleis les aproven les Corts, elegides per la ciutadania.",
    "pregunta": "Quina forma de govern té l'Estat espanyol segons la Constitució?",
    "opcions": [
      "Una república presidencialista",
      "Una dictadura",
      "Una monarquia absoluta",
      "Una monarquia parlamentària"
    ],
    "resposta_correcta": "Una monarquia parlamentària"
  },
  {
    "id": "5è_soc-5-3_d_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "L'organització política de l'Estat espanyol",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "La Constitució es va aprovar en referèndum el 6 de desembre de 1978.",
    "pregunta": "En quin any es va aprovar la Constitució espanyola actual?",
    "resposta_correcta": "1978",
    "respostes_acceptades": [
      "1978",
      "l'any 1978",
      "any 1978"
    ]
  },
  {
    "id": "5è_soc-5-3_d_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "L'organització política de l'Estat espanyol",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "Cada nivell de govern s'ocupa d'un territori: municipi, comarca, comunitat autònoma o Estat.",
    "pregunta": "Relaciona cada institució amb el territori que governa.",
    "parelles": [
      {
        "a": "Ajuntament",
        "b": "El municipi"
      },
      {
        "a": "Generalitat",
        "b": "Catalunya"
      },
      {
        "a": "Govern d'Espanya",
        "b": "L'Estat espanyol"
      },
      {
        "a": "Consell comarcal",
        "b": "La comarca"
      }
    ]
  },
  {
    "id": "5è_soc-5-3_d_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "L'organització política de l'Estat espanyol",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "La ciutadania elegeix els diputats del Parlament, i són els diputats els que voten el president o presidenta.",
    "pregunta": "El president o presidenta de la Generalitat és elegit directament per la ciutadania en unes eleccions.",
    "resposta_correcta": false
  },
  {
    "id": "5è_soc-5-3_d_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "L'organització política de l'Estat espanyol",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "Un municipi forma part d'una comarca, la comarca d'una comunitat autònoma i la comunitat de l'Estat.",
    "pregunta": "Ordena aquests territoris del més petit al més gran.",
    "elements_ordre_correcte": [
      "Municipi",
      "Comarca",
      "Comunitat autònoma",
      "Estat"
    ]
  },
  {
    "id": "5è_soc-5-3_d_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "L'organització política de l'Estat espanyol",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "Barcelona, Girona, Lleida i Tarragona.",
    "pregunta": "Quantes províncies té Catalunya?",
    "resposta_correcta": "4",
    "respostes_acceptades": [
      "4",
      "quatre",
      "4 províncies",
      "quatre províncies"
    ]
  },
  {
    "id": "5è_soc-5-3_d_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "L'organització política de l'Estat espanyol",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "El Parlament fa les lleis, el Govern les aplica i els jutges i jutgesses decideixen si s'han complert.",
    "pregunta": "Relaciona cada poder de l'Estat amb la seva funció.",
    "parelles": [
      {
        "a": "Poder legislatiu",
        "b": "Fer les lleis"
      },
      {
        "a": "Poder executiu",
        "b": "Governar i aplicar les lleis"
      },
      {
        "a": "Poder judicial",
        "b": "Jutjar qui no compleix les lleis"
      }
    ]
  },
  {
    "id": "5è_soc-5-3_d_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "L'organització política de l'Estat espanyol",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Les Corts Generals són el parlament de l'Estat espanyol i tenen dues cambres: el Congrés i el Senat.",
    "pregunta": "Les Corts Generals estan formades pel Congrés dels Diputats i el Senat.",
    "resposta_correcta": true
  },
  {
    "id": "5è_soc-5-4_d_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "Grans etapes de la Història",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Amb l'escriptura comencen els documents escrits, i per això diem que comença la Història.",
    "pregunta": "Quin fet marca el final de la Prehistòria i el començament de l'Edat antiga?",
    "opcions": [
      "El descobriment d'Amèrica",
      "La invenció de la impremta",
      "La Revolució Francesa",
      "La invenció de l'escriptura"
    ],
    "resposta_correcta": "La invenció de l'escriptura"
  },
  {
    "id": "5è_soc-5-4_d_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "Grans etapes de la Història",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "Cada etapa té fets característics que ens ajuden a situar-la a l'eix cronològic.",
    "pregunta": "Relaciona cada fet amb l'etapa històrica en què va passar.",
    "parelles": [
      {
        "a": "Les pintures de les coves",
        "b": "Prehistòria"
      },
      {
        "a": "La fundació de Tàrraco pels romans",
        "b": "Edat antiga"
      },
      {
        "a": "La construcció de monestirs romànics",
        "b": "Edat mitjana"
      },
      {
        "a": "L'arribada de Colom a Amèrica",
        "b": "Edat moderna"
      }
    ]
  },
  {
    "id": "5è_soc-5-4_d_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "Grans etapes de la Història",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "El 1492 és la data que se sol fer servir per separar l'Edat mitjana de l'Edat moderna.",
    "pregunta": "El descobriment d'Amèrica, l'any 1492, es fa servir per marcar el començament de l'Edat moderna.",
    "resposta_correcta": true
  },
  {
    "id": "5è_soc-5-4_d_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "Grans etapes de la Història",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "2000 − 1492 = 508 anys.",
    "pregunta": "Quants anys han passat des de l'any 1492 fins al 2000?",
    "resposta_correcta": "508",
    "respostes_acceptades": [
      "508",
      "508 anys"
    ]
  },
  {
    "id": "5è_soc-5-4_d_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "Grans etapes de la Història",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Les fonts materials són objectes: eines, monedes, edificis, ceràmica… El diari és una font escrita i els records, fonts orals.",
    "pregunta": "Quina d'aquestes fonts històriques és una font material?",
    "opcions": [
      "Un diari escrit per un soldat",
      "El record que explica una àvia",
      "Una cançó popular transmesa de boca en boca",
      "Una moneda romana trobada en una excavació"
    ],
    "resposta_correcta": "Una moneda romana trobada en una excavació"
  },
  {
    "id": "5è_soc-5-4_d_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "Grans etapes de la Història",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "Piràmides (fa uns 4.500 anys), Tàrraco (segle III aC), inici de la Sagrada Família (1882) i arribada a la Lluna (1969).",
    "pregunta": "Ordena aquests fets de més antic a més recent.",
    "elements_ordre_correcte": [
      "Construcció de les piràmides d'Egipte",
      "Fundació de Tàrraco pels romans",
      "Construcció de la Sagrada Família (inici)",
      "Arribada de l'ésser humà a la Lluna"
    ]
  },
  {
    "id": "5è_soc-5-4_d_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "Grans etapes de la Història",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "Del 1701 al 1800 és el segle XVIII. Per tant, el 1714 és del segle XVIII.",
    "pregunta": "A quin segle pertany l'any 1714? Escriu-lo en números romans.",
    "resposta_correcta": "XVIII",
    "respostes_acceptades": [
      "XVIII",
      "segle XVIII",
      "el segle XVIII",
      "s. XVIII"
    ]
  },
  {
    "id": "5è_soc-5-4_d_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "Grans etapes de la Història",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Abans de la impremta de Gutenberg, a Europa la majoria de llibres es copiaven a mà.",
    "pregunta": "Quin invent del segle XV va permetre fer llibres molt més de pressa?",
    "opcions": [
      "La impremta",
      "L'ordinador",
      "La màquina de vapor",
      "El telèfon"
    ],
    "resposta_correcta": "La impremta"
  },
  {
    "id": "5è_soc-5-5_d_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "Institucions i alfabetització cívica",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "El Parlament, format pels diputats que elegeix la ciutadania, és qui aprova les lleis de Catalunya.",
    "pregunta": "Qui aprova les lleis de Catalunya?",
    "opcions": [
      "L'ajuntament de Barcelona",
      "El Parlament de Catalunya",
      "El rei",
      "Els jutges"
    ],
    "resposta_correcta": "El Parlament de Catalunya"
  },
  {
    "id": "5è_soc-5-5_d_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "Institucions i alfabetització cívica",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Els serveis públics es paguen amb els impostos que paguem entre tots.",
    "pregunta": "Pagar impostos serveix, entre altres coses, per mantenir escoles, hospitals i carreteres.",
    "resposta_correcta": true
  },
  {
    "id": "5è_soc-5-5_d_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "Institucions i alfabetització cívica",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "Cada institució s'encarrega de serveis diferents segons el territori i les competències que té.",
    "pregunta": "Relaciona cada servei amb qui se n'encarrega principalment a Catalunya.",
    "parelles": [
      {
        "a": "Recollir les escombraries del poble",
        "b": "Ajuntament"
      },
      {
        "a": "Les escoles públiques",
        "b": "Generalitat"
      },
      {
        "a": "Emetre el DNI",
        "b": "Govern d'Espanya"
      },
      {
        "a": "Decidir les normes comunes dels països membres",
        "b": "Unió Europea"
      }
    ]
  },
  {
    "id": "5è_soc-5-5_d_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "Institucions i alfabetització cívica",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "Des que el Regne Unit en va sortir el 2020, la Unió Europea té 27 països membres, entre ells Espanya.",
    "pregunta": "Quants països formen actualment la Unió Europea?",
    "resposta_correcta": "27",
    "respostes_acceptades": [
      "27",
      "vint-i-set",
      "27 països"
    ]
  },
  {
    "id": "5è_soc-5-5_d_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "Institucions i alfabetització cívica",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "En democràcia es respecta el que decideix la majoria, i la minoria pot continuar defensant les seves idees.",
    "pregunta": "En una assemblea de classe, la majoria vota anar d'excursió al museu, però tu volies anar al parc. Què és el més democràtic?",
    "opcions": [
      "Negar-te a anar a l'excursió",
      "Acceptar la decisió de la majoria i poder proposar el parc en una altra ocasió",
      "Tornar a votar tantes vegades com calgui fins que guanyi el parc",
      "Dir que la votació no és vàlida"
    ],
    "resposta_correcta": "Acceptar la decisió de la majoria i poder proposar el parc en una altra ocasió"
  },
  {
    "id": "5è_soc-5-5_d_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "Institucions i alfabetització cívica",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "La Convenció de les Nacions Unies sobre els Drets de l'Infant (1989) reconeix el dret de tots els infants a l'educació.",
    "pregunta": "Tots els infants tenen dret a l'educació, segons la Convenció sobre els Drets de l'Infant.",
    "resposta_correcta": true
  },
  {
    "id": "5è_soc-5-5_d_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "Institucions i alfabetització cívica",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Els parcs i els carrers d'un municipi són responsabilitat de l'ajuntament.",
    "pregunta": "Uns veïns volen que s'arregli el parc del barri. A qui ho han de demanar primer?",
    "opcions": [
      "A l'ajuntament",
      "Al Parlament Europeu",
      "A la policia",
      "Al rei"
    ],
    "resposta_correcta": "A l'ajuntament"
  },
  {
    "id": "5è_soc-5-5_d_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "Institucions i alfabetització cívica",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "En les eleccions votem qui volem que ens representi a l'ajuntament o al parlament.",
    "pregunta": "Completa: «En una democràcia, la ciutadania vota els seus representants en unes ___.»",
    "resposta_correcta": "eleccions",
    "respostes_acceptades": [
      "eleccions",
      "votacions",
      "unes eleccions"
    ]
  },
  {
    "id": "5è_soc-5-6_d_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "La Terra i l'univers",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Les estacions es produeixen per la translació de la Terra al voltant del Sol i per la inclinació del seu eix, que fa que els raigs del Sol arribin més drets o més inclinats. No és per la distància al Sol.",
    "pregunta": "Per què tenim estacions (primavera, estiu, tardor i hivern)?",
    "opcions": [
      "Per la translació de la Terra i la inclinació del seu eix",
      "Perquè a l'estiu la Terra és molt més a prop del Sol",
      "Per la rotació de la Terra, que dura unes 24 hores",
      "Perquè a l'hivern la Lluna tapa una part de la llum del Sol"
    ],
    "resposta_correcta": "Per la translació de la Terra i la inclinació del seu eix"
  },
  {
    "id": "5è_soc-5-6_d_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "La Terra i l'univers",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Per la rotació, el Sol només il·lumina mitja Terra alhora: quan aquí és de dia, a l'altra banda és de nit.",
    "pregunta": "Quan a Catalunya és de dia, a l'altra banda de la Terra també és de dia.",
    "resposta_correcta": false
  },
  {
    "id": "5è_soc-5-6_d_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "La Terra i l'univers",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "La Lluna és més petita que la Terra, la Terra molt més petita que el Sol, i el Sol és només una de les milers de milions d'estrelles de la Via Làctia.",
    "pregunta": "Ordena de més petit a més gran.",
    "elements_ordre_correcte": [
      "La Lluna",
      "La Terra",
      "El Sol",
      "La Via Làctia"
    ]
  },
  {
    "id": "5è_soc-5-6_d_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "La Terra i l'univers",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "La Lluna reflecteix la llum del Sol. Segons on és, des de la Terra en veiem il·luminada una part més gran o més petita.",
    "pregunta": "Per què veiem la Lluna amb formes diferents (les fases)?",
    "opcions": [
      "Perquè, segons la seva posició, en veiem una part il·luminada diferent",
      "Perquè la Lluna es fa més gran i més petita cada mes",
      "Perquè els núvols de la Terra en tapen sempre una part",
      "Perquè la Lluna fa més llum uns dies que uns altres"
    ],
    "resposta_correcta": "Perquè, segons la seva posició, en veiem una part il·luminada diferent"
  },
  {
    "id": "5è_soc-5-6_d_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "La Terra i l'univers",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "La translació, la volta al voltant del Sol, dura 365 dies i unes 6 hores: un any.",
    "pregunta": "Quants dies tarda, aproximadament, la Terra a fer una volta al voltant del Sol?",
    "resposta_correcta": "365",
    "respostes_acceptades": [
      "365",
      "365 dies",
      "uns 365 dies",
      "365 dies i 6 hores",
      "365 dies i unes 6 hores",
      "365 dies i un quart",
      "365 i un quart",
      "365,25"
    ]
  },
  {
    "id": "5è_soc-5-6_d_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "La Terra i l'univers",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "Mercuri és el planeta més proper al Sol, Júpiter el planeta més gran, Mart té un color vermellós i Saturn té uns anells molt visibles.",
    "pregunta": "Relaciona cada planeta amb la seva característica.",
    "parelles": [
      {
        "a": "Mercuri",
        "b": "És el més proper al Sol"
      },
      {
        "a": "Júpiter",
        "b": "És el planeta més gran"
      },
      {
        "a": "Mart",
        "b": "Té un color vermellós"
      },
      {
        "a": "Saturn",
        "b": "Té uns anells molt visibles"
      }
    ]
  },
  {
    "id": "5è_soc-5-6_d_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "La Terra i l'univers",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "La Lluna es posa entre el Sol i la Terra i ens tapa la llum del Sol.",
    "pregunta": "Què passa en un eclipsi de Sol?",
    "opcions": [
      "La Lluna tapa la llum del Sol",
      "La Terra tapa la llum del Sol",
      "El Sol s'apaga una estona",
      "Un planeta gran tapa la Lluna"
    ],
    "resposta_correcta": "La Lluna tapa la llum del Sol"
  },
  {
    "id": "5è_soc-5-6_d_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "La Terra i l'univers",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "ordenar",
    "origen": "curriculum_base",
    "explicacio": "Els quatre planetes més propers al Sol són, en ordre, Mercuri, Venus, la Terra i Mart.",
    "pregunta": "Ordena aquests planetes del més proper al més llunyà del Sol.",
    "elements_ordre_correcte": [
      "Mercuri",
      "Venus",
      "La Terra",
      "Mart"
    ]
  },
  {
    "id": "5è_soc-5-7_d_q1",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "Població i migracions",
    "dificultat": 2,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "La densitat és habitants ÷ superfície: 2000 ÷ 10 = 200 habitants per km².",
    "pregunta": "Un municipi té 2000 habitants i una superfície de 10 km². Quina és la seva densitat de població?",
    "opcions": [
      "200 habitants per km²",
      "20 000 habitants per km²",
      "20 habitants per km²",
      "2010 habitants per km²"
    ],
    "resposta_correcta": "200 habitants per km²"
  },
  {
    "id": "5è_soc-5-7_d_q2",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "Població i migracions",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Depèn de com ho mirem: per al país d'on surt és emigrant, i per al país on arriba és immigrant.",
    "pregunta": "Una mateixa persona pot ser emigrant per al país d'on surt i immigrant per al país on arriba.",
    "resposta_correcta": true
  },
  {
    "id": "5è_soc-5-7_d_q3",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "Població i migracions",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Si moren més persones de les que neixen, el creixement natural és negatiu i la població disminueix.",
    "pregunta": "Sense comptar les migracions, quina d'aquestes situacions fa que la població d'un lloc disminueixi?",
    "opcions": [
      "Que hi hagi més morts que naixements",
      "Que neixin molts infants",
      "Que hi arribin molts immigrants",
      "Que s'hi obrin noves escoles"
    ],
    "resposta_correcta": "Que hi hagi més morts que naixements"
  },
  {
    "id": "5è_soc-5-7_d_q4",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "Població i migracions",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "emparellar",
    "origen": "curriculum_base",
    "explicacio": "Els naixements són la natalitat, les morts la mortalitat, les persones per km² la densitat de població i la llista d'habitants el padró.",
    "pregunta": "Relaciona cada dada amb el seu nom.",
    "parelles": [
      {
        "a": "Aquest any han nascut 25 nadons al poble",
        "b": "Natalitat"
      },
      {
        "a": "Aquest any han mort 12 persones al poble",
        "b": "Mortalitat"
      },
      {
        "a": "Hi viuen 200 persones per cada km²",
        "b": "Densitat de població"
      },
      {
        "a": "Llista on consten les persones que viuen al municipi",
        "b": "Padró"
      }
    ]
  },
  {
    "id": "5è_soc-5-7_d_q5",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "Població i migracions",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "La diferència entre naixements i morts s'anomena creixement natural.",
    "pregunta": "Com s'anomena la diferència entre els naixements i les morts d'un lloc? Escriu dues paraules.",
    "resposta_correcta": "creixement natural",
    "respostes_acceptades": [
      "creixement natural",
      "el creixement natural",
      "creixement vegetatiu",
      "el creixement vegetatiu",
      "saldo natural",
      "saldo vegetatiu"
    ]
  },
  {
    "id": "5è_soc-5-7_d_q6",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "Població i migracions",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "test",
    "origen": "curriculum_base",
    "explicacio": "Moltes persones van dels pobles a les ciutats per trobar feina i tenir més serveis (hospitals, escoles, transport).",
    "pregunta": "Per què moltes persones dels pobles petits se'n van a viure a les ciutats?",
    "opcions": [
      "Per trobar més feina i serveis",
      "Perquè a les ciutats hi ha més natura",
      "Perquè a les ciutats l'aire és més net",
      "Perquè a les ciutats hi ha menys trànsit"
    ],
    "resposta_correcta": "Per trobar més feina i serveis"
  },
  {
    "id": "5è_soc-5-7_d_q7",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "Població i migracions",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "resposta_escrita",
    "origen": "curriculum_base",
    "explicacio": "500 + 8 − 5 + 20 = 523 habitants.",
    "pregunta": "Un poble tenia 500 habitants. Aquest any hi han nascut 8 infants, hi han mort 5 persones i hi han anat a viure 20 persones. No n'ha marxat ningú. Quants habitants té ara?",
    "resposta_correcta": "523",
    "respostes_acceptades": [
      "523",
      "523 habitants"
    ]
  },
  {
    "id": "5è_soc-5-7_d_q8",
    "curs": "5è",
    "cicle": "superior",
    "materia": "soc",
    "tema": "Població i migracions",
    "dificultat": 3,
    "nivell": "dificil",
    "tipus": "veritat_fals",
    "origen": "curriculum_base",
    "explicacio": "Passa quan neixen pocs infants i les persones viuen més anys.",
    "pregunta": "Si en un lloc hi ha cada vegada més gent gran i menys infants, diem que la població envelleix.",
    "resposta_correcta": true
  }
];
