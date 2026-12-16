/* Explicacions per passos del Professor Skhole (prototip).
   Clau: curs|materia|tema, la mateixa que data/intros.js.
   - resum: el que surt a la targeta curta en començar la lliçó
     (substitueix el text de INTROS per a aquesta lliçó).
   - passos: pantalles de l'explicació completa, que s'obren amb el
     botó «Explicació». Cada pas té títol, text i, si cal, un exemple
     (els salts de línia \n es respecten; amb mono: true es mostra en lletra
     d'amplada fixa, per alinear comptes en columna).
   Com les targetes, NO són preguntes: les ha de revisar un mestre. */

const EXPLICACIONS = {
  "5è|mat|Operacions i càlcul": {
    resum:
      "Quan hi ha diverses operacions, primer es fan els parèntesis, després les multiplicacions i divisions, i al final les sumes i restes. També repassarem els decimals i les potències.",
    passos: [
      {
        titol: "L'ordre de les operacions",
        text: "Quan hi ha operacions diferents, no es fan en l'ordre en què les llegeixes. Segueix sempre aquest ordre:",
        exemple: "1r  Parèntesis ( )\n2n  Multiplicacions × i divisions ÷\n3r  Sumes + i restes −"
      },
      {
        titol: "Pas a pas",
        text: "Si n'hi ha diverses del mateix tipus, es fan d'esquerra a dreta. Fixa't com canvia el resultat si hi ha parèntesis:",
        exemple: "15 − 2 × 4 = 15 − 8 = 7\n(15 − 2) × 4 = 13 × 4 = 52"
      },
      {
        titol: "Sumar i restar decimals",
        text: "Posa les comes una sota l'altra: unitats sota unitats i dècimes sota dècimes. Si et va bé, omple amb zeros.",
        mono: true,
        exemple: "   7,40\n+  2,35\n───────\n   9,75"
      },
      {
        titol: "Multiplicar un decimal",
        text: "Multiplica com si no hi hagués coma. Després, posa al resultat tantes xifres decimals com tenia el nombre.",
        exemple: "2,3 × 4  →  23 × 4 = 92\n2,3 té 1 decimal  →  9,2"
      },
      {
        titol: "Les potències",
        text: "Una potència és una multiplicació de factors iguals. El número petit de dalt (l'exponent) diu quants factors hi ha.",
        exemple: "4² = 4 × 4 = 16\n(quatre al quadrat)\n\n10³ = 10 × 10 × 10 = 1000\n(deu al cub)"
      }
    ]
  }
};
