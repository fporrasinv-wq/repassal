# Branques: main i fase1

Mentre duri la prova amb famílies (fase 0, del 20 de desembre de 2026
al 8 de gener de 2027), el repositori té dues branques de treball.

| Branca | Què és | Qui la veu | On es veu |
| --- | --- | --- | --- |
| `main` | L'app que fan servir les famílies | Infants i famílies | GitHub Pages: https://fporrasinv-wq.github.io/repassal/ |
| `fase1` | L'app de la fase 1, en construcció | Només Tico | Netlify, adreça fixa de la branca (`fase1--<lloc>.netlify.app`) |

## A quina branca va cada canvi

- **Va a `main`** (el PR apunta a `main`): només el que necessita la
  prova de la fase 0. Arranjaments d'errors que veuen les famílies,
  contingut de 5è, el nivell Difícil, l'avís de fi de prova, la mesura.
  Cada canvi a `main` el veuen els infants de seguida (GitHub Pages no
  té memòria cau), per això ha de ser petit i provat.
- **Va a `fase1`** (el PR apunta a `fase1`): tot el que és nou de la
  fase 1 (funcions noves, disseny nou, cursos nous...). Les famílies no
  ho veuen fins que Tico ho decideixi.
- En dubte, `fase1`. Si un PR no diu a quina branca va, no es fusiona.

Al títol de cada PR s'indica la branca: «[main] ...» o «[fase1] ...».

## Vistes prèvies

Cada PR, vagi a `main` o a `fase1`, té la seva vista prèvia a Netlify:
el comentari de Netlify al PR porta l'enllaç «Deploy Preview». Obre-la
al mòbil abans de fusionar. Sense el codi `?f=` la mesura no envia res,
així que provar a la vista prèvia no embruta les dades de la prova.

## Copiar un arranjament de main a fase1

Quan es fusiona un arranjament a `main`, `fase1` no el té. Per portar-l'hi:

1. Claude obre un PR **de `main` cap a `fase1`** amb el títol
   «[fase1] Porta els canvis de main». Com que l'origen és `main`, el PR
   porta tots els canvis de `main` que `fase1` encara no té.
2. Si hi ha conflictes (quasi sempre a `documentos/avances.md`, perquè
   cada PR hi afegeix una línia), Claude els resol en una branca seva i
   obre el PR des d'aquesta branca. Es conserven les línies de les dues
   bandes.
3. El Semàfor ha de sortir en verd i Tico el fusiona com sempre.

Es fa com a mínim després de cada arranjament a `main` que també
afecti la fase 1, i sempre abans de passar `fase1` a `main`.

## Passar fase1 a main (en acabar la prova)

Només quan Tico ho digui: primer es porta `main` a `fase1` (apartat
anterior), es prova la vista prèvia de `fase1` i després s'obre un PR
de `fase1` cap a `main`.
