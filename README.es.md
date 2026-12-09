| [🇩🇪<br>**Deutsch**](README.md) | [🇬🇧<br>**English**](README.en.md) | [🇳🇱<br>**Nederlands**](README.nl.md) | [🇫🇷<br>**Français**](README.fr.md) | 🇪🇸<br>**Español** | [🇮🇹<br>**Italiano**](README.it.md) | [🇷🇸<br>**Српски**](README.sr.md) | [🇷🇴<br>**Română**](README.ro.md) |
|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|

[![Suscribirse en YouTube](https://img.shields.io/badge/YouTube-Suscribirse-FF0000?logo=youtube&logoColor=white)](https://www.youtube.com/@meinesmartewelt?sub_confirmation=1)
[![Facebook](https://img.shields.io/badge/Facebook-Seguir-1877F2?logo=facebook&logoColor=white)](https://www.facebook.com/meinesmartewelt)
[![Instagram](https://img.shields.io/badge/Instagram-Seguir-E4405F?logo=instagram&logoColor=white)](https://www.instagram.com/meinesmartewelt)
[![TikTok](https://img.shields.io/badge/TikTok-Seguir-000000?logo=tiktok&logoColor=white)](https://www.tiktok.com/@meinesmartewelt)
[![Blog](https://img.shields.io/badge/Blog-Leer-3b6642)](https://meinesmartewelt.de)
[![Apoyar](https://img.shields.io/badge/Apoyar-Linktree-ed8c2a)](https://meinesmartewelt.de/linktree)

![Zigbee2MQTT Manager – banner](docs/images/zigbee2mqtt_manager.webp)

# Zigbee2MQTT Manager para Home Assistant

📖 **Guía detallada con contexto (en alemán):** [Zigbee2MQTT Manager para Home Assistant en meinesmartewelt.de](https://meinesmartewelt.de/zigbee2mqtt-manager-home-assistant/)

Gestiona Zigbee2MQTT sin salir de Home Assistant: dispositivos, baterías, actualizaciones de firmware, grupos, bindings y bridge en una sola tarjeta del panel, como integración de HACS. La estructura y el diseño se inspiran en la tarjeta de [FRITZ!Box Anrufe](https://github.com/Meine-smarte-Welt/fritzbox_anrufe): categorías con iconos, listas de filas, ventana de detalles, secciones en acordeón, editor gráfico y colores ajustables libremente.

## Contenido

- [Funciones](#funciones)
- [Novedades de la 1.6.2](#novedades-de-la-162)
- [Novedades de la 1.6.1](#novedades-de-la-161)
- [Novedades de la 1.6.0](#novedades-de-la-160)
- [Novedades de la 1.5.1](#novedades-de-la-151)
- [Novedades de la 1.5.0](#novedades-de-la-150)
- [Novedades de la 1.4.0](#novedades-de-la-140)
- [Novedades de la 1.3.0](#novedades-de-la-130)
- [Novedades de la 1.2.1](#novedades-de-la-121)
- [Capturas](#capturas)
- [Requisitos](#requisitos)
- [Instalación](#instalación)
- [La tarjeta](#la-tarjeta)
- [Colores](#colores)
- [Varias instancias (varios sticks)](#varias-instancias-varios-sticks)
- [Servicios](#servicios)
- [Eventos para automatizaciones](#eventos-para-automatizaciones)
- [Sensores](#sensores)
- [Visualización de la versión y aviso de actualización](#visualización-de-la-versión-y-aviso-de-actualización)
- [Notification Center (opcional)](#notification-center-opcional)
- [Ajustes de la integración](#ajustes-de-la-integración)
- [Seguridad](#seguridad)
- [Limitaciones conocidas](#limitaciones-conocidas)
- [Solución de problemas](#solución-de-problemas)
- [Historial de versiones](#historial-de-versiones)
- [Integridad de los archivos](#integridad-de-los-archivos)

## Funciones

La tarjeta tiene siete categorías en una barra de iconos (por debajo de unos 480 px de ancho solo se muestran los iconos). Cada categoría se puede mostrar u ocultar por separado.

| Categoría | Qué hace |
|---|---|
| **Dispositivos** | Lista con accesibilidad, modelo, señal, batería, «última actividad»; chips de estadísticas como filtros (sin conexión / batería baja / actualizaciones); búsqueda; orden; **agrupar** por fabricante o clase de dispositivo; **filtros** (estado, alimentación, señal, …) |
| **Batería** | Dispositivos con batería, primero el nivel más bajo; colores según los umbrales de baja y crítica |
| **Actualizaciones** | Firmware instalado frente a disponible; «Comprobar todos» e «Instalar todos uno tras otro» como tarea en segundo plano con progreso y cancelación |
| **Grupos** | Crear, renombrar, eliminar; añadir y quitar miembros |
| **Bindings** | Resumen de todos los vínculos entre dispositivos; desvincular; vincular de nuevo en la ventana del dispositivo |
| **Red** | **Mapa de red** a partir de las tablas de vecinos de los routers: arriba coordinador, routers y nubes de dispositivos finales, debajo un acordeón por router con sus conexiones; botón a la interfaz de Zigbee2MQTT |
| **Bridge** (rueda dentada) | **Versiones de la aplicación y Zigbee2MQTT** (comprobación automática, enlace de release y notificación persistente de HA), estado, coordinador, emparejamiento, opciones del bridge, reinicio, registro de eventos, **Notification Center** |

**Ventana del dispositivo** (tocar una fila) con secciones en acordeón: Información · **Funciones (expose)** · **Entidades (para automatizaciones)** · Renombrar (con la lista de entidades de HA afectadas) · Opciones del dispositivo (formulario del esquema de opciones de Z2M) · Firmware · Bindings · Grupos · Eliminar.

La sección **Funciones (expose)** muestra todas las funciones que Zigbee2MQTT ofrece para el dispositivo (p. ej. interruptor, brillo, color, temperatura, calidad del enlace): con nombre, propiedad, **valor actual** con su unidad, acceso (lectura / escritura / consulta), rango de valores o valores a elegir, descripción e indicación de configuración o diagnóstico. Las funciones compuestas (p. ej. color x/y) y los grupos como luz o interruptor se desglosan y agrupan; a partir de nueve funciones hay un campo de filtro. Mientras la sección está abierta, los valores se actualizan en cuanto el dispositivo envía algo (como máximo cada 3 segundos). Los **interruptores editables** (funciones sí/no, p. ej. el estado de un enchufe o una luz) se pueden conmutar directamente: el nuevo valor se muestra al instante y el dispositivo lo confirma poco después. Si el valor aún es desconocido, aparecen en su lugar los botones «Encender» y «Apagar». Las demás funciones solo se muestran; el dispositivo se controla como siempre mediante sus entidades de Home Assistant. Con `read_only: true` desaparecen los interruptores.

**Agrupar y filtrar** (Dispositivos, Batería y Actualizaciones): la selección **Agrupar** resume la lista como acordeón por **fabricante** o **clase de dispositivo** (lámparas, enchufes e interruptores, calefacción y clima, persianas y toldos, cerraduras, ventiladores, botones y mandos, sensores, otros). Cada grupo muestra el número y, si los hay, los dispositivos sin conexión; los dos iconos junto a la selección despliegan o pliegan todos los grupos. La zona plegable **Filtros** acota la lista: estado (en línea / sin conexión), alimentación (solo batería / solo red / batería baja), señal (buena / media / débil), rol de red (router / dispositivo final), firmware (actualización disponible), última actividad (hace más de 24 horas / 7 días), sin grupo Zigbee, fabricante y clase de dispositivo. Varios filtros se aplican a la vez; los filtros activos aparecen como pequeños chips que se quitan con un toque. La integración deduce la clase de dispositivo de las funciones del dispositivo (Zigbee2MQTT no proporciona una clase fija); los dispositivos sin funciones conocidas quedan en «Otros». Sin la disponibilidad de Z2M activada, «en línea/sin conexión» se deduce de «última actividad», igual que el punto de estado. Con la agrupación activa no se aplica `max_rows`.

**Área, dispositivo HA y descripción (desde 1.2.0):** la lista de dispositivos muestra, tras el modelo, el **área** de Home Assistant (determinada a través del dispositivo MQTT correspondiente; opción `show_area`). La ventana emergente muestra además el nombre del **dispositivo de Home Assistant** y, si está definido en Zigbee2MQTT, la **descripción** del dispositivo (ajuste de Z2M `description`). Con `show_description: true` (por defecto) aparece como segunda línea en la lista y resaltada arriba en la ventana. La búsqueda abarca área, dispositivo HA y descripción, y en **Agrupar** se añade **Área**. Si un área o el nombre de un dispositivo cambia en Home Assistant, la tarjeta lo sigue. La descripción se puede editar en la ventana, en **Descripción** (campo de texto, máximo 500 caracteres; **Guardar** lo escribe a través de Zigbee2MQTT en el ajuste del dispositivo `description`, un campo vacío lo elimina; no en modo de solo lectura).

**Dispositivos desactivados (desde 1.2.0, issue #7):** los dispositivos desactivados en Zigbee2MQTT (`disabled: true`) ya no cuentan como sin conexión. Quedan fuera de «Sin conexión», de los sensores, del sensor de problema y de los mensajes al Notification Center, y tienen su propio estado «Desactivado» (insignia, filtro **Estado → Desactivado**, contador `disabled`). El chip **Desactivados** (solo visible si existen tales dispositivos) filtra la lista, y el sensor **Dispositivos desactivados** los cuenta y lleva los nombres como atributo.

**Sin noticias desde hace tiempo (desde 1.2.0):** si Zigbee2MQTT informa de un dispositivo como en línea pero no envía nada desde hace más de N horas (24 por defecto, ajustable en **Configurar**, 0 = desactivado), recibe la insignia naranja «silencioso», un punto de estado naranja y el tiempo desde su último mensaje en naranja. También hay el chip **Silencioso** (solo visible si existen tales dispositivos) y el filtro **Estado → Sin noticias desde hace tiempo**. El tiempo desde el último mensaje («hace 5 segundos», «hace 3 minutos») aparece en cada fila; con la ordenación **Última actividad (la más antigua primero)** los dispositivos más callados quedan arriba. Requiere `advanced.last_seen: ISO_8601` en Zigbee2MQTT. La visualización es informativa; solo activa el sensor de problema si lo habilitas.

**Copiar entidades:** la sección de la ventana **Entidades (para automatizaciones)** lista las entidades de Home Assistant del dispositivo con un icono de copiar por fila. El icono de copiar en la cabecera de la ventana escribe todos los nombres de entidades (uno por línea) en el portapapeles, por ejemplo para pegarlos en automatizaciones y scripts. Si el navegador no permite el portapapeles (requiere HTTPS), el texto aparece seleccionado en un campo para copiarlo con Ctrl+C.

Otros puntos:

- **Caché:** batería, señal, estado OTA y «última actividad» sobreviven a un reinicio de Home Assistant (Z2M no envía los estados de los dispositivos como retained).
- **Los grupos ya no son dispositivos:** los topics de grupo no aparecen como dispositivo fantasma en la lista.
- **Confirmación con dos clics** en lugar de un cuadro de diálogo del navegador en acciones arriesgadas (eliminar, actualizar, reiniciar, desvincular, borrar).
- **Solo lectura:** `read_only: true` oculta todos los elementos de edición (tabletas de pared).
- **Zoom:** `zoom` escala toda la tarjeta.
- **Idiomas:** alemán, inglés, neerlandés, francés y español (según el idioma de Home Assistant).
- **Descarga de diagnóstico** con nombres y direcciones IEEE anonimizados.

## Novedades de la 1.6.2

- **Todas las funciones ya están verificadas:** ocultar categorías, Notification Center y broker MQTT externo (comentarios «funciona» desde la tarjeta). Desaparecen insignias, marca y cruz; las funciones se mantienen.
- **Lista en varias columnas desactivable (deseo de los comentarios):** En **Ajustes → Categorías** eliges ahora las **columnas de la lista de dispositivos** (Como en el editor, Automático, 1 a 4). «1» desactiva las columnas. Se aplica a este navegador y también a la entrada de la barra lateral.
- **Meine smarte Welt:** En **Ajustes** hay también «Apoyar» (Linktree); el enlace de YouTube abre directamente la suscripción. Todas las funciones siguen disponibles sin suscripción ni donación.

## Novedades de la 1.6.1

- **Cinco funciones están ahora verificadas:** ajustar valores numéricos, imágenes propias, lista en varias columnas, estadísticas, árbol de red. **Siguen en fase experimental:** ocultar categorías, Notification Center, broker MQTT externo.
- **Ocultar la etiqueta tras opinar (issue #32):** en las funciones experimentales la etiqueta desaparece cuando envías tu opinión, por usuario de Home Assistant y versión. Siguen en la lista de **Ajustes**.

## Novedades de la 1.6.0

- **Las funciones experimentales están siempre visibles y activas.** Desaparecen el interruptor principal, `show_experimental` y los interruptores por función; los valores guardados se ignoran. Esto sustituye lo descrito en la 1.4.0.
- **Etiqueta «Experimental»** con marca (funciona) y cruz (problema); la lista completa está en **Ajustes** y en [EXPERIMENTELL.md](EXPERIMENTELL.md) (en alemán).
- La pestaña **Bridge** se llama ahora **Ajustes**, con opiniones, deseos, categorías y «Meine smarte Welt».
- **Estadísticas** es una pestaña normal (`show_statistics`). Las tarjetas anchas muestran varias columnas (`list_columns: 1` lo desactiva).
- **Fijar valores numéricos** ahora pide confirmación.

## Novedades de la 1.5.1

- **Estadísticas, en línea/sin conexión (informe de error):** Si Zigbee2MQTT no informa de la disponibilidad, la pestaña mostraba «0 en línea, 0 sin conexión» y los dispositivos solo aparecían como «desconocido» en la barra. Ahora hay una tesela **Desconocido** y, mientras ningún dispositivo informe en línea o sin conexión, una indicación para activar `availability: true` en Zigbee2MQTT.
- **Hacer foto en Android (informe de error):** El botón abría el mismo diálogo de archivos que «Subir». Ahora se abre primero la **vista de cámara propia**, también en móviles y tabletas (solo con HTTPS). Sin HTTPS o sin acceso a la cámara, la tarjeta recurre a la app de cámara del dispositivo mediante el campo de archivo. Si se deniega la cámara expresamente, aparece una indicación.
- **Funciones (Expose) en la ventana (informe de error):** Desaparece la segunda barra de desplazamiento (la lista ya no se desplaza por separado) y en los campos numéricos la etiqueta está ahora **encima** del deslizador. Antes quedaba comprimida junto al deslizador (por ejemplo «ti  mer» en lugar de `timer`).
- Totalmente compatible hacia atrás; lo único nuevo es una clave de traducción de la tarjeta (`st_avail_hint`).

## Novedades de la 1.5.0

> **Estado de las pruebas:** Backend (construcción de la red, estadísticas, comprobación de imágenes) con programas de prueba; tarjeta en Chrome (headless) con datos simulados: todas las pestañas, deslizador y entrada directa (también valores negativos), estadísticas, subida de imagen (JPEG y PNG grandes, reducidas a 640 píxeles como máximo), foto con una cámara simulada, eliminar la imagen, las nueve variantes de idioma, sin errores de JavaScript. **No** en hardware real, no en una instalación de Home Assistant en funcionamiento, no con una cámara real y no en la app complementaria.

- **El mapa de red sigue los padres notificados (issue #31):** El árbol de routers se construye ahora con el campo `relationship` de las tablas de vecinos (0 = padre); la estimación LQI solo sirve de alternativa para routers sin padre notificado. Los ciclos se resuelven. El acordeón del router bajo el mapa muestra de dónde viene el padre (notificado o estimado) y, si difiere, la ruta más barata. **Esto sustituye el comportamiento anterior, sin interruptor.**
- **Números con deslizador y entrada directa, también negativos (issue #26, sigue siendo experimental `expose_numeric_edit`):** Los números editables tienen un deslizador y un campo de entrada que se siguen entre sí. Los valores negativos funcionan (por ejemplo desfase o calibración), también en las opciones del dispositivo. Sin límites de Zigbee2MQTT el campo queda libre y el deslizador usa un rango flexible.
- **Estadísticas (nuevo, experimental `statistics_tab`):** Una pestaña con teselas y barras: tipos de dispositivo, alimentación, fabricantes y modelos, calidad de señal (buena/media/débil), batería, visto por última vez, estado del firmware y datos de la red. El cálculo se hace en el backend.
- **Imágenes de dispositivo propias (nuevo, experimental `device_images`):** En la ventana, en **Imagen**, **subir** una imagen o **hacer una foto** con la cámara. Se reduce en el navegador antes de subirla (640 píxeles como máximo, miniatura de 160 píxeles); el backend vuelve a comprobar formato y tamaño. La imagen propia sustituye a la predeterminada en la lista y la ventana. En un móvil se abre la app de cámara; en un ordenador, una vista de cámara (solo con HTTPS).
- **Logotipo como icono:** El logotipo está disponible en Home Assistant como icono `zmm:logo` (por ejemplo en teselas y botones). Una integración no puede ampliar el prefijo `mdi:`; por eso hay un conjunto de iconos propio.
- **Serbio en la tarjeta (gracias a Brano, PR #29)** y **README en rumano (gracias al autor del PR #30)** incorporados.
- **1.4.0 → 1.5.0 es totalmente compatible hacia atrás:** no se ha eliminado ni renombrado nada; son nuevos las acciones `set_image` y `remove_image`, el comando WebSocket `zigbee2mqtt_manager/images`, las funciones experimentales `device_images` y `statistics_tab` y el icono `zmm:logo`.

## Novedades de la 1.4.0

> **Estado de las pruebas:** Verificado con programas de prueba (backend de Python en un entorno de pruebas real de Home Assistant) y en Chrome (headless) con datos generados por el propio backend. **No** en hardware real, no en una instalación de Home Assistant en funcionamiento, no en la app complementaria (véase [Limitaciones conocidas](#limitaciones-conocidas)).

- **Funciones experimentales (nuevo):** Las funciones nuevas son ahora primero **experimentales** y están **ocultas por defecto**. Tres niveles: (1) el **interruptor principal** *Funciones experimentales* en **Configurar** (por defecto: apagado), (2) la clave de tarjeta `show_experimental` (por defecto: apagada; en el editor en **Experimental**; el panel lateral siempre la activa), (3) un **interruptor por función** en la tarjeta en **Bridge → Experimental** (por defecto: apagado). Si alguno está apagado, nada cambia respecto a la 1.3.1. La lista de funciones está en `EXPERIMENTELL.md`.
- **Fijar valores numéricos directamente (issue #26, experimental `expose_numeric_edit`):** En la ventana, en **Funciones (expose)**, los números editables tienen un campo con el botón **Fijar** (Intro también funciona). Mín., máx. y paso vienen de Zigbee2MQTT; el backend vuelve a comprobar número, rango y paso. Solo administradores, no en modo de solo lectura; las funciones anidadas (p. ej. el color) quedan excluidas.
- **Lista de dispositivos en varias columnas (issue #24, experimental `list_columns`):** Nueva clave `list_columns` (`auto`, `1`, `2`, `3`, `4`; por defecto `auto`), activa solo si la función está encendida. El número de columnas depende del **ancho de la tarjeta**: 2 columnas desde 640 px, 3 desde 960 px. También en listas agrupadas.
- **Italiano (gracias a Salvatore Scalzi, PR #25):** Nuevo idioma `it` para la integración, la tarjeta y el Notification Center. El README italiano está abreviado. Los textos de las funciones nuevas los añadí yo sin hablante nativo.
- **Serbio, textos del Notification Center y nombres de entidades (gracias a Brano, PR #28):** `sr` y `sr-Latn` en el Notification Center, nombres de entidades corregidos (sin conexión). La parte de la tarjeta del pull request no se incorporó porque solo afectaba al archivo obsoleto `frontend/zigbee2mqtt-manager-card.js`.
- **1.3.1 → 1.4.0 es totalmente compatible hacia atrás:** no se ha eliminado ni renombrado nada.

## Novedades de la 1.3.0

> **Estado de las pruebas:** Todo lo descrito aquí se probó con datos simulados, **no en hardware real** (detalles en [Limitaciones conocidas](#limitaciones-conocidas)).

- **Icono de la integración junto al título (petición):** a la izquierda del título de la tarjeta aparece el icono de la integración. En el editor de la tarjeta, en **Apariencia**, el interruptor **Mostrar el icono de la integración junto al título** (`show_title_icon`, por defecto: activado) lo activa o desactiva; en YAML: `show_title_icon: false`. Solo tiene efecto si se muestra el título. El archivo (`zigbee2mqtt-manager-icon.png`) está en la carpeta `www` de la integración; si no se puede cargar, el título aparece simplemente sin icono.
- **Editor de la tarjeta en varios idiomas (issue #22, gracias a @robex2005):** etiquetas, textos de ayuda, títulos de sección, campos de color y la indicación de versión del editor siguen el idioma de Home Assistant: alemán (sin cambios), inglés, neerlandés, francés, español y rumano. El serbio (`sr`, `sr-Latn`) y otros idiomas recurren al inglés en el editor. Los textos del editor en neerlandés, francés, español y rumano son míos y **no han sido revisados por hablantes nativos**.
- **Rumano (gracias a @robex2005, PR #21):** nuevo idioma `ro` para la integración (configuración, opciones, nombres de entidades, servicios), la tarjeta, el mensaje de bienvenida y los textos del Notification Center. Los textos proceden del pull request; los diez textos de las nuevas funciones (zoom, dispositivos perdidos), los textos de la descripción, la indicación para mover el mapa y los dos textos de opciones los añado yo sin hablante nativo. Todavía no hay README en rumano. Los textos nuevos de esta versión también se añadieron sin hablante nativo.
- **Issues #19 y #20:** según los comentarios afectan a la integración *FRITZ!Box Netzwerk*, no a esta; aquí no se cambió nada.
- **Mapa de red en la tarjeta (categoría Red):** Arriba hay un dibujo basado en [FRITZ!Box Red](https://github.com/Meine-smarte-Welt/fritzbox_netzwerk): a la izquierda el **coordinador**, hacia la derecha los **routers** (una columna por salto) y en cada router una **nube** discontinua con el número de sus dispositivos finales. El número junto a una línea es la calidad del enlace (LQI). Al tocar un router se abre la ventana del dispositivo; al tocar una nube se despliega el acordeón correspondiente. Debajo hay **un acordeón por coordinador y router** con las **conexiones con routers** (nombre, relación padre / hijo / vecino, señal) y los **dispositivos finales** (nombre, señal); los dispositivos finales sin conexión conocida tienen su propio acordeón. El botón **Releer la red** (confirmación con dos clics, solo administradores, no en modo de solo lectura) pide el mapa de red a Zigbee2MQTT. Para ello Zigbee2MQTT consulta **cada dispositivo uno por uno**; según la red tarda varios minutos y carga la red Zigbee (la integración desiste a los 10 minutos). El resultado se guarda y sobrevive a los reinicios; «Actualizado hace …» muestra su antigüedad. El botón **Abrir la interfaz de Zigbee2MQTT** se mantiene (dirección como en la 1.2.1). *Sin probar en hardware real:* el formato y la duración de la respuesta de Zigbee2MQTT. **Sobre la precisión:** Zigbee2MQTT entrega tablas de vecinos, no rutas fijas. La tarjeta engancha cada router al camino hacia el coordinador de menor coste (enlaces fuertes, pocos saltos) y cada dispositivo final al router que lo enumera como hijo (si no, al mejor enlace). Es una **aproximación**; las rutas reales pueden diferir. El dibujo se muestra a tamaño real y se desplaza horizontalmente en tarjetas estrechas. **Zoom:** Sobre el dibujo hay una **barra de zoom** con botones para alejar, acercar, **Ajustar** y 100 %; en el móvil se hace zoom con **dos dedos** (separar / juntar), en el ordenador también con **Ctrl + rueda del ratón**. El zoom va del 15 al 300 % y se recuerda en el navegador. **Mover:** mantén pulsado el botón izquierdo del ratón y arrastra para mover el dibujo a la izquierda, a la derecha, arriba y abajo (solo ratón; en el móvil se desliza como siempre). En el ordenador, el dibujo tiene una altura máxima fija (78 % de la altura de la ventana, como mucho 760 px) y entonces también se desplaza en vertical, lo que hace falta con mucho zoom. Un simple clic en un router sigue abriendo la ventana; tras arrastrar, el clic se suprime. *El arrastre solo se probó con eventos de ratón simulados en un navegador headless (Chromium), no en una instalación real de Home Assistant.* *El gesto de dos dedos solo se probó con eventos táctiles simulados en un navegador sin interfaz, no en un móvil real ni en la aplicación complementaria.* Los routers sin camino conocido aparecen en naranja y discontinuos bajo el coordinador.
- **Ignorar el estado sin conexión (issue #15):** La ventana del dispositivo tiene una sección **Supervisión** con el interruptor **Ignorar el estado sin conexión** (solo administradores). Un dispositivo así marcado no cuenta como sin conexión: ni sensor de problema, ni evento, ni mensaje al Notification Center, ni entrada en «Sin conexión». Su estado es **Sin conexión, ignorado** (insignia y filtro **Estado → Sin conexión ignorado**). Pensado p. ej. para lámparas detrás de un interruptor de pared. La elección es por dispositivo y sobrevive a los reinicios.
- **Mostrar la descripción (issue #16):** el campo **Descripción** de Zigbee2MQTT (ajuste de Z2M `description`, por ejemplo para la ubicación y la fecha del cambio de pilas) aparece ahora en tres sitios: como **línea en cursiva en la lista de dispositivos**, **resaltado arriba en la ventana del dispositivo** y, para editarlo, en la sección **Descripción** de la ventana (solo administradores). Hasta ahora tu propio texto se llamaba *Comentario* en la tarjeta, mientras que *Descripción* era el texto del fabricante; ahora es al revés: tu texto se llama **Descripción**, el texto del fabricante **Descripción del producto**. La opción de la tarjeta se llama ahora `show_description` (por defecto: activada; en el editor **Mostrar la descripción de Zigbee2MQTT en la lista**). La clave antigua `show_comment` se ignora: estaba desactivada por defecto hasta la 1.2.2 y el editor de la tarjeta la escribió como `false` en muchas tarjetas, de modo que la descripción seguía invisible pese al nuevo valor por defecto. Para ocultar la línea, pon `show_description: false`. La integración lee el texto de los ajustes de Zigbee2MQTT (`bridge/info`); si el dispositivo no aparece allí, usa el campo `description` de la lista de dispositivos (`bridge/devices`).
- **Escribir números en lugar de solo deslizar (issue #17):** en **Ajustes → Dispositivos y servicios → Zigbee2MQTT Manager → Configurar**, los deslizadores (batería baja y crítica en %, «Sin noticias desde hace tiempo» en horas, «Perdido» en días, el umbral de batería al configurar) tienen ahora **un campo de entrada al lado**: escribe el valor exacto o sigue deslizando. En el editor gráfico de la tarjeta, `max_rows` y `zoom` también son **campos de entrada**. *No probado:* el cuadro de diálogo de opciones no se abrió en una instalación de Home Assistant en funcionamiento. *Nota:* la parte del issue sobre el *Matter Manager* pertenece a otro proyecto y no se ha cambiado aquí.
- **Broker MQTT externo (issue #14, experimental):** En la configuración y en **Reconfigurar** se pueden indicar opcionalmente la dirección, el puerto, el usuario, la contraseña y TLS de un **broker MQTT propio**. Si la dirección está vacía (por defecto), la integración usa como hasta ahora la integración MQTT de Home Assistant. Con dirección, se conecta ella misma (paho-mqtt) a ese broker, p. ej. para Zigbee2MQTT en una segunda ubicación por VPN; la configuración prueba la conexión. Sin la integración MQTT de Home Assistant para este broker, Home Assistant no conoce estos dispositivos: **el área, el dispositivo HA y la lista de entidades quedan vacíos**, solo aparecen los datos de Zigbee2MQTT. Solo es posible una entrada por broker y base topic. La contraseña se guarda en la entrada de configuración de Home Assistant (no en la descarga de diagnóstico). *Sin probar* con un broker externo real.
- **Comprobación de actualizaciones de Zigbee2MQTT (gracias a @seebaer1976, PR #18):** Al iniciar y luego cada 12 horas, la integración pregunta a GitHub (Koenkk/zigbee2mqtt) si hay una versión más reciente de Zigbee2MQTT. En **Bridge → Estado**, tras la versión de Z2M aparece **Al día** en verde o **Actualización disponible: {versión}** en naranja con un enlace a las notas de la versión; **Comprobar ahora** inicia la consulta de inmediato (no en modo de solo lectura). Si hay una actualización, aparece además una notificación persistente de Home Assistant por instancia, que desaparece cuando una comprobación ya no muestra actualización. Zigbee2MQTT no se instala automáticamente; actualízalo manualmente en el servidor de Z2M o en el contenedor Docker. Si GitHub no está accesible, aparece «Comprobación no posible». Textos añadidos en todos los idiomas. *Sin probar:* la consulta a GitHub y la notificación en una instalación real de Home Assistant.
- **Detectar dispositivos perdidos:** Zigbee2MQTT solo informa de un dispositivo desaparecido si la disponibilidad (`availability`) está activa, y en los de batería solo tras horas; si no, sigue mostrando sus últimos valores. Novedad en **Configurar**: **«Perdido» tras (días)** (por defecto 7, 0 = desactivado). Un dispositivo sin mensajes durante más tiempo se considera **sin conexión**: punto rojo, insignia **perdido**, nota «último mensaje …». Cuenta en «Sin conexión», en el sensor de problema, en los eventos y en el Notification Center, y se filtra con **Estado → Perdido**. El interruptor **Ignorar el estado sin conexión** (por dispositivo) lo desactiva, útil para pulsadores o contactos que no envían nada durante semanas. Los valores guardados (retained) del broker ya no cuentan como mensaje nuevo. La hora procede de `last_seen` de Zigbee2MQTT (`advanced.last_seen: ISO_8601`), si no, del último mensaje recibido. *Sin probar en Home Assistant ni en hardware real; solo el cálculo del plazo y la visualización se comprobaron con datos simulados. Los dispositivos que por naturaleza envían poco pueden considerarse perdidos por error: aumenta el plazo o ignora el estado sin conexión.*
- **Ya corregido en la 1.2.2:** los issues #12 y #13 se resolvieron con la 1.2.2 (ver historial de versiones).

## Novedades de la 1.2.1

- **Red desde la vista principal:** La tarjeta tiene su propia categoría **Red** (icono en la barra, se desactiva con `show_network`); sin dirección conocida, explica cómo indicarla. la lista de dispositivos y **Bridge → Estado** tienen un botón **Red** que abre el mapa de red de Zigbee2MQTT. La dirección sale de (1) la clave de tarjeta `network_url`, (2) la opción de la integración **Dirección del mapa de red**, (3) el ajuste de Z2M `frontend.url` (añadiendo `/#/network`) o (4) la app Zigbee2MQTT en la barra lateral (add-on con ingress). Si no se encuentra dirección, el botón no aparece; `show_network_link: false` también lo oculta. *Sin verificar:* que la ruta `/#/network` valga para cada versión de Z2M y que la detección del add-on en la barra lateral funcione en todas las instalaciones – si no, indica `network_url` (p. ej. `/a0d7b954_zigbee2mqtt`).
- **Enlaces a la entidad y al dispositivo:** en la ventana, tocar el nombre de una entidad (sección **Entidades**) abre directamente el cuadro de esa entidad en Home Assistant; el icono de copiar se mantiene. **Abrir dispositivo** (icono en la cabecera y botón en la sección) lleva a la página del dispositivo en Home Assistant con todas sus entidades. Requiere que Home Assistant conozca el dispositivo MQTT.
- **Nombre en la barra lateral:** en **Configurar** puedes fijar el **nombre en la barra lateral** (por defecto «Zigbee2MQTT Manager», máximo 40 caracteres). Es también el título del panel, así se distingue de la app Zigbee2MQTT. El icono no cambia. El cambio se aplica al instante, sin reinicio.
- **Dispositivos ausentes:** la integración recuerda cada dispositivo que Zigbee2MQTT haya informado alguna vez (nombre, fabricante, modelo, imagen, últimos valores; sobrevive a los reinicios). Si un dispositivo desaparece de la lista de Z2M, sigue visible **en gris** con la insignia **ausente**. Hay además la ficha **Ausentes**, el filtro **Estado → Falta en Zigbee2MQTT**, el sensor **Dispositivos ausentes** (nombres como atributo), el evento `zigbee2mqtt_manager_device_missing`, una entrada en el registro y – si está activado – el tipo `device_missing` del Notification Center. Cuando el dispositivo vuelve, la marca desaparece sola. **Olvidar** (en la ventana, o **Olvidar todos los ausentes** en el filtro «Ausentes») lo quita de la memoria para siempre; solo administradores. No cuentan como ausentes: los dispositivos que quitas desde la tarjeta o que Zigbee2MQTT informa como salidos (10 minutos de gracia) y una lista vacía (p. ej. al arrancar el bridge). Los ausentes no cuentan en «Dispositivos» ni activan la avería.
- **Enchufes innr sin imagen (corregido):** en modelos con un espacio en el nombre (p. ej. `SP 120`) faltaba la imagen porque la tarjeta formaba la dirección de otro modo que el frontend de Z2M. Ahora sustituye `:`, espacios y `/` por `-` como Z2M y usa además una imagen informada por Zigbee2MQTT (`definition.icon`). *Sin verificar* en los enchufes afectados; si zigbee2mqtt.io no tiene imagen del modelo, queda el icono.
- **Base topic:** la opción muestra ahora el base topic en uso en su descripción. No se pudo rastrear en el código por qué tras una actualización pudo aplicarse el topic por defecto `zigbee2mqtt`; la integración no cambia el base topic por sí misma. Compruébalo en **Configurar** si tras una actualización no aparecen dispositivos.
- **Idiomas:** nuevo **Српски (cirílico)** – README y tarjeta. La tarjeta tiene traducidos los términos principales al serbio; el resto de textos aparece en inglés.

## Capturas

Las capturas muestran la versión 1.1.0; las novedades de 1.2.x (botón de red, enlaces, dispositivos ausentes) aún no aparecen.

![Lista de dispositivos en la tarjeta](docs/images/zigbee2mqtt_manager_karte.webp)

![Funciones (expose) en la ventana del dispositivo](docs/images/zigbee2mqtt_manager_expose.webp)

![Agrupar y filtrar](docs/images/zigbee2mqtt_manager_gruppierung.webp)

![Editor gráfico de la tarjeta](docs/images/zigbee2mqtt_manager_ui.webp)

## Requisitos

- Home Assistant **2025.6** o posterior
- **Integración MQTT** configurada
- **Zigbee2MQTT 2.x** (la versión 1.x se detecta y la tarjeta la señala como no compatible)
- Recomendado: poner `availability: true` en Zigbee2MQTT; si no, no hay estado en línea/sin conexión. Para «última actividad», añade además `advanced.last_seen: ISO_8601`.

## Instalación

1. HACS → ⋮ → **Repositorios personalizados** → URL de este repositorio, categoría **Integración**
2. Instalar «Zigbee2MQTT Manager» y reiniciar Home Assistant
3. **Ajustes → Dispositivos y servicios → Añadir integración → Zigbee2MQTT Manager**
4. Introducir el base topic (por defecto `zigbee2mqtt`) y elegir el umbral de «batería baja»

De forma manual: copiar la carpeta `custom_components/zigbee2mqtt_manager` a `<config>/custom_components/`.

**Enlaces rápidos (desde 1.2.0):** [Añadir el repositorio en HACS](https://my.home-assistant.io/redirect/hacs_repository/?owner=Meine-smarte-Welt&repository=zigbee2mqtt_manager&category=integration) · [Configurar la integración](https://my.home-assistant.io/redirect/config_flow_start/?domain=zigbee2mqtt_manager). Tras la configuración, Home Assistant muestra un aviso único, y la integración añade en la barra lateral la entrada **Zigbee2MQTT** (un panel de Home Assistant, solo para administradores) que muestra la tarjeta como página completa, sin tener que construir un panel de control. Se puede desactivar en **Configurar → Entrada en la barra lateral**. Una integración no puede crear por sí misma un panel Lovelace real (Home Assistant no ofrece una interfaz pública para ello); una plantilla lista para usar está en `examples/dashboard-zigbee.yaml`.

## La tarjeta

La integración sirve la tarjeta y la registra como recurso de Lovelace (persistente, con `?v=<versión>` contra cachés de navegador obsoletas). No hay que añadir nada manualmente. Si Lovelace funciona en modo YAML, añade `/zigbee2mqtt_manager_files/zigbee2mqtt-manager-card.js` como recurso de tipo `module`.

Añadir la tarjeta: **Editar panel → Añadir tarjeta → «Zigbee2MQTT Manager»**. El editor gráfico agrupa todos los ajustes en secciones plegables (categorías, visualización con columnas, edición, red, colores). No hace falta YAML, pero es posible:

```yaml
type: custom:zigbee2mqtt-manager-card
title: Zigbee2MQTT Manager   # vacío ("") = sin título
show_title_icon: true        # icono de la integración junto al título
# entry_id: abc123            # solo con varias instancias de Z2M
show_devices: true
show_battery: true
show_updates: true
show_groups: true
show_bindings: true
show_bridge: true
default_tab: devices
max_rows: 0                   # 0 = todo, si no «mostrar más»
zoom: 1
show_stats: true
show_images: true             # imágenes de dispositivos de zigbee2mqtt.io
show_search: true
show_filter_bar: true         # selección de orden
default_sort: name_asc        # name_asc | name_desc | battery_asc | lqi_asc | last_seen_desc | last_seen_asc | ota
show_group_by: true           # selección «Agrupar»
default_group_by: none        # none | vendor | class
show_filters: true            # zona de filtros
show_model: true
show_vendor: true
show_ieee: false
show_lqi: true
show_description: true      # descripción de Zigbee2MQTT en la lista
show_battery_value: true
show_last_seen: true
read_only: false
show_pairing: true
```

Más ejemplos: [`examples/`](examples/).

## Colores

En el editor, en **Colores** (o mediante las claves `color_*`). Cada valor puede ser hexadecimal (`#ff9800`), `rgb()`, `hsl()` o `var(--...)`. Vacío significa el valor predeterminado del tema. Los valores no válidos se descartan. La muestra abre el selector de color, el campo de texto admite cualquier valor CSS y «Restablecer todos los colores» lo vacía todo.

| Clave | Efecto |
|---|---|
| `color_tab_active` | Pestaña activa, botones principales |
| `color_success` | Bien: en línea, buena señal, batería llena, al día |
| `color_warning` | Aviso: batería baja, señal media, actualización en curso |
| `color_error` | Error: sin conexión, batería crítica, señal débil |
| `color_info` | Actualización disponible (firmware, aplicación o Zigbee2MQTT) |
| `color_row_icon` | Todos los iconos de lista (sustituye los colores de categoría) |
| `color_live_banner` | Fondo del banner (emparejamiento, tarea de firmware) |
| `color_icon_devices`, `_battery`, `_updates`, `_groups`, `_bindings`, `_bridge` | Icono de la categoría: colorea el icono de la pestaña y los iconos de fila |

Si `color_row_icon` está definido, gana ese color uniforme.

## Varias instancias (varios sticks)

Si hay más de una instancia de Zigbee2MQTT (p. ej. tres sticks coordinadores, cada uno con su propio Z2M), cada una se configura como entrada propia: **Ajustes → Dispositivos y servicios → Añadir integración → Zigbee2MQTT Manager**, siempre con el **base topic** correspondiente (`mqtt.base_topic` de la instancia de Z2M, p. ej. `zigbee2mqtt`, `zigbee2mqtt2`, `zigbee2mqtt3`). Los base topics deben ser distintos y no estar anidados (no `zigbee2mqtt` y `zigbee2mqtt/stick2`), o la configuración los rechaza. Cada instancia tiene sus propios sensores, eventos (con `base_topic` en los datos) y su propia caché.

En la tarjeta hay dos vías:

- **Selector (por defecto):** si hay más de una instancia y no se ha fijado ninguna, arriba en la tarjeta aparece una selección de sticks. La elección se recuerda en el navegador.
- **Una tarjeta por stick:** en el editor de la tarjeta, elige la instancia en **Instancia (clave)**, o en YAML:

```yaml
type: custom:zigbee2mqtt-manager-card
base_topic: zigbee2mqtt2     # o: entry_id: abc123
```

`base_topic` es la variante más sencilla, porque el `entry_id` no se ve en ningún otro sitio. Si se definen ambos, vale `entry_id`.

## Servicios

Ambos servicios están pensados para automatizaciones. Con varias instancias, `base_topic` (o `entry_id`) elige la instancia. Sin indicación, `check_updates` comprueba **todas** las instancias; `permit_join` exige una indicación con varias instancias, para que el emparejamiento nunca se abra por error en todos los sticks a la vez.

```yaml
action: zigbee2mqtt_manager.permit_join
data:
  base_topic: zigbee2mqtt2   # solo con varias instancias
  enabled: true
  duration: 120      # segundos, 10–254, opcional
```

```yaml
action: zigbee2mqtt_manager.check_updates
```

`check_updates` comprueba en segundo plano todos los dispositivos compatibles con OTA, uno tras otro con una pausa.

## Eventos para automatizaciones

Se pueden desactivar en las opciones de la integración («Disparar eventos de Home Assistant»). Al arrancar solo se registra el estado inicial, así que no hay avalancha de eventos.

| Evento | Datos |
|---|---|
| `zigbee2mqtt_manager_device_offline` / `_device_online` | `name`, `ieee`, `base_topic` |
| `zigbee2mqtt_manager_battery_low` | `name`, `ieee`, `battery` – al bajar del umbral |
| `zigbee2mqtt_manager_update_available` | `name`, `ieee`, `installed`, `latest` |
| `zigbee2mqtt_manager_device_joined` / `_device_left` | `name`, `ieee` |
| `zigbee2mqtt_manager_device_missing` | `name`, `ieee` – un dispositivo conocido falta en la lista de Z2M (desde la 1.2.1) |

```yaml
triggers:
  - trigger: event
    event_type: zigbee2mqtt_manager_battery_low
actions:
  - action: notify.mobile_app_handy
    data:
      message: "{{ trigger.event.data.name }}: batería {{ trigger.event.data.battery }} %"
```

## Sensores

`Dispositivos`, `Dispositivos sin conexión`, `Dispositivos con batería baja`, `Dispositivos con batería crítica`, `Actualizaciones de firmware disponibles`, `Dispositivos desactivados` y `Grupos`. Los sensores de sin conexión, batería, actualizaciones y dispositivos desactivados llevan la lista de dispositivos como atributo. Desde la 1.2.1 existe también el sensor `Dispositivos ausentes` (nombres como atributo).

### Problema global (sensor binario «Problema», desde 1.2.0)

Un sensor binario (clase de dispositivo `problem`) resume la red en un solo estado. Está **activado** en cuanto el bridge está sin conexión, un dispositivo activo está sin conexión, una batería está baja o crítica o (se puede desactivar) hay una actualización de firmware pendiente o, resp. (se puede activar), un dispositivo lleva tiempo sin dar señales. Los dispositivos desactivados no cuentan. Está pensado para una pequeña tarjeta en tu página de inicio que se pone roja y abre el panel de Zigbee al tocarla (`examples/kachel-leitseite.yaml`).

Atributos: `reasons` (`bridge_offline`, `offline`, `battery_low`, `battery_critical`, `update_available`, `stale`), `bridge_online`, `devices`, `offline`, `low_battery`, `critical_battery`, `updates_available`, `stale`, `disabled`, `stale_hours` y las listas de nombres `offline_devices`, `low_battery_devices`, `critical_battery_devices`, `update_devices`, `stale_devices`, `disabled_devices`.

En **Configurar** eliges si las actualizaciones de firmware (por defecto: sí) y «sin noticias desde hace tiempo» (por defecto: no) activan el problema. El ID de la entidad depende del idioma (con interfaz en inglés, p. ej. `binary_sensor.zigbee2mqtt_manager_zigbee2mqtt_problem`); aparece en Ajustes → Dispositivos y servicios. Una automatización con la lista de dispositivos está en `examples/sensor-stoerung-automation.yaml`. Los sensores contadores de arriba también excluyen los dispositivos desactivados.

## Visualización de la versión y aviso de actualización

La versión de la aplicación aparece en la tarjeta, el editor y el diálogo **Configurar**. Al iniciar y cada 12 horas, la integración consulta GitHub en busca de versiones nuevas de la aplicación y Zigbee2MQTT. En **Bridge → Estado**, la versión instalada de Z2M muestra **Actualizado** en verde o **Actualización disponible: {versión}** en naranja. El aviso naranja enlaza directamente con las notas de la release. También se crea una notificación persistente de Home Assistant por instancia y se elimina cuando una comprobación correcta confirma que está actualizado. **Comprobar ahora** inicia una consulta inmediata. Zigbee2MQTT se actualiza manualmente en el servidor o contenedor Docker, no mediante HACS. Si GitHub no está accesible, aparece «No se pudo comprobar» y la tarjeta sigue funcionando.

Si las versiones de la tarjeta y de la integración difieren (caché del navegador obsoleta), también se marca en naranja.

## Notification Center (opcional)

**Novedad en 1.2.0.** Si la integración **Notification Center** está instalada, Zigbee2MQTT Manager puede enviarle sus notificaciones. El Notification Center recoge las notificaciones de todas las integraciones conectadas y las distribuye (push, voz, etc.). Sin Notification Center no cambia nada: el gestor funciona como antes, no se envía nada y los interruptores no tienen efecto.

La conexión sigue la interfaz común (esquema 1) a través del bus de eventos de Home Assistant. El gestor se registra solo al arrancar y a petición, y sincroniza su estado inicial. Está **activada** por defecto y se controla en dos sitios:

- **Tarjeta:** Bridge (rueda dentada) → sección **Notification Center** con un interruptor principal y uno por tipo de notificación (solo administradores, no en modo de solo lectura). El cambio surte efecto al instante, sin recargar la integración.
- **Configurar** la integración: «Enviar notificaciones al Notification Center» y la selección de los tipos de notificación.

| Tipo de notificación | Urgencia | Cuándo |
|---|---|---|
| Bridge sin conexión | crítica | Zigbee2MQTT informa de que el bridge está sin conexión; se cierra en cuanto vuelve a estar en línea |
| Batería crítica | crítica | Nivel de batería por debajo del umbral de «batería crítica» |
| Dispositivo sin conexión | aviso | Zigbee2MQTT informa de que el dispositivo está sin conexión |
| Batería baja | aviso | Nivel de batería por debajo del umbral de «batería baja», pero no de «crítica» |
| Actualización de firmware disponible | info | Hay una actualización de firmware para el dispositivo |
| Dispositivo nuevo | info | Un dispositivo se ha unido a la red (una sola vez) |
| Dispositivo salió de la red | info | Un dispositivo ha salido de la red (una sola vez) |

Se aplican los umbrales ya existentes de las opciones de la integración; no hay umbrales nuevos. Un dispositivo por debajo del umbral crítico aparece solo como «batería crítica», no además como «baja». Se crea exactamente una notificación por cambio; cuando la situación desaparece (el dispositivo vuelve a estar en línea, se cambia la batería), la notificación se cierra automáticamente. Tras el arranque, el gestor espera unos 20 segundos después de la lista de dispositivos antes de comunicar el estado inicial; este llega al Notification Center como «initial» y no provoca una avalancha de notificaciones push. Los textos están disponibles en alemán, inglés, neerlandés, francés y español.

Privacidad: las notificaciones contienen nombres de dispositivos y niveles de batería y permanecen dentro de Home Assistant. El diagnóstico y los registros solo contienen contadores por tipo de notificación, ningún contenido.

## Ajustes de la integración

En **Configurar** (con la versión instalada): umbral de «batería baja», umbral de «batería crítica» (debe ser menor o igual), eventos activados/desactivados, notificaciones al Notification Center activadas/desactivadas y selección de los tipos de notificación. **Reconfigurar** permite cambiar el base topic. Desde 1.2.0 también: «Sin noticias desde hace … horas» (0 = desactivado), «Las actualizaciones de firmware activan el problema» y «Sin noticias desde hace tiempo activa el problema». Además: «Entrada en la barra lateral» (por defecto: activada). Novedad en la 1.3.0: **broker MQTT externo** opcional (dirección, puerto, usuario, contraseña, TLS; experimental). Novedad en la 1.3.0: **«Perdido» tras (días)** (por defecto 7, 0 = desactivado). Los campos numéricos (batería, horas, días) tienen un deslizador con campo de entrada.

## Seguridad

Todas las acciones de escritura (renombrar, opciones, conmutar funciones, eliminar, firmware, grupos, bindings, emparejamiento, reinicio, comprobación de versión, ajustes del Notification Center) y la carga de los detalles del dispositivo están limitadas por WebSocket a los **administradores**. El backend valida las entradas (nombres duplicados, opciones desconocidas, valores de bridge permitidos). Al conmutar una función, el backend comprueba además que existe, que es escribible y que el valor es exactamente su valor de encendido o apagado. La tarjeta escapa todos los textos; los valores de color pasan por una lista de permitidos.

## Limitaciones conocidas

- **Payloads de Z2M sin validar:** `device/options`, la estructura de bindings en `bridge/devices` y las opciones del bridge (`log_level`, `last_seen`). Si tu versión de Z2M difiere, la función afectada queda sin efecto o notifica un error.
- Las opciones de dispositivo admiten tipos simples (número, interruptor, selección, texto), no opciones anidadas.
- La vista previa de entidades al renombrar encuentra los dispositivos mediante los identificadores MQTT y puede quedar vacía con una configuración de descubrimiento poco habitual.
- «Instalar todos» espera hasta dos horas por dispositivo a que termine la actualización.
- Tras un reinicio, batería, señal y estado OTA aparecen primero desde la caché y se actualizan con el siguiente mensaje del dispositivo.
- **Visualización sin conexión (desde 1.0.5) y estado de las pruebas:** la tarjeta toma la disponibilidad de Zigbee2MQTT. Si un dispositivo ha emitido en directo tras un mensaje de sin conexión, la tarjeta lo muestra como accesible. Se ha comprobado con datos simulados, **no con hardware real**. Está por ver si así desaparecen las falsas indicaciones de sin conexión notificadas en 1.0.4 (sensores, enchufe): se agradecen expresamente los comentarios.
- La ventana y la sección «Funciones (expose)» se corrigieron en 1.0.5 (bucle infinito al redibujar), pero tampoco se probaron con hardware real ni en la aplicación complementaria de iOS/Android.
- **Novedad en 1.1.0, estado de las pruebas:** agrupar, filtros, interruptores en las funciones y copiar se comprobaron con datos simulados y en un navegador sin interfaz, **no con hardware real** ni en la aplicación complementaria de iOS/Android. Está por ver si Zigbee2MQTT acepta cada interruptor como se espera (p. ej. en dispositivos con varios endpoints).
- La clase de dispositivo es una aproximación a partir de las funciones del dispositivo; los casos especiales pueden acabar en «Otros» o «Sensores».
- Los interruptores actúan al instante y sin confirmación (también los de configuración, como el bloqueo infantil). El portapapeles requiere HTTPS.
- **Novedad en 1.2.0, estado de las pruebas:** la conexión con el Notification Center, el sensor de problema, el sensor «Dispositivos desactivados», la asignación de área/dispositivo HA, el comentario (visualización y edición), los dispositivos desactivados con su chip, «sin noticias desde hace tiempo» y la entrada de la barra lateral se comprobaron con mensajes MQTT y registros simulados (pytest con el entorno de pruebas de Home Assistant) y en un navegador simulado (jsdom), **no en hardware real, no con un Notification Center real, no en Safari, Chrome, Firefox ni en la aplicación companion, y no con 75 dispositivos reales**. Lo mismo vale para las correcciones del parpadeo y del salto de desplazamiento (issue #5); por eso valores como «visto por última vez» y la señal se actualizan como mucho cada 2 segundos. Si el bridge se reinicia, según el ajuste de disponibilidad de Zigbee2MQTT los dispositivos pueden notificarse brevemente como sin conexión y cerrarse después. La asignación al dispositivo HA reconoce la dirección IEEE en los identificadores MQTT; con un descubrimiento inusual, área y dispositivo HA quedan vacíos. El comentario procede de la configuración del dispositivo en Z2M (`description`) y se establece al guardar mediante `bridge/request/device/options`; no está comprobado si tu versión de Z2M lo incluye en `bridge/info` y acepta el guardado como se espera. «Sin noticias desde hace tiempo» es informativo y no es un tipo de notificación propio del Notification Center. La entrada de la barra lateral es un panel de Home Assistant y no un panel Lovelace (issue #6); solo se comprobó frente al registro de paneles del entorno de pruebas, no en una barra lateral real.
- **Novedad en 1.2.1, estado de pruebas:** botón de red, enlaces de entidad y dispositivo, ausentes en gris y el cuadro del nombre se han comprobado con datos simulados, **no en hardware real ni en una instalación real de Home Assistant**. La tarjeta serbia está traducida solo en parte.
- **Estado de las pruebas 1.3.0:** Se probaron el procesamiento del mapa de red (lectura de nodos y enlaces, construcción del árbol, respuestas defectuosas) con un programa de pruebas y la tarjeta en un navegador sin interfaz (Chromium) con datos simulados (10 routers, 40 dispositivos finales, un router sin conexión): todas las pestañas, la ventana del dispositivo con el interruptor, los acordeones, la confirmación con dos clics, el estado de carga y el modo de solo lectura en los siete idiomas. **Sin probar:** en hardware real y con la respuesta real de Zigbee2MQTT (formato, duración, carga de la red), con redes muy grandes, en la aplicación complementaria de iOS/Android. La parte de Python (petición del mapa de red, almacenamiento, ignorar sin conexión, configuración, **broker externo**, **comprobación de actualizaciones de Z2M**) solo se comprobó con `py_compile` y `pyflakes` (errores de sintaxis, nombres desconocidos) y **no se ejecutó en Home Assistant**; lo mismo vale para la parte del Notification Center del interruptor. El dibujo de la red es una aproximación de las rutas reales. La tarjeta en serbio está traducida solo en parte. También probado: el icono del título (activado/desactivado, archivo de imagen defectuoso, título vacío u oculto, título con caracteres especiales) y el editor de la tarjeta en todos los idiomas se comprobaron en un navegador headless; el editor en una instalación real de Home Assistant (`ha-form` real) **no** está probado. También probado en un navegador headless con datos simulados: el arrastre del mapa de red con el ratón (horizontal y vertical, clic suprimido tras arrastrar, un clic normal abre la ventana), la descripción en la lista y la ventana (también con un antiguo `show_comment: false` en la configuración), el editor de la tarjeta y todas las pestañas en las ocho variantes de idioma. **No probado:** el cuadro de diálogo de opciones con deslizador y campo de entrada en Home Assistant, el arrastre en dispositivos reales y con el tacto, y la lectura de la descripción desde `bridge/devices` con un Zigbee2MQTT real.
- **Estado de las pruebas 1.3.1:** En Chromium el salto de la lista solo pudo reproducirse haciendo que `focus()` desplace como en Firefox/Safari (la 1.3.0 saltaba, la 1.3.1 no). **No está probado** en Firefox, Safari, la app companion ni en una instalación real de Home Assistant con 97 dispositivos. Se agradecen comentarios (indica el navegador o la app).
- **Estado de las pruebas 1.5.1:** indicación de estadísticas, flujo de cámara (vista propia en un dispositivo táctil simulado, recurso al campo de archivo) y presentación Expose comprobados en un navegador headless. **No** en un dispositivo Android real, no en la app complementaria (allí la cámara depende del permiso de la app).
- **Estado de las pruebas 1.5.0:** véase arriba en «Novedades de la 1.5.0». **No probado:** hardware real, la cámara real (permisos, vertical/horizontal), Firefox, Safari, app complementaria, el mapa de red con los datos reales del issue #31. El **serbio en la tarjeta** y el **README en rumano** no han sido revisados por hablantes nativos; `sr-Latn` se genera automáticamente a partir de `sr`.
- **Estado de las pruebas 1.4.0:** Backend con 50 casos de prueba en un entorno de pruebas real de Home Assistant; tarjeta en Chrome (headless): las siete pestañas, la ventana, las nueve variantes de idioma, el número de columnas con siete anchos, el campo numérico, el editor, sin errores de JavaScript. **No verificado:** hardware real, una instalación de Home Assistant en funcionamiento, Firefox, Safari, la app complementaria. **El italiano y el serbio** **no han sido revisados por hablantes nativos**.

## Solución de problemas

- **No se encuentra la tarjeta:** vacía la caché del navegador; en Ajustes → Paneles → Recursos comprueba que exista `/zigbee2mqtt_manager_files/…` (en modo YAML, añádelo manualmente).
- **Un dispositivo aparece sin conexión pero es accesible:** el estado lo notifica el propio Zigbee2MQTT (`<base_topic>/<dispositivo>/availability`). Comprueba ahí el valor, p. ej. con MQTT Explorer (Ajustes → Dispositivos y servicios → MQTT → Configurar). Si hay problemas, envía la descarga de diagnóstico e indica el ajuste de Z2M `availability` (p. ej. `timeout`) y el modelo del dispositivo. En dispositivos con batería, Z2M marca «offline» solo tras horas sin mensajes.
- **Sin estado en línea/sin conexión:** activa `availability: true` en Zigbee2MQTT. Sin disponibilidad, el punto del icono muestra el estado deducido de «última actividad»: verde semitransparente = oído en las últimas 25 horas, naranja = nada oído desde hace más tiempo, gris = aún ningún mensaje. Una información emergente en el punto explica el origen. El rojo («sin conexión») solo existe con la disponibilidad de Z2M activada.
- **Imágenes de dispositivos:** la tarjeta carga las imágenes directamente en el navegador desde `www.zigbee2mqtt.io` (la misma fuente que la interfaz de Z2M, archivo según el nombre del modelo). Un `icon` definido en Z2M para el dispositivo tiene prioridad. Si no hay imagen o el sitio no es accesible (p. ej. sin internet), aparece el icono. Con `show_images: false` no se hacen peticiones externas.
- **Falta «última actividad»:** define `advanced.last_seen: ISO_8601` o cambia la opción del bridge en la categoría Bridge.
- **«Sin conexión con la integración»:** ¿está cargada la integración? ¿Son correctos `base_topic` o `entry_id`?
- **Las funciones (expose) faltan o muestran «aún sin valor»:** el valor aparece en cuanto el dispositivo envía por primera vez (Zigbee2MQTT no conserva los estados de los dispositivos). La sección solo se muestra para dispositivos con definición de Zigbee2MQTT. La carga de los detalles está reservada a los administradores.
- **La ventana o las funciones (expose) no responden (solo versión 1.0.4):** actualiza a 1.0.5, reinicia Home Assistant, vacía la caché del navegador (Ctrl+F5) o recarga la aplicación complementaria.
- **Banner del bridge «Versión no compatible»:** Zigbee2MQTT 1.x no es compatible.
- **Copiar no funciona:** el navegador solo permite el portapapeles mediante HTTPS (o `localhost`). Si no, el texto aparece seleccionado en un campo de la ventana: copia con Ctrl+C.
- **Un interruptor en las funciones no hace nada:** el comando va a `<base_topic>/<dispositivo>/set`. Comprueba en Zigbee2MQTT que el dispositivo es accesible; la tarjeta muestra el valor que devuelve el dispositivo.
- **No llega nada al Notification Center:** ¿está instalada y cargada la integración Notification Center? ¿Están activados el interruptor principal y el tipo correspondiente (tarjeta: Bridge → Notification Center)? Tras el arranque, el gestor espera unos 20 segundos antes de enviar el estado inicial.
- Registros: pon `custom_components.zigbee2mqtt_manager` en `debug`.

## Historial de versiones

| Versión | Cambios |
|---|---|
| **1.6.2** | Todas las funciones verificadas; columnas de la lista seleccionables en «Ajustes», también en la barra lateral (deseo de los comentarios). |
| **1.6.1** | Cinco funciones verificadas, tres aún experimentales; la etiqueta se oculta tras opinar (issue #32). |
| **1.6.0** | Funciones experimentales siempre visibles, marca y cruz para opinar, pestaña «Ajustes», `show_statistics`, confirmación de valores numéricos. |
| **1.5.1** | Corregido: las estadísticas muestran **Desconocido** y una indicación sobre la disponibilidad en lugar de solo «0 en línea, 0 sin conexión»; **Hacer foto** abre la vista de cámara en Android; **Funciones (Expose)** sin segunda barra de desplazamiento y con etiqueta legible en los campos numéricos. |
| **1.5.0** | Corregido: el **mapa de red** sigue los padres notificados (issue #31). Números con **deslizador y entrada directa**, también negativos (issue #26). Nuevo (experimental): pestaña **Estadísticas**, **imágenes de dispositivo propias** (subida o cámara). Nuevo: icono **`zmm:logo`**. Incorporado: serbio en la tarjeta (PR #29), README en rumano (PR #30). |
| **1.4.0** | Nuevo (experimental, apagado por defecto): fijar **valores numéricos** de funciones editables en la ventana (issue #26) y **lista de dispositivos en varias columnas** (issue #24); interruptor principal, clave `show_experimental` e interruptor por función (véase `EXPERIMENTELL.md`). Nuevo: idioma **italiano** (PR #25, Salvatore Scalzi), **serbio** en el Notification Center (PR #28, Brano). |
| **1.3.1** | Corregido: la **lista de dispositivos volvía una y otra vez al principio al desplazarse** (casi inutilizable con 97 dispositivos). Causa supuesta: en cada redibujado la tarjeta devolvía el foco con `focus()` al último campo usado (búsqueda, ordenación, agrupación, filtro); Firefox, Safari y la app companion desplazan entonces ese campo a la vista, es decir, hacia arriba. Un campo que aún tiene el foco ya no se toca, uno sustituido recupera el foco sin desplazamiento, y la tarjeta restablece la posición de desplazamiento tras cada redibujado. |
| **1.3.0** | Novedad: **mapa de red** en la categoría Red (coordinador, routers y nubes de dispositivos finales como dibujo, debajo un acordeón por router con las conexiones; lectura con «Releer la red»), con **zoom** (barra de zoom, gesto de dos dedos, Ctrl + rueda del ratón) y **arrastre con el botón del ratón pulsado** en todas las direcciones. Novedad: la **descripción** de Zigbee2MQTT en la lista de dispositivos y arriba en la ventana del dispositivo (issue #16; opción de la tarjeta ahora `show_description`, el texto del fabricante se llama **Descripción del producto**). Novedad: **campos numéricos en el cuadro de opciones con un campo de entrada junto al deslizador** (issue #17); `max_rows` y `zoom` son campos de entrada en el editor de la tarjeta. Novedad: **dispositivos perdidos** (sin mensajes desde hace días) se tratan como sin conexión, ajuste «Perdido» tras (días). Novedad: **ignorar el estado sin conexión** por dispositivo (issue #15). Novedad: **broker MQTT externo** opcional (issue #14, experimental). Novedad: **comprobación de actualizaciones de Zigbee2MQTT con aviso y notificación** (PR #18, @seebaer1976). Novedad: **icono de la integración junto al título de la tarjeta** (`show_title_icon`). Novedad: **editor de la tarjeta en varios idiomas** (issue #22). Novedad: idioma **rumano** (PR #21, gracias a @robex2005). Los issues #12 y #13 ya estaban corregidos en la 1.2.2. |
| **1.2.2** | Novedad: categoría propia **Red** en la barra de la tarjeta (explica cómo indicar la dirección del mapa de red, `show_network`). Corregido: con el idioma de Home Assistant **serbio (latino, `sr-Latn`)**, la tarjeta, el mensaje de bienvenida y el aviso de versión salían en cirílico porque solo se evaluaba la parte «sr»; ahora hay un bloque de textos en latino. |
| **1.2.1** | Novedad: botón **Red** (mapa de red de Zigbee2MQTT), enlaces de entidades y dispositivo a Home Assistant, **nombre en la barra lateral** configurable, **dispositivos ausentes** visibles en gris (ficha, filtro, sensor, evento, Notification Center, «Olvidar»), idioma **Српски**, README con barra de idiomas con banderas, enlace al blog e imágenes. Corregido: imágenes que faltaban en modelos con espacios (p. ej. enchufes innr). |
| **1.2.0** | Novedad: el **comentario** de un dispositivo se puede **editar** en la ventana (sección «Comentario», guardado a través de Zigbee2MQTT en `description`, no en modo de solo lectura). Novedad: chip **Desactivados** y sensor **Dispositivos desactivados** (contador y lista de nombres). Novedad: **entrada en la barra lateral** (panel de Home Assistant, solo administradores, desactivable en Configurar) que muestra la tarjeta como página completa (issue #6). Novedad: **conexión con el Notification Center** (opcional, interfaz esquema 1) con siete tipos de notificación (bridge sin conexión, batería crítica, dispositivo sin conexión, batería baja, actualización de firmware, dispositivo nuevo, dispositivo que ha dejado la red), interruptor principal e interruptor por tipo en la tarjeta y en el diálogo Configurar. Novedad: **problema global** como sensor binario (clase de dispositivo `problem`) con todos los contadores y listas de dispositivos como atributos; **área**, **dispositivo HA** y **comentario** en lista, ventana y búsqueda, agrupar por **área**; **«sin noticias desde hace tiempo»** (chip, filtro, insignia, horas ajustables); ayudas de configuración (enlaces my.home-assistant.io, aviso único tras la configuración, plantilla de panel en `examples`). Corregido (issue #7): los dispositivos **desactivados** en Zigbee2MQTT ya no cuentan como sin conexión (estado propio «Desactivado», excluidos de contadores, sensores y Notification Center). Corregido (issue #5): la tarjeta **parpadeaba y saltaba arriba al desplazarse**, porque se redibujaba por completo en cada actualización de datos; ahora solo se actualizan las partes modificadas (imágenes, filas, acordeones y foco de entrada permanecen, redibujado por datos como mucho cada 2 segundos). Corregido: **escribir en la búsqueda y los campos en el escritorio** activaba atajos de teclado de Home Assistant (p. ej. «e» abría la búsqueda de entidades). Corregido (issue #4): asignación de dispositivos HA sin la correspondencia obsoleta `device_registry.devices`. Los cambios en los interruptores del Notification Center ya no recargan la integración. Restos de inglés en los textos alemanes (`strings.json`) corregidos. **Francés** (gracias a @Locodice67, PR #3; adoptado y adaptado: tuteo, textos nuevos) y **español** añadidos. |
| **1.1.0** | Novedad: **agrupar** las listas por fabricante o clase de dispositivo (acordeón) y **filtrarlas** (estado en línea/sin conexión, alimentación, señal, rol de red, firmware, última actividad, sin grupo Zigbee, fabricante, clase de dispositivo; filtros activos como chips). Los **interruptores** editables en «Funciones (expose)» se pueden conmutar directamente. Nueva sección de la ventana **Entidades (para automatizaciones)** y botones de copiar para los nombres de entidades. Editor: `show_group_by`, `default_group_by`, `show_filters`. Backend: nueva acción `set_expose` (solo administradores, valores validados) y clase de dispositivo por dispositivo. |
| 1.0.5 | Corregido: la ventana y la sección «Funciones (expose)» no respondían (bucle infinito al redibujar, la imagen del dispositivo parpadeaba). Visualización sin conexión protegida frente a mensajes obsoletos. Neerlandés añadido (tarjeta, integración, README), LICENSE y `examples/` añadidos. Gracias a @pr0xyzer (PR #2): asignación de entidades de HA mediante identificadores MQTT con más de dos valores (lista al renombrar). |
| 1.0.4 | Todas las funciones expose en la ventana del dispositivo, varios sticks (varias instancias), corrección en las opciones de dispositivo. |
| 1.0.3 | Primera versión oficial. |

## Integridad de los archivos

Cada archivo `.py`, `.js` y `.yaml` lleva en la primera línea un hash SHA-256 del contenido a partir de la línea 2. Comprobación: `tail -n +2 archivo.py | sha256sum`. Los archivos JSON no pueden llevar comentarios; sus hashes (SHA-256 del archivo completo) están aquí:

| Archivo | SHA-256 |
|---|---|
| `custom_components/zigbee2mqtt_manager/manifest.json` | `37881992bdad5573649f51e7d0922056653f2cff380818527a2a2969117fd5e6` |
| `custom_components/zigbee2mqtt_manager/strings.json` | `54e0e39e27ea1339e1b6c548aa1a1c819e85b07b655fc0730468cf0aa0ba197e` |
| `custom_components/zigbee2mqtt_manager/icons.json` | `7edb380606df1bfbae5954235fcab84bed87d0b0d5a1c40834653dbd1a7c3d7e` |
| `custom_components/zigbee2mqtt_manager/translations/de.json` | `54e0e39e27ea1339e1b6c548aa1a1c819e85b07b655fc0730468cf0aa0ba197e` |
| `custom_components/zigbee2mqtt_manager/translations/en.json` | `908406c27dc634be8e5032a2723f20d93a70e4e146dcc475b64a8af7686ebb0b` |
| `custom_components/zigbee2mqtt_manager/translations/nl.json` | `8958ed4c0344c295b0111c963e945b869ff1fef07ce25b22b1b7406a4ed4fb99` |
| `custom_components/zigbee2mqtt_manager/translations/fr.json` | `00d6d115422f47705000ecb7a1609c9f9508f1a7f89ce64cb63efc58918a5021` |
| `custom_components/zigbee2mqtt_manager/translations/es.json` | `b0e716331073eda4032896aceb95883ae4befb72a345c6ef37d90020a539331f` |
| `custom_components/zigbee2mqtt_manager/translations/sr.json` | `4ba3af6b2f2a2c18a58d37ea7fee88703891126248817eec9c58e897395ad742` |
| `custom_components/zigbee2mqtt_manager/translations/ro.json` | `8106600448920acafa23c33d076049eae53cd647bab315d419742732d237f75d` |
| `custom_components/zigbee2mqtt_manager/translations/it.json` | `1689fed6bd9d127f01e7e147dc76086592379d2f0bac4adcba1ffb4d301f1612` |
| `custom_components/zigbee2mqtt_manager/translations/sr-Latn.json` | `5cc912f410e10eee2c32c669f642038e9444c744cdf6ee6707dffda4e2f73694` |
| `hacs.json` | `8939982e245783f7a41fb7f76e3da661b7250b5cec9385085ab68f19cea5cfda` |

## Privacidad y opiniones

Sin un clic no se envía nada. La marca muestra antes lo que se transmite (proyecto, versión, función, versión de Home Assistant) y lo envía a https://feedback.meinesmartewelt.de/. La ventana de problemas, opiniones y deseos carga la página de feedback.meinesmartewelt.de solo tras un clic; esos datos van en la dirección. Ayuda individual: [mis tickets](https://meinesmartewelt.de/meine-tickets).

## Meine smarte Welt

Seguirme apoya mi trabajo: [YouTube](https://www.youtube.com/@meinesmartewelt?sub_confirmation=1) · [Facebook](https://www.facebook.com/meinesmartewelt) · [Instagram](https://www.instagram.com/meinesmartewelt) · [TikTok](https://www.tiktok.com/@meinesmartewelt) · [GitHub](https://github.com/meine-smarte-welt) · [Blog](https://meinesmartewelt.de)

## Licencia

MIT
