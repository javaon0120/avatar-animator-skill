<p align="center"><img src="skills/avatar-animator/persona-mcp/assets/drop.svg" width="64" height="64" alt=""></p>

<h1 align="center">Avatar Animator</h1>

<p align="center">
  <a href="README.md">English</a> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.zh-TW.md">繁體中文</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a><br>
  <strong>Español</strong> · <a href="README.fr.md">Français</a> · <a href="README.de.md">Deutsch</a> · <a href="README.pt-BR.md">Português (BR)</a> · <a href="README.ru.md">Русский</a>
</p>

<p align="center">
  <strong>Da vida a tus personajes SVG con IA.</strong><br>
  Una habilidad para agentes de IA pensada para diseño y desarrollo. Describe el movimiento, compruébalo en el navegador e integra la mascota en tu aplicación con React o el SDK web.
</p>

<p align="center">
  <a href="#primeros-pasos">Primeros pasos</a> ·
  <a href="https://cdn.jsdelivr.net/gh/javaon0120/avatar-animator-skill@643a5f366acdf8422a11bea714b095e6e94e6bf6/docs/assets/avatar-animator-demo.mp4">Ver la demo</a> ·
  <a href="#funciones">Funciones</a> ·
  <a href="#casos-de-uso">Casos de uso</a> ·
  <a href="#documentación">Documentación</a>
</p>

![Un cuadrado morado guiña un ojo, un brote verde salta y una gota naranja inclina la cabeza.](docs/assets/guide/hello.webp)

## Galería

[**Ver la demo · 0:43**](https://cdn.jsdelivr.net/gh/javaon0120/avatar-animator-skill@643a5f366acdf8422a11bea714b095e6e94e6bf6/docs/assets/avatar-animator-demo.mp4) — Sigue el proceso desde la elección de la forma hasta el primer gesto personalizado en un chat.

Un brote, tres reacciones. Salta al recibir un mensaje, gira al actualizar la página y sonríe al terminar la tarea.

![El mismo brote salta, gira y sonríe.](docs/assets/guide/motions.webp)

## Funciones

### Elige el aspecto

Elige una de las cinco formas de la barra de herramientas o importa tu propio SVG. Cambia el color y arrastra el personaje para verlo desde distintos ángulos.

![Gota naranja, cuadrado morado, triángulo amarillo, círculo azul y octágono rosa.](docs/assets/guide/shapes.png)

Guarda [sprout.svg](docs/assets/guide/sprout.svg) y ábrelo con **+**. Elige el color `#25BD88` y reproduce **Happy**.

![La silueta del brote cobra ojos y sonríe.](docs/assets/guide/import.png)

### Dale personalidad

Prueba **Listening**, **Thinking** y **Speaking**. La mirada y los movimientos de cabeza indican de quién es el turno. Bajo el lienzo hay **17 movimientos predefinidos**. También puedes editar **Peek**, **Acknowledge** y **Doze**.

### Crea movimientos con IA

Imagina un asistente que lee un mensaje a la izquierda y asiente. Si mueve primero los ojos, se entiende qué ha captado su atención.

> Crea un bucle de dos segundos llamado Quick glance. Mira a la izquierda primero con los ojos y luego gira la cabeza. Vuelve al centro y asiente una vez. Reprodúcelo con el personaje actual.

### Ajusta el ritmo en la conversación

Si apenas le da tiempo a leer, pide una segunda versión y conserva la primera para compararlas.

> Guarda otra versión como Long glance. Mantén la mirada a la izquierda medio segundo más. Conserva la velocidad al asentir y acorta la pausa final.

![El brote de la derecha asiente medio segundo después que el de la izquierda.](docs/assets/guide/timing.webp)

Cuando el brote de la izquierda asiente, el otro sigue leyendo. Ambos bucles terminan a la vez.

Para reproducir la comparación, entrega al agente los fotogramas clave de [Quick glance](docs/assets/guide/quick-glance.json) y [Long glance](docs/assets/guide/long-glance.json) y pídele que guarde cada movimiento con `save_motion`.

### Exporta tu creación

Exporta un bucle para un prototipo o usa **React** o **Web SDK** en tu aplicación. Ambos paquetes incluyen una vista previa sin conexión y un reproductor independiente del editor.

<p align="center"><img src="docs/assets/guide/export.png" width="740" alt="Exportación de un PNG transparente de 1024 × 1024."></p>

## Casos de uso

**Indica cuándo escucha el asistente de voz.** Vincula el reproductor al estado de la conversación. Usa `listen` con el micrófono abierto, `think` al terminar el usuario, `talk` durante la respuesta e `idle` al finalizar.

| Contexto | Idea |
| --- | --- |
| Web interactiva | La mascota se asoma al abrir la ayuda y asiente al enviar una pregunta. |
| Estado de una tarea | Usa **Working** durante la subida, **Happy** si se completa y **Confused** si hay que reintentar. |
| Redes sociales | Exporta un guiño como GIF en bucle o añade un MP4 corto a un anuncio. |

## Primeros pasos

Necesitas [Node.js 22+](https://nodejs.org/), un navegador moderno y un agente de IA que pueda ejecutar comandos locales.

**1. Instala la habilidad desde el directorio del proyecto**

```bash
npx skills add javaon0120/avatar-animator-skill --skill avatar-animator
```

**2. Abre el lienzo en una nueva sesión del agente en ese proyecto**

> Abre Avatar Animator y muéstrame el lienzo.

Si el navegador no se abre, visita la URL local que devuelve el agente.

**3. Crea tu primer gesto en la misma sesión**

> Haz que la gota naranja mire hacia arriba, parpadee dos veces y dé un saltito de alegría. Guarda el gesto como Hello y reprodúcelo en bucle.

## Documentación

[Referencia en inglés](skills/avatar-animator/SKILL.md) · [Guía en chino](skills/avatar-animator/README.md) · [skills.sh](https://skills.sh/javaon0120/avatar-animator-skill/avatar-animator) · [Informar de un problema](https://github.com/javaon0120/avatar-animator-skill/issues)

<details>
<summary>Clientes compatibles y configuración local</summary>

El agente debe cargar la habilidad y ejecutar Node.js en el equipo del navegador. Con el servidor MCP `persona` puede invocar las herramientas directamente. El complemento de OpenCode añade `/avatar`. Los borradores se guardan en el navegador. Los ajustes y vistas previas que solicite el agente pueden incorporarse a la conversación.

</details>

<details>
<summary>Formatos de exportación y compatibilidad</summary>

| Objetivo | Opción de Export |
| --- | --- |
| Imagen fija | **PNG** para el fotograma con transparencia o **SVG** para la silueta original. |
| Animación | **GIF** en bucle y **MP4** tienen fondo blanco. **WebM** conserva la transparencia. |
| Aplicación | Con **Web SDK** o **React**, abre `index.html` sin conexión y vincula los estados a `idle`, `think` y `nod`. |
| Copia del proyecto | **JSON** guarda los ajustes y movimientos personalizados. |

La exportación de vídeo depende de los codificadores del navegador.

</details>

<details>
<summary>¿Puedo probar el editor sin IA?</summary>

```bash
git clone https://github.com/javaon0120/avatar-animator-skill.git
cd avatar-animator-skill
node skills/avatar-animator/persona-mcp/server.mjs --ensure
```

Abre la URL que aparece en la terminal y selecciona **Thinking** bajo el lienzo.

</details>

<details>
<summary>¿Qué SVG funciona mejor?</summary>

Usa una sola silueta sobre fondo transparente y deja espacio para los ojos en el centro, como en [sprout.svg](docs/assets/guide/sprout.svg).

</details>

**Licencia** — El repositorio aún no declara una licencia para todo el proyecto. Consulta los [avisos de terceros](skills/avatar-animator/persona-mcp/THIRD-PARTY.txt) para las dependencias.
