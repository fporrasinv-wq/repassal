# Repassa'l! (HTML/JS estático, GitHub Pages)

- **Idioma**: respuestas a Tico, en castellano. Código, comentarios y
  documentos del repo, en catalán. El contenido educativo, en catalán
  correcto.
- **Ramas**: nunca hagas push a `main`. Trabaja en una rama por bloque
  y abre un PR; Tico lo fusiona. `main` es lo que ven los niños.
- **Rama `fase1`**: durante la prueba con familias (20 dic - 8 ene),
  lo nuevo de la fase 1 va en PR contra `fase1`; a `main` solo van
  arreglos y cambios de la prueba. Pon «[main]» o «[fase1]» al inicio
  del título del PR. Detalle y cómo copiar un arreglo de `main` a
  `fase1`: `documentos/branques.md`.
- `documentos/pendientes.md` **no existe en este repo a propósito**
  (el backlog es privado). No lo recrees ni lo actualices. Tampoco
  escribas en ningún archivo del repo notas de negocio, ingresos o
  datos personales o familiares.
- `data/questions.js`: modifica solo lo que el prompt pida y nada más.
  Tras cada cambio de contenido ejecuta `node tools/validar.js` (debe
  dar 0 errores) y comprueba que ids y orden no cambian salvo lo
  pedido.
- Al terminar cada bloque: di qué has probado y cómo, qué NO has
  podido probar, y actualiza `documentos/avances.md`. No digas
  "probado" si no has ejecutado la prueba: muestra la salida.
- `tools/ciego/`, `tools/resultados/` y `tools/benchmark/*` son datos
  de trabajo y no se versionan.
