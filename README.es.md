<p align="center"><img src="skills/avatar-animator/persona-mcp/assets/drop.svg" width="64" height="64" alt=""></p>

<h1 align="center">Avatar Animator</h1>

<p align="center">
  <strong>Da vida a tus personajes SVG con IA.</strong>
</p>

<p align="center"><sub><a href="README.md">English</a> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.zh-TW.md">繁體中文</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <strong>Español</strong> · <a href="README.fr.md">Français</a> · <a href="README.de.md">Deutsch</a> · <a href="README.pt-BR.md">Português</a> · <a href="README.ru.md">Русский</a></sub></p>

<p align="center">
  <a href="#primeros-pasos">Primeros pasos</a> ·
  <a href="#funciones">Funciones</a> ·
  <a href="#casos-de-uso">Casos de uso</a> ·
  <a href="#documentación">Documentación</a>
</p>

![Un cuadrado morado guiña un ojo, un brote verde salta y una gota naranja inclina la cabeza.](docs/assets/guide/hello.webp)

## Descripción del proyecto

Avatar Animator es una habilidad para agentes de IA que permite a diseñadores y desarrolladores animar personajes a partir de un SVG o de una forma predefinida. Describe hacia dónde debe mirar el personaje, cuándo debe asentir y cuánto debe durar cada pausa. Ajusta el resultado en el navegador.

Exporta una imagen o un vídeo, o integra el personaje en tu aplicación con React o el SDK web. Por ejemplo, un asistente de voz puede cambiar de expresión al escuchar, pensar y responder.

https://github.com/user-attachments/assets/efe16f76-83d3-45d9-9676-c7d6b15fa777

## Funciones

### Elige el aspecto

Elige una de las cinco formas de la barra de herramientas o importa tu propio SVG. Cambia el color y arrastra el personaje para verlo desde distintos ángulos.

![Gota naranja, cuadrado morado, triángulo amarillo, círculo azul y octágono rosa.](docs/assets/guide/shapes.png)

Guarda [sprout.svg](docs/assets/guide/sprout.svg) y ábrelo con **+**. Elige el color `#25BD88` y reproduce **Happy**.

![La silueta del brote cobra ojos y sonríe.](docs/assets/guide/import.png)

### 17 combinaciones de movimiento y expresión a un clic

Una inclinación de cabeza para escuchar, un guiño cómplice o un salto de alegría. Cada ajuste predefinido combina mirada, expresión y postura para dar vida a tu personaje SVG.

![Listening, Thinking, Speaking](docs/assets/guide/presets-listen-think-talk.webp)

![Idle, Working, Look Around](docs/assets/guide/presets-idle-work-look.webp)

![Blink, Wink, Nod](docs/assets/guide/presets-blink-wink-nod.webp)

![Curious, Skeptical, Confused](docs/assets/guide/presets-curious-doubt-puzzle.webp)

![Bounce, Spin, Happy](docs/assets/guide/presets-jump-spin-happy.webp)

![Shake Head, Surprised](docs/assets/guide/presets-shake-surprise.webp)

### ¿No encuentras el gesto ideal? Créalo con IA.

Describe el gesto en el chat de la izquierda y mira el resultado en el lienzo de la derecha. Pide que mantenga la mirada medio segundo más y observa la diferencia.

![Ejemplo de chat y lienzo en OpenCode — Mira a la izquierda, primero con los ojos. Vuelve al centro y asiente. Espera medio segundo más.](docs/assets/guide/agent-es.webp)

<p align="center"><sub>Ejemplo de chat y lienzo en OpenCode</sub></p>

<details>
<summary>Copia los dos mensajes y pruébalos</summary>

**01 · Quick glance**

> Crea un bucle de dos segundos llamado Quick glance. Mira a la izquierda primero con los ojos y luego gira la cabeza. Vuelve al centro y asiente una vez. Reprodúcelo con el personaje actual.

**02 · Long glance**

> Guarda otra versión como Long glance. Mantén la mirada a la izquierda medio segundo más. Conserva la velocidad al asentir y acorta la pausa final.

Para reproducir la comparación, entrega al agente los fotogramas clave de [Quick glance](docs/assets/guide/quick-glance.json) y [Long glance](docs/assets/guide/long-glance.json) y pídele que guarde cada movimiento con `save_motion`.

</details>

#### Agentes de IA compatibles

- **[OpenCode](https://opencode.ai/docs/skills/)** — Probado en escritorio. El complemento permite abrir el lienzo con `/avatar`.
- **[Codex](https://developers.openai.com/codex/skills/) · [Claude Code](https://code.claude.com/docs/en/skills) · [Cursor](https://cursor.com/docs/context/skills) · [Gemini CLI](https://geminicli.com/docs/cli/skills/)** — Instala la habilidad y permite ejecutar comandos locales de Node.js.

### Exporta tu creación

Guarda una imagen transparente, comparte un sticker animado o controla el personaje desde tu aplicación. Descarga los ejemplos aquí.

| Imagen | Animación | Aplicación |
| :---: | :---: | :---: |
| ![PNG](docs/examples/sprout.png) | ![Bounce](docs/examples/bounce.gif) | ![listen → think → talk → idle](docs/examples/player.webp) |
| [PNG](docs/examples/sprout.png) · [SVG](docs/assets/guide/sprout.svg) | [GIF](docs/examples/bounce.gif) | [React ZIP](docs/examples/sprout-react.zip) · [Web SDK ZIP](docs/examples/sprout-web.zip) |

Descomprime el paquete y abre `Avatar/index.html` sin conexión. En React, copia la carpeta `Avatar` en `src`.

## Casos de uso

### Notas de voz · Indica cuándo hablar

La mascota escucha la nota sobre la reunión del viernes, piensa al enviarla y habla cuando empieza el audio.

![Notas de voz · Indica cuándo hablar](docs/examples/voice.webp)

`listen` → `think` → `talk` → `idle`

> **Prueba este mensaje** · Conecta los eventos de grabación y reproducción. Espera al audio aunque llegue el texto y vuelve al reposo al terminar o interrumpirlo.

<details>
<summary>Código de ejemplo · React</summary>

```jsx
import Persona from './Avatar/Persona.jsx'

export function VoiceNote({ recording, pending, playing }) {
  const motion = recording ? 'listen' : playing ? 'talk' : pending ? 'think' : 'idle'
  return <Persona size={160} motion={motion} />
}
```

</details>

### Portafolio · Sigue la mirada del visitante

Entre dos proyectos, la mascota mira la tarjeta señalada con el ratón o el teclado y asiente al seleccionarla.

![Portafolio · Sigue la mirada del visitante](docs/examples/portfolio.webp)

`lookAt(-0.9, 0)` → `lookAt(0.9, 0)` → `nod` → `lookAt()`

> **Prueba este mensaje** · Mueve solo los ojos al cambiar el foco. Responde también al toque y libera la mirada al salir.

<details>
<summary>Código de ejemplo · Web SDK</summary>

```html
<canvas id="mascot" width="180" height="180" style="width:180px;height:180px"></canvas>
```

```js
import { mountPersona } from './Avatar/persona-player.mjs'

const project = await fetch('./Avatar/bot.persona.json').then(r => r.json())
const bot = mountPersona(document.querySelector('#mascot'), project)
await bot.ready
document.querySelector('#mascot').addEventListener('personaend', () => bot.play('idle'))

function bindCard(bot, card, x) {
  const follow = () => bot.lookAt(x, 0)
  card.onpointerenter = card.onfocus = follow
  card.onpointerleave = card.onblur = () => bot.lookAt()
  card.onclick = () => { follow(); bot.play('nod') }
}
bindCard(bot, document.querySelector('#brand'), -0.9)
bindCard(bot, document.querySelector('#motion'), 0.9)
```

</details>

### Archivos · Facilita el reintento

La conexión se corta al 60 %. La mascota parece confundida junto al error y el botón de reintento. Sonríe al terminar.

![Archivos · Facilita el reintento](docs/examples/upload.webp)

`work` → `puzzle` → `work` → `happy`

> **Prueba este mensaje** · Repite Working durante la subida. Conserva el archivo si falla y ofrece reintentar. Reproduce Happy cuando el servidor confirme el éxito.

<details>
<summary>Código de ejemplo · Web SDK</summary>

```html
<canvas id="mascot" width="180" height="180" style="width:180px;height:180px"></canvas>
```

```js
import { mountPersona } from './Avatar/persona-player.mjs'

const project = await fetch('./Avatar/bot.persona.json').then(r => r.json())
const bot = mountPersona(document.querySelector('#mascot'), project)
await bot.ready
document.querySelector('#mascot').addEventListener('personaend', () => bot.play('idle'))

async function submit(file, upload, showRetry) {
  bot.play('work')
  try {
    await upload(file)
    bot.play('happy')
  } catch (error) {
    bot.play('puzzle')
    showRetry(error, () => submit(file, upload, showRetry))
  }
}
```

</details>

### Inglés · Ofrece una pista

Al elegir «stone», el personaje inclina la cabeza y da una pista. Con «sprout», sonríe y muestra la frase completa.

![Inglés · Ofrece una pista](docs/examples/quiz.webp)

`idle` → `curious` → `happy`

> **Prueba este mensaje** · Da una pista al primer error y una explicación al segundo. Sonríe al acertar.

<details>
<summary>Código de ejemplo · Web SDK</summary>

```html
<canvas id="mascot" width="180" height="180" style="width:180px;height:180px"></canvas>
```

```js
import { mountPersona } from './Avatar/persona-player.mjs'

const project = await fetch('./Avatar/bot.persona.json').then(r => r.json())
const bot = mountPersona(document.querySelector('#mascot'), project)
await bot.ready
document.querySelector('#mascot').addEventListener('personaend', () => bot.play('idle'))

function answer(word, attempt) {
  if (word === 'sprout') {
    bot.play('happy')
    return 'A tiny green sprout grew from the seed.'
  }
  bot.play(attempt === 1 ? 'curious' : 'nod')
  return attempt === 1 ? 'It just started to grow.' : 'A sprout is a young plant.'
}
```

</details>

### Stickers · Cuatro respuestas para el equipo

Mantén la forma y el color. Elige cada gesto en **Export → GIF**. Haz clic para guardar cada GIF de 320 × 320.

| Entendido | Me encargo | Listo | No entiendo |
| :---: | :---: | :---: | :---: |
| [![Entendido](docs/examples/nod.gif)](docs/examples/nod.gif) | [![Me encargo](docs/examples/wink.gif)](docs/examples/wink.gif) | [![Listo](docs/examples/happy.gif)](docs/examples/happy.gif) | [![No entiendo](docs/examples/puzzle.gif)](docs/examples/puzzle.gif) |
| Nod | Wink | Happy | Confused |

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
