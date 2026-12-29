Si estás a mitad de un artículo o encuentras un enlace que quieres leer cuando tengas tiempo, guárdalo en Read later. La lista se abre en el panel lateral del navegador, así puedes leer sin salir de la página en la que estás.

## Guardar una página {#save}

- Haz clic derecho en una zona vacía de una página y elige "Read this page later", o haz clic derecho en un enlace y elige "Read this link later".
- Haz clic en el icono de Lumno en la barra de herramientas y elige "Add to Read later" en la [ventana emergente](../install/#toolbar-popup).
- Abre la barra de comandos en una página, escribe `/later` y pulsa `↩`. Si la página ya está en la lista, el mismo comando la quita.
- Haz clic en "Add this page" en la parte superior de la lista del panel lateral.

Puedes guardar páginas cuya dirección empiece por `http://` o `https://`, hasta 500; cuando la lista esté llena, quita algunas primero. Si no necesitas esta opción en el menú contextual, desactiva "Show “Read later” in the page context menu" en General → New Tab Settings de los ajustes de Lumno.

## Abrir la lista {#open}

- Haz clic en el icono de Lumno en la barra de herramientas y elige "Open Read later" en la ventana emergente.
- Escribe `/list` en la barra de comandos o en el cuadro de búsqueda de la nueva pestaña y pulsa `↩`.

La lista se abre en el panel lateral del navegador (en la barra lateral en Firefox), así puedes ordenarla mientras lees.

![La lista de Read later en el panel lateral del navegador, agrupada en Today, Yesterday y Previous 7 days, con "Open all" y "Add this page" arriba](rl-panel "La lista de Read later en el panel lateral")

## Leer y ordenar {#manage}

- Las páginas se agrupan según cuándo las guardaste: Today, Yesterday, Previous 7 days, Previous 30 days y Earlier, de la más reciente a la más antigua.
- Haz clic en una página para abrirla. Si ya está abierta en una pestaña, Lumno cambia a esa pestaña. Si la pestaña actual es una nueva pestaña o muestra otra página de la lista, la página se abre ahí; si no, en una pestaña nueva.
- Una página abierta se marca como leída, pero se queda en la lista hasta que la quites. Cuando termines, haz clic en "Done, remove" a la derecha de la página.
- Si quitas una página por error, pulsa `⌘ Z` para recuperarla, tantas veces como necesites; `⌘ ⇧ Z` la vuelve a quitar.
- Haz clic en "More" a la derecha de una página para abrirla en segundo plano o añadirla a tus marcadores o a tus accesos directos. Una página que ya abriste también se puede marcar como no leída.
- Haz clic en "Open all" arriba para abrir todas las páginas no leídas en pestañas en segundo plano, agrupadas en un grupo de pestañas. Con más de 10 páginas no leídas, el botón pasa a ser "Open 10" y abre 10 cada vez.

## En la nueva pestaña {#newtab}

Cuando la lista tiene páginas, "Read later" aparece entre las opciones del título de las tarjetas de sitios, en la parte inferior de la nueva pestaña. Cámbiate a esa opción y las tarjetas mostrarán las páginas que guardaste por última vez; "Show all" abre la lista completa en el panel lateral.

![Las tarjetas de sitios de la parte inferior de la nueva pestaña cambiadas a "Read later", con las últimas páginas guardadas y "Show all" junto al título](rl-newtab "Read later en la nueva pestaña")

Cuando la lista se vacía, las tarjetas vuelven a tus visitas recientes hasta que guardes otra página. Para cambiar la vista, consulta [Sitios frecuentes y tarjetas de progreso](../newtab-frequent-sites/#frequent).

## Animación al quitar {#removal-effect}

Al quitar una página de la lista se reproduce una animación breve. En Appearance → Read later list de los ajustes de Lumno, cambia "Animation when removing a page" de "Peel" (predeterminado) a "Burn". Si "Motion effects" está desactivado en Lumno, la página quitada solo se desvanece.

![La sección Read later list en Appearance de los ajustes de Lumno, donde la animación al quitar puede ser "Peel" o "Burn"](rl-settings "Elegir la animación al quitar")

## Usarlo en otros dispositivos {#sync}

Tu lista de Read later se guarda en este ordenador y no viaja con la sincronización del navegador. Con la [sincronización WebDAV](../sync/#webdav) activada, las listas de tus dispositivos se combinan. Los [ajustes exportados](../sync/#export) también incluyen la lista, y al importarlos se combina con la que ya hay.
