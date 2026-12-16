# Tests difíciles y verdadero/falso

## Alcance aprobado

El usuario confirma siete PDF de Investigación educativa y veinte preguntas
por test. Se añaden un test difícil de cuatro opciones y un test difícil de
verdadero/falso por PDF: 14 test, 280 preguntas nuevas.
Temas: T1, T2, T3, T4.1.1, T4.1.2, T4.2 y T5.
No se incluye Diseño curricular.

## Experiencia y contenido

- Conservar los 26 test y las 722 preguntas actuales, sus rutas e identificadores.
- Resultado previsto: 40 test y 1002 preguntas.
- Cuatro opciones con una sola válida en el test de elección; opciones
  «Verdadero» y «Falso» con una sola válida en el otro.
- Justificar cada alternativa después de corregir: por qué resulta válida o
  qué la invalida. En afirmaciones falsas, dar también la formulación corregida.
- Explicaciones ocultas antes de enviar y visibles todas después, incluso
  las alternativas no seleccionadas; referencias a páginas físicas del PDF.
- Sin etiquetas visibles de «Correcta/Incorrecta» en los nuevos test. Mantener
  colores existentes y estados textuales accesibles para lectores de pantalla.
- Dificultad basada en aplicar condiciones, comparar interpretaciones,
  relacionar conceptos y resolver casos/cálculos. No ambigüedades, datos externos
  necesarios, negaciones enrevesadas ni absolutos como pista recurrente.
- La respuesta válida no debe identificarse por ser la más larga: redactar
  opciones de extensión y precisión comparables y alternar su longitud relativa.
  Revisar la distribución en cada test; no alargar distractores con relleno.
  Las explicaciones no cuentan como longitud de opción, pues aparecen después.
- En verdadero/falso, una proposición evaluable por pregunta; equilibrar 10/10
  sin patrón cíclico. No limitarse a convertir los ítems de elección en afirmaciones.
- Páginas que respalden razonamientos y límites, no solo una palabra coincidente.
- Mantener numeración automática, barajado de preguntas y progreso independiente.

## Enfoques

Se adopta la ampliación del proyecto existente con bancos nuevos separados y
feedback por alternativa. Reutiliza el soporte actual de blockquotes dentro de
opciones y las clases de Quiz, evitando otro motor o dependencias.
No se sustituyen los tests actuales: perderían progreso y contenido previo.
No se usa únicamente explicación global: no cumple justificar cada alternativa.

## Organización y límites

Dos apartados bajo Investigación educativa: «Nivel difícil» y
«Verdadero/Falso difícil», cada uno con los siete temas en el orden docente.
Los bancos se guardan en sources/dificiles/, separados de Daypo y refuerzo.
Los PDF originales no se copian ni publican.
La implementación usará las siete fuentes registradas en
sources/refuerzo/fuentes.json y verificará que siguen disponibles e idénticas.
Revisión editorial y comprobaciones técnicas antes de dar los test por terminados.
El diseño y el plan se presentaron antes de implementar. Después, el usuario
autorizó la ejecución inline en el proyecto actual/main y solicitó commit y
push al finalizar. No se realizará un despliegue manual de Cloudflare; el
push puede activar los despliegues automáticos que tenga configurados.
