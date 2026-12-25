<p align="center"><img src="docs/assets/logo.png" width="64" height="64" alt=""></p>

<h1 align="center">Bot Avatar Lab</h1>

<p align="center">
  <strong>Gestalte deinen eigenen Bot-Avatar.</strong>
</p>

<p align="center"><sub><a href="README.md">English</a> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.zh-TW.md">繁體中文</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="README.es.md">Español</a> · <a href="README.fr.md">Français</a> · <strong>Deutsch</strong> · <a href="README.pt-BR.md">Português</a> · <a href="README.ru.md">Русский</a></sub></p>

<p align="center">
  <a href="#erste-schritte">Erste Schritte</a> ·
  <a href="#funktionen">Funktionen</a> ·
  <a href="#einsatzbeispiele">Einsatzbeispiele</a> ·
  <a href="#dokumentation">Dokumentation</a>
</p>

![Ein lila Quadrat zwinkert, ein grüner Sprössling hüpft und ein orangefarbener Tropfen neigt den Kopf.](docs/assets/guide/hello.webp)

## Über das Projekt

Bot Avatar Lab ist ein Skill für KI-Agenten, mit dem Design- und Entwicklungsteams SVG-Figuren animieren können. Importiere ein SVG oder wähle eine Grundform. Beschreibe die Blickrichtung, den Zeitpunkt eines Nickens und die Länge der Pausen und prüfe das Ergebnis im Browser.

Exportiere ein Bild oder Video oder integriere die Figur mit React oder dem Web SDK in deine App. Ein Sprachassistent kann so beim Zuhören, Nachdenken und Antworten unterschiedliche Gesichtsausdrücke zeigen.

![Bot Avatar Lab in Aktion](docs/examples/bot-avatar-lab.webp)

## Funktionen

### Gestalte deine Figur

Wähle eine der vier Formen in der Werkzeugleiste oder importiere ein eigenes SVG. Lege die Farbe fest und ziehe die Figur mit der Maus, um sie aus verschiedenen Winkeln zu betrachten.

![Oranger Tropfen, lila Quadrat, gelbes Dreieck und blauer Kreis.](docs/assets/guide/shapes.png)

Speichere [sprout.svg](docs/assets/guide/sprout.svg) und öffne die Datei über **+**. Stelle `#25BD88` als Farbe ein und starte **Happy**.

![Der Umriss des Sprösslings bekommt Augen und lächelt.](docs/assets/guide/import.png)

### 17 Vorlagen für Bewegung und Mimik

Aufmerksam den Kopf neigen, verschmitzt zwinkern oder vor Freude hüpfen. Jede Vorlage stimmt Blick, Mimik und Körperbewegung aufeinander ab. Ein Klick genügt, und deine SVG-Figur reagiert.

![Listening, Thinking, Speaking](docs/assets/guide/presets-listen-think-talk.webp)

![Idle, Working, Look Around](docs/assets/guide/presets-idle-work-look.webp)

![Blink, Wink, Nod](docs/assets/guide/presets-blink-wink-nod.webp)

![Curious, Skeptical, Confused](docs/assets/guide/presets-curious-doubt-puzzle.webp)

![Bounce, Spin, Happy](docs/assets/guide/presets-jump-spin-happy.webp)

![Shake Head, Surprised](docs/assets/guide/presets-shake-surprise.webp)

### Die passende Bewegung fehlt? Erstelle sie mit KI.

Beschreibe die Geste links im Chat und sieh dir das Ergebnis rechts auf der Zeichenfläche an. Lass die Figur eine halbe Sekunde länger nach links schauen. Wie wirkt die Geste jetzt?

![Beispiel für Chat und Zeichenfläche in OpenCode — Schau zuerst mit den Augen nach links. Dreh dich zurück und nicke. Schau 0,5 s länger nach links.](docs/assets/guide/agent-de.webp)

<p align="center"><sub>Beispiel für Chat und Zeichenfläche in OpenCode</sub></p>

<details>
<summary>Beide Prompts zum Ausprobieren</summary>

**01 · Quick glance**

> Erstelle eine zwei Sekunden lange Schleife namens Quick glance. Schau zuerst mit den Augen nach links und drehe dann den Kopf. Schau wieder nach vorn und nicke einmal. Spiele die Bewegung mit der aktuellen Figur ab.

**02 · Long glance**

> Speichere eine zweite Version als Long glance. Lass den Kopf eine halbe Sekunde länger nach links gedreht. Behalte das Tempo beim Nicken bei und kürze die Pause am Ende.

Für genau diese Bewegungen gib dem Agenten die Keyframes von [Quick glance](docs/assets/guide/quick-glance.json) und [Long glance](docs/assets/guide/long-glance.json) und lass ihn beide mit `save_motion` speichern.

</details>

#### Kompatible KI-Agenten

- **[OpenCode](https://opencode.ai/docs/skills/)** — Auf dem Desktop getestet. Mit dem Plugin öffnet `/avatar` die Zeichenfläche.
- **[Codex](https://developers.openai.com/codex/skills/) · [Claude Code](https://code.claude.com/docs/en/skills) · [Cursor](https://cursor.com/docs/context/skills) · [Gemini CLI](https://geminicli.com/docs/cli/skills/)** — Installiere den Skill und erlaube lokale Node.js-Befehle.

### Exportiere deine Animation

Speichere ein transparentes Bild, teile einen animierten Sticker oder steuere die Figur in deiner App. Hier findest du die Beispieldateien.

| Bild | Animation |
| :---: | :---: |
| <img src="docs/examples/sprout.png" width="240" alt="Sprout"> | <img src="docs/examples/bounce.gif" width="240" alt="Bounce"> |
| [PNG](docs/examples/sprout.png) · [SVG](docs/examples/sprout.svg) | [GIF](docs/examples/bounce.gif) |

#### Exportierter Code

**React** · `Avatar/Persona.jsx` · [React ZIP](docs/examples/sprout-react.zip)

```jsx
  useEffect(() => {
    const bot = mountPersona(canvas.current, project)
    player.current = bot
    bot.ready.catch(console.error)
    return () => { bot.destroy(); player.current = null }
  }, [project])
```

**Web SDK** · `Avatar/persona-player.d.mts` · [Web SDK ZIP](docs/examples/sprout-web.zip)

```ts
export interface PersonaPlayer {
  readonly ready: Promise<void>
  readonly motions: string[]
  exportPNG(size?: number): Promise<Blob>
  play(name?: string, options?: {loop?: boolean, speed?: number}): void
  stop(): void
  seek(name: string, ms: number): void
  lookAt(x: number, y: number): void
  lookAt(): void
  setExpression(name?: string): void
  setMaterial(material: 'flat' | 'plush', furLength?: number): void
  destroy(): void
}
```

Entpacke das Paket und öffne `Avatar/index.html` offline. Kopiere für React den Ordner `Avatar` nach `src`.

## Einsatzbeispiele

### Sprachnotiz · Zeigen, wer dran ist

Die Figur hört die Notiz zum Freitagstermin, denkt nach dem Absenden nach und spricht erst beim Audiostart.

![Sprachnotiz · Zeigen, wer dran ist](docs/examples/voice.webp)

`listen` → `think` → `talk` → `idle`

> **Beispielprompt** · Verbinde Aufnahme und Wiedergabe. Warte auch nach Texteingang auf den Ton. Kehre bei Ende oder Abbruch in den Ruhezustand zurück.

<details>
<summary>Codebeispiel · React</summary>

```jsx
import Persona from './Avatar/Persona.jsx'

export function VoiceNote({ recording, pending, playing }) {
  const motion = recording ? 'listen' : playing ? 'talk' : pending ? 'think' : 'idle'
  return <Persona size={160} motion={motion} />
}
```

</details>

### Upload · Erneut versuchen

Bei 60 % bricht die Verbindung ab. Die Figur wirkt ratlos, daneben erscheinen Fehler und Wiederholungsoption. Bei Erfolg lächelt sie.

![Upload · Erneut versuchen](docs/examples/upload.webp)

`work` → `puzzle` → `work` → `happy`

> **Beispielprompt** · Spiele Working in Schleife. Behalte bei Fehlern die Datei und biete einen neuen Versuch an. Starte Happy erst nach Bestätigung des Servers.

<details>
<summary>Codebeispiel · Web SDK</summary>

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

### Englisch · Erst ein Hinweis

Bei „stone“ neigt die Figur den Kopf und gibt einen Tipp. Bei „sprout“ lächelt sie und der vollständige Satz erscheint.

![Englisch · Erst ein Hinweis](docs/examples/quiz.webp)

`idle` → `curious` → `happy`

> **Beispielprompt** · Gib beim ersten Fehler einen Tipp, beim zweiten eine Erklärung. Lächle bei der richtigen Antwort.

<details>
<summary>Codebeispiel · Web SDK</summary>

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

### Sticker · Vier Antworten fürs Team

Behalte Form und Farbe bei. Wähle die Bewegungen unter **Export → GIF**. Klicke auf einen Sticker, um das GIF mit 320 × 320 Pixeln zu speichern.

| Verstanden | Mach ich | Fertig | Wie bitte? |
| :---: | :---: | :---: | :---: |
| [![Verstanden](docs/examples/nod.gif)](docs/examples/nod.gif) | [![Mach ich](docs/examples/wink.gif)](docs/examples/wink.gif) | [![Fertig](docs/examples/happy.gif)](docs/examples/happy.gif) | [![Wie bitte?](docs/examples/puzzle.gif)](docs/examples/puzzle.gif) |
| Nod | Wink | Happy | Confused |

## Erste Schritte

Du brauchst [Node.js 22+](https://nodejs.org/), einen aktuellen Browser und einen KI-Agenten, der lokale Befehle ausführen kann.

**1. Installiere den Skill im Projektverzeichnis**

```bash
npx skills add javaon0120/bot-avatar-lab
```

Wähle im Terminal **Project** oder **Global**. **Universal** umfasst Codex, Cursor, OpenCode und Gemini CLI. Weitere Tools wie Claude Code wählst du mit der Leertaste aus. Bestätige mit Enter.

[Download v1.9.0](https://github.com/javaon0120/bot-avatar-lab/releases/tag/v1.9.0) · [OpenCode ZIP](https://github.com/javaon0120/bot-avatar-lab/releases/download/v1.9.0/Bot-Avatar-Lab-v1.9.0.zip) · [Plugin ZIP](https://github.com/javaon0120/bot-avatar-lab/releases/download/v1.9.0/avatar-animator-plugin-v1.9.0.zip)

**2. Öffne die Zeichenfläche in einer neuen Sitzung im selben Projekt**

> Öffne Bot Avatar Lab und zeige mir die Zeichenfläche.

Falls sich der Browser nicht öffnet, rufe die lokale URL auf, die der Agent zurückgibt.

**3. Erstelle in derselben Sitzung deine erste Geste**

> Lass den orangefarbenen Tropfen nach oben schauen, zweimal blinzeln und dann vor Freude ein wenig hüpfen. Speichere die Bewegung als Hello und spiele sie in einer Schleife ab.

## Dokumentation

[Skill-Referenz auf Englisch](skills/avatar-animator/SKILL.md) · [Anleitung auf Chinesisch](skills/avatar-animator/README.md) · [skills.sh](https://skills.sh/javaon0120/bot-avatar-lab/avatar-animator) · [Problem melden](https://github.com/javaon0120/bot-avatar-lab/issues)

<details>
<summary>Kompatible Clients und lokale Einrichtung</summary>

Der Agent muss den Skill laden und Node.js auf dem Rechner ausführen können, auf dem der Browser läuft. Über den MCP-Server `persona` kann er die Werkzeuge direkt aufrufen. Das separate OpenCode-Plugin bietet auch `/avatar`. Über das Menü oben links kannst du Projekte erstellen und wechseln. Änderungen werden automatisch lokal gespeichert. Angeforderte Einstellungen und Vorschaubilder können Teil der Sitzung werden.

</details>

<details>
<summary>Exportformate und Browserunterstützung</summary>

| Ziel | Auswahl unter Export |
| --- | --- |
| Standbild | **PNG** für das aktuelle Bild mit Transparenz oder **SVG** für bearbeitbare Pfade der aktuellen Pose. |
| Animation | **GIF** als Schleife und **MP4** mit weißem Hintergrund. **WebM** erhält die Transparenz. |
| App | Öffne bei **Web SDK** oder **React** die Datei `index.html` offline und ordne Zuständen Bewegungen wie `idle`, `think` und `nod` zu. |
| Sicherung | **JSON** speichert Einstellungen und eigene Bewegungen. |

Der Videoexport hängt von den verfügbaren Encodern im Browser ab.

</details>

<details>
<summary>Kann ich das Studio ohne KI ausprobieren?</summary>

```bash
git clone https://github.com/javaon0120/bot-avatar-lab.git
cd bot-avatar-lab
node skills/avatar-animator/persona-mcp/server.mjs --ensure
```

Öffne die angezeigte URL und wähle **Thinking** unter der Zeichenfläche.

</details>

<details>
<summary>Welche SVGs eignen sich am besten?</summary>

Verwende eine einzelne Silhouette auf transparentem Hintergrund. Lass wie bei [sprout.svg](docs/assets/guide/sprout.svg) in der Mitte Platz für die Augen.

</details>

**Lizenz** — Für das Gesamtprojekt ist derzeit keine Lizenz angegeben. Für Abhängigkeiten gelten die [Hinweise zu Drittanbietern](skills/avatar-animator/persona-mcp/THIRD-PARTY.txt).
