Hasta ahora, para buscar en GitHub había que abrir primero GitHub y después usar su cuadro de búsqueda. Con Lumno puedes saltarte la página de inicio: escribe el atajo del sitio, pulsa `Tab`, escribe tu búsqueda y pulsa Intro para ir directamente a los resultados. Las preguntas a la IA funcionan de la misma manera.

## Cómo usar la búsqueda en sitios {#how}

1. Pulsa `⌘ ⇧ K` en cualquier página.
2. Escribe un atajo de sitio, por ejemplo `gh`.
3. Pulsa `Tab`. GitHub aparece a la izquierda del cuadro.
4. Escribe tu búsqueda y pulsa Intro.

![El cuadro muestra GitHub a la izquierda; al escribir command palette ofrece buscar command palette en GitHub](sitesearch "Escribir gh y pulsar Tab para buscar directamente en GitHub")

Para volver a una búsqueda normal, pulsa `Esc`.

## Entrar en la búsqueda en el sitio con Espacio {#space-key}

Si `Tab` no te resulta cómodo, cambia "Site search key" a "Space" en General → Shortcut Settings de los ajustes de Lumno. Con Espacio:

- Escribe un atajo de sitio y pulsa la barra espaciadora para iniciar la búsqueda en el sitio; `Tab` pasa a servir solo para completar sugerencias.
- Pulsa `⌫` justo después para recuperar lo que escribiste y seguir con una frase normal que empiece por un atajo.
- Con un ámbito de búsqueda elegido, la barra espaciadora en el cuadro vacío abre el panel de ámbito de búsqueda. Si ya hay texto, escribe un espacio, y `Tab` abre el panel.
- Un espacio que pulses mientras eliges caracteres en un método de entrada no se ve afectado.

## Empezar con un buscador ya elegido {#prefill}

Si usas siempre el mismo buscador o una de tus búsquedas personalizadas, elígelo en "Search engine set in the search box", en General → Search Result Settings de los ajustes de Lumno. Las nuevas pestañas y la barra de comandos se abren con ese buscador ya a la izquierda del cuadro, listo para escribir. Por defecto es "None (default search engine)".

![El cuadro de búsqueda de la nueva pestaña se abre con una etiqueta de Google ya a la izquierda, sin texto escrito](nt-prefill "Un buscador ya elegido en el cuadro de búsqueda")

- Pulsa `⌫` en el cuadro vacío para quitarlo y usar tu buscador predeterminado.
- Una dirección web completa escrita bajo el buscador elegido se abre directamente; la búsqueda con ese buscador queda en la segunda fila.
- Activa "Reopen the search box with the last site search" en el mismo lugar y, después de buscar con una búsqueda en el sitio o una búsqueda combinada, el siguiente cuadro de búsqueda se abrirá con ella. Entrar en una búsqueda en el sitio sin buscar no se recuerda; quítala del cuadro o desactiva la opción para que se olvide. Esta opción tiene prioridad sobre el buscador elegido para el cuadro.

## Atajos de sitios {#shortcuts}

Lumno incluye 53 atajos de búsqueda; en la tabla siguiente se muestran algunos. Si no recuerdas un atajo, también puedes escribir el nombre del sitio, por ejemplo `github` o `youtube`.

| Sitio | Atajo |
| --- | --- |
| GitHub | `gh` |
| YouTube | `yt` |
| Stack Overflow | `sf` |
| MDN | `mdn` |
| npm | `npm` |
| Hugging Face | `hf` |
| Reddit | `rd` |
| X | `tw` |
| Wikipedia | `wk` |
| Google Académico | `gs` |
| Google Maps | `maps` |

## Preguntar a la IA {#ai}

Escribe el atajo de la IA, pulsa `Tab`, escribe tu pregunta y pulsa Intro. Lumno abre la aplicación web de esa IA y le envía la pregunta por ti.

| IA | Atajo |
| --- | --- |
| ChatGPT | `gpt` |
| Gemini | `gm` |
| Perplexity | `pplx` |
| DeepSeek | `ds` |
| Kimi | `kimi` |
| Ant Afu | `af` |

![El cuadro muestra ChatGPT a la izquierda con una pregunta sobre alternativas a la barra de comandos de Arc, listo para abrir ChatGPT](ai "Escribir gpt y pulsar Tab para enviar la pregunta a ChatGPT")

## Preguntar al centro de ayuda {#help-center}

¿No sabes cómo funciona algo? Pregúntalo desde el cuadro de búsqueda: escribe `lm` o `lumno`, pulsa `Tab` y escribe tu pregunta. Aparecen hasta seis páginas de ayuda relacionadas, cada una con el fragmento que coincide. Elige una y pulsa Intro para abrir la página en ese punto. Con la primera fila, en cambio, buscas en el sitio del centro de ayuda.

Como Lumno se muestra en inglés, busca en las páginas de ayuda en inglés; conviene que preguntes en inglés, por ejemplo "change a shortcut". Tu pregunta solo se compara dentro del navegador; Lumno únicamente descarga el índice de las páginas de ayuda.

## Elegir en el panel de ámbitos de búsqueda {#scope-panel}

Con el cuadro vacío, pulsa `Tab` dos veces para abrir el panel de ámbitos de búsqueda. Los buscadores, las búsquedas en sitios y las IA aparecen agrupados por categoría. Usa las teclas de flecha para elegir o escribe para filtrar la lista.

![El panel de ámbitos de búsqueda, con buscadores y búsqueda en sitios agrupados](modemenu "El panel de ámbitos de búsqueda")

## Ordenar las fuentes de búsqueda {#order}

Puedes poner primero las fuentes que más usas:

- En el panel de ámbitos de búsqueda, arrastra un icono para moverlo dentro de su grupo. Coloca el puntero sobre el título de un grupo y haz clic en el botón de subir o bajar para mover el grupo entero.
- En los ajustes de Lumno, en Search sources, arrastra las etiquetas de arriba para cambiar el orden de los grupos del panel, y los elementos de las listas de abajo para cambiar el orden dentro de cada grupo. Las opciones de Visible Result Types también se pueden arrastrar para ordenar las pestañas abiertas, los marcadores, el historial y los demás resultados.

Si te equivocas, pulsa `⌘ Z` para deshacer y `⌘ ⇧ Z` para rehacer. El orden se sincroniza a través del navegador.

## Añadir una búsqueda personalizada {#custom}

Puedes añadir la intranet de tu empresa o los sitios de documentación que consultas con frecuencia como búsquedas personalizadas en los ajustes de Lumno, cada una con un atajo fácil de recordar.

También puedes combinar de 2 a 10 fuentes en una búsqueda conjunta: escribes la búsqueda una sola vez y los resultados se abren a la vez en varias pestañas, reunidas en un mismo grupo de pestañas.
