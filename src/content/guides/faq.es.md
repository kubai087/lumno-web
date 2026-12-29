Aquí encontrarás las respuestas a las preguntas más frecuentes que recibimos en nuestro sitio web y en la comunidad. Cada respuesta enlaza a una página con más información.

## Uso {#using}

### ¿Cuál es el atajo predeterminado? ¿Se puede cambiar?

El atajo predeterminado es `⌘ ⇧ K | ⌘ ⇧ K` en el Mac y `Ctrl + Mayús + K` en Windows y Linux. Puedes cambiarlo en `chrome://extensions/shortcuts`. Para obtener más información, consulta [Atajos de teclado](../keyboard-shortcuts/#change). La versión para Firefox usa otro atajo predeterminado; consulta [Compatibilidad con navegadores](../browser-compatibility/#firefox).

### ¿Qué hago si el atajo no funciona?

Primero, comprueba que no estás en una página restringida, como la configuración `chrome://` o una tienda de extensiones. Después, comprueba en `chrome://extensions/shortcuts` que ninguna otra extensión usa el mismo atajo. En Dia, también debes cambiar a "Global" el ámbito que aparece junto al atajo.

### ¿Por qué en algunas páginas se abre una pestaña nueva en lugar de la barra de comandos?

Por seguridad, los navegadores no permiten que ninguna extensión se ejecute ni muestre su interfaz en páginas restringidas, como la configuración `chrome://`, la página de extensiones, Chrome Web Store o el sitio de complementos de Edge, y Lumno no puede saltárselo. Si pulsas el atajo en una de estas páginas, Lumno abre en su lugar una pestaña nueva con el cuadro de búsqueda. No es un fallo: en las páginas web normales, la barra de comandos sigue apareciendo directamente en la página. Abrir una página como `chrome://inspect/#devices` desde un acceso directo no se ve afectado. Para usar Lumno en archivos PDF o HTML locales, permite el acceso a las URL de archivo en la página de detalles de la extensión. Consulta [Lo que Lumno no hace](../limitations/#restricted-pages).

### ¿Por qué el modo claro u oscuro de la barra de comandos no coincide con el de mi sistema?

En el modo "Follow system", la barra de comandos también tiene en cuenta los colores de la página actual. Si quieres que siga solo la configuración del sistema, desactiva "Adapt theme colors to each webpage" en la sección Appearance de los ajustes de Lumno.

### Si vengo de Arc, ¿puedo usar una barra de comandos familiar?

Sí. El funcionamiento de Lumno se inspira en [Arc](https://arc.net/) (sin tener relación con Arc), y puedes abrir la barra de comandos en cualquier momento en Dia, Chrome o Edge. Asigna `⌘ T` al atajo para mantener tus costumbres de Arc. En Dia, primero libera `⌘ T`; consulta [Compatibilidad con navegadores](../browser-compatibility/#dia). Para obtener más información, consulta [Si vienes de Arc](../arc-command-bar/).

### ¿Puedo cambiar de pestaña con Ctrl+Tab, como en Arc?

Sí. La página de atajos del navegador no acepta `⌃ Tab`, pero puedes ejecutar un breve fragmento de código en la consola de esa página para convertirlo en el atajo del selector de Lumno. Consulta [Abrir el selector con Ctrl+Tab](../tab-switcher/#ctrl-tab).

### ¿Puedo abrir páginas en una vista dividida, como en Arc?

Sí, en los navegadores que tienen vista dividida, que por ahora son Chrome 155 y posteriores. Selecciona un resultado en la barra de comandos o en el cuadro de búsqueda de la nueva pestaña y pulsa `⌥ ↩` para abrirlo junto a la página actual. Al ver la vista previa de un enlace, también puedes hacer clic en "Abrir en vista dividida" en la ventana. En los navegadores sin vista dividida, `⌥ ↩` abre una pestaña nueva. Consulta [Compatibilidad con navegadores](../browser-compatibility/#split-view).

### ¿Por qué han cambiado los iconos de Lumno? ¿Puedo volver a los anteriores?

Desde la versión 1.4.9, Lumno usa por defecto Kubai Icons, con trazos más redondeados y una pequeña animación en algunos iconos al pasar el puntero. Si prefieres los iconos anteriores, cambia "Icon style" a "Remix Icon" en Appearance → Global de los ajustes de Lumno. La nueva pestaña, los ajustes, la barra de comandos y la ventana emergente cambian a la vez.

## Nueva pestaña {#new-tab}

### ¿Puedo usar solo la barra de comandos y conservar otra extensión de nueva pestaña?

Sí. Mantén Lumno activado y vuelve a instalar tu otra extensión de nueva pestaña, o desactívala y vuelve a activarla, para que se encargue de nuevo de la nueva pestaña. La barra de comandos no se ve afectada. Para ver los pasos, consulta [Usar otra extensión de nueva pestaña](../newtab-other-extensions/).

### ¿Por qué la barra de direcciones muestra una URL de la extensión en la nueva pestaña?

Se debe a la opción "Automatically focus input": para colocar el cursor directamente en el cuadro de búsqueda de Lumno, la barra de direcciones muestra la URL de la extensión. Si desactivas esta opción en los ajustes de Appearance de la nueva pestaña, la barra de direcciones se quedará vacía.

### ¿Cómo evito que se vean mis marcadores y mi historial al compartir pantalla?

Escribe `/present` en el cuadro de búsqueda de la nueva pestaña y pulsa Intro para activar el modo presentación. La nueva pestaña oculta tus marcadores y las tarjetas de sitios, y la búsqueda deja de mostrar sitios frecuentes, marcadores e historial. Vuelve a escribir `/present` para desactivarlo. Consulta [Modo presentación](../newtab-clock-zen/#presentation).

### ¿Puedo saltarme la animación de entrada de la nueva pestaña?

Sí. Mientras se abre una nueva pestaña, haz clic en cualquier parte de la página o pulsa cualquier tecla: la animación termina al momento y todo queda en su sitio. Si haces clic antes de que la página aparezca, la animación no se reproduce.

## Compatibilidad {#compatibility}

### ¿Qué navegadores son compatibles?

Lumno es compatible con navegadores Chromium como Chrome, Edge, Dia, Brave y Vivaldi, además de Firefox 140 o posterior y navegadores basados en Firefox como Zen. Safari todavía no es compatible. En Dia, la barra de comandos funciona, pero la nueva pestaña de Lumno aún no está disponible. Para obtener más información, consulta [Compatibilidad con navegadores](../browser-compatibility/).

### ¿En qué se diferencia la versión para Firefox de la versión para Chrome?

Las funciones principales son las mismas, con algunas limitaciones de Firefox: el recorte web y la imagen en imagen automática no están disponibles, la barra de comandos no se abre en páginas `about:`, en el sitio de complementos ni en archivos locales, y el atajo predeterminado es `⌃ ⇧ K | Alt + K`. Para obtener más información, consulta [Compatibilidad con navegadores](../browser-compatibility/#firefox).

### ¿Funciona en Zen, LibreWolf y otros navegadores basados en Firefox?

Sí. Estos navegadores usan la versión para Firefox: instálala desde [Complementos de Firefox](https://addons.mozilla.org/firefox/addon/lumno-command-bar-new-tab/). El navegador necesita un motor de Firefox 140 o posterior.

### Douyin muestra "检测到高危插件" (se detectó una extensión de riesgo). ¿Qué hago?

Actualiza Lumno a la versión 1.4.10 o posterior y usa Chrome 130 o posterior. Douyin detectaba Lumno cargando su icono desde una dirección fija; las versiones nuevas ya no permiten que las páginas web carguen así las imágenes de Lumno, y los iconos propios de Lumno no se ven afectados.

### ¿Funciona en Safari o en el móvil?

Todavía no. El sistema de extensiones de Safari es muy distinto del de Chromium, así que no hay una versión de Lumno para Safari, y los navegadores de móviles y tabletas no son compatibles. Si estás viendo este sitio en un móvil con tu cuenta de Google, puedes tocar instalar ya: Lumno se instalará solo la próxima vez que abras Chrome en un ordenador con la misma cuenta y la sincronización activada. Para obtener más información, consulta [Compatibilidad con navegadores](../browser-compatibility/#safari).

## Datos y sincronización {#data}

### ¿Puedo sincronizar mis ajustes entre dispositivos?

Sí. De forma predeterminada, los ajustes se sincronizan a través de tu cuenta del navegador. Activa la sincronización WebDAV (con Nextcloud, Nutstore o tu propio servidor) para sincronizar también los iconos y los fondos, incluso entre navegadores distintos. Para obtener más información, consulta [Sincronización](../sync/).

### ¿Lumno sube mis datos de navegación?

No. Las pestañas, los marcadores y el historial se buscan en tu dispositivo. Lo que escribes solo se envía cuando buscas en la web o haces una pregunta a la IA, y únicamente al buscador o al sitio de IA que hayas elegido. Para obtener más información, consulta la [Política de privacidad](/es/privacy/).

### ¿Lumno es gratuito? ¿Hace falta una cuenta?

Lumno es totalmente gratuito y de código abierto, con licencia GPL-3.0, en [GitHub](https://github.com/kubai087/lumno-extension). No tiene sistema de cuentas, así que puedes usarlo en cuanto lo instalas, sin registrarte.
